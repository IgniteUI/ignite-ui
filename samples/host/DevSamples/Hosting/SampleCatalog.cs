using System.Net;
using System.Reflection;
using System.Text;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>Marks a controller action as an ASP.NET Core wrapper sample, listed in the navigation under the control <paramref name="group"/>.</summary>
[AttributeUsage(AttributeTargets.Method)]
public sealed class SampleAttribute(string group, string title) : Attribute
{
    public string Group { get; } = group;
    public string Title { get; } = title;
}

/// <summary>A sample: a page in samples/ (<c>html</c>) or a wrapper sample of this app (<c>aspnetcore</c>).</summary>
/// <param name="Label">What the navigation shows, from the file name.</param>
/// <param name="Title">The page's &lt;title&gt;.</param>
/// <param name="File">The file to edit: the page, or the wrapper sample's view.</param>
public sealed record SampleEntry(string Label, string Title, string Url, string Kind, string File);

/// <summary>Samples of one feature of a control (a sub-folder, such as grid/column-fixing), or of the control itself (no name).</summary>
public sealed record SampleSection(string? Name, IReadOnlyList<SampleEntry> Samples);

/// <summary>A control: a top folder of samples/.</summary>
public sealed record SampleGroup(string Id, string Name, int Count, IReadOnlyList<SampleSection> Sections);

public sealed record SampleCategory(string Name, IReadOnlyList<SampleGroup> Groups);

/// <summary>
/// What the navigation lists: the .html pages under samples/, a top folder per control and a sub-folder per feature,
/// and the actions marked with <see cref="SampleAttribute"/>, grouped into categories. Read from disk on each call, so
/// a new page shows up on reload. Labels come from the names: grid/column-fixing/at-specific-position.html is
/// "At specific position" under "Column fixing" in "Grid".
/// </summary>
public sealed partial class SampleCatalog(ProductSources sources, IWebHostEnvironment environment)
{
    private const string WrapperSection = "ASP.NET Core wrapper";

    // Folders of samples/ that hold no samples.
    private static readonly HashSet<string> NotControls = new(StringComparer.OrdinalIgnoreCase) { "host", "shared" };

    private static readonly (string Category, string[] Controls)[] Categories =
    [
        ("Grids", ["grid", "tree-grid", "pivot", "spreadsheet"]),
        ("Charts and gauges", ["chart", "doughnut-chart", "funnel-chart", "sparkline", "gauge", "zoombar"]),
        ("Editors and inputs", ["editors", "combo", "rating", "color-picker", "html-editor", "validator"]),
        ("Layout and navigation", ["dialog", "layout-manager", "tile-manager", "splitter", "popover", "tree"]),
        ("Buttons and toolbars", ["button", "split-button", "color-picker-split-button", "toolbar", "toolbar-button"]),
        ("Scheduling", ["scheduler"]),
        ("Data and loading", ["data-source", "loader", "knockout"]),
    ];

    public IReadOnlyList<SampleCategory> Build()
    {
        var entries = new List<(string Group, string? Section, SampleEntry Entry)>();
        string root = sources.SamplesRoot;
        if (Directory.Exists(root))
        {
            foreach (string file in Directory.EnumerateFiles(root, "*.html", SearchOption.AllDirectories))
            {
                string[] segments = Path.GetRelativePath(root, file).Replace('\\', '/').Split('/');
                if (segments.Length < 2 || NotControls.Contains(segments[0]))
                {
                    continue;
                }
                // control/page.html, control/feature/page.html; folders below the feature are part of the label.
                string? section = segments.Length > 2 ? Words(segments[1]) : null;
                string label = string.Join(" / ", segments.Skip(2).SkipLast(1).Select(Words).Append(Words(Path.GetFileNameWithoutExtension(segments[^1]))));
                string url = "/samples/" + string.Join('/', segments.Select(Uri.EscapeDataString));
                entries.Add((segments[0], section, new SampleEntry(label, ReadTitle(file), url, "html", file)));
            }
        }
        entries.AddRange(WrapperSamples(environment.ContentRootPath).Select(w => (w.Group, (string?)WrapperSection, w.Entry)));

        var groups = entries
            .GroupBy(e => e.Group, StringComparer.OrdinalIgnoreCase)
            .Select(g => new SampleGroup(g.Key, Words(g.Key), g.Count(), g
                .GroupBy(e => e.Section)
                // The control's own pages first, then its features, then the wrapper samples.
                .OrderBy(s => s.Key is null ? 0 : s.Key == WrapperSection ? 2 : 1)
                .ThenBy(s => s.Key, StringComparer.OrdinalIgnoreCase)
                .Select(s => new SampleSection(s.Key, s.Select(e => e.Entry).OrderBy(e => e.Label == "Basic" ? 0 : 1).ThenBy(e => e.Label, StringComparer.OrdinalIgnoreCase).ToList()))
                .ToList()))
            .ToList();

        var categories = Categories
            .Select(c => new SampleCategory(c.Category, c.Controls.SelectMany(id => groups.Where(g => g.Id.Equals(id, StringComparison.OrdinalIgnoreCase))).ToList()))
            .ToList();
        var other = groups.Where(g => !Categories.Any(c => c.Controls.Contains(g.Id, StringComparer.OrdinalIgnoreCase))).OrderBy(g => g.Name).ToList();
        categories.Add(new SampleCategory("Other", other));
        return categories.Where(c => c.Groups.Count > 0).ToList();
    }

