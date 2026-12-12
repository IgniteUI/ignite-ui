using System.Net;
using System.Text.Json;
using IgniteUI.DevSamples.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.DependencyInjection;

namespace IgniteUI.DevSamples.Tests;

/// <summary>The running host, against this repository's samples and sources.</summary>
[TestClass]
public sealed class HostTests
{
    private static WebApplicationFactory<Program> factory = null!;
    private static HttpClient client = null!;
    private static ProductSources sources = null!;

    [ClassInitialize]
    public static void Start(TestContext _)
    {
        factory = new WebApplicationFactory<Program>();
        client = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = false });
        sources = factory.Services.GetRequiredService<ProductSources>();
        var missing = sources.Layers.Where(layer => !layer.Exists).ToList();
        if (missing.Count > 0)
        {
            Assert.Fail(string.Join("\n", missing.Select(layer => $"The {layer.Name} sources are missing ({layer.Path}). {layer.Hint}")));
        }
    }

    [ClassCleanup]
    public static void Stop()
    {
        client?.Dispose();
        factory?.Dispose();
    }

    [TestMethod]
    public async Task TheNavigationIsServedAtTheRoot()
    {
        string page = await client.GetStringAsync("/");
        StringAssert.Contains(page, "host.js");
    }

    [TestMethod]
    public async Task TheCatalogListsThePagesByControlAndFeatureAndTheWrapperSamples()
    {
        var samples = await Catalog.Samples(client);
        var pages = samples.Where(s => s.Kind == "html").ToList();
        Assert.AreEqual(SamplePages.Pages(sources.SamplesRoot).Count(), pages.Count, "Every page is listed once.");

        var fixing = samples.Single(s => s.Url == "/samples/grid/column-fixing/at-specific-position.html");
        Assert.AreEqual(("Grids", "grid", "Column fixing", "At specific position"), (fixing.Category, fixing.Group, fixing.Section, fixing.Label));
        var gridBasic = samples.Single(s => s.Url == "/samples/grid/basic.html");
        Assert.IsNull(gridBasic.Section);
        var wrapper = samples.Single(s => s.Url == "/aspnetcore/Grid/UnboundColumns");
        Assert.AreEqual(("grid", "ASP.NET Core wrapper", "aspnetcore"), (wrapper.Group, wrapper.Section, wrapper.Kind));
        Assert.IsFalse(samples.Any(s => s.Group is "host" or "shared"));
        Assert.IsFalse(samples.Any(s => s.Category == "Other"), "Every control folder belongs to a category (SampleCatalog.Categories).");
    }

    [TestMethod]
    public async Task EveryReferenceOfTheSamplesResolves()
    {
        var references = SamplePages.LocalReferences(sources.SamplesRoot);
        Assert.IsTrue(references.Count > 1000, $"Only {references.Count} references found.");
        var missing = new List<string>();
        foreach (var url in references.Select(r => r.Url).Distinct())
        {
            using var response = await client.GetAsync(url);
            if (response.StatusCode != HttpStatusCode.OK)
            {
                missing.Add($"  {url} ({string.Join(", ", references.Where(r => r.Url == url).Select(r => r.Page).Distinct().Take(3))})");
            }
        }
        Assert.AreEqual(0, missing.Count, "References that do not resolve:\n" + string.Join("\n", missing));
    }

    [TestMethod]
    public void NoPageRefersToTheOldRepositoryLayout()
    {
        var offenders = SamplePages.OldLayoutReferences(sources.SamplesRoot);
        Assert.AreEqual(0, offenders.Count, "Use /ig/js/… and /ig/css/… instead:\n" + string.Join("\n", offenders.Take(20)));
    }

    [TestMethod]
    public async Task ProductFilesComeFromTheSourcesInTheBuildsOrder()
    {
        // Only src has the grid's features.
        string src = sources.Layers.Single(l => l.Name == "src").Path;
        await AssertServedFrom("/ig/js/modules/infragistics.ui.grid.paging.js", Path.Combine(src, "js", "modules", "infragistics.ui.grid.paging.js"));
        // src wins over the xplatform package, which has its own copy.
        await AssertServedFrom("/ig/js/modules/infragistics.util.js", Path.Combine(src, "js", "modules", "infragistics.util.js"));
        // Only the xplatform package has the data visualization modules.
        string xplatform = sources.Layers.Single(l => l.Name == "xplatform").Path;
        await AssertServedFrom("/ig/js/modules/infragistics.dv_core.js", Path.Combine(xplatform, "Debug", "js", "modules", "infragistics.dv_core.js"));
        // Case does not matter: the loader asks for infragistics.datasource.js.
        await AssertServedFrom("/ig/js/modules/INFRAGISTICS.DATASOURCE.JS", Path.Combine(src, "js", "modules", "infragistics.datasource.js"));
        using var response = await client.GetAsync("/ig/js/modules/infragistics.ui.grid.paging.js");
        Assert.AreEqual("no-cache", response.Headers.CacheControl?.ToString());
    }

    [TestMethod]
    public async Task TheCombinedFilesWriteTheirModulesInTheBuildsOrder()
    {
        string lob = await client.GetStringAsync("/ig/js/infragistics.lob.js");
        StringAssert.Contains(lob, "document.write");
        int framework = lob.IndexOf("\"/ig/js/modules/infragistics.ui.grid.framework.js\"", StringComparison.Ordinal);
        int paging = lob.IndexOf("\"/ig/js/modules/infragistics.ui.grid.paging.js\"", StringComparison.Ordinal);
        Assert.IsTrue(framework > 0 && paging > framework, "infragistics.lob.js lists the grid framework before its features.");

        // infragistics.core.js starts with the locale files, listed rather than nested; the ja build adds the regional settings.
        string core = await client.GetStringAsync("/ig/js/infragistics.core.js");
        StringAssert.Contains(core, "/ig/js/modules/i18n/infragistics.ui.grid-en.js");
        Assert.IsFalse(core.Contains("i18n/infragistics-en.js", StringComparison.Ordinal));
        string coreJa = await client.GetStringAsync("/ig/js/infragistics.core.js?locale=ja");
        StringAssert.Contains(coreJa, "/ig/js/modules/i18n/infragistics.ui.grid-ja.js");
        StringAssert.Contains(coreJa, "/ig/js/modules/i18n/regional/infragistics.ui.regional-ja.js");

        string structure = await client.GetStringAsync("/ig/css/structure/infragistics.css");
        StringAssert.Contains(structure, "@import url(\"modules/infragistics.ui.grid.css\");");
        Assert.IsFalse(structure.Contains("licensing.css", StringComparison.Ordinal));
    }

    [TestMethod]
    public async Task TheLoaderIsTheSourceUnlessJapaneseIsPicked()
    {
        string src = sources.Layers.Single(l => l.Name == "src").Path;
        await AssertServedFrom("/ig/js/infragistics.loader.js", Path.Combine(src, "js", "infragistics.loader.js"));
        string ja = await client.GetStringAsync("/ig/js/infragistics.loader.js?locale=ja");
        StringAssert.Contains(ja, "locale = options.locale || \"ja\",");
        StringAssert.Contains(ja, "regional = options.regional || \"ja\",");
    }

    [TestMethod]
    [DataRow(null, null, "v3.")]
    [DataRow("4", null, "v4.")]
    [DataRow(null, "1.9", "v1.9.")]
    [DataRow("nonsense", null, "v3.")]
    public async Task LibJQueryServesThePickedLine(string? query, string? cookie, string version)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, "/lib/jquery/jquery.js" + (query is null ? "" : $"?jquery={query}"));
        if (cookie is not null)
        {
            request.Headers.Add("Cookie", $"{HostSettings.JQueryCookie}={cookie}");
        }
        using var response = await client.SendAsync(request);
        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        StringAssert.Contains(await response.Content.ReadAsStringAsync(), $"jQuery JavaScript Library {version}");
        Assert.AreEqual("no-store", response.Headers.CacheControl?.ToString());
        bool setsCookie = response.Headers.TryGetValues("Set-Cookie", out var cookies) && cookies.Any(c => c.StartsWith(HostSettings.JQueryCookie + "=4", StringComparison.Ordinal));
        Assert.AreEqual(query == "4", setsCookie);
    }

    [TestMethod]
    public async Task TheToolbarsSettingsAreStoredAsHttpOnlyCookies()
    {
        using var response = await client.GetAsync("/_host/settings?jquery=1.9&locale=ja&theme=metro");
        Assert.AreEqual(HttpStatusCode.NoContent, response.StatusCode);
        var cookies = response.Headers.GetValues("Set-Cookie").ToList();
        Assert.IsTrue(cookies.Any(c => c.StartsWith(HostSettings.JQueryCookie + "=1.9;", StringComparison.Ordinal) && c.Contains("httponly", StringComparison.OrdinalIgnoreCase)));
        Assert.IsTrue(cookies.Any(c => c.StartsWith(HostSettings.LocaleCookie + "=ja;", StringComparison.Ordinal)));
        Assert.IsTrue(cookies.Any(c => c.StartsWith(HostSettings.ThemeCookie + "=metro;", StringComparison.Ordinal)));
    }

    [TestMethod]
    [DataRow("?theme=metro", null, "metro")]
    [DataRow("", "metro", "metro")]
    [DataRow("?theme=infragistics", "metro", null)]
    [DataRow("", null, null)]
    [DataRow("?theme=nonsense", null, null)]
    public async Task TheDefaultThemeIsThePickedOne(string query, string? cookie, string? picked)
    {
        using var noRedirects = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = false, AllowAutoRedirect = false });
        using var request = new HttpRequestMessage(HttpMethod.Get, "/ig/css/themes/infragistics/infragistics.theme.css" + query);
        if (cookie is not null)
        {
            request.Headers.Add("Cookie", $"{HostSettings.ThemeCookie}={cookie}");
        }
        using var response = await noRedirects.SendAsync(request);
        if (picked is null)
        {
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
            return;
        }
        // Redirected, so that the theme's relative image URLs resolve against its own folder.
        Assert.AreEqual(HttpStatusCode.Redirect, response.StatusCode);
        Assert.AreEqual($"/ig/css/themes/{picked}/infragistics.theme.css", response.Headers.Location?.OriginalString);
        Assert.AreEqual("no-store", response.Headers.CacheControl?.ToString());
    }

    [TestMethod]
    public async Task APageThatLinksAnotherThemeKeepsIt()
    {
        string src = sources.Layers.Single(l => l.Name == "src").Path;
        await AssertServedFrom("/ig/css/themes/bootstrap3/yeti/infragistics.theme.css?theme=metro",
            Path.Combine(src, "css", "themes", "bootstrap3", "yeti", "infragistics.theme.css"));
    }

    [TestMethod]
    public async Task ThePickedThemeIsKeptInTheCookie()
    {
        using var noRedirects = factory.CreateClient(new WebApplicationFactoryClientOptions { HandleCookies = false, AllowAutoRedirect = false });
        using var set = await noRedirects.GetAsync("/_host/settings?theme=bootstrap3/yeti");
        string cookie = set.Headers.GetValues("Set-Cookie").Single(c => c.StartsWith(HostSettings.ThemeCookie + "=", StringComparison.Ordinal)).Split(';')[0];
        using var request = new HttpRequestMessage(HttpMethod.Get, "/ig/css/themes/infragistics/infragistics.theme.css");
        request.Headers.Add("Cookie", cookie);
        using var response = await noRedirects.SendAsync(request);
        Assert.AreEqual("/ig/css/themes/bootstrap3/yeti/infragistics.theme.css", response.Headers.Location?.OriginalString);
    }

    [TestMethod]
    [DataRow("/samples/host/DevSamples/Program.cs")]
    [DataRow("/samples/host/DevSamples/appsettings.json")]
    [DataRow("/samples/host/DevSamples.Tests/HostTests.cs")]
    [DataRow("/samples/host/DevSamples.slnx")]
    public async Task TheHostIsNotServed(string url)
    {
        using var response = await client.GetAsync(url);
        Assert.AreEqual(HttpStatusCode.NotFound, response.StatusCode);
    }

    [TestMethod]
    [DataRow("/aspnetcore/TreeGrid/RemoteData", "igTreeGrid(")]
    [DataRow("/aspnetcore/TreeGrid/LoadOnDemand", "igTreeGrid(")]
    [DataRow("/aspnetcore/TreeGrid/RemotePaging", "igTreeGrid(")]
    [DataRow("/aspnetcore/Grid/RemotePaging", "igGrid(")]
    [DataRow("/aspnetcore/Grid/UnboundColumns", "igHierarchicalGrid(")]
    public async Task TheWrapperSamplesRender(string url, string initialization)
    {
        string page = await client.GetStringAsync(url);
        StringAssert.Contains(page, initialization);
        StringAssert.Contains(page, "/ig/js/infragistics.lob.js");
    }

    [TestMethod]
    [DataRow("/aspnetcore/TreeGrid/RemoteDataSource")]
    [DataRow("/aspnetcore/TreeGrid/data-on-demand?path=1")]
    [DataRow("/aspnetcore/TreeGrid/remote-paging?page=0&pageSize=10")]
    [DataRow("/aspnetcore/Grid/RemotePagingData?page=1&pageSize=10")]
    [DataRow("/aspnetcore/Grid/BindProjects?page=0&pageSize=2")]
    [DataRow("/aspnetcore/Grid/BindDevelopers?path=ProjectId:1&layout=Developers")]
    [DataRow("/aspnetcore/Grid/BindVirtualMachines?path=ProjectId:1/DeveloperId:1&layout=VirtualMachines")]
    public async Task TheWrapperSamplesAnswerTheirGrids(string url)
    {
        using var request = new HttpRequestMessage(HttpMethod.Get, url);
        request.Headers.Add("X-Requested-With", "XMLHttpRequest");
        using var response = await client.SendAsync(request);
        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode);
        using var json = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
        Assert.IsTrue(json.RootElement.GetProperty("Records").GetArrayLength() > 0);
    }

    [TestMethod]
    public async Task EveryListedWrapperSampleRenders()
    {
        var urls = (await Catalog.Samples(client)).Where(s => s.Kind == "aspnetcore").Select(s => s.Url).ToList();
        Assert.IsTrue(urls.Count >= 5);
        foreach (string url in urls)
        {
            using var response = await client.GetAsync(url);
            Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, url);
        }
    }

    private static async Task AssertServedFrom(string url, string file)
    {
        byte[] served = await client.GetByteArrayAsync(url);
        CollectionAssert.AreEqual(await File.ReadAllBytesAsync(file), served, $"{url} is not {file}.");
    }
}
