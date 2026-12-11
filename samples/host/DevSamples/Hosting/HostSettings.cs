namespace IgniteUI.DevSamples.Hosting;

/// <summary>A jQuery release and the jQuery UI release that supports it, under node_modules: the folder that holds
/// jquery.js, and the jQuery UI package.</summary>
public sealed record JQueryLine(string JQuery, string JQueryUi);

/// <summary>
/// What a viewer picked in the host's toolbar: the jQuery line /lib serves, the product's locale and its theme. Kept in
/// cookies, so every request of a page agrees, and set with <c>?jquery=4</c>, <c>?locale=ja</c> or <c>?theme=metro</c>
/// on any URL, so a link to a sample can carry them (the toolbar calls /_host/settings).
/// </summary>
public sealed record HostSettings(string JQuery, string Locale, string Theme)
{
    public const string JQueryCookie = "devsamples-jquery";
    public const string LocaleCookie = "devsamples-locale";
    public const string ThemeCookie = "devsamples-theme";

    /// <summary>
    /// The lines the tests run against (packages/igniteui/Tests/harness/server/jquery.mjs), from the npm aliases of
    /// packages/igniteui, so switching needs no install. 3 is the default there too.
    /// </summary>
    public static readonly IReadOnlyDictionary<string, JQueryLine> JQueryLines = new Dictionary<string, JQueryLine>
    {
        ["3"] = new("jquery-3/dist", "jquery-ui-1.14"),
        ["4"] = new("jquery-4/dist", "jquery-ui-1.14"),
        // jQuery UI 1.14 needs jQuery 1.12 or later.
        ["1.9"] = new("jquery-1.9", "jquery-ui-1.13"),
    };

    /// <summary>The two languages the product ships in (en and ja builds); they differ in the loader's default locale
    /// and in what infragistics.core.js carries.</summary>
    public static readonly IReadOnlyList<string> Locales = ["en", "ja"];

    /// <summary>
    /// The themes the product ships, as folders of css/themes. The default is the one the pages link; the host serves
    /// the picked one in its place (<see cref="ProductFiles"/>).
    /// </summary>
    public static readonly IReadOnlyList<string> Themes =
    [
        "infragistics", "infragistics2012", "ios", "metro",
        "bootstrap3/default", "bootstrap3/flatly", "bootstrap3/superhero", "bootstrap3/yeti", "bootstrap4/default",
    ];

    public static readonly HostSettings Default = new("3", "en", "infragistics");

    private static readonly object Key = new();

    public static HostSettings Get(HttpContext context) => context.Items[Key] as HostSettings ?? Default;

    /// <summary>Reads the settings of a request, and stores the ones given in the query string as cookies.</summary>
    public static Task Apply(HttpContext context, RequestDelegate next)
    {
        string jquery = Pick(context, "jquery", JQueryCookie, JQueryLines.Keys, Default.JQuery);
        string locale = Pick(context, "locale", LocaleCookie, Locales, Default.Locale);
        string theme = Pick(context, "theme", ThemeCookie, Themes, Default.Theme);
        context.Items[Key] = new HostSettings(jquery, locale, theme);
        return next(context);
    }

    private static string Pick(HttpContext context, string parameter, string cookie, IEnumerable<string> allowed, string fallback)
    {
        string? fromQuery = context.Request.Query[parameter];
        if (fromQuery is not null && allowed.Contains(fromQuery))
        {
            context.Response.Cookies.Append(cookie, fromQuery, new CookieOptions
            {
                Path = "/",
                HttpOnly = true,
                Secure = context.Request.IsHttps,
                SameSite = SameSiteMode.Lax,
                IsEssential = true,
                MaxAge = TimeSpan.FromDays(365),
            });
            return fromQuery;
        }
        string? fromCookie = context.Request.Cookies[cookie];
        return fromCookie is not null && allowed.Contains(fromCookie) ? fromCookie : fallback;
    }
}
