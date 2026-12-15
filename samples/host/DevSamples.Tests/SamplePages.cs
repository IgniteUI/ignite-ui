using System.Net;
using System.Text;
using System.Text.RegularExpressions;

namespace IgniteUI.DevSamples.Tests;

/// <summary>What the sample pages load, read the way a browser sees them: commented-out markup does not count.</summary>
internal static partial class SamplePages
{
    public sealed record Reference(string Page, string Url);

    /// <summary>The pages under samples/, as URLs of the host (/samples/grid/paging/basic.html).</summary>
    public static IEnumerable<(string Url, string Markup)> Pages(string samplesRoot)
    {
        foreach (string file in Directory.EnumerateFiles(samplesRoot, "*.html", SearchOption.AllDirectories))
        {
            string relative = Path.GetRelativePath(samplesRoot, file).Replace('\\', '/');
            if (relative.StartsWith("host/", StringComparison.OrdinalIgnoreCase))
            {
                continue;
            }
            string url = "/samples/" + string.Join('/', relative.Split('/').Select(Uri.EscapeDataString));
            yield return (url, Comment().Replace(Encoding.UTF8.GetString(File.ReadAllBytes(file)), ""));
        }
    }

    /// <summary>
    /// Everything the pages load from the host: the src and href of their scripts, style sheets, images and frames,
    /// resolved against the page, and the loader's scriptPath and cssPath.
    /// </summary>
    public static List<Reference> LocalReferences(string samplesRoot)
    {
        var references = new List<Reference>();
        var host = new Uri("http://host/");
        foreach (var (page, markup) in Pages(samplesRoot))
        {
            var pageUri = new Uri(host, page);
            foreach (Match match in Tag().Matches(markup))
            {
                string value = WebUtility.HtmlDecode(match.Groups["url"].Value).Trim();
                // Placeholders of templates (<img src="${ImageUrl}">) are filled in before anything loads.
                if (value.Length == 0 || value.StartsWith('#') || value.StartsWith("//", StringComparison.Ordinal) || Scheme().IsMatch(value)
                    || value.Contains("${", StringComparison.Ordinal) || value.Contains("{{", StringComparison.Ordinal))
                {
                    continue;
                }
                var target = new Uri(pageUri, value);
                references.Add(new Reference(page, target.AbsolutePath));
            }
            // The loader's folders: /ig/js/ and /ig/css/ exactly, checked through a file the host always has there.
            foreach (Match match in LoaderPath().Matches(markup))
            {
                string path = match.Groups["path"].Value.TrimEnd('/') + "/";
                references.Add(new Reference(page, (path, match.Groups["kind"].Value) switch
                {
                    ("/ig/js/", "scriptPath") => "/ig/js/infragistics.loader.js",
                    ("/ig/css/", "cssPath") => "/ig/css/structure/infragistics.css",
                    _ => $"{match.Groups["kind"].Value}: {path}",
                }));
            }
        }
        return references;
    }

    /// <summary>Pages that point into the sources or the build output by a relative path, in this layout or an older
    /// one, or at old local installs.</summary>
    public static List<string> OldLayoutReferences(string samplesRoot) =>
        Pages(samplesRoot)
            .Where(p => OldLayout().IsMatch(p.Markup))
            .Select(p => $"{p.Url}: {OldLayout().Match(p.Markup).Value}")
            .ToList();

    // Elements that load what their src or href names (a link to another page is not loaded, so <a> is left out).
    [GeneratedRegex(@"<(?:script|link|img|iframe|source|video|audio)\b[^>]*?\b(?:src|href)\s*=\s*([""'])(?<url>[^""']*)\1", RegexOptions.IgnoreCase)]
    private static partial Regex Tag();

    [GeneratedRegex(@"^[a-z][a-z0-9+.-]*:", RegexOptions.IgnoreCase)]
    private static partial Regex Scheme();

    [GeneratedRegex(@"\b(?<kind>scriptPath|cssPath)\s*:\s*([""'])(?<path>[^""']*)\2")]
    private static partial Regex LoaderPath();

    [GeneratedRegex(@"(?:\.\.[\\/])+(?:Source[\\/]ClientUI|modules[\\/]igniteui[\\/]src|src[\\/](?:js|css)|dist[\\/](?:RELEASE|TRIAL))[\\/]|//(?:localhost|127\.0\.0\.1)(?::\d+)?/ig_ui", RegexOptions.IgnoreCase)]
    private static partial Regex OldLayout();

    [GeneratedRegex(@"<!--[\s\S]*?-->")]
    private static partial Regex Comment();
}
