using Microsoft.Extensions.Options;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>One folder the product is served from.</summary>
public sealed record SourceLayer(string Name, string Path, bool Exists, string? Hint);

/// <summary>
/// The product's sources as one tree, laid over each other the way build/build.mjs does it (and the Vitest harness,
/// tests/harness/server/sources.mjs): the controls in src, open-source and commercial, win over the xplatform
/// package's unminified modules. /ig/js and /ig/css serve them.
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

        string src = Path.Combine(ProductRoot, "src");
        string xplatform = Path.Combine(NodeModules, "@infragistics", "ignite-ui-xplatform");

        Layers =
        [
            Layer("src", src, "DevSamples:Product does not point at the root of the repository."),
            Layer("xplatform", xplatform, "Sign in to the private feed (packages.infragistics.com) and run `npm ci` at the root of the repository. Without access to the feed, the samples of the charts, the gauges, the pivot controls, the scheduler and the spreadsheet do not work; the others do."),
        ];
        Scripts = new LayeredFileProvider([Path.Combine(src, "js"), Path.Combine(xplatform, "Debug", "js")]);
        // The build ships the style sheets of src; the xplatform package's are a fallback.
        Styles = new LayeredFileProvider([Path.Combine(src, "css"), Path.Combine(xplatform, "css")]);
    }

    public string SamplesRoot { get; }

    /// <summary>The root of the repository.</summary>
    public string ProductRoot { get; }

    public string NodeModules { get; }

    /// <summary>The two sources, highest precedence first.</summary>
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
