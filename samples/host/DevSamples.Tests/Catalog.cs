using System.Text.Json;

namespace IgniteUI.DevSamples.Tests;

/// <summary>A sample as /_host/catalog lists it.</summary>
internal sealed record CatalogSample(string Category, string Group, string? Section, string Label, string Url, string Kind);

internal static class Catalog
{
    public static async Task<List<CatalogSample>> Samples(HttpClient client)
    {
        using var catalog = JsonDocument.Parse(await client.GetStringAsync("/_host/catalog"));
        return catalog.RootElement.GetProperty("categories").EnumerateArray()
            .SelectMany(category => category.GetProperty("groups").EnumerateArray()
                .SelectMany(group => group.GetProperty("sections").EnumerateArray()
                    .SelectMany(section => section.GetProperty("samples").EnumerateArray()
                        .Select(sample => new CatalogSample(
                            category.GetProperty("name").GetString()!,
                            group.GetProperty("id").GetString()!,
                            section.GetProperty("name").GetString(),
                            sample.GetProperty("label").GetString()!,
                            sample.GetProperty("url").GetString()!,
                            sample.GetProperty("kind").GetString()!)))))
            .ToList();
    }
}
