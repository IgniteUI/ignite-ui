# What the igniteui.com apps share

The samples browser (`apps/samples-browser`), the script combiner (`apps/script-combiner`) and the theme
exporter (`apps/theme-exporter`) are all on igniteui.com, and customers see them as one site. They show one
Infragistics header and footer, from one snapshot kept here.

```
apps/shared/
  ig-chrome/production/     the header and footer of www.infragistics.com (the marketing site's main branch)
  ig-chrome/staging/        the same from astro-staging.infragistics.com (its staging branch)
  IgChrome/                 Infragistics.IgniteUI.IgChrome: the .NET library the ASP.NET Core apps render it with
  scripts/chrome-sync.mjs   updates a snapshot
  scripts/ig-chrome-contract.mjs   the checks of the ig-chrome contract (v1)
  package.json              the sync commands; no dependencies
```

Each snapshot holds `fragment.html` (the head, header and footer parts), its CSS, JS and images under `assets/`,
and `manifest.json` (contract, build hash, source).

## Using it in an app

The header and footer are the marketing site's export, rendered the way igniteui-documentation and api-docs
render it. An app:

- reads `ig-chrome/<snapshot>/fragment.html` and checks it against the contract;
- serves the snapshot's `assets/` itself (the samples browser under `/_ig-chrome/{build}/`);
- puts the head part in its pages' `<head>` and the header and footer parts around its content.

Nothing is loaded from the marketing site at runtime except Google Fonts.

All three apps do this with the `Infragistics.IgniteUI.IgChrome` library in `IgChrome/` (net10.0):

- `IgChromeService` finds the snapshot and checks it;
- `UseIgChromeAssets` serves its assets;
- the apps' layouts render its parts.

The samples browser's README ("The header and footer") says how the snapshot is found and which one is shown. Each
app's publish copies the snapshot into the published folder.

The library also holds two more things the apps share:

- **`HostRequestCultureProvider`:** in local runs, picks the language from the host name (`ja.localhost`), since
  each language is its own deployment.
- **`SamplesBrowserAssets`:** in local runs of the script combiner and the theme exporter, serves the samples
  browser's `all.js`, `all.css` and images from its files in this repository, so no deployed samples browser is
  needed.

## Updating the snapshot

Do not edit `ig-chrome/` by hand. The marketing site's deploy is to update it the way it updates the
documentation repositories: its `sync-chrome` job runs the sync script on the export it just deployed, and
opens a pull request when the build changed. What that job needs for this repository is in IgniteUI/igniteui-jquery#75.

To update it by hand:

```sh
cd apps/shared
npm run chrome:sync          # production and staging; astro-staging is reachable from the internal network only
```

### The sync script (`scripts/chrome-sync.mjs`)

It needs Node.js 20 or later and nothing else. `package.json` has no dependencies, so `npm ci` here succeeds
and installs nothing. Run it from `apps/shared`:

```sh
node scripts/chrome-sync.mjs --source <url or path to a marketing build's dist/assets/chrome/fragment.html> --out ig-chrome/<staging|production>
```

| Input | |
|---|---|
| `--source` | The fragment's URL (`https://www.infragistics.com/assets/chrome/fragment.html`, `https://astro-staging.infragistics.com/…`), or the `fragment.html` of a local marketing build, whose `dist/` must hold the images it links. |
| `--out` | The snapshot folder: `ig-chrome/production` for the export of `main`, `ig-chrome/staging` for `staging` (`ig-chrome/production-ja` for a Japanese export). |
| `--force` | Rewrite even when the build hash is unchanged. |
| `--allow-missing` | A source that answers 404 is not an error (not published yet). |

It validates the fragment against the ig-chrome contract (v1). It writes nothing when the build hash equals
the snapshot's, and otherwise replaces the folder in one step. In GitHub Actions it sets the step outputs
`changed` (`true`/`false`) and `build`. It never reads credentials, and it fetches only from the host
`--source` names.

### Japanese

There is no Japanese export yet (jp.infragistics.com/assets/chrome/fragment.html answers 404), so Japanese
pages show the English header and footer. Once it exists, `npm run chrome:sync:ja` writes
`ig-chrome/production-ja`, and the samples browser then uses it for Japanese pages.
