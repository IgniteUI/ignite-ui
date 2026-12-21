# Script combiner

The "download a custom build" page of igniteui.com (`/download`). Customers pick controls, a locale, a theme and a
version, and get a zip with:

- one combined `infragistics.js`;
- the combined structure CSS, with its images and fonts;
- the theme.

It runs on ASP.NET Core on .NET 10, in English and Japanese. It was ported from the ASP.NET MVC 5 app in
IgniteUI/igniteui-jquery#191.

```
apps/script-combiner/
  Infragistics.ScriptCombiner.slnx
  ScriptCombiner/                     the app
    Program.cs                        settings, sign-in, the pipeline
    Application/Products/             the product versions: feeds, the package store, the background refresh
    Application/Combining/            the loader's catalog, the selection, the combined download
    Application/Accounts/             who gets the licensed builds (the account API)
    Controllers/                      the page, its download post and api/filelist
    Views/, Content/Strings*.resx     the page, in English and Japanese
    wwwroot/                          the page's script and styles
    descriptions.xml                  group names and widget descriptions (en, ja)
  ScriptCombiner.Tests/               unit tests and in-memory app tests
```

The page's other parts come from elsewhere:

- **Header and footer:** the Infragistics header and footer come from the ig-chrome snapshot in `apps/shared`,
  through the shared `Infragistics.IgniteUI.IgChrome` library (see `apps/shared/README.md`).
- **Scripts and styles:** jQuery, jQuery UI, prettify and the site's styles come from the samples browser of the
  same language (`/js/all.js`, `/css/all.css`), as they did for the MVC 5 app.

## How it works

- **Product versions are fetched, not committed.** The versions come from the feeds' own version lists, and
  pre-releases are not listed.
  - **Licensed users** get the latest patch of every volume since 18.1 (`Packages:OldestVolume`).
  - **Trial users** get the newest version only, as with the MVC 5 app.
  - `Packages:Licensed:Volumes` and `Packages:Trial:Volumes` set how many of the newest volumes each flavor offers
    (0: all; the defaults are 0 and 1).
  - **Licensed builds:** `@infragistics/ignite-ui-full` from the licensed npm feed
    (`packages.infragistics.com/npm/js-licensed/`). Each tarball is checked against the feed's SHA-512 integrity.
  - **Trial builds:** the `IgniteUI` (English) and `IgniteUI.JP` (Japanese) NuGet packages on nuget.org. They hold
    the trial files, with the licensing module and the watermark.
  - **Extraction:** only the deployment's language is extracted, into
    `{CachePath}/packages/{licensed|trial}/{language}/{version}/`. It goes through a temporary folder, so a
    half-written version is never used.
- **No customer waits for a fetch.**
  - At startup, the instance fetches the newest volume of each flavor before `/healthz` reports healthy
    (`Packages:VolumesBeforeReady`). Then it fetches the older volumes, newest first.
  - Every `Packages:RefreshInterval` (15 minutes), it asks the feeds again. A new patch is listed only once it is
    fetched.
  - Versions already in the cache folder are offered at startup, and while a feed is down.
