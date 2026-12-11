using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application.Products;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace Infragistics.ScriptCombiner.Application.Combining
{
    /// <summary>A request for a custom build. The flavor is the server's decision, not the page's.</summary>
    public sealed class BuildRequest
    {
        public ProductFlavor Flavor { get; init; }

        /// <summary>The language of the deployment: which client files (en/, ja/) the download is made of.</summary>
        public string Language { get; init; }

        public string Version { get; init; }
        public Selection Selection { get; init; }
    }

    /// <summary>A built download, in the download cache.</summary>
    public sealed class BuiltDownload
    {
        public string Path { get; init; }
        public string FileName { get; init; }
    }

    /// <summary>The script and style sheet list the page shows for a selection, with the loader's placeholders.</summary>
    public sealed class FileList
    {
        [System.Text.Json.Serialization.JsonPropertyName("Scripts")]
        public IReadOnlyList<string> Scripts { get; init; }

        [System.Text.Json.Serialization.JsonPropertyName("Css")]
        public IReadOnlyList<string> Css { get; init; }
    }

    /// <summary>
    /// Builds custom downloads from the offered product versions, as the MVC 5 app did:
    ///
    /// - infragistics.js: the locale files, then the scripts of the chosen widgets and of the widgets they depend on (two
    ///   levels deep), in dependency order with infragistics.util.js first, each without its AMD wrapper, all inside one
    ///   UMD wrapper that needs jquery and jquery-ui;
    /// - css/structure/infragistics.css: their style sheets, joined and made smaller, with css/structure/images and fonts;
    /// - css/themes/{theme}: the chosen theme's folder.
    ///
    /// A download is kept for ScriptCombiner:DownloadCacheExpiration, keyed by flavor, language, version, theme, locale and
    /// widgets, and built once even when the same selection is asked for at the same time. Every file comes from an
    /// offered version's folder through <see cref="SafePath"/>: nothing a request sends becomes part of a path.
    /// </summary>
    public sealed class CustomBuildService
    {
        private static readonly Regex FileNameUnsafe = new Regex(@"[^0-9A-Za-z.\-]", RegexOptions.CultureInvariant);

        private readonly ProductPackageStore _store;
        private readonly string _downloads;
        private readonly TimeSpan _expiration;
        private readonly Descriptions _descriptions;
        private readonly IMemoryCache _cache;
        private readonly ILogger<CustomBuildService> _logger;
        private readonly ConcurrentDictionary<string, SemaphoreSlim> _locks = new();
        private DateTime _lastCleanup = DateTime.MinValue;

        public CustomBuildService(ProductPackageStore store, CachePaths paths, IOptions<ScriptCombinerOptions> options, IWebHostEnvironment environment,
            IMemoryCache cache, ILogger<CustomBuildService> logger)
        {
            _store = store;
            _downloads = Path.Combine(paths.Root, "downloads");
            _expiration = options.Value.DownloadCacheExpiration;
            _descriptions = LoaderParser.LoadDescriptions(environment.ContentRootPath);
            _cache = cache;
            _logger = logger;
        }

        /// <summary>The catalog of an offered version, with descriptions in the deployment's language; null when not offered.</summary>
        public Catalog GetCatalog(ProductFlavor flavor, string language, string version)
        {
            string directory = _store.GetPackageDirectory(flavor, language, version);
            if (directory == null)
                return null;
            return _cache.GetOrCreate("catalog:" + directory, entry =>
            {
                entry.SlidingExpiration = TimeSpan.FromHours(6);
                return LoaderParser.Parse(ProductFiles.ReadText(Path.Combine(directory, "js", "infragistics.loader.js")), _descriptions, language);
            });
        }

        /// <summary>The page's list of files for a selection; null when the version is not offered.</summary>
        public FileList GetFileList(ProductFlavor flavor, string language, string version, Selection selection)
        {
            Catalog catalog = GetCatalog(flavor, language, version);
            if (catalog == null)
                return null;
            string locale = Choices.Locale(selection.Locale, language);
            string theme = Choices.Theme(selection.Theme);
            var scripts = new List<string>();
            var css = new List<string>();
            foreach (Widget widget in OrderedSelection(catalog, selection))
            {
                if (locale != "en" && widget.Locale != null)
                    scripts.AddRange(widget.Locale.Where(s => !scripts.Contains(s)));
                if (widget.Scripts != null)
                    scripts.AddRange(widget.Scripts.Where(s => !scripts.Contains(s)));
                if (widget.Css != null)
                    css.AddRange(widget.Css.Where(s => !css.Contains(s)));
            }
            string themeFolder = Choices.ThemeFolder(theme);
            if (css.Count > 0 && themeFolder != null)
                css.Insert(0, "$path$/themes/" + themeFolder + "/infragistics.theme.css");
            return new FileList { Scripts = scripts, Css = css };
        }

        /// <summary>Builds (or finds in the cache) the download for a request; null when the version is not offered.</summary>
        public async Task<BuiltDownload> BuildAsync(BuildRequest request, CancellationToken cancellationToken)
        {
            string directory = _store.GetPackageDirectory(request.Flavor, request.Language, request.Version);
            Catalog catalog = directory == null ? null : GetCatalog(request.Flavor, request.Language, request.Version);
            if (catalog == null)
                return null;

            string locale = Choices.Locale(request.Selection.Locale, request.Language);
            string theme = Choices.Theme(request.Selection.Theme);
            List<Widget> widgets = OrderedSelection(catalog, request.Selection);
            string fileName = "igniteui." + FileNameUnsafe.Replace(catalog.LoaderVersion ?? request.Version, "") + ".custom.zip";

            string key = Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(string.Join("|", request.Flavor, request.Language,
                request.Version, theme, locale, string.Join(",", widgets.Select(w => w.Index).OrderBy(i => i))))));
            string folder = Path.Combine(_downloads, key);
            string path = Path.Combine(folder, fileName);

            CleanUpExpired();
            if (IsFresh(path))
                return new BuiltDownload { Path = path, FileName = fileName };

            SemaphoreSlim gate = _locks.GetOrAdd(key, _ => new SemaphoreSlim(1, 1));
            await gate.WaitAsync(cancellationToken);
            try
            {
                if (IsFresh(path))
                    return new BuiltDownload { Path = path, FileName = fileName };
                Directory.CreateDirectory(folder);
                string temporary = path + ".tmp-" + Guid.NewGuid().ToString("N");
                try
                {
                    await using (FileStream file = File.Create(temporary))
                    using (var zip = new ZipArchive(file, ZipArchiveMode.Create))
                        WriteZip(zip, directory, widgets, theme, locale);
                    File.Move(temporary, path, overwrite: true);
                }
                finally
                {
                    File.Delete(temporary);
                }
                _logger.LogInformation("Built {FileName} ({Flavor}, {Language}, {Count} widgets).", fileName, request.Flavor, request.Language, widgets.Count);
                return new BuiltDownload { Path = path, FileName = fileName };
            }
            finally
            {
                gate.Release();
            }
        }

        // The checked widgets with their parents and dependencies, in dependency order (the MVC 5 app's
        // AddUserDependencies and BuildOrderedWidgets).
        internal static List<Widget> OrderedSelection(Catalog catalog, Selection selection)
        {
            var chosen = new Dictionary<string, Widget>(StringComparer.Ordinal);
            foreach (int index in selection.WidgetIndexes)
            {
                if (catalog.ByIndex.TryGetValue(index, out Widget widget) && widget.Name != null)
                    chosen.TryAdd(widget.Name, widget);
            }

            SortedDictionary<string, Widget> top = catalog.Widgets;
            var parents = chosen.Values.Select(w => w.Parent)
                .Where(p => p != null && !chosen.ContainsKey(p) && top.ContainsKey(p)).Distinct().ToList();
            foreach (string parent in parents)
                chosen.Add(parent, top[parent]);

            var level1 = new Dictionary<string, Widget>(StringComparer.Ordinal);
            foreach (Widget widget in chosen.Values)
            {
                foreach (string dependency in widget.Dependencies ?? Enumerable.Empty<string>())
                {
                    if (!chosen.ContainsKey(dependency) && !level1.ContainsKey(dependency) && top.ContainsKey(dependency))
                        level1.Add(dependency, top[dependency]);
                }
            }
            foreach (KeyValuePair<string, Widget> pair in level1)
                chosen.Add(pair.Key, pair.Value);

            // Second level, for chains such as igFunnelChart → igSimpleDataChart → igDataSource.
            var level2 = new Dictionary<string, Widget>(StringComparer.Ordinal);
            foreach (Widget widget in level1.Values)
            {
                foreach (string dependency in widget.Dependencies ?? Enumerable.Empty<string>())
                {
                    if (!chosen.ContainsKey(dependency) && !level2.ContainsKey(dependency) && top.ContainsKey(dependency))
                        level2.Add(dependency, top[dependency]);
                }
            }
            foreach (KeyValuePair<string, Widget> pair in level2)
                chosen.Add(pair.Key, pair.Value);

            var ordered = new List<Widget>();
            var added = new HashSet<string>(StringComparer.Ordinal);
            foreach (Widget widget in chosen.Values)
                AddOrdered(chosen, ordered, added, widget);
            return ordered;
        }

        private static void AddOrdered(Dictionary<string, Widget> chosen, List<Widget> ordered, HashSet<string> added, Widget widget)
        {
            if (widget?.Name == null || added.Contains(widget.Name))
                return;
            foreach (string dependency in widget.Dependencies ?? Enumerable.Empty<string>())
            {
                if (!added.Contains(dependency) && chosen.TryGetValue(dependency, out Widget required))
                    AddOrdered(chosen, ordered, added, required);
            }
            added.Add(widget.Name);
            ordered.Add(widget);
        }

        private static void WriteZip(ZipArchive zip, string directory, List<Widget> widgets, string theme, string locale)
        {
            var scripts = new List<string>();
            var locales = new List<string>();
            var styles = new List<string>();
            bool util = false;
            foreach (Widget widget in widgets)
            {
                foreach (string script in widget.Scripts ?? Enumerable.Empty<string>())
                {
                    if (scripts.Contains(script))
                        continue;
                    // infragistics.util.js first: some widgets depend on it without saying so.
                    if (!util && script == "$path$/modules/infragistics.util.js")
                    {
                        util = true;
                        scripts.Insert(0, script);
                    }
                    else
                    {
                        scripts.Add(script);
                    }
                }
                locales.AddRange((widget.Locale ?? Enumerable.Empty<string>()).Where(l => !locales.Contains(l)));
                styles.AddRange((widget.Css ?? Enumerable.Empty<string>()).Where(c => !styles.Contains(c)));
            }

            var js = new StringBuilder();
            foreach (string file in locales)
                js.Append(ProductFiles.ReadModule(Resolve(directory, file.Replace("$localePath$", "js/modules/i18n").Replace("$locale$", locale).Replace("$regional$", locale))));
            foreach (string file in scripts)
                js.Append(ProductFiles.ReadModule(Resolve(directory, file.Replace("$path$", "js"))));
            if (scripts.Count > 0 && js.Length > 0)
            {
                js.Insert(0, "(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\",\"jquery-ui\"],factory)}else{factory(jQuery)}})(function($){");
                js.Append("});");
            }
            AddText(zip, "infragistics.js", js.ToString());

            var css = new StringBuilder();
            foreach (string file in styles)
                css.Append(ProductFiles.ReadText(Resolve(directory, file.Replace("$path$", "css"))));
            AddText(zip, "css/structure/infragistics.css", ProductFiles.CleanCss(css.ToString()));

            AddFolder(zip, directory, "css/structure/images", "css/structure/images");
            AddFolder(zip, directory, "css/structure/fonts", "css/structure/fonts");
            string themeFolder = Choices.ThemeFolder(theme);
            if (themeFolder != null)
                AddFolder(zip, directory, "css/themes/" + themeFolder, "css/themes/" + themeFolder);
        }

        // A loader path inside the version's folder; null (read as "") when it would leave it.
        private static string Resolve(string directory, string relative)
        {
            return SafePath.Combine(directory, relative);
        }

        private static void AddText(ZipArchive zip, string name, string text)
        {
            ZipArchiveEntry entry = zip.CreateEntry(name, CompressionLevel.Optimal);
            using var writer = new StreamWriter(entry.Open(), ProductFiles.Utf8WithBom);
            writer.Write(text);
        }

        private static void AddFolder(ZipArchive zip, string directory, string relative, string entryPrefix)
        {
            string source = SafePath.Combine(directory, relative);
            if (source == null || !Directory.Exists(source))
                return;
            foreach (string file in Directory.EnumerateFiles(source, "*", SearchOption.AllDirectories).OrderBy(f => f, StringComparer.Ordinal))
            {
                string name = entryPrefix + "/" + Path.GetRelativePath(source, file).Replace('\\', '/');
                zip.CreateEntryFromFile(file, name, CompressionLevel.Optimal);
            }
        }

        private bool IsFresh(string path)
        {
            return File.Exists(path) && DateTime.UtcNow - File.GetLastWriteTimeUtc(path) < _expiration;
        }

        // Deletes expired downloads, at most every ten minutes.
        private void CleanUpExpired()
        {
            if (DateTime.UtcNow - _lastCleanup < TimeSpan.FromMinutes(10) || !Directory.Exists(_downloads))
                return;
            _lastCleanup = DateTime.UtcNow;
            foreach (string folder in Directory.GetDirectories(_downloads))
            {
                try
                {
                    if (Directory.EnumerateFiles(folder).All(f => DateTime.UtcNow - File.GetLastWriteTimeUtc(f) > _expiration))
                        Directory.Delete(folder, recursive: true);
                }
                catch (IOException e)
                {
                    _logger.LogDebug(e, "Could not delete the expired download folder {Folder}.", folder);
                }
            }
        }
    }
}
