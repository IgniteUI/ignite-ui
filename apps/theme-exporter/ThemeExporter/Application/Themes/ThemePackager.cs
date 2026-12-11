using System;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Text;

namespace Infragistics.ThemeExporter.Application.Themes
{
    /// <summary>What a download holds: the whole theme (CSS, LESS and images), its LESS files, or its CSS.</summary>
    public enum DownloadKind
    {
        Theme,
        Less,
        Css,
    }

    /// <summary>A download, built in memory: nothing is written to disk, so any instance can build any download.</summary>
    public sealed class ThemeDownload
    {
        public byte[] Content { get; init; }
        public string FileName { get; init; }
        public string ContentType { get; init; }
    }

    /// <summary>
    /// The downloads of the MVC 5 app, with the same contents and names: theme.zip (the theme folder), LESS.zip (its LESS
    /// files and modules) and infragistics.theme.css, named infragistics.theme.{theme}.zip, infragistics.LESS.{theme}.zip
    /// and infragistics.theme.{theme}.css. A starter theme's files are the product's; a customized theme's have the
    /// visitor's variables.less and the CSS compiled from it.
    /// </summary>
    public sealed class ThemePackager
    {
        // UTF-8 without a byte order mark, as the MVC 5 app wrote the files (UTF8Encoding.GetBytes never writes one).
        private static readonly UTF8Encoding Utf8 = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false);

        private readonly ProductThemes _themes;

        public ThemePackager(ProductThemes themes)
        {
            _themes = themes;
        }

        /// <summary>A starter theme as the product ships it.</summary>
        public ThemeDownload Starter(string theme, DownloadKind kind)
        {
            string folder = _themes.ThemeFolder(theme);
            return Build(folder, theme, kind, variablesLess: null, css: null);
        }

        /// <summary>A customized theme: <paramref name="theme"/> is its name ("custom" for an uploaded file).</summary>
        public ThemeDownload Custom(string theme, string variablesLess, string css, DownloadKind kind)
        {
            string folder = _themes.ThemeFolder(ProductThemes.SourceTheme(theme));
            return Build(folder, ProductThemes.IsTheme(theme) ? theme : ProductThemes.CustomTheme, kind, variablesLess, css);
        }

        private static ThemeDownload Build(string folder, string name, DownloadKind kind, string variablesLess, string css)
        {
            if (kind == DownloadKind.Css)
            {
                byte[] content = css == null ? File.ReadAllBytes(Path.Combine(folder, "infragistics.theme.css")) : Utf8.GetBytes(css);
                return new ThemeDownload { Content = content, FileName = $"infragistics.theme.{name}.css", ContentType = "text/css" };
            }

            using var output = new MemoryStream();
            using (var zip = new ZipArchive(output, ZipArchiveMode.Create, leaveOpen: true))
            {
                if (kind == DownloadKind.Theme)
                {
                    // The theme folder, as LESS, CSS and images; the visitor's variables and CSS in place of the theme's.
                    foreach (string file in Directory.EnumerateFiles(folder, "*", SearchOption.AllDirectories).OrderBy(f => f, StringComparer.Ordinal))
                    {
                        string entry = Path.GetRelativePath(folder, file).Replace('\\', '/');
                        if (entry == "variables.less" && variablesLess != null)
                            AddText(zip, entry, variablesLess);
                        else if (entry == "infragistics.theme.css" && css != null)
                            AddText(zip, entry, css);
                        else
                            zip.CreateEntryFromFile(file, entry, CompressionLevel.Optimal);
                    }
                }
                else
                {
                    // The LESS files and the modules folder.
                    foreach (string file in ProductThemes.LessFiles)
                    {
                        if (file == "variables.less" && variablesLess != null)
                            AddText(zip, file, variablesLess);
                        else
                            zip.CreateEntryFromFile(Path.Combine(folder, file), file, CompressionLevel.Optimal);
                    }
                    string modules = Path.Combine(folder, "modules");
                    foreach (string file in Directory.EnumerateFiles(modules, "*", SearchOption.AllDirectories).OrderBy(f => f, StringComparer.Ordinal))
                        zip.CreateEntryFromFile(file, "modules/" + Path.GetRelativePath(modules, file).Replace('\\', '/'), CompressionLevel.Optimal);
                }
            }
            string fileName = kind == DownloadKind.Theme ? $"infragistics.theme.{name}.zip" : $"infragistics.LESS.{name}.zip";
            return new ThemeDownload { Content = output.ToArray(), FileName = fileName, ContentType = "application/zip" };
        }

        private static void AddText(ZipArchive zip, string name, string text)
        {
            ZipArchiveEntry entry = zip.CreateEntry(name, CompressionLevel.Optimal);
            using var writer = new StreamWriter(entry.Open(), Utf8);
            writer.Write(text);
        }
    }
}
