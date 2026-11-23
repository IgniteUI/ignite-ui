using System.Text;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.Extensions.FileProviders;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// /ig/js and /ig/css: the product from its sources (<see cref="ProductSources"/>), plus the files only the build
/// makes, generated so that each module still loads as its own file and stays debuggable:
/// <list type="bullet">
/// <item>the combined scripts (infragistics.core.js, infragistics.lob.js, …) and locale bundles (i18n/infragistics-ja.js)
/// as a script that writes a script tag per module, in the build's order;</item>
/// <item>structure/infragistics.css as an @import per module style sheet.</item>
/// </list>
/// The modules are served as the build's debug folder has them, without the locale text the en and ja outputs merge
/// into each module, so the loader is too: it loads the locale files itself. With the locale set to ja, the loader
/// defaults to Japanese and its regional settings, as the ja output does (two lines changed in place, so the line
/// numbers stay those of the source). With another theme picked, the default theme's URL redirects to it.
/// Everything is read from disk per request, with <c>Cache-Control: no-cache</c>, so an edit shows on the next refresh.
/// </summary>
public static partial class ProductFiles
{
    /// <summary>Where the product is served.</summary>
    private const string Root = "/ig";

    /// <summary>The theme the pages link, under <see cref="Root"/>.</summary>
    private const string DefaultTheme = "/css/themes/infragistics/infragistics.theme.css";

    public static void MapProductFiles(this IApplicationBuilder app, ProductSources sources, BundleManifest bundles)
    {
        app.Map(Root, ig =>
        {
            ig.Use((context, next) => ServeGenerated(context, next, sources, bundles));
            ig.UseStaticFiles(StaticFiles.NoCache("/js", sources.Scripts));
            ig.UseStaticFiles(StaticFiles.NoCache("/css", sources.Styles));
        });
    }

    private static async Task ServeGenerated(HttpContext context, RequestDelegate next, ProductSources sources, BundleManifest bundles)
    {
        string path = context.Request.Path.Value ?? "";
        var settings = HostSettings.Get(context);
        string locale = settings.Locale;
        string? body = null;
        string type = "text/javascript; charset=utf-8";

        if (settings.Theme != HostSettings.Default.Theme && path.Equals(DefaultTheme, StringComparison.OrdinalIgnoreCase))
        {
            // The picked theme for the one the pages (and the loader) link. A redirect rather than the file under this
            // URL: the themes' style sheets point to their images by relative URLs.
            context.Response.Headers.CacheControl = "no-store";
            // Settings.Theme is one of HostSettings.Themes, and the path starts with the constant root rather than the
            // request's PathBase, so the redirect stays on this host.
            context.Response.Redirect($"{Root}/css/themes/{settings.Theme}/infragistics.theme.css");
            return;
        }
        if (path.Equals("/js/infragistics.loader.js", StringComparison.OrdinalIgnoreCase))
        {
            // English: the file as it is.
            body = locale == HostSettings.Default.Locale ? null : Loader(sources, locale);
        }
        else if (path.Equals("/css/structure/infragistics.css", StringComparison.OrdinalIgnoreCase))
        {
            body = StructureStyles(sources);
            type = "text/css; charset=utf-8";
        }
        else if (LocaleBundle().Match(path) is { Success: true } localeMatch)
        {
            body = WriteScripts(path, LocaleFiles(sources, localeMatch.Groups[1].Value));
        }
        // Before the files on disk: the xplatform package carries old combined copies (Debug/js/infragistics.core.js, …)
        // that the build never uses.
        else if (path.StartsWith("/js/", StringComparison.OrdinalIgnoreCase) && path.EndsWith(".js", StringComparison.OrdinalIgnoreCase) && !path[4..].Contains('/'))
        {
            body = Bundle(path, path[4..], locale, sources, bundles);
        }

        if (body is null)
        {
            await next(context);
            return;
        }
        context.Response.ContentType = type;
        context.Response.Headers.CacheControl = "no-store";
        await context.Response.WriteAsync(body);
    }

