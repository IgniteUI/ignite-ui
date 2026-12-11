using Microsoft.Extensions.FileProviders;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// /lib: the third-party libraries the samples load, from the repository's node_modules, instead of copies in the tree
/// or CDNs. /lib/jquery and /lib/jquery-ui serve the viewer's jQuery line (<see cref="HostSettings"/>). /lib/jquery-ui
/// is the package's dist folder over the package itself: jquery-ui.js and every theme's jquery-ui.css from dist, and the
/// structure-only style sheets (themes/base/base.css, datepicker.css, …) that only the package has.
/// </summary>
public static class LibraryFiles
{
    public static void MapLibraryFiles(this IApplicationBuilder app, ProductSources sources, ILogger logger)
    {
        app.Map("/lib", lib =>
        {
            Serve(lib, "/jsrender", [Path.Combine(sources.NodeModules, "jsrender")], StaticFiles.NoCache, logger);
            foreach (var (name, line) in HostSettings.JQueryLines)
            {
                string jqueryUi = Path.Combine(sources.NodeModules, line.JQueryUi);
                lib.UseWhen(context => HostSettings.Get(context).JQuery == name, branch =>
                {
                    Serve(branch, "/jquery", [Path.Combine(sources.NodeModules, line.JQuery)], StaticFiles.NoStore, logger);
                    Serve(branch, "/jquery-ui", [Path.Combine(jqueryUi, "dist"), jqueryUi], StaticFiles.NoStore, logger);
                });
            }
        });
    }

    private static void Serve(IApplicationBuilder app, string requestPath, string[] folders, Func<string, IFileProvider, StaticFileOptions> options, ILogger logger)
    {
        if (!folders.All(Directory.Exists))
        {
            logger.LogWarning("Not serving /lib{RequestPath}: {Folder} does not exist. Run `npm ci` at the root of the repository.", requestPath, folders.First(f => !Directory.Exists(f)));
            return;
        }
        app.UseStaticFiles(options(requestPath, new LayeredFileProvider(folders)));
    }
}
