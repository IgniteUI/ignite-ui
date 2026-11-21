using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using Microsoft.AspNetCore.Hosting;
using Microsoft.Extensions.Options;

namespace Infragistics.ThemeExporter.Application.Themes
{
    /// <summary>
    /// The product's files: the npm package @infragistics/ignite-ui-full (ThemeExporter:ProductFiles). Its en/ and ja/
    /// folders are the client files of each language; the Bootstrap 3 themes, the same in both, are read from en/.
    /// </summary>
    public sealed class ProductThemes
    {
        /// <summary>The Bootstrap 3 themes, in the order of the start page. A theme name is only ever one of these.</summary>
        public static readonly IReadOnlyList<string> Names = new[] { "default", "superhero", "flatly", "yeti" };

        public const string DefaultTheme = "default";

        /// <summary>The theme the variables of an uploaded file are compiled with.</summary>
        public const string CustomTheme = "custom";

        // The LESS files of a theme's download, besides its modules folder: what the MVC 5 app put in LESS.zip.
        internal static readonly string[] LessFiles = { "framework.less", "ignite-ui-variables.less", "infragistics.theme.less", "mixins.less", "variables.less" };

        public ProductThemes(IOptions<ThemeExporterOptions> options, IWebHostEnvironment environment)
        {
            Root = Path.GetFullPath(Path.Combine(environment.ContentRootPath, options.Value.ProductFiles ?? ""));
        }

        /// <summary>The package folder.</summary>
        public string Root { get; }

        /// <summary>True when the package is there (npm ci).</summary>
        public bool Exists => Directory.Exists(Path.Combine(Root, "en", "css", "themes", "bootstrap3"));

        /// <summary>The client files of a language: en/ or ja/.</summary>
        public string ClientFiles(string language)
        {
            return Path.Combine(Root, language == "ja" ? "ja" : "en");
        }

        /// <summary>True for one of the four theme names.</summary>
        public static bool IsTheme(string name)
        {
            return name != null && Names.Contains(name, StringComparer.Ordinal);
        }

        /// <summary>The product theme a visitor's theme name compiles with: the theme itself, or default for "custom" and anything else.</summary>
        public static string SourceTheme(string name)
        {
            return IsTheme(name) ? name : DefaultTheme;
        }

        /// <summary>The folder of a theme: en/css/themes/bootstrap3/{theme}.</summary>
        public string ThemeFolder(string theme)
        {
            if (!IsTheme(theme))
                throw new ArgumentException($"'{theme}' is not a theme.", nameof(theme));
            return Path.Combine(Root, "en", "css", "themes", "bootstrap3", theme);
        }

        /// <summary>A theme's own variables.less.</summary>
        public string ReadVariables(string theme)
        {
            return File.ReadAllText(Path.Combine(ThemeFolder(theme), "variables.less"));
        }

        /// <summary>A theme's shipped infragistics.theme.css.</summary>
        public string ReadShippedCss(string theme)
        {
            return File.ReadAllText(Path.Combine(ThemeFolder(theme), "infragistics.theme.css"));
        }
    }
}
