using System.Text.Json;
using System.Text.RegularExpressions;

namespace IgniteUI.DevSamples.Hosting;

/// <summary>
/// /api/world: the countries and cities of the MySQL "world" sample database (samples/shared/data), for the samples
/// that page, sort and filter remotely. They replace the PHP scripts the samples used to call (server.php,
/// cities.php, hierarchicalData.php) and keep their protocol:
/// <list type="bullet">
/// <item><c>psize=10&amp;page=0</c>: a page of records;</item>
/// <item><c>sort(Name)=asc</c>, in the order given;</item>
/// <item><c>filter(Name)=contains(an)</c>: records whose field contains the value, ignoring case, whatever the condition;</item>
/// <item><c>callback=name</c> or <c>_callback=name</c>: JSONP;</item>
/// </list>
/// and answer <c>{ "totalCount": …, "records": [ … ] }</c>.
/// </summary>
public static partial class WorldApi
{
    private sealed record Tables(List<Dictionary<string, object?>> Countries, List<Dictionary<string, object?>> Cities);

    public static void MapWorldApi(this IEndpointRouteBuilder app, ProductSources sources)
    {
        var tables = new Lazy<Tables>(() => Load(Path.Combine(sources.SamplesRoot, "shared", "data")));
        app.MapGet("/api/world/countries", (HttpContext context) => Respond(context, tables.Value.Countries));
        app.MapGet("/api/world/cities", (HttpContext context) => Respond(context, tables.Value.Cities));
        // Countries with their cities as two child layouts, "children" and "children2"; with path=Code:XXX and
        // layout=children (or children2), a country's cities, for loading on demand. dbdepth=0 leaves the cities out.
        app.MapGet("/api/world/hierarchy", (HttpContext context, string? path, string? layout, int? dbdepth) =>
        {
            var cities = tables.Value.Cities;
            if (!string.IsNullOrEmpty(path) && layout is "children" or "children2")
            {
                string code = path.Split(':').Last();
                return Respond(context, cities.Where(city => Text(city["CountryCode"]) == code).ToList());
            }
            var countries = tables.Value.Countries.Select(country =>
            {
                var children = dbdepth == 0 ? [] : cities.Where(city => Text(city["CountryCode"]) == Text(country["Code"])).ToList();
                return new Dictionary<string, object?>(country) { ["children"] = children, ["children2"] = children };
            });
            return Respond(context, countries.ToList());
        });
    }

    private static Tables Load(string folder)
    {
        static List<Dictionary<string, object?>> Read(string file) =>
            (JsonSerializer.Deserialize<List<Dictionary<string, JsonElement>>>(File.ReadAllText(file)) ?? [])
                .Select(row => row.ToDictionary(p => p.Key, p => (object?)p.Value))
                .ToList();
        return new Tables(Read(Path.Combine(folder, "world-countries.json")), Read(Path.Combine(folder, "world-cities.json")));
    }

    private static IResult Respond(HttpContext context, List<Dictionary<string, object?>> records)
    {
        IQueryCollection query = context.Request.Query;
        // Only the records' own fields can be sorted and filtered on.
        string[] fields = records.Count > 0 ? records[0].Keys.ToArray() : [];
        string? Field(string name) => fields.FirstOrDefault(f => f.Equals(name, StringComparison.OrdinalIgnoreCase));

        IEnumerable<Dictionary<string, object?>> result = records;
        IOrderedEnumerable<Dictionary<string, object?>>? sorted = null;
        foreach (var (key, value) in query)
        {
            if (Parameter().Match(key) is not { Success: true } parameter || Field(parameter.Groups[2].Value) is not { } name)
            {
                continue;
            }
            if (parameter.Groups[1].Value == "filter")
            {
                // contains(an), startsWith(an), equals(an), …: the value between the parentheses.
                string text = Condition().Match(value.ToString()) is { Success: true } condition ? condition.Groups[1].Value : value.ToString();
                result = result.Where(r => Text(r[name]).Contains(text, StringComparison.OrdinalIgnoreCase));
            }
        }
        foreach (var (key, value) in query)
        {
            if (Parameter().Match(key) is not { Success: true } parameter || parameter.Groups[1].Value != "sort" || Field(parameter.Groups[2].Value) is not { } name)
            {
                continue;
            }
            bool descending = value.ToString().Equals("desc", StringComparison.OrdinalIgnoreCase);
            sorted = sorted is null
                ? descending ? result.OrderByDescending(r => r[name], Comparer) : result.OrderBy(r => r[name], Comparer)
                : descending ? sorted.ThenByDescending(r => r[name], Comparer) : sorted.ThenBy(r => r[name], Comparer);
        }
        var filtered = (sorted ?? result).ToList();

        IEnumerable<Dictionary<string, object?>> page = filtered;
        if (int.TryParse(query["psize"], out int pageSize) && pageSize > 0 && int.TryParse(query["page"], out int pageIndex) && pageIndex >= 0)
        {
            page = filtered.Skip(pageIndex * pageSize).Take(pageSize);
        }

        var body = new { totalCount = filtered.Count, records = page.ToList() };
        string? callback = query["callback"].FirstOrDefault() ?? query["_callback"].FirstOrDefault();
        if (callback is not null && Callback().IsMatch(callback))
        {
            return Results.Text($"{callback}({JsonSerializer.Serialize(body)});", "application/javascript");
        }
        return Results.Json(body);
    }

    private static string Text(object? value) => value switch
    {
        JsonElement { ValueKind: JsonValueKind.String } element => element.GetString() ?? "",
        JsonElement { ValueKind: JsonValueKind.Null } => "",
        JsonElement element => element.GetRawText(),
        _ => value?.ToString() ?? "",
    };

    /// <summary>Numbers by value, everything else as text ignoring case; empty values first.</summary>
    private static readonly Comparer<object?> Comparer = Comparer<object?>.Create((a, b) =>
        a is JsonElement { ValueKind: JsonValueKind.Number } x && b is JsonElement { ValueKind: JsonValueKind.Number } y
            ? x.GetDouble().CompareTo(y.GetDouble())
            : string.Compare(Text(a), Text(b), StringComparison.OrdinalIgnoreCase));

    [GeneratedRegex(@"^(sort|filter)\((\w+)\)$")]
    private static partial Regex Parameter();

    [GeneratedRegex(@"^\w+\((.*)\)$")]
    private static partial Regex Condition();

    [GeneratedRegex(@"^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$")]
    private static partial Regex Callback();
}
