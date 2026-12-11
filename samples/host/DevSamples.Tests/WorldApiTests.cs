using System.Net;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace IgniteUI.DevSamples.Tests;

/// <summary>/api/world, the remote data of the samples that page, sort and filter on the server.</summary>
[TestClass]
public sealed class WorldApiTests
{
    private static WebApplicationFactory<Program> factory = null!;
    private static HttpClient client = null!;

    [ClassInitialize]
    public static void Start(TestContext _)
    {
        factory = new WebApplicationFactory<Program>();
        client = factory.CreateClient();
    }

    [ClassCleanup]
    public static void Stop()
    {
        client?.Dispose();
        factory?.Dispose();
    }

    [TestMethod]
    public async Task CountriesArePagedSortedAndFiltered()
    {
        using var all = await Get("/api/world/countries");
        Assert.AreEqual(239, all.RootElement.GetProperty("totalCount").GetInt32());

        using var page = await Get("/api/world/countries?psize=3&page=1&sort(Population)=desc&filter(Continent)=contains(asia)");
        Assert.AreEqual(51, page.RootElement.GetProperty("totalCount").GetInt32(), "The total counts the filtered records.");
        var names = page.RootElement.GetProperty("records").EnumerateArray().Select(r => r.GetProperty("Name").GetString()).ToList();
        // Asia by population: China, India, Indonesia, Pakistan, Bangladesh, Japan; the second page of three.
        CollectionAssert.AreEqual(new[] { "Pakistan", "Bangladesh", "Japan" }, names);
    }

    [TestMethod]
    public async Task OnlyTheRecordsFieldsCanBeSortedOrFilteredOn()
    {
        using var answer = await Get("/api/world/countries?psize=1&page=0&sort(Nope)=asc&filter(Name);DROP=contains(x)");
        Assert.AreEqual(239, answer.RootElement.GetProperty("totalCount").GetInt32());
    }

    [TestMethod]
    public async Task TheHierarchyNestsTheCitiesAndLoadsThemOnDemand()
    {
        using var countries = await Get("/api/world/hierarchy?psize=1&page=0&filter(Code)=equals(BGR)");
        var bulgaria = countries.RootElement.GetProperty("records")[0];
        Assert.AreEqual(10, bulgaria.GetProperty("children").GetArrayLength());
        Assert.AreEqual(10, bulgaria.GetProperty("children2").GetArrayLength());

        using var cities = await Get("/api/world/hierarchy?path=Code:BGR&layout=children&sort(Population)=desc&psize=2&page=0");
        Assert.AreEqual(10, cities.RootElement.GetProperty("totalCount").GetInt32());
        Assert.AreEqual("Sofija", cities.RootElement.GetProperty("records")[0].GetProperty("Name").GetString());
    }

    [TestMethod]
    public async Task ACallbackMakesItJsonpIfItIsAName()
    {
        string jsonp = await client.GetStringAsync("/api/world/cities?psize=1&page=0&callback=jQuery123_456");
        StringAssert.StartsWith(jsonp, "jQuery123_456({");
        using var response = await client.GetAsync("/api/world/cities?psize=1&page=0&callback=alert(1)//");
        Assert.AreEqual("application/json", response.Content.Headers.ContentType?.MediaType);
    }

    private static async Task<JsonDocument> Get(string url)
    {
        using var response = await client.GetAsync(url);
        Assert.AreEqual(HttpStatusCode.OK, response.StatusCode, url);
        return JsonDocument.Parse(await response.Content.ReadAsStringAsync());
    }
}