- **Licensed or trial is decided on the server.** The page needs an Infragistics sign-in (OpenID Connect).
  - A user gets the licensed versions when their account lists a product with the role `User` and a number that
    starts with 40, B1, B2 or B3 (`AccountApi:EligibleProductPrefixes`).
  - Everyone else gets the trial version.
  - What the page posts does not change that (IgniteUI/igniteui-jquery#190).
- **Requests never become paths.** A version is used only if it is one of those offered to the user. Every file
  path comes from that version's own loader, and is checked to stay inside the version's folder
  (IgniteUI/igniteui-jquery#81).
- **Downloads are cached** under `{CachePath}/downloads` for an hour (`ScriptCombiner:DownloadCacheExpiration`).
  They are keyed by flavor, language, version, theme, locale and widgets, and identical requests build the zip once.

## Running it

```sh
cd apps/script-combiner/ScriptCombiner
dotnet run                            # http://localhost:5090/download, English
dotnet run --launch-profile http-ja   # http://localhost:5091/download, Japanese
```

- `http://ja.localhost:5090/download` also shows the Japanese site (Development only, `Localization:Hosts`).
- The first start fetches the newest trial version from nuget.org, which takes about 10 seconds.
- The cache is a folder in the temporary directory, unless `ScriptCombiner:CachePath` says otherwise.
- The page's scripts and styles (the samples browser's `all.js` and `all.css`) come from the samples browser's files
  in this repository, served by the app under `/download/_samples-browser` (`ScriptCombiner:SamplesBrowserAssets`
  in `appsettings.Development.json`). No deployed samples browser is needed.

`appsettings.Development.json` points the sign-in and the account API at the staging identity server. The secrets
are not in any committed file. Set the ones you have with `dotnet user-secrets`, which keeps them in your user
profile:

```sh
dotnet user-secrets set "Authentication:ClientSecret" "<staging client secret>"
dotnet user-secrets set "Authentication:Cultures:ja:ClientSecret" "<staging Japanese client secret>"
dotnet user-secrets set "AccountApi:ClientSecret" "<staging account API client secret>"
dotnet user-secrets set "Packages:Licensed:BasicAuth" "<base64 of feed-user:password>"
```

- **Without `Packages:Licensed:BasicAuth`,** no licensed version is offered: everyone gets the trial version.
- **Without `AccountApi:ClientSecret`,** nobody is eligible.
- **To run without the sign-in,** clear the authority: `dotnet user-secrets set "Authentication:Authority" ""`.
  The page is then open, and everyone gets the trial version. The app refuses to start like this in Production.
- **Sign-in needs HTTPS.** The sign-in sends the browser back to `<site>/download/signin-oidc` with a cross-site
  form post, and browsers keep the sign-in cookies for that only over HTTPS. Use the `https` launch profile
  (`https://localhost:5453/download`). The identity server's client must list that redirect URI.

## Settings

All settings are in `appsettings.json`, with comments. Secrets are left empty there:

- per machine, set them with `dotnet user-secrets`;
- per deployment, set them with environment variables, where `:` becomes `__` (for example
  `Authentication__ClientSecret`).

| Section | What it holds |
|---|---|
| `Localization` | `Culture`: `en` or `ja`, one deployment per language. `Hosts` (Development): host names that show the other language. |
| `ScriptCombiner` | `PathBase` (`/download`), `CachePath`, `DataProtectionKeysPath`, `DownloadCacheExpiration`, the links in the page (`SamplesBrowserRoot`, `NavigationAssetsPath`, `SamplesUrl`, `ThemeGeneratorUrl`, `HelpDocUrl`, `MainApiUrl`, `CanonicalUrl`), `SamplesBrowserAssets` (local runs), and `GADomain` (empty: no analytics). Values for Japanese go under `Cultures:ja`. |
| `Packages` | `OldestVolume`, `RefreshInterval`, `VolumesBeforeReady`. `Licensed`: `Volumes`, `Registry`, `Package`, **`BasicAuth`** (secret). `Trial`: `Volumes`, `FlatContainer`, `PackageIds`. |
| `Authentication` | The sign-in: `Authority`, `ClientId`, **`ClientSecret`** (secret), `ResponseType`, `Scopes`. The Japanese client goes under `Cultures:ja` (`ClientId`, **`ClientSecret`**) and is used when `Localization:Culture` is `ja`. |
| `AccountApi` | `BaseAddress`, `TokenEndpoint`, `ClientId`, **`ClientSecret`** (secret), `Scope`, `EligibleProductPrefixes`, `EligibilityCacheDuration`. |
| `IgChrome` | `Snapshot` (`production` in Production, `staging` otherwise), `Root`, `JapaneseFallbackToEnglish`. |

The secrets, and where their values are kept for a deploy job:

| Setting | What it is | Repository secret |
|---|---|---|
| `Authentication:ClientSecret` | The OpenID Connect client secret of the English site | `SCRIPT_COMBINER_STAGING_OIDC_CLIENT_SECRET` (staging) |
| `Authentication:Cultures:ja:ClientSecret` | The same, for the Japanese client | `SCRIPT_COMBINER_STAGING_OIDC_CLIENT_SECRET_JA` (staging) |
| `AccountApi:ClientSecret` | The account API's client-credentials secret | `SCRIPT_COMBINER_STAGING_ACCOUNT_API_CLIENT_SECRET` (staging) |
| `Packages:Licensed:BasicAuth` | Read access to the licensed npm feed: npm's `_auth` value, the base64 of `user:password` | None yet: a read-only feed account for the server is still to be created. `PACKAGES_INFRAGISTICS_COM_NPM_TOKEN` has the same format. |

The staging secrets are the ones the MVC 5 app had in `Web.config`; they are to be rotated (IgniteUI/igniteui-jquery#2).
The production
identity server, account API and client ids are not in this repository. A deployment sets them, along with the
secrets.

## Hosting

The app runs on Linux, like the samples browser on AWS. The deploy job is not part of this repository yet
(IgniteUI/igniteui-jquery#33).
What is still to be set up outside the repository (the feed account, the identity clients, the secrets, the
hosting) is tracked, with a checklist, in IgniteUI/igniteui-jquery#197.

```sh
cd apps/script-combiner/ScriptCombiner
dotnet publish -c Release -o <folder>
cd <folder>
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=en ASPNETCORE_URLS=http://+:5000 ./Infragistics.ScriptCombiner
ASPNETCORE_ENVIRONMENT=Production Localization__Culture=ja ASPNETCORE_URLS=http://+:5001 ./Infragistics.ScriptCombiner
```

The published folder holds the app, `descriptions.xml` and the ig-chrome snapshot. It needs the ASP.NET Core 10
runtime and nothing else. For the server:

- **One deployment per language,** each with its own settings: `Localization__Culture`, the client ids and secrets,
  the account API and the feed credential.
- **Health check:** `/healthz` (also `/download/healthz`) answers 503 until the newest volume of each flavor is
  fetched, then 200. Route traffic to an instance only when it is healthy. The first start of an instance with an
  empty cache takes about half a minute.
- **Cache volume:** put `ScriptCombiner__CachePath` on a volume that outlives the instance (for example EFS), so a
  restart or a new instance needs no fetch. Instances can share it. Without one, the cache is in the temporary
  directory and is fetched again after a restart. The licensed versions of one language take about 1 GB; the trial
  version takes about 60 MB.
- **Several instances behind one load balancer** must share their data protection keys, which protect the sign-in
  cookie and the antiforgery tokens. Set `ScriptCombiner__DataProtectionKeysPath` to a folder on a shared volume.
  Otherwise, use sticky sessions.
- **Outbound access:** `packages.infragistics.com` (licensed builds), `api.nuget.org` (trial builds), the identity
  server and the account API.
- **Behind a reverse proxy or load balancer that ends TLS,** set `ASPNETCORE_FORWARDEDHEADERS_ENABLED=true`, as long
  as the app can only be reached through it. The sign-in then builds `https://` redirect URIs and secure cookies.
- **Identity server:** each client must list `<site>/download/signin-oidc` as a redirect URI and
  `<site>/download/signout-oidc` as its front-channel logout URI, for example
  `https://www.igniteui.com/download/signin-oidc`.

## Tests

```sh
cd apps/script-combiner
dotnet test Infragistics.ScriptCombiner.slnx
```

The tests use a small synthetic product (`ScriptCombiner.Tests/Fixtures/ProductFixture.cs`) on fake feeds, with no
network and no credentials.

- **Unit tests** cover:
  - the versions, the page's `UserValue` and the path checks;
  - both feeds: the integrity check, the credential going only to the feed's host, and archive entries that try to
    leave the folder;
  - the package store: what each flavor is offered, readiness, refresh, retired patches, a feed outage;
  - the loader's catalog, the dependency order and the combined download;
  - eligibility.
- **App tests** (`WebApplicationFactory`, both languages) cover:
  - the page for each flavor, and the download;
  - IgniteUI/igniteui-jquery#190 and crafted versions;
  - `api/filelist` and the version change;
  - the sign-in, antiforgery and the security headers;
  - the samples browser's scripts and styles served from the repository, as in local runs.

`script-combiner-ci.yml` runs them on pull requests that change the app or `apps/shared`, and checks that the app
publishes.
