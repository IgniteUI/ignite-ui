using System;
using System.Collections.Generic;
using System.IO;
using System.Text;
using System.Threading;
using System.Threading.Tasks;
using Infragistics.ScriptCombiner.Application.Packages;

namespace Infragistics.ScriptCombiner.Tests.Fixtures
{
    /// <summary>
    /// A small synthetic product version, shaped like the real one: a minified infragistics.loader.js with groups and
    /// widgets (internal ones, a child widget with a parent, dependencies), AMD-wrapped modules, locale files, styles,
    /// images, fonts and themes. Trial builds carry the watermark snippet at the end of each module, as the product does.
    ///
    /// Widget indexes in the loader: 0 theme, 1 regional, 2 igUtil, 3 igDataSource, 4 igGrid, 5 igGrid_Paging, 6 igRating.
    /// </summary>
    public static class ProductFixture
    {
        public const int Grid = 4;
        public const int Paging = 5;
        public const int Rating = 6;

        /// <summary>The watermark snippet as the modules have it from 17.2 on (ProductFiles.License2 without its ";").</summary>
        public const string Watermark = "(function(factory){if(typeof define===\"function\"&&define.amd){define(\"watermark\",[\"jquery\"],factory)}else{factory(jQuery)}})(function($){$(document).ready(function(){var wm=$(\"#__ig_wm__\").length>0?$(\"#__ig_wm__\"):$(\"<div id='__ig_wm__'></div>\").appendTo(document.body);wm.css({position:\"fixed\",bottom:0,right:0,zIndex:1e3}).addClass(\"ui-igtrialwatermark\")})});";

        public static readonly string[] Locales = { "en", "ja", "de" };

        public static string Loader(string version)
        {
            return "/*!@license Infragistics.Web.Loader " + version + "\n*\n* Copyright (c) 2011-2026 Infragistics Inc.\n*\n*/\n" +
                "\"use strict\";(function($){$.ig=$.ig||{};$.ig.loaderClass=$.ig.loaderClass||{};" +
                "$.ig.loaderClass.locale={frameworkGroup:\"Framework\",gridGroup:\"Grid\",miscGroup:\"Miscellaneous\"};" +
                "$.ig.loaderClass.locale.descriptions={gridDescription:\"Grid.\"};" +
                "$.ig.dependencies=[" +
                "{widget:\"theme\",scripts:[],internal:true,css:[\"$path$/themes/$theme$/infragistics.theme.css\"],description:$.ig.loaderClass.locale.descriptions.themeDescription}," +
                "{widget:\"regional\",scripts:[],css:[],internal:true,regional:[\"$localePath$/regional/infragistics.ui.regional-$regional$.js\"],description:$.ig.loaderClass.locale.descriptions.regionalDescription}," +
                "{widget:\"igUtil\",priority:true,scripts:[\"$path$/modules/infragistics.util.js\"],locale:[\"$localePath$/infragistics.util-$locale$.js\"],group:$.ig.loaderClass.locale.frameworkGroup,css:[]}," +
                "{widget:\"igDataSource\",dependency:[{name:\"igUtil\"}],scripts:[\"$path$/modules/infragistics.datasource.js\"],group:$.ig.loaderClass.locale.frameworkGroup}," +
                "{widget:\"igGrid\",dependency:[{name:\"igUtil\"},{name:\"regional\"},{name:\"igDataSource\"}],scripts:[\"$path$/modules/infragistics.ui.grid.framework.js\"],locale:[\"$localePath$/infragistics.ui.grid-$locale$.js\"],group:$.ig.loaderClass.locale.gridGroup,css:[\"$path$/structure/modules/infragistics.ui.grid.css\"],description:$.ig.loaderClass.locale.descriptions.gridDescription}," +
                "{widget:\"Paging\",parentWidget:\"igGrid,igHierarchicalGrid\",dependency:[{name:\"igGrid\"}],scripts:[\"$path$/modules/infragistics.ui.grid.paging.js\"],group:$.ig.loaderClass.locale.gridGroup,css:[\"$path$/structure/modules/infragistics.ui.grid.paging.css\"]}," +
                "{widget:\"igRating\",dependency:[{name:\"igUtil\"}],scripts:[\"$path$/modules/infragistics.ui.rating.js\"],group:$.ig.loaderClass.locale.miscGroup,css:[\"$path$/structure/modules/infragistics.ui.rating.css\"]}" +
                "];$.ig.loader=function(){}})(jQuery);";
        }

        /// <summary>A minified module as the product ships it: license header, AMD wrapper, the watermark in trial builds.</summary>
        public static string Module(string marker, string version, bool trial)
        {
            string module = "/*!@license\n* Infragistics.Web.ClientUI " + marker + " " + version + "\n*\n*/\n" +
                "(function(factory){if(typeof define===\"function\"&&define.amd){define([\"jquery\",\"jquery-ui\"],factory)}else{return factory(jQuery)}})" +
                "(function($){$.ig=$.ig||{};$.ig[\"" + marker + "\"]=\"" + version + "\";return $});";
            return trial ? module + Watermark : module;
        }

