using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.FileProviders;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infragistics.IgniteUI.IgChrome
{
    /// <summary>Settings of the "IgChrome" configuration section.</summary>
    public sealed class IgChromeOptions
    {
        public const string SectionName = "IgChrome";

        /// <summary>
        /// The ig-chrome folder. Relative paths are resolved against the content root. When empty, "ig-chrome" in the
        /// content root (a published app), or else the first "shared/ig-chrome" found going up from the content root
        /// (apps/shared/ig-chrome, the snapshot the igniteui.com apps share, when an app runs from the source tree).
        /// </summary>
        public string Root { get; set; }

        /// <summary>
        /// The snapshot to render: "production" (synced from www.infragistics.com) or "staging" (synced from
        /// astro-staging.infragistics.com). When empty, "production" in the Production environment and "staging"
        /// everywhere else, as the documentation sites pick it by DOCS_ENV / BUILD_TYPE.
        /// </summary>
        public string Snapshot { get; set; }

        /// <summary>
        /// What Japanese pages get while there is no Japanese snapshot ("{Snapshot}-ja"): true renders the English
        /// chrome, false renders none. The marketing site publishes no Japanese fragment yet.
        /// </summary>
        public bool JapaneseFallbackToEnglish { get; set; } = true;
    }

    /// <summary>A validated snapshot folder: manifest.json, fragment.html, assets/.</summary>
    public sealed class IgChromeSnapshot
    {
        public string Name { get; private set; }
        public string Directory { get; private set; }
        public string AssetsDirectory { get; private set; }
        public IgChromeFragment Fragment { get; private set; }

        /// <summary>The URL path the assets are served under, below the application's path base.</summary>
        public string AssetsRequestPath
        {
            get { return "/_ig-chrome/" + Fragment.Build; }
        }

        /// <summary>Loads and validates a snapshot. Throws, naming the folder, when it is missing or invalid.</summary>
        public static IgChromeSnapshot Load(string name, string directory)
        {
            string fragmentFile = Path.Combine(directory, "fragment.html");
            if (!File.Exists(fragmentFile))
                throw new InvalidOperationException(string.Format("[ig-chrome] no snapshot at {0}. Run scripts/chrome-sync.mjs first.", directory));

            IgChromeFragment fragment;
            try
            {
                fragment = IgChromeContract.Parse(File.ReadAllText(fragmentFile));
            }
            catch (FormatException e)
            {
                throw new InvalidOperationException(string.Format("[ig-chrome] the snapshot at {0} is invalid: {1}", directory, e.Message), e);
            }

            string assets = Path.Combine(directory, "assets");
            foreach (string file in new[] { "chrome.css", "chrome.js" })
            {
                if (!fragment.Head.Contains(IgChromeContract.AssetToken + "/" + file))
                    throw new InvalidOperationException(string.Format("[ig-chrome] the snapshot at {0} does not load {1}/{2}. Re-run scripts/chrome-sync.mjs.", directory, IgChromeContract.AssetToken, file));
                if (!File.Exists(Path.Combine(assets, file)))
                    throw new InvalidOperationException(string.Format("[ig-chrome] the snapshot at {0} has no assets/{1}.", directory, file));
            }

            return new IgChromeSnapshot { Name = name, Directory = directory, AssetsDirectory = assets, Fragment = fragment };
        }
    }

    /// <summary>The chrome of one page: the snapshot's parts with the asset URLs resolved.</summary>
    public sealed class IgChromeParts
    {
        public string Contract { get; init; }
        public string Build { get; init; }
        public string Head { get; init; }
        public string Header { get; init; }
        public string Footer { get; init; }
    }

    /// <summary>
    /// The Infragistics header and footer, rendered from a snapshot of the marketing site's export, the way
    /// igniteui-documentation and api-docs render them (igniteui-astro-components' igChrome()):
    ///
    ///   apps/shared/ig-chrome/production   synced from https://www.infragistics.com/assets/chrome/fragment.html
    ///   apps/shared/ig-chrome/staging      synced from https://astro-staging.infragistics.com/assets/chrome/fragment.html
    ///
    /// The snapshot and this code are shared by the igniteui.com apps (the samples browser, the script combiner and
    /// the theme exporter), so that they show one header and footer (apps/shared/README.md).
    ///
    /// Nothing is fetched from the marketing site at runtime except the Google Fonts stylesheet the fragment
    /// links: the chrome's CSS, JS and images are served by this app under {PathBase}/_ig-chrome/{build}/. A
    /// missing or invalid snapshot stops the app at startup, naming the folder, as it fails the docs builds.
    /// </summary>
    public sealed class IgChromeService
    {
        private readonly IgChromeSnapshot _english;
        private readonly IgChromeSnapshot _japanese;
        private readonly bool _japaneseFallbackToEnglish;
        private readonly ConcurrentDictionary<(string Build, string PathBase), IgChromeParts> _resolved =
            new ConcurrentDictionary<(string, string), IgChromeParts>();

        public IgChromeService(IOptions<IgChromeOptions> options, IWebHostEnvironment environment, ILogger<IgChromeService> logger)
        {
            IgChromeOptions settings = options.Value;
            string root = ResolveRoot(settings.Root, environment.ContentRootPath);
            string name = string.IsNullOrEmpty(settings.Snapshot)
                ? (environment.IsProduction() ? "production" : "staging")
                : settings.Snapshot;

            _english = IgChromeSnapshot.Load(name, Path.Combine(root, name));
            string japaneseDirectory = Path.Combine(root, name + "-ja");
            _japanese = Directory.Exists(japaneseDirectory) ? IgChromeSnapshot.Load(name + "-ja", japaneseDirectory) : null;
            _japaneseFallbackToEnglish = settings.JapaneseFallbackToEnglish;

            logger.LogInformation("ig-chrome: header and footer from the {Snapshot} snapshot, build {Build} ({Directory}); Japanese: {Japanese}",
                name, _english.Fragment.Build, _english.Directory,
                _japanese != null ? "build " + _japanese.Fragment.Build : (_japaneseFallbackToEnglish ? "the English chrome" : "none"));
        }

        /// <summary>The snapshots in use, for serving their assets.</summary>
        public IEnumerable<IgChromeSnapshot> Snapshots
        {
            get { return _japanese == null ? new[] { _english } : new[] { _english, _japanese }; }
        }

        /// <summary>The chrome for the current request's language, or null when that language gets none.</summary>
        public IgChromeParts For(HttpContext context)
        {
            IgChromeSnapshot snapshot = _english;
            if (CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ja")
                snapshot = _japanese ?? (_japaneseFallbackToEnglish ? _english : null);
            if (snapshot == null)
                return null;

            string pathBase = context.Request.PathBase.Value ?? "";
            return _resolved.GetOrAdd((snapshot.Fragment.Build, pathBase), key =>
            {
                string prefix = pathBase.TrimEnd('/') + snapshot.AssetsRequestPath;
                Func<string, string> resolve = part => part.Replace(IgChromeContract.AssetToken, prefix);
                return new IgChromeParts
                {
                    Contract = snapshot.Fragment.Contract,
                    Build = snapshot.Fragment.Build,
                    Head = resolve(snapshot.Fragment.Head),
                    Header = resolve(snapshot.Fragment.Header),
                    Footer = resolve(snapshot.Fragment.Footer),
                };
            });
        }

        private static string ResolveRoot(string configured, string contentRoot)
        {
            if (!string.IsNullOrEmpty(configured))
                return Path.GetFullPath(Path.Combine(contentRoot, configured));

            var candidates = new List<string> { Path.Combine(contentRoot, "ig-chrome") };
            for (DirectoryInfo directory = new DirectoryInfo(contentRoot).Parent; directory != null; directory = directory.Parent)
                candidates.Add(Path.Combine(directory.FullName, "shared", "ig-chrome"));
            string found = candidates.FirstOrDefault(Directory.Exists);
            if (found == null)
                throw new InvalidOperationException("[ig-chrome] no ig-chrome folder in " + Path.GetFullPath(contentRoot) + " or in a shared folder above it. Set IgChrome:Root.");
            return Path.GetFullPath(found);
        }
    }

    public static class IgChromeApplicationBuilderExtensions
    {
        /// <summary>Serves each snapshot's CSS, JS and images under /_ig-chrome/{build}/. Builds never change, so they cache for a year.</summary>
        public static IApplicationBuilder UseIgChromeAssets(this IApplicationBuilder app, IgChromeService chrome)
        {
            foreach (IgChromeSnapshot snapshot in chrome.Snapshots)
            {
                app.UseStaticFiles(new StaticFileOptions
                {
                    RequestPath = snapshot.AssetsRequestPath,
                    FileProvider = new PhysicalFileProvider(snapshot.AssetsDirectory),
                    OnPrepareResponse = ctx => ctx.Context.Response.Headers.CacheControl = "public, max-age=31536000, immutable",
                });
            }
            return app;
        }
    }
}
