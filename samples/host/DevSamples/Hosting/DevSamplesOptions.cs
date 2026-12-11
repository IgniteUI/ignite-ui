namespace IgniteUI.DevSamples.Hosting;

/// <summary>Where the host finds the sample pages and the product. Paths are relative to the content root (this project's folder).</summary>
public sealed class DevSamplesOptions
{
    public const string Section = "DevSamples";

    /// <summary>The folder of the sample pages, served at /samples.</summary>
    public string Samples { get; set; } = "../..";

    /// <summary>packages/igniteui: the licensed sources, its node_modules (the open-source controls, the xplatform package,
    /// the jQuery lines) and build/bundles.mjs.</summary>
    public string Product { get; set; } = "../../../packages/igniteui";

    /// <summary>Optional: the <c>src</c> folder of a clone of IgniteUI/ignite-ui, served instead of the pinned
    /// <c>node_modules/ignite-ui/src</c>, to work on an open-source control.</summary>
    public string? OpenSource { get; set; }

    /// <summary>The Node.js executable that reads the bundle lists from build/bundles.mjs.</summary>
    public string Node { get; set; } = "node";
}