        /// <summary>The marker a module or locale file defines, to find it in a combined file.</summary>
        public static string Marker(string marker) => "$.ig[\"" + marker + "\"]";

        /// <summary>Writes one language of a version, laid out as the npm package's language folder (js/, css/).</summary>
        public static void Write(string directory, string version, bool trial)
        {
            foreach ((string path, string content) in Files(version, trial))
            {
                string full = Path.Combine(directory, path.Replace('/', Path.DirectorySeparatorChar));
                Directory.CreateDirectory(Path.GetDirectoryName(full));
                File.WriteAllText(full, content, new UTF8Encoding(true));
            }
        }

        /// <summary>The files of one language of a version, relative to the language folder.</summary>
        public static IEnumerable<(string Path, string Content)> Files(string version, bool trial)
        {
            yield return ("js/infragistics.loader.js", Loader(version));
            yield return ("js/modules/infragistics.util.js", Module("util", version, trial));
            yield return ("js/modules/infragistics.datasource.js", Module("datasource", version, trial));
            yield return ("js/modules/infragistics.ui.grid.framework.js", Module("grid", version, trial));
            yield return ("js/modules/infragistics.ui.grid.paging.js", Module("paging", version, trial));
            yield return ("js/modules/infragistics.ui.rating.js", Module("rating", version, trial));
            foreach (string locale in Locales)
            {
                yield return ($"js/modules/i18n/infragistics.util-{locale}.js", Module("util-" + locale, version, false));
                yield return ($"js/modules/i18n/infragistics.ui.grid-{locale}.js", Module("grid-" + locale, version, false));
                yield return ($"js/modules/i18n/regional/infragistics.ui.regional-{locale}.js", Module("regional-" + locale, version, false));
            }
            yield return ("css/structure/modules/infragistics.ui.grid.css", "/* grid */\n.ui-iggrid {\n  background: url(../images/grid.png);\n}\n");
            yield return ("css/structure/modules/infragistics.ui.grid.paging.css", ".ui-iggrid-paging { color : red; }\n");
            yield return ("css/structure/modules/infragistics.ui.rating.css", ".ui-igrating { color: blue; }\n");
            yield return ("css/structure/images/grid.png", "png");
            yield return ("css/structure/fonts/icons.woff", "woff");
            foreach (string theme in new[] { "infragistics", "metro", "bootstrap4/default" })
                yield return ($"css/themes/{theme}/infragistics.theme.css", "/* " + theme + " */");
        }
    }

    /// <summary>A feed of synthetic product versions, in memory: lists the given versions and writes the fixture.</summary>
    public sealed class FixtureFeed : IProductFeed
    {
        private readonly List<string> _versions;

        public FixtureFeed(ProductFlavor flavor, params string[] versions)
        {
            Flavor = flavor;
            _versions = new List<string>(versions);
        }

        public ProductFlavor Flavor { get; }
        public bool IsConfigured { get; set; } = true;

        /// <summary>Versions whose extraction fails.</summary>
        public HashSet<string> Broken { get; } = new HashSet<string>();

        /// <summary>When set, listing fails.</summary>
        public bool ListingFails { get; set; }

        /// <summary>Every extraction, in order: "flavor version language". Feeds can share one list.</summary>
        public List<string> Extracted { get; init; } = new List<string>();

        public void SetVersions(params string[] versions)
        {
            lock (_versions)
            {
                _versions.Clear();
                _versions.AddRange(versions);
            }
        }

        public Task<IReadOnlyList<FeedRelease>> GetReleasesAsync(string language, CancellationToken cancellationToken)
        {
            if (ListingFails)
                throw new InvalidOperationException("The feed is down.");
            var releases = new List<FeedRelease>();
            lock (_versions)
            {
                foreach (string text in _versions)
                {
                    ProductVersion version = ProductVersion.TryParse(text);
                    if (version != null)
                        releases.Add(new FeedRelease { Version = version, Location = new Uri("https://feed.test/" + text) });
                }
            }
            return Task.FromResult<IReadOnlyList<FeedRelease>>(releases);
        }

        public Task ExtractAsync(FeedRelease release, string language, string targetDirectory, CancellationToken cancellationToken)
        {
            lock (Extracted)
                Extracted.Add($"{Flavor} {release.Version} {language}");
            if (Broken.Contains(release.Version.Text))
                throw new InvalidDataException("A broken package.");
            ProductFixture.Write(targetDirectory, release.Version.Text, Flavor == ProductFlavor.Trial);
            return Task.CompletedTask;
        }
    }
}
