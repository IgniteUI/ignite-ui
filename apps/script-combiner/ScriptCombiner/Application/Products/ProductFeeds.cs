using System;
using System.Collections.Generic;
using System.Formats.Tar;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net.Http;
using System.Net.Http.Headers;
using System.Security.Cryptography;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Application.Products
{
    /// <summary>A version a feed has, and where to download it.</summary>
    public sealed class FeedRelease
    {
        public ProductVersion Version { get; init; }
        public Uri Location { get; init; }

        /// <summary>The npm "dist.integrity" value ("sha512-…"), checked after the download; null when the feed gives none.</summary>
        public string Integrity { get; init; }
    }

    /// <summary>A source of product builds: lists the released versions and extracts one language of a version.</summary>
    public interface IProductFeed
    {
        ProductFlavor Flavor { get; }

        /// <summary>False when the feed lacks its settings (the licensed feed without a credential): it is then not used.</summary>
        bool IsConfigured { get; }

        /// <summary>The released versions the feed has for a language ("en", "ja").</summary>
        Task<IReadOnlyList<FeedRelease>> GetReleasesAsync(string language, CancellationToken cancellationToken);

        /// <summary>
        /// Writes the client files of one language of a version into <paramref name="targetDirectory"/>, laid out as the
        /// npm package's language folders are: js/ (infragistics.loader.js, modules/, …) and css/ (structure/, themes/).
        /// </summary>
        Task ExtractAsync(FeedRelease release, string language, string targetDirectory, CancellationToken cancellationToken);
    }

    /// <summary>Paths inside a folder, safe against archive entries and request values that try to leave it.</summary>
    public static class SafePath
    {
        /// <summary>
        /// The full path of <paramref name="relativePath"/> under <paramref name="root"/>, or null when it is empty, rooted,
        /// has "." or ".." segments, or would resolve outside the root.
        /// </summary>
        public static string Combine(string root, string relativePath)
        {
            if (string.IsNullOrEmpty(relativePath))
                return null;
            string relative = relativePath.Replace('\\', '/');
            if (relative.StartsWith("/", StringComparison.Ordinal) || relative.Contains(':') || relative.Contains('\0'))
                return null;
            if (relative.Split('/').Any(segment => segment == "." || segment == ".."))
                return null;

            string rootFull = Path.GetFullPath(root);
            string full = Path.GetFullPath(Path.Combine(rootFull, relative));
            string prefix = rootFull.EndsWith(Path.DirectorySeparatorChar) ? rootFull : rootFull + Path.DirectorySeparatorChar;
            return full.StartsWith(prefix, StringComparison.Ordinal) ? full : null;
        }
    }

    /// <summary>
    /// The licensed builds: @infragistics/ignite-ui-full on the licensed npm feed. Its tarball holds en/, ja/ and debug/;
    /// only the requested language is extracted. The download is checked against the feed's SHA-512 integrity.
    /// </summary>
    public sealed class NpmProductFeed : IProductFeed
    {
        public const string HttpClientName = "licensed-feed";

        private readonly IHttpClientFactory _httpClients;
        private readonly LicensedFeedOptions _options;

        public NpmProductFeed(IHttpClientFactory httpClients, IOptions<PackageOptions> options)
        {
            _httpClients = httpClients;
            _options = options.Value.Licensed;
        }

        public ProductFlavor Flavor => ProductFlavor.Licensed;

        public bool IsConfigured => !string.IsNullOrWhiteSpace(_options.BasicAuth) && !string.IsNullOrWhiteSpace(_options.Registry);

        private Uri Registry => new Uri(_options.Registry.EndsWith("/", StringComparison.Ordinal) ? _options.Registry : _options.Registry + "/");

        public async Task<IReadOnlyList<FeedRelease>> GetReleasesAsync(string language, CancellationToken cancellationToken)
        {
            // npm escapes only the scope's slash: @infragistics%2fignite-ui-full.
            var request = new HttpRequestMessage(HttpMethod.Get, new Uri(Registry, _options.Package.Replace("/", "%2f")));
            request.Headers.Accept.ParseAdd("application/vnd.npm.install-v1+json; q=1.0, application/json; q=0.8");
            Authorize(request);
            using HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).SendAsync(request, cancellationToken);
            response.EnsureSuccessStatusCode();
            using JsonDocument document = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(cancellationToken), cancellationToken: cancellationToken);

            var releases = new List<FeedRelease>();
            if (!document.RootElement.TryGetProperty("versions", out JsonElement versions))
                return releases;
            foreach (JsonProperty entry in versions.EnumerateObject())
            {
                ProductVersion version = ProductVersion.TryParse(entry.Name);
                if (version == null || !entry.Value.TryGetProperty("dist", out JsonElement dist) ||
                    !dist.TryGetProperty("tarball", out JsonElement tarball) || !Uri.TryCreate(tarball.GetString(), UriKind.Absolute, out Uri location))
                    continue;
                string integrity = dist.TryGetProperty("integrity", out JsonElement value) ? value.GetString() : null;
                releases.Add(new FeedRelease { Version = version, Location = location, Integrity = integrity });
            }
            return releases;
        }

        public async Task ExtractAsync(FeedRelease release, string language, string targetDirectory, CancellationToken cancellationToken)
        {
            if (release.Integrity == null || !release.Integrity.StartsWith("sha512-", StringComparison.Ordinal))
                throw new InvalidDataException($"The feed gives no SHA-512 integrity for {_options.Package}@{release.Version}.");

            string download = Path.Combine(Path.GetTempPath(), "igniteui-script-combiner-" + Guid.NewGuid().ToString("N") + ".tgz");
            try
            {
                var request = new HttpRequestMessage(HttpMethod.Get, release.Location);
                Authorize(request);
                using (HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).SendAsync(request, HttpCompletionOption.ResponseHeadersRead, cancellationToken))
                {
                    response.EnsureSuccessStatusCode();
                    await using FileStream file = File.Create(download);
                    await response.Content.CopyToAsync(file, cancellationToken);
                }

                byte[] expected = Convert.FromBase64String(release.Integrity.Substring("sha512-".Length));
                byte[] actual;
                await using (FileStream file = File.OpenRead(download))
                    actual = await SHA512.HashDataAsync(file, cancellationToken);
                if (!CryptographicOperations.FixedTimeEquals(expected, actual))
                    throw new InvalidDataException($"{_options.Package}@{release.Version} does not match the feed's SHA-512 integrity.");

                // package/<language>/js/…, package/<language>/css/… → js/…, css/…
                string prefix = "package/" + language + "/";
                await using FileStream archive = File.OpenRead(download);
                await using var gzip = new GZipStream(archive, CompressionMode.Decompress);
                using var tar = new TarReader(gzip);
                TarEntry entry;
                while ((entry = await tar.GetNextEntryAsync(cancellationToken: cancellationToken)) != null)
                {
                    if (entry.EntryType != TarEntryType.RegularFile && entry.EntryType != TarEntryType.V7RegularFile)
                        continue;
                    string name = entry.Name.Replace('\\', '/');
                    if (!name.StartsWith(prefix, StringComparison.Ordinal))
                        continue;
                    string relative = name.Substring(prefix.Length);
                    if (!relative.StartsWith("js/", StringComparison.Ordinal) && !relative.StartsWith("css/", StringComparison.Ordinal))
                        continue;
                    string destination = SafePath.Combine(targetDirectory, relative)
                        ?? throw new InvalidDataException($"{_options.Package}@{release.Version} has an entry outside its folder: {entry.Name}");
                    Directory.CreateDirectory(Path.GetDirectoryName(destination));
                    await entry.ExtractToFileAsync(destination, overwrite: true, cancellationToken);
                }
            }
            finally
            {
                File.Delete(download);
            }
        }

        // The credential goes to the feed's own host only, never to a tarball URL elsewhere.
        private void Authorize(HttpRequestMessage request)
        {
            if (string.Equals(request.RequestUri.Host, Registry.Host, StringComparison.OrdinalIgnoreCase) && request.RequestUri.Scheme == Uri.UriSchemeHttps)
                request.Headers.Authorization = new AuthenticationHeaderValue("Basic", _options.BasicAuth);
            else if (!string.Equals(request.RequestUri.Host, Registry.Host, StringComparison.OrdinalIgnoreCase))
                throw new InvalidDataException($"The feed points {_options.Package} to another host: {request.RequestUri.Host}.");
            else
                throw new InvalidDataException("The licensed feed must be reached over HTTPS.");
        }
    }

    /// <summary>
    /// The trial builds: the IgniteUI (English) and IgniteUI.JP (Japanese) NuGet packages on nuget.org. They are public
    /// and hold the trial client files: the modules with the licensing code, and the trial styles and watermark.
    /// </summary>
    public sealed class NuGetProductFeed : IProductFeed
    {
        public const string HttpClientName = "trial-feed";

        // Where the package keeps the client files, and where they go.
        private static readonly (string Source, string Target)[] Folders =
        {
            ("content/Scripts/Infragistics/js/", "js/"),
            ("content/Content/Infragistics/css/", "css/"),
        };

        private readonly IHttpClientFactory _httpClients;
        private readonly TrialFeedOptions _options;

        public NuGetProductFeed(IHttpClientFactory httpClients, IOptions<PackageOptions> options)
        {
            _httpClients = httpClients;
            _options = options.Value.Trial;
        }

        public ProductFlavor Flavor => ProductFlavor.Trial;

        public bool IsConfigured => !string.IsNullOrWhiteSpace(_options.FlatContainer) && _options.PackageIds.Count > 0;

        private Uri FlatContainer => new Uri(_options.FlatContainer.EndsWith("/", StringComparison.Ordinal) ? _options.FlatContainer : _options.FlatContainer + "/");

        private string PackageId(string language)
        {
            return _options.PackageIds.TryGetValue(language, out string id) ? id.ToLowerInvariant()
                : throw new InvalidOperationException($"Packages:Trial:PackageIds has no package for '{language}'.");
        }

        public async Task<IReadOnlyList<FeedRelease>> GetReleasesAsync(string language, CancellationToken cancellationToken)
        {
            string id = PackageId(language);
            using HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).GetAsync(new Uri(FlatContainer, id + "/index.json"), cancellationToken);
            response.EnsureSuccessStatusCode();
            using JsonDocument document = await JsonDocument.ParseAsync(await response.Content.ReadAsStreamAsync(cancellationToken), cancellationToken: cancellationToken);

            var releases = new List<FeedRelease>();
            if (!document.RootElement.TryGetProperty("versions", out JsonElement versions))
                return releases;
            foreach (JsonElement entry in versions.EnumerateArray())
            {
                ProductVersion version = ProductVersion.TryParse(entry.GetString());
                if (version != null)
                    releases.Add(new FeedRelease { Version = version, Location = new Uri(FlatContainer, $"{id}/{version.Text}/{id}.{version.Text}.nupkg") });
            }
            return releases;
        }

        public async Task ExtractAsync(FeedRelease release, string language, string targetDirectory, CancellationToken cancellationToken)
        {
            string download = Path.Combine(Path.GetTempPath(), "igniteui-script-combiner-" + Guid.NewGuid().ToString("N") + ".nupkg");
            try
            {
                using (HttpResponseMessage response = await _httpClients.CreateClient(HttpClientName).GetAsync(release.Location, HttpCompletionOption.ResponseHeadersRead, cancellationToken))
                {
                    response.EnsureSuccessStatusCode();
                    await using FileStream file = File.Create(download);
                    await response.Content.CopyToAsync(file, cancellationToken);
                }

                using ZipArchive archive = ZipFile.OpenRead(download);
                foreach (ZipArchiveEntry entry in archive.Entries)
                {
                    // Package parts are URI-escaped (OPC): "a%20b.js" is "a b.js".
                    string name = Uri.UnescapeDataString(entry.FullName.Replace('\\', '/'));
                    if (name.EndsWith("/", StringComparison.Ordinal))
                        continue;
                    foreach ((string source, string target) in Folders)
                    {
                        if (!name.StartsWith(source, StringComparison.Ordinal))
                            continue;
                        string destination = SafePath.Combine(targetDirectory, target + name.Substring(source.Length))
                            ?? throw new InvalidDataException($"{PackageId(language)} {release.Version} has an entry outside its folder: {entry.FullName}");
                        Directory.CreateDirectory(Path.GetDirectoryName(destination));
                        entry.ExtractToFile(destination, overwrite: true);
                    }
                }
            }
            finally
            {
                File.Delete(download);
            }
        }
    }
}
