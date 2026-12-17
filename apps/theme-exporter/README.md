# Theme exporter

The Bootstrap theme generator of igniteui.com (`/bootstrap-theme-generator`). It makes an Ignite UI theme that matches a
Bootstrap 3 theme. Customers can:

- pick one of four Bootstrap 3 themes (default, superhero, flatly, yeti), see the Ignite UI widgets in its matching
  Ignite UI theme, and download that theme;
- customize the theme's LESS variables, preview the result, and download it;
- upload their own Bootstrap `variables.less`, then download the matching theme right away or customize it first.

A download is the whole theme (LESS, compiled CSS and images), its LESS files, or the compiled CSS. The app runs on
ASP.NET Core on .NET 10, in English and Japanese. It was ported from the ASP.NET MVC 5 app in
IgniteUI/igniteui-jquery#203.

```
apps/theme-exporter/
  Infragistics.ThemeExporter.slnx
  ThemeExporter/                    the app
    Program.cs                      settings, the product files, the pipeline
    package.json, .npmrc            the product: @infragistics/ignite-ui-full, from the licensed npm feed
    Application/Themes/             the variables, the LESS compiler, the downloads
    Controllers/                    the pages
    Views/, Content/Strings*.resx   the pages, in English and Japanese
    wwwroot/                        the page script and styles, Bootstrap 3's theme CSS for the preview, the images
  ThemeExporter.Tests/              unit tests and in-memory app tests
```

## How it works

- **The product comes from npm.** `@infragistics/ignite-ui-full` is pinned in `ThemeExporter/package.json`, at the same
  version as the samples browser's.
  - `npm ci` installs it, and the publish copies its `en` and `ja` folders.
  - The app serves them as `/igniteui` in the request's language, and compiles the Bootstrap 3 themes of the `en`
    folder, which are the same in both.
  - Updating the product is a version change in `package.json`. Dependabot can't do it for this feed.
- **Compiling** works as in the MVC 5 app:
  - the theme's `infragistics.theme.less` gets its imports inlined, with the visitor's variables in place of
    `variables.less`;
  - dotless (`dotless.Core` 1.6.7, the same compiler) compiles it;
  - `icons-styles.css` goes in front.

  The variables compiled are the theme's own with the visitor's applied, so a variable missing from an uploaded file
  keeps the theme's value. Compiled CSS is cached in memory by a hash of its input.
- **The output matches the product's themes.** A theme's unchanged variables compile to the same selectors,
  properties and colors as the `infragistics.theme.css` the product ships. The text differs, because the product
  builds its themes with less.js and a CSS optimizer (`CompilerTests`).
- **Stateless.** Nothing is kept between requests: no session, no per-visitor folder. The only cookie is the
  antiforgery cookie of the pages with forms.
  - The customize, preview and upload pages carry the visitor's variables in their form and post them with every step.
  - Each preview and download is built in the response.
  - So any instance can serve any request, and no request names a file.
  - The MVC 5 app's `Download?fileLocation=` path injection (IgniteUI/igniteui-jquery#81) went with its folders.
- **A visitor's variables are data, not LESS:**
  - only `@name: value;` lines are read;
  - a value that could end the statement, open a block, start a comment, import or read a file (`@import`, `url(`,
    `data-uri(`, `image-size(`), or contain markup (`<`, `>`) is refused, with the variable's name in the error;
  - the variables are written back as plain assignments;
  - dotless gets a file reader that refuses every file, because the app inlines the theme's own imports itself.
- **Antiforgery tokens.** Every form carries an antiforgery token (`@Html.AntiForgeryToken()`), and every post is
  refused without it (`[ValidateAntiForgeryToken]`, 400). The keys that protect the tokens are kept in
  `ThemeExporter:DataProtectionKeysPath` (see *Hosting*). The pages with a token are sent as `private, no-cache`, not
  with ASP.NET Core's `no-store`, with which Back from the preview loses the visitor's variables: Firefox doesn't
  restore the fields, and browsers ask to resubmit the form of a page that was the response to a post.
- **Preview:** the preview frame gets the compiled CSS as a `data:` URL, with its image and font URLs pointed at the
  theme's folder, so the CSS can't end the markup it is in. It runs the product's licensed `core`, `lob` and `dv`
  scripts.

