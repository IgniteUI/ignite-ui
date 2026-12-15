namespace IgniteUI.DevSamples.Hosting;

/// <summary>Where the host finds the sample pages and the product. Paths are relative to the content root (this project's folder).</summary>
public sealed class DevSamplesOptions
{
    public const string Section = "DevSamples";

    /// <summary>The folder of the sample pages, served at /samples.</summary>
    public string Samples { get; set; } = "../..";

    /// <summary>The root of the repository: the controls in src, its node_modules (the xplatform package, the jQuery
    /// lines) and build/bundles.mjs.</summary>
    public string Product { get; set; } = "../../..";

    /// <summary>The Node.js executable that reads the bundle lists from build/bundles.mjs.</summary>
    public string Node { get; set; } = "node";
}
