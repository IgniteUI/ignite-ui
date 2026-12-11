using System;
using System.IO;
using System.Text;
using Microsoft.AspNetCore.Builder;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.FileProviders;

namespace Infragistics.IgniteUI.IgChrome
{
    /// <summary>
    /// Local runs of the script combiner and the theme exporter: the page's scripts and styles straight from the samples
    /// browser's files in this repository, instead of a deployed samples browser (the app's SamplesBrowserRoot setting).
    /// Served under /_samples-browser: js/all.js and css/all.css, joined as the samples browser joins them, and images/,
    /// which the styles reference. An app enables it with a setting in its appsettings.Development.json; a deployment
    /// does not.
    /// </summary>
    public static class SamplesBrowserAssets
    {
        public const string RequestPath = "/_samples-browser";

        // The files of the samples browser's /js/all.js and /css/all.css, in order. Keep them in step with
        // FileSystemBase.CombinedJsFiles and CombinedCssFiles in apps/samples-browser.
        public static readonly string[] Scripts =
        {
            "modernizr.min.js", "jquery.min.js", "jquery-ui.min.js", "prettify.js", "apiviewer.js", "sb.js", "jquery.history.js",
        };

        public static readonly string[] Styles = { "prettify.css", "apiviewer.css", "sb-responsive.css", "sb-sample.css" };

        /// <summary>Serves the assets from <paramref name="folder"/>, the samples browser's app folder.</summary>
        public static void MapSamplesBrowserAssets(this WebApplication app, string folder)
        {
            if (!Directory.Exists(Path.Combine(folder, "js")) || !Directory.Exists(Path.Combine(folder, "css")))
                throw new InvalidOperationException($"The samples browser's assets are configured at '{folder}', which is not the samples browser's app folder (no js/ and css/).");

            string images = Path.Combine(folder, "images");
            if (Directory.Exists(images))
                app.UseStaticFiles(new StaticFileOptions { FileProvider = new PhysicalFileProvider(images), RequestPath = RequestPath + "/images" });

            app.MapGet(RequestPath + "/js/all.js", () => Results.Text(Join(Path.Combine(folder, "js"), Scripts), "application/javascript", Encoding.UTF8));
            app.MapGet(RequestPath + "/css/all.css", () => Results.Text(Join(Path.Combine(folder, "css"), Styles), "text/css", Encoding.UTF8));
        }

        // As the samples browser's ResourceCombiner: each file followed by a new line, missing files skipped.
        private static string Join(string directory, string[] files)
        {
            var joined = new StringBuilder();
            foreach (string file in files)
            {
                string path = Path.Combine(directory, file);
                if (File.Exists(path))
                    joined.AppendLine(File.ReadAllText(path));
            }
            return joined.ToString();
        }
    }
}
