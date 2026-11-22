using Microsoft.Extensions.Options;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>One folder the product is served from.</summary>
public sealed record SourceLayer(string Name, string Path, bool Exists, string? Hint);

/// <summary>
/// The product's sources as one tree, laid over each other the way build/build.mjs does it (and the Vitest harness,
/// Tests/harness/server/sources.mjs): the open-source controls win over the licensed modules, which win over the
/// xplatform package's unminified modules. /ig/js and /ig/css serve them.
/// </summary>
public sealed class ProductSources
{
    public ProductSources(IOptions<DevSamplesOptions> options, IWebHostEnvironment environment)
    {
        DevSamplesOptions settings = options.Value;
        string contentRoot = environment.ContentRootPath;
        SamplesRoot = Path.GetFullPath(Path.Combine(contentRoot, settings.Samples));
        ProductRoot = Path.GetFullPath(Path.Combine(contentRoot, settings.Product));
        NodeModules = Path.Combine(ProductRoot, "node_modules");

        const string install = "Run `npm ci` in packages/igniteui.";
        string openSource = string.IsNullOrWhiteSpace(settings.OpenSource)
            ? Path.Combine(NodeModules, "ignite-ui", "src")
            : Path.GetFullPath(Path.Combine(contentRoot, settings.OpenSource));
        string licensed = Path.Combine(ProductRoot, "Source", "ClientUI");
        string xplatform = Path.Combine(NodeModules, "@infragistics", "ignite-ui-xplatform");

        Layers =
        [
            Layer("open source", openSource, string.IsNullOrWhiteSpace(settings.OpenSource) ? install : "DevSamples:OpenSource names a folder that does not exist."),
            Layer("licensed", licensed, "DevSamples:Product does not point at packages/igniteui."),
            Layer("xplatform", xplatform, install + " The package comes from the private feed (packages.infragistics.com)."),
        ];
        Scripts = new LayeredFileProvider([Path.Combine(openSource, "js"), Path.Combine(licensed, "js"), Path.Combine(xplatform, "Debug", "js")]);
        // The build ships the open-source repository's style sheets; the xplatform package's are a fallback.
        Styles = new LayeredFileProvider([Path.Combine(openSource, "css"), Path.Combine(xplatform, "css")]);
    }

    public string SamplesRoot { get; }

    /// <summary>packages/igniteui.</summary>
    public string ProductRoot { get; }

    public string NodeModules { get; }

    /// <summary>The three sources, highest precedence first.</summary>
    public IReadOnlyList<SourceLayer> Layers { get; }

    /// <summary>The js/ folders of the sources, served at /ig/js.</summary>
    public LayeredFileProvider Scripts { get; }

    /// <summary>The css/ folders, served at /ig/css.</summary>
    public LayeredFileProvider Styles { get; }

    private static SourceLayer Layer(string name, string path, string hint)
    {
        bool exists = Directory.Exists(path);
        return new SourceLayer(name, path, exists, exists ? null : hint);
    }
}