    private static string? Loader(ProductSources sources, string locale)
    {
        IFileInfo file = sources.Scripts.GetFileInfo("infragistics.loader.js");
        if (!file.Exists)
        {
            return null;
        }
        using var reader = new StreamReader(file.CreateReadStream());
        string source = reader.ReadToEnd();
        string patched = LoaderLocale().Replace(source, $"$1 || \"{locale}\",", 1);
        patched = LoaderRegional().Replace(patched, $"$1 || \"{locale}\",", 1);
        if (patched == source)
        {
            patched += $"\nconsole.warn(\"The dev samples host could not set the loader's default locale to {locale}: infragistics.loader.js has changed.\");\n";
        }
        return patched;
    }

    private static string StructureStyles(ProductSources sources)
    {
        // The build combines structure/modules/*.css into structure/infragistics.css; the release build leaves out licensing.css.
        var imports = new StringBuilder("/* structure/infragistics.css: the module style sheets, served from the sources by the dev samples host. */\n");
        foreach (IFileInfo file in sources.Styles.GetDirectoryContents("structure/modules")
            .Where(f => !f.IsDirectory && f.Name.EndsWith(".css", StringComparison.OrdinalIgnoreCase) && !f.Name.Equals("licensing.css", StringComparison.OrdinalIgnoreCase)))
        {
            imports.Append("@import url(\"modules/").Append(file.Name).Append("\");\n");
        }
        return imports.ToString();
    }

    /// <summary>js/modules/i18n/*-&lt;locale&gt;.js across the sources, the files i18n/infragistics-&lt;locale&gt;.js combines.</summary>
    private static List<string> LocaleFiles(ProductSources sources, string locale) =>
        sources.Scripts.GetDirectoryContents("modules/i18n")
            .Where(f => !f.IsDirectory && f.Name.EndsWith($"-{locale}.js", StringComparison.Ordinal))
            .Select(f => $"modules/i18n/{f.Name}")
            .ToList();

    private static string? Bundle(string path, string name, string locale, ProductSources sources, BundleManifest bundles)
    {
        IReadOnlyList<string>? files;
        try
        {
            files = bundles.Get(locale, name);
        }
        catch (Exception error) when (error is InvalidOperationException or System.ComponentModel.Win32Exception)
        {
            return $"throw new Error({JsonSerializer.Serialize($"The dev samples host could not list the modules of {name}: {error.Message}")});\n";
        }
        if (files is null)
        {
            return null;
        }
        // infragistics.core.js starts with the locale bundle: list its files instead of nesting another writer.
        var flat = files.SelectMany(file => LocaleBundle().Match("/js/" + file) is { Success: true } match
            ? LocaleFiles(sources, match.Groups[1].Value)
            : [file]);
        return WriteScripts(path, flat);
    }

    private static string WriteScripts(string path, IEnumerable<string> files)
    {
        string root = Root + "/js/";
        string[] urls = files.Select(file => root + file).ToArray();
        string name = path[4..];
        return $$"""
            // {{name}}: the {{urls.Length}} files the build combines into it (packages/igniteui/build/bundles.mjs), served
            // from the sources by the dev samples host, each as its own script so it can be debugged and edited.
            (function () {
                var files = {{JsonSerializer.Serialize(urls)}};
                if (document.readyState !== "loading") {
                    throw new Error("The dev samples host writes the files of {{name}} with document.write, which needs a <script src> in the page's markup.");
                }
                for (var i = 0; i < files.length; i++) {
                    document.write('<script src="' + files[i] + '"><\/script>');
                }
            })();

            """;
    }

    // In the loader's _init: `locale = options.locale,` and `regional = options.regional,`.
    [GeneratedRegex(@"(\blocale = options\.locale),")]
    private static partial Regex LoaderLocale();

    [GeneratedRegex(@"(\bregional = options\.regional),")]
    private static partial Regex LoaderRegional();

    [GeneratedRegex(@"^/js/i18n/infragistics-([A-Za-z]{2}(?:-[A-Za-z]{2,4})?)\.js$")]
    private static partial Regex LocaleBundle();
}