    // Words written their own way.
    private static readonly Dictionary<string, string> Spellings = new(StringComparer.OrdinalIgnoreCase)
    {
        ["html"] = "HTML", ["xml"] = "XML", ["json"] = "JSON", ["odata"] = "OData", ["css"] = "CSS", ["css3"] = "CSS3",
        ["ui"] = "UI", ["jsrender"] = "jsRender", ["ipad"] = "iPad", ["iis"] = "IIS", ["xmla"] = "XMLA", ["chartjs"] = "Chart.js",
    };

    /// <summary>"column-fixing" → "Column fixing", "multi-column-headers" → "Multi-column headers", "html-editor" → "HTML editor".</summary>
    internal static string Words(string name)
    {
        string text = string.Join(' ', name.Split('-', StringSplitOptions.RemoveEmptyEntries).Select(w => Spellings.GetValueOrDefault(w, w)))
            .Replace("multi column", "multi-column", StringComparison.OrdinalIgnoreCase)
            .Replace("multi row", "multi-row", StringComparison.OrdinalIgnoreCase)
            .Replace("multi drag", "multi-drag", StringComparison.OrdinalIgnoreCase);
        // Sentence case, except for a name that starts in lower case (jsRender, iPad).
        bool keepCase = text.Length == 0 || Spellings.ContainsValue(text.Split(' ')[0]);
        return text.Length == 0 ? name : keepCase ? text : char.ToUpperInvariant(text[0]) + text[1..];
    }

    /// <summary>The actions of this app's controllers marked as samples, at their conventional route.</summary>
    private static IEnumerable<(string Group, SampleEntry Entry)> WrapperSamples(string contentRoot)
    {
        foreach (Type controller in typeof(SampleCatalog).Assembly.GetTypes().Where(t => typeof(Controller).IsAssignableFrom(t) && !t.IsAbstract))
        {
            string controllerName = controller.Name.EndsWith("Controller", StringComparison.Ordinal) ? controller.Name[..^"Controller".Length] : controller.Name;
            foreach (MethodInfo action in controller.GetMethods(BindingFlags.Public | BindingFlags.Instance | BindingFlags.DeclaredOnly))
            {
                if (action.GetCustomAttribute<SampleAttribute>() is { } sample)
                {
                    string view = Path.Combine(contentRoot, "Views", controllerName, action.Name + ".cshtml");
                    yield return (sample.Group, new SampleEntry(sample.Title, sample.Title, $"/aspnetcore/{controllerName}/{action.Name}", "aspnetcore", view));
                }
            }
        }
    }

    private static string ReadTitle(string file)
    {
        var buffer = new byte[8192];
        int length;
        using (var stream = File.OpenRead(file))
        {
            length = stream.Read(buffer, 0, buffer.Length);
        }
        Match match = Title().Match(Encoding.UTF8.GetString(buffer, 0, length));
        return match.Success ? Whitespace().Replace(WebUtility.HtmlDecode(match.Groups[1].Value), " ").Trim() : "";
    }

    [GeneratedRegex(@"<title[^>]*>(.*?)</title>", RegexOptions.IgnoreCase | RegexOptions.Singleline)]
    private static partial Regex Title();

    [GeneratedRegex(@"\s+")]
    private static partial Regex Whitespace();
}