Bootstrap 4 isn't offered. The product's Bootstrap 4 theme is built on the Bootstrap 4.0 alpha variables, which an
application on Bootstrap 4.x can't feed its variables into; the product is to support Bootstrap 4.6 first
(IgniteUI/ignite-ui#2306).

## Running it

```sh
cd apps/theme-exporter/ThemeExporter
npm ci                                # the licensed npm feed: sign in with your own account (see ../../../README.md)
dotnet run                            # http://localhost:5100/bootstrap-theme-generator, English
dotnet run --launch-profile http-ja   # http://localhost:5101/bootstrap-theme-generator, Japanese
```

- `http://ja.localhost:5100/bootstrap-theme-generator` also shows the Japanese site (Development only,
  `Localization:Hosts`).
- The page's scripts and styles (the samples browser's `all.js` and `all.css`) come from the samples browser's files in
  this repository, served under `/bootstrap-theme-generator/_samples-browser` (`ThemeExporter:SamplesBrowserAssets` in
  `appsettings.Development.json`). No deployed samples browser is needed.
- The app has no secrets, and nothing needs to be set.

## Settings

All settings are in `appsettings.json`, with comments. A deployment changes them with environment variables, where `:`
becomes `__` (for example `Localization__Culture`).

| Section | What it holds |
|---|---|
| `Localization` | `Culture`: `en` or `ja`, one deployment per language. `Hosts` (Development): host names that show the other language. |
| `ThemeExporter` | `PathBase` (`/bootstrap-theme-generator`), `ProductFiles` (the npm package's folder), `MaxVariablesBytes` (256 KB), `MaxConcurrentCompilations` (0: the number of processors), the links in the product bar (`SamplesBrowserRoot`, `NavigationAssetsPath`, `SamplesUrl`, `ScriptCombinerUrl`, `HelpDocUrl`, `MainApiUrl`, `CanonicalUrl`), `SamplesBrowserAssets` (local runs), `DataProtectionKeysPath` (the antiforgery keys; empty: one set per instance), and `GADomain` (empty: no analytics). Values for Japanese go under `Cultures:ja`. |
| `IgChrome` | `Snapshot` (`production` in Production, `staging` otherwise), `Root`, `JapaneseFallbackToEnglish`. |

## Hosting

The app runs on Linux, like the other igniteui.com apps on AWS. The deploy job is not part of this repository yet
(IgniteUI/igniteui-jquery#33).

```sh
cd apps/theme-exporter/ThemeExporter
npm ci
dotnet publish -c Release -o <folder>
cd <folder>
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=en ASPNETCORE_URLS=http://+:5000 ./Infragistics.ThemeExporter
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=ja ASPNETCORE_URLS=http://+:5001 ./Infragistics.ThemeExporter
```

- **The published folder** (about 120 MB) holds the app, the product's `en` and `ja` files and the ig-chrome snapshot.
  It needs the ASP.NET Core 10 runtime and nothing else: the server needs neither npm nor the feed.
- **One deployment per language.**
- **Any number of instances, sharing their data protection keys.** The app keeps no state, but a form's antiforgery
  token is checked with the keys of the instance that gets the post. Instances behind one load balancer keep their keys
  in one folder on a shared volume: `ThemeExporter__DataProtectionKeysPath=<folder>`. Without it each instance has its
  own keys (in the user profile, or only in memory when there is none), so a post that reaches another instance is
  refused, and so is a post after a restart or redeploy that lost the keys. A visitor whose post is refused loads the
  page again.
- **Routing:** `/bootstrap-theme-generator` on www.igniteui.com and jp.igniteui.com goes to the app of that language.
  The samples browser on the same host must keep serving `/js/all.js` and `/css/all.css`, which the pages load.
- **No outbound access** is needed. The preview loads one sample image from www.igniteui.com in the visitor's browser.

## Tests

```sh
cd apps/theme-exporter/ThemeExporter && npm ci && cd ..
dotnet test Infragistics.ThemeExporter.slnx
```

The tests compile the product's real themes, so they need the npm package.

- **Unit tests** cover:
  - the variables: Bootstrap's sections, merging, refused values;
  - the compiler: each theme's unchanged variables against the shipped CSS, a customized color, compile errors, the
    refused file reads and imports, the preview's URLs;
  - the downloads.
- **App tests** (`WebApplicationFactory`, both languages) cover:
  - the pages and the starter downloads;
  - a customized color in the preview and the downloads, and an uploaded file downloaded right away or customized and
    reset (IgniteUI/ignite-ui#2236);
  - refused variables, uploads that are too large or not `.less`;
  - requests that try to read other files;
  - the security headers, the antiforgery check and its cookie, and that Back can restore the pages with forms.

`theme-exporter-ci.yml` runs them on pull requests that change the app, `apps/shared` or the samples browser's page
assets, and checks that the app publishes.
