using System.Collections.Concurrent;
using Microsoft.AspNetCore.Hosting.Server;
using Microsoft.AspNetCore.Hosting.Server.Features;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Playwright;

namespace IgniteUI.DevSamples.Tests;

/// <summary>
/// Every sample in headless Chromium, on the default jQuery line: it must load without an uncaught error and without a
/// request to the host that fails. The browser reaches only the host and the CDNs of the libraries the pages pin with
/// integrity hashes (requests to other hosts are refused), so the result does not depend on services on the internet
/// that can change. The first run downloads Chromium for Playwright.
/// </summary>
[TestClass]
public sealed class BrowserTests
{
    /// <summary>The CDNs the pages load third-party libraries from, each file pinned with an integrity hash.</summary>
    private static readonly string[] PinnedCdns = ["https://cdnjs.cloudflare.com/", "https://cdn.jsdelivr.net/", "https://ajax.aspnetcdn.com/"];

    /// <summary>Samples that need a service on the internet, left out.</summary>
    private static readonly Dictionary<string, string> NeedsTheNetwork = new()
    {
        ["/samples/combo/filtering-with-lod.html"] = "data from igniteui.com/api",
        ["/samples/combo/header-footer-templates.html"] = "data from igniteui.com/api",
        ["/samples/combo/remote-filtering.html"] = "data from igniteui.com/api",
        ["/samples/combo/virtualization.html"] = "data from igniteui.com/api",
    };

    /// <summary>
    /// Samples that fail because of a defect of the product, logged under #35. They must keep failing: when one works,
    /// the test fails until it is taken off this list.
    /// </summary>
    private static readonly Dictionary<string, string> KnownProductBugs = new()
    {
        ["/samples/grid/filtering/basic.html"] = "#266: an igScroll created inside a grid with remote data runs the grid's igscrollrendered handler before the grid's own igScroll exists",
        ["/samples/toolbar/basic.html"] = "#265: on jQuery 3 and 4, igToolbar throws \"unsupported pseudo: ui-igCombo\" when igCombo is not loaded",
    };

    private static WebApplicationFactory<Program> factory = null!;
    private static IPlaywright playwright = null!;
    private static IBrowser browser = null!;
    private static string baseUrl = "";

    [ClassInitialize]
    public static async Task Start(TestContext _)
    {
        factory = new WebApplicationFactory<Program>();
        factory.UseKestrel(0);
        factory.StartServer();
        baseUrl = factory.Services.GetRequiredService<IServer>().Features.Get<IServerAddressesFeature>()!.Addresses.First();

        // Downloads Chromium the first time; CI installs it beforehand, with the system packages it needs.
        int installed = Microsoft.Playwright.Program.Main(["install", "chromium"]);
        Assert.AreEqual(0, installed, "Playwright could not install Chromium.");
        playwright = await Playwright.CreateAsync();
        browser = await playwright.Chromium.LaunchAsync();
    }

    [ClassCleanup]
    public static async Task Stop()
    {
        if (browser is not null)
        {
            await browser.CloseAsync();
        }
        playwright?.Dispose();
        factory?.Dispose();
    }

    [TestMethod]
    [Timeout(15 * 60 * 1000, CooperativeCancellation = true)]
    public async Task EverySampleRunsWithoutErrors()
    {
        using var http = new HttpClient { BaseAddress = new Uri(baseUrl) };
        var samples = (await Catalog.Samples(http)).Where(s => !NeedsTheNetwork.ContainsKey(s.Url)).ToList();
        Assert.IsTrue(samples.Count > 150, $"Only {samples.Count} samples listed.");

        await using var context = await browser.NewContextAsync(new() { ViewportSize = new() { Width = 1280, Height = 900 } });
        await context.RouteAsync(
            url => !url.StartsWith(baseUrl, StringComparison.Ordinal) && !PinnedCdns.Any(cdn => url.StartsWith(cdn, StringComparison.Ordinal)),
            route => route.AbortAsync());

        var problems = new ConcurrentDictionary<string, string>();
        using var slots = new SemaphoreSlim(4);
        await Task.WhenAll(samples.Select(async sample =>
        {
            await slots.WaitAsync();
            try
            {
                string? problem = await Run(context, sample.Url);
                if (problem is not null)
                {
                    problems[sample.Url] = problem;
                }
            }
            finally
            {
                slots.Release();
            }
        }));

        var failing = problems.Where(p => !KnownProductBugs.ContainsKey(p.Key)).OrderBy(p => p.Key).Select(p => $"  {p.Key}: {p.Value}").ToList();
        var fixedNow = KnownProductBugs.Keys.Where(url => !problems.ContainsKey(url)).Select(url => $"  {url}").ToList();
        Assert.AreEqual(0, failing.Count + fixedNow.Count,
            (failing.Count > 0 ? "Samples that fail:\n" + string.Join("\n", failing) + "\n" : "") +
            (fixedNow.Count > 0 ? "Listed in KnownProductBugs but working now (take them off the list):\n" + string.Join("\n", fixedNow) : ""));
    }

    /// <summary>Loads a sample; the first problem it shows, or null.</summary>
    private static async Task<string?> Run(IBrowserContext context, string url)
    {
        var page = await context.NewPageAsync();
        var problems = new ConcurrentQueue<string>();
        page.PageError += (_, error) => problems.Enqueue(error.Split('\n')[0]);
        page.Response += (_, response) =>
        {
            if (response.Url.StartsWith(baseUrl, StringComparison.Ordinal) && response.Status >= 400)
            {
                problems.Enqueue($"{response.Status} {response.Url[baseUrl.Length..]}");
            }
        };
        page.Dialog += async (_, dialog) => await dialog.DismissAsync();
        try
        {
            await page.GotoAsync(baseUrl + url, new() { WaitUntil = WaitUntilState.Load, Timeout = 60_000 });
            // Samples build their widgets on ready or on the loader's callback, and some load data first.
            await page.WaitForTimeoutAsync(1500);
        }
        catch (PlaywrightException error)
        {
            problems.Enqueue(error.Message.Split('\n')[0]);
        }
        finally
        {
            await page.CloseAsync();
        }
        return problems.TryPeek(out string? first) ? first : null;
    }
}
