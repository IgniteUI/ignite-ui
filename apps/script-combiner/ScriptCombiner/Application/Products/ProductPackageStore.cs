using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Diagnostics.HealthChecks;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Application.Products
{
    /// <summary>
    /// The product versions the app offers, kept on disk.
    ///
    /// For each flavor and language the store lists the feed's versions, picks the latest patch of every volume since
    /// Packages:OldestVolume (licensed), or of the newest volume only (trial; Packages:Licensed:Volumes and
    /// Trial:Volumes), and fetches each of them once, newest first: downloaded, the language extracted into a
    /// temporary folder, then moved into place, so a half-written version is never used. Only fetched versions are
    /// offered, so no customer ever waits for a download; a new patch is listed once it is fetched. Versions already
    /// on disk (a shared cache volume) are offered at startup, before the feeds answer.
    ///
    /// Layout: {CachePath}/packages/{licensed|trial}/{language}/{version}/ with js/, css/ and a ".complete" marker.
    /// </summary>
    public sealed class ProductPackageStore
    {
        private const string CompleteMarker = ".complete";
        private static readonly TimeSpan StaleTemporaryAge = TimeSpan.FromHours(1);

        private readonly IReadOnlyList<IProductFeed> _feeds;
        private readonly PackageOptions _options;
        private readonly ProductVersion _oldestVolume;
        private readonly ILogger<ProductPackageStore> _logger;
        private readonly ConcurrentDictionary<(ProductFlavor, string), IReadOnlyList<ProductVersion>> _offered = new();
        private readonly ConcurrentDictionary<(ProductFlavor, string), IReadOnlyList<ProductVersion>> _targets = new();
        private readonly ConcurrentDictionary<(ProductFlavor, string), bool> _listingFailed = new();
        private readonly ConcurrentDictionary<string, SemaphoreSlim> _locks = new();
        private readonly List<string> _retired = new();
        private readonly SemaphoreSlim _refresh = new(1, 1);

        public ProductPackageStore(IEnumerable<IProductFeed> feeds, IOptions<PackageOptions> options, CachePaths paths,
            ProductLanguages languages, ILogger<ProductPackageStore> logger)
        {
            _feeds = feeds.ToList();
            _options = options.Value;
            _oldestVolume = ProductVersion.ParseVolume(_options.OldestVolume);
            _logger = logger;
            Root = Path.Combine(paths.Root, "packages");
            Languages = languages.All;

            foreach (IProductFeed feed in _feeds.Where(f => f.IsConfigured))
            {
                foreach (string language in Languages)
                    Publish(feed.Flavor, language);
            }
        }

        /// <summary>The folder of the product packages.</summary>
        public string Root { get; }

        /// <summary>The languages the app serves, whose client files are fetched.</summary>
        public IReadOnlyList<string> Languages { get; }

        /// <summary>The flavors whose feed is configured.</summary>
        public IEnumerable<ProductFlavor> Flavors => _feeds.Where(f => f.IsConfigured).Select(f => f.Flavor);

        /// <summary>The versions offered for a flavor and language, newest first: fetched, latest patch per volume.</summary>
        public IReadOnlyList<ProductVersion> GetVersions(ProductFlavor flavor, string language)
        {
            return _offered.TryGetValue((flavor, language), out IReadOnlyList<ProductVersion> versions) ? versions : Array.Empty<ProductVersion>();
        }

        /// <summary>
        /// The folder of an offered version, or null when the version (as the request wrote it) is not offered. This is
        /// the only way from a request to a product folder: nothing else is combined into a path.
        /// </summary>
        public string GetPackageDirectory(ProductFlavor flavor, string language, string version)
        {
            ProductVersion offered = GetVersions(flavor, language).FirstOrDefault(v => v.Text == version);
            return offered == null ? null : Directory(flavor, language, offered);
        }

        /// <summary>
        /// True when every configured flavor and language has its newest Packages:VolumesBeforeReady volumes fetched, or,
        /// when its feed could not be listed, has any version from an earlier run. /healthz answers healthy from then on.
        /// </summary>
        public bool IsReady
        {
            get
            {
                foreach (ProductFlavor flavor in Flavors)
                {
                    foreach (string language in Languages)
                    {
                        IReadOnlyList<ProductVersion> offered = GetVersions(flavor, language);
                        if (!_targets.TryGetValue((flavor, language), out IReadOnlyList<ProductVersion> targets))
                        {
                            if (!(_listingFailed.GetValueOrDefault((flavor, language)) && offered.Count > 0))
                                return false;
                            continue;
                        }
                        if (targets.Take(Math.Max(1, _options.VolumesBeforeReady)).Any(t => !offered.Any(o => o.Text == t.Text)))
                            return false;
                    }
                }
                return true;
            }
        }

        /// <summary>
        /// Lists every feed and fetches the versions it should offer: the newest volume of every flavor and language
        /// first, then the next newest, so the instance is ready (<see cref="IsReady"/>) as early as it can be. One
        /// refresh runs at a time.
        /// </summary>
        public async Task RefreshAsync(CancellationToken cancellationToken)
        {
            await _refresh.WaitAsync(cancellationToken);
            try
            {
                DeleteRetired();
                var listings = new List<Listing>();
                foreach (IProductFeed feed in _feeds.Where(f => f.IsConfigured))
                {
                    foreach (string language in Languages)
                    {
                        Listing listing = await ListAsync(feed, language, cancellationToken);
                        if (listing != null)
                            listings.Add(listing);
                    }
                }

                int rounds = listings.Count == 0 ? 0 : listings.Max(l => l.Targets.Count);
                for (int i = 0; i < rounds; i++)
                {
                    foreach (Listing listing in listings.Where(l => i < l.Targets.Count))
                    {
                        if (await EnsureAsync(listing.Feed, listing.Releases[listing.Targets[i].Text], listing.Language, cancellationToken))
                            Publish(listing.Feed.Flavor, listing.Language);
                    }
                }

                foreach (Listing listing in listings)
                    Retire(listing);
            }
            finally
            {
                _refresh.Release();
            }
        }

        private sealed class Listing
        {
            public IProductFeed Feed { get; init; }
            public string Language { get; init; }
            public Dictionary<string, FeedRelease> Releases { get; init; }
            public IReadOnlyList<ProductVersion> Targets { get; init; }
        }

        private async Task<Listing> ListAsync(IProductFeed feed, string language, CancellationToken cancellationToken)
        {
            IReadOnlyList<FeedRelease> releases;
            try
            {
                releases = await feed.GetReleasesAsync(language, cancellationToken);
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                _listingFailed[(feed.Flavor, language)] = true;
                _logger.LogError(e, "Could not list the {Flavor} versions for {Language}; offering the {Count} versions already fetched.",
                    feed.Flavor, language, GetVersions(feed.Flavor, language).Count);
                return null;
            }

            _listingFailed[(feed.Flavor, language)] = false;
            Dictionary<string, FeedRelease> byVersion = releases.GroupBy(r => r.Version.Text).ToDictionary(g => g.Key, g => g.First());
            IReadOnlyList<ProductVersion> targets = Newest(feed.Flavor, ProductVersion.LatestPatches(byVersion.Keys, _oldestVolume));
            _targets[(feed.Flavor, language)] = targets;
            return new Listing { Feed = feed, Language = language, Releases = byVersion, Targets = targets };
        }

        // What is on disk but no longer offered (a patch a newer one replaced, a volume the newest ones pushed out) is
        // deleted at the next refresh, so that a download being built from it now can finish. A version stays offered
        // until the one that replaces it is fetched.
        private void Retire(Listing listing)
        {
            ProductFlavor flavor = listing.Feed.Flavor;
            IReadOnlyList<ProductVersion> offered = Publish(flavor, listing.Language);
            foreach (ProductVersion version in OnDisk(flavor, listing.Language))
            {
                if (!offered.Any(o => o.Text == version.Text))
                {
                    lock (_retired)
                        _retired.Add(Directory(flavor, listing.Language, version));
                }
            }
        }

        // The newest Packages:Licensed:Volumes or Trial:Volumes of a newest-first list; all of it for 0.
        private IReadOnlyList<ProductVersion> Newest(ProductFlavor flavor, IReadOnlyList<ProductVersion> versions)
        {
            int limit = flavor == ProductFlavor.Licensed ? _options.Licensed.Volumes : _options.Trial.Volumes;
            return limit > 0 && versions.Count > limit ? versions.Take(limit).ToList() : versions;
        }

        private async Task<bool> EnsureAsync(IProductFeed feed, FeedRelease release, string language, CancellationToken cancellationToken)
        {
            string directory = Directory(feed.Flavor, language, release.Version);
            if (IsComplete(directory))
                return true;

            SemaphoreSlim gate = _locks.GetOrAdd(directory, _ => new SemaphoreSlim(1, 1));
            await gate.WaitAsync(cancellationToken);
            string temporary = directory + ".tmp-" + Guid.NewGuid().ToString("N");
            try
            {
                if (IsComplete(directory))
                    return true;
                var started = DateTime.UtcNow;
                System.IO.Directory.CreateDirectory(temporary);
                await feed.ExtractAsync(release, language, temporary, cancellationToken);
                if (!File.Exists(Path.Combine(temporary, "js", "infragistics.loader.js")))
                    throw new InvalidDataException($"The {feed.Flavor} {release.Version} files for {language} have no js/infragistics.loader.js.");
                File.WriteAllText(Path.Combine(temporary, CompleteMarker), DateTime.UtcNow.ToString("O"));
                // Another instance on a shared cache volume may have finished first: its folder is kept, it may be in use.
                if (IsComplete(directory))
                    return true;
                if (System.IO.Directory.Exists(directory))
                    System.IO.Directory.Delete(directory, recursive: true);
                try
                {
                    System.IO.Directory.Move(temporary, directory);
                }
                catch (IOException) when (IsComplete(directory))
                {
                    return true;
                }
                _logger.LogInformation("Fetched the {Flavor} {Version} files for {Language} in {Seconds:0.0} s.",
                    feed.Flavor, release.Version, language, (DateTime.UtcNow - started).TotalSeconds);
                return true;
            }
            catch (Exception e) when (e is not OperationCanceledException)
            {
                _logger.LogError(e, "Could not fetch the {Flavor} {Version} files for {Language}; it is not offered.", feed.Flavor, release.Version, language);
                return false;
            }
            finally
            {
                if (System.IO.Directory.Exists(temporary))
                    System.IO.Directory.Delete(temporary, recursive: true);
                gate.Release();
            }
        }

        // Offers the latest fetched patch of each volume since the oldest one, up to the flavor's number of volumes.
        private IReadOnlyList<ProductVersion> Publish(ProductFlavor flavor, string language)
        {
            IReadOnlyList<ProductVersion> offered = Newest(flavor, ProductVersion.LatestPatches(OnDisk(flavor, language).Select(v => v.Text), _oldestVolume));
            _offered[(flavor, language)] = offered;
            return offered;
        }

        private IEnumerable<ProductVersion> OnDisk(ProductFlavor flavor, string language)
        {
            string parent = Path.Combine(Root, FlavorFolder(flavor), language);
            if (!System.IO.Directory.Exists(parent))
                return Enumerable.Empty<ProductVersion>();
            return System.IO.Directory.GetDirectories(parent)
                .Where(IsComplete)
                .Select(d => ProductVersion.TryParse(Path.GetFileName(d)))
                .Where(v => v != null)
                .ToList();
        }

        // Deletes the versions the last refresh retired, and temporary folders an instance left behind when it stopped
        // during a fetch (old enough that no instance sharing the cache volume is still writing them).
        private void DeleteRetired()
        {
            List<string> retired;
            lock (_retired)
            {
                retired = _retired.ToList();
                _retired.Clear();
            }
            if (System.IO.Directory.Exists(Root))
            {
                retired.AddRange(System.IO.Directory.EnumerateDirectories(Root, "*.tmp-*", SearchOption.AllDirectories)
                    .Where(d => DateTime.UtcNow - System.IO.Directory.GetLastWriteTimeUtc(d) > StaleTemporaryAge)
                    .ToList());
            }
            foreach (string directory in retired)
            {
                try
                {
                    if (System.IO.Directory.Exists(directory))
                        System.IO.Directory.Delete(directory, recursive: true);
                }
                catch (IOException e)
                {
                    _logger.LogWarning(e, "Could not delete the retired version folder {Directory}.", directory);
                }
            }
        }

        private string Directory(ProductFlavor flavor, string language, ProductVersion version)
        {
            return Path.Combine(Root, FlavorFolder(flavor), language, version.Text);
        }

        private static bool IsComplete(string directory)
        {
            return File.Exists(Path.Combine(directory, CompleteMarker));
        }

        private static string FlavorFolder(ProductFlavor flavor)
        {
            return flavor == ProductFlavor.Licensed ? "licensed" : "trial";
        }
    }

    /// <summary>The cache folder: ScriptCombiner:CachePath, or a folder in the temporary directory.</summary>
    public sealed class CachePaths
    {
        public CachePaths(IOptions<ScriptCombinerOptions> options)
        {
            string configured = options.Value.CachePath;
            Root = Path.GetFullPath(string.IsNullOrWhiteSpace(configured) ? Path.Combine(Path.GetTempPath(), "igniteui-script-combiner") : configured);
            System.IO.Directory.CreateDirectory(Root);
        }

        public string Root { get; }
    }

    /// <summary>The languages the app serves: Localization:Culture, and in Development those of Localization:Hosts.</summary>
    public sealed class ProductLanguages
    {
        public ProductLanguages(IReadOnlyList<string> all)
        {
            All = all;
        }

        public IReadOnlyList<string> All { get; }
    }

    /// <summary>Refreshes the store at startup and then every Packages:RefreshInterval.</summary>
    public sealed class PackageRefreshService : BackgroundService
    {
        private readonly ProductPackageStore _store;
        private readonly PackageOptions _options;
        private readonly ILogger<PackageRefreshService> _logger;

        public PackageRefreshService(ProductPackageStore store, IOptions<PackageOptions> options, ILogger<PackageRefreshService> logger)
        {
            _store = store;
            _options = options.Value;
            _logger = logger;
        }

        protected override async Task ExecuteAsync(CancellationToken stoppingToken)
        {
            if (!_store.Flavors.Any())
                _logger.LogWarning("No product feed is configured: no version is offered.");
            while (!stoppingToken.IsCancellationRequested)
            {
                try
                {
                    await _store.RefreshAsync(stoppingToken);
                }
                catch (Exception e) when (e is not OperationCanceledException)
                {
                    _logger.LogError(e, "Refreshing the product packages failed.");
                }
                await Task.Delay(_options.RefreshInterval, stoppingToken);
            }
        }
    }

    /// <summary>/healthz: unhealthy until the store has fetched what it needs before taking traffic.</summary>
    public sealed class PackagesReadyHealthCheck : IHealthCheck
    {
        private readonly ProductPackageStore _store;

        public PackagesReadyHealthCheck(ProductPackageStore store)
        {
            _store = store;
        }

        public Task<HealthCheckResult> CheckHealthAsync(HealthCheckContext context, CancellationToken cancellationToken = default)
        {
            return Task.FromResult(_store.IsReady
                ? HealthCheckResult.Healthy("The product packages are fetched.")
                : HealthCheckResult.Unhealthy("Fetching the product packages."));
        }
    }
}
