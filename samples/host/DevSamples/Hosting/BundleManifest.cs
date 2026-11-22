using System.Diagnostics;
using System.Text.Json;
using Microsoft.Extensions.Options;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// The modules each combined file of the product is made of, read from packages/igniteui/build/bundles.mjs with
/// Node.js (bundles.mjs next to this project). Read on first use and again when build/bundles.mjs changes.
/// </summary>
public sealed class BundleManifest(ProductSources sources, IOptions<DevSamplesOptions> options, IWebHostEnvironment environment)
{
    private readonly Lock gate = new();
    private DateTime readAt;
    private Dictionary<string, Dictionary<string, string[]>>? lists;

    /// <summary>The files of the combined file <paramref name="name"/> (relative to js/) in a locale's build, or null when it is not one.</summary>
    public IReadOnlyList<string>? Get(string locale, string name)
    {
        var all = Read();
        return all.TryGetValue(locale, out var files) && files.TryGetValue(name, out var list) ? list : null;
    }

    private Dictionary<string, Dictionary<string, string[]>> Read()
    {
        string definitions = Path.Combine(sources.ProductRoot, "build", "bundles.mjs");
        DateTime changed = File.GetLastWriteTimeUtc(definitions);
        lock (gate)
        {
            if (lists is null || changed != readAt)
            {
                lists = Run();
                readAt = changed;
            }
            return lists;
        }
    }

    private Dictionary<string, Dictionary<string, string[]>> Run()
    {
        var start = new ProcessStartInfo(options.Value.Node)
        {
            RedirectStandardOutput = true,
            RedirectStandardError = true,
            UseShellExecute = false,
        };
        start.ArgumentList.Add(Path.Combine(environment.ContentRootPath, "bundles.mjs"));
        start.ArgumentList.Add(sources.ProductRoot);
        using var node = Process.Start(start) ?? throw new InvalidOperationException($"Could not start {options.Value.Node}.");
        Task<string> output = node.StandardOutput.ReadToEndAsync();
        Task<string> errors = node.StandardError.ReadToEndAsync();
        if (!node.WaitForExit(TimeSpan.FromSeconds(30)))
        {
            node.Kill();
            throw new InvalidOperationException("Reading build/bundles.mjs took longer than 30 seconds.");
        }
        if (node.ExitCode != 0)
        {
            throw new InvalidOperationException($"Reading build/bundles.mjs failed: {errors.Result.Trim()}");
        }
        return JsonSerializer.Deserialize<Dictionary<string, Dictionary<string, string[]>>>(output.Result)
            ?? throw new InvalidOperationException("build/bundles.mjs listed no combined files.");
    }
}
