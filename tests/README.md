# Tests

The product's tests are [Vitest](https://vitest.dev) specs in [`spec/`](spec). They run
in a real, headless Chromium (Vitest browser mode with the Playwright provider) against the
**sources**: no product build is needed.

## Running the tests

Once, after `npm ci`, install the browser Playwright drives:

```bash
npx playwright install chromium               # CI on Linux: npx playwright install --with-deps chromium
```

Then, at the root of the repository:

| Command | What it does |
|---|---|
| `npm test` | Runs every spec once, headless. Exits non-zero when a test fails. |
| `npm run test:watch` | Watch mode with the browser visible: re-runs on change; the Vitest UI shows each spec's page. |
| `npm run test:coverage` | Runs once and reports coverage of `src/js`, without the locale files (text summary, `coverage/index.html`, `coverage/lcov.info`, and the JSON reports CI posts on pull requests). |
| `npx vitest run tests/spec/grid/paging` | Runs one folder or file. |
| `npx vitest run -t "page drop-down"` | Runs the tests whose name matches. |

### jQuery versions

The `JQUERY` environment variable picks the jQuery line; each line pairs a jQuery with the jQuery UI
that supports it ([`harness/server/jquery.mjs`](harness/server/jquery.mjs)). All of them are npm
aliases in `package.json`, installed side by side.

| `JQUERY` | jQuery | jQuery UI |
|---|---|---|
| `3` (default) | 3.8.x | 1.14.x |
| `4` | 4.1.x | 1.14.x |
| `1.9` | 1.9.1 | 1.13.x |
| `3,4` or `all` | each line as its own Vitest project (`jquery-3`, `jquery-4`, …) | |

```bash
JQUERY=4 npm test                     # bash
$env:JQUERY = 'all'; npm test         # PowerShell
```

For what each line is expected to report today, see [Known product bugs](#known-product-bugs).

## Known product bugs

The code base is old, and bugs that customers have not reported are fixed sparingly to limit the risk
of regressions. So only three kinds of defect get a test that fails until they are fixed:

- a **critical** defect: an exception in normal use, wrong or lost data, a security problem, or a core
  feature that does not work;
- a **regression**, however small: behaviour that used to work and broke, for example something that
  works on jQuery 3.x and 1.9.1 but not on jQuery 4 because jQuery 4 changed behaviour (such as
  `.attr(name, false)` now removing the attribute). Regressions are always logged.
- a **memory leak**, however small: event handlers, elements, timers or data that a widget or feature
  leaves behind when it is destroyed, which keep it in memory (for example handlers bound to an
  element that `destroy` does not unbind). Leaks are always logged, and they are fixed where they are
  found.

Such a test never gets `it.fails`, `it.skip`, `it.todo` or an exclusion. A red run then points at work
that is still open, and the test turns green by itself when the fix lands. Each such test carries the
bug's key in its name or in a comment directly above it, and the key is listed here with its issue.

Any other defect gets no issue and no failing test, and no test that locks in the wrong behaviour
either: leave that check out and list it in the pull request under *Noticed, not logged*.

The tests that are red for a known product bug:

| Key | Defect | Red tests | Lines | Issue |
|---|---|---|---|---|
| `TIMEPICKER-LIST-OFFSET` | igTimePicker looks its value up in its list of today's times by `Date#toTimeString`, which includes the offset from UTC, so in a time zone with daylight saving time a value on a day with another offset is never found: the list selects no item, and with `isLimitedToListValues` the value is refused and cleared (lost data) | `editors/time-picker/drop-down.spec.js` › *selects the item of a value on a day whose offset from UTC is not today's*, *with isLimitedToListValues, keeps a value on a day whose offset from UTC is not today's when its time is in the list* | all, but only in a time zone with daylight saving time (Europe/Sofia); green in UTC, where CI runs | #2394 |
| `DATEEDITOR-SELECTED-DATE-EMPTY` | igDateEditor's `getSelectedDate`, the documented way to read the date in the text data modes, throws a TypeError when the editor is empty | `editors/date-editor/value.spec.js` › *returns null when it is empty, in dataMode date*, *… in dataMode displayModeText* | all | #2418 |
| `DATEEDITOR-OFFSET-DST` | With `displayTimeOffset`, igDateEditor keeps the time at the offset as the local time of a Date: a time at the offset that the browser's time zone skips for daylight saving time is shown and taken an hour later, and the value moves an hour when the editor gets and loses focus (wrong data); a spin of the day without focus across the browser's change moves the time an hour | `editors/date-editor/time-zones.spec.js` › *shows a time at the offset that the browser skips, and keeps it when it gets and loses focus*, *takes a typed time at the offset that the browser skips*, *keeps the time at the offset when it spins the day without focus across a daylight saving change of the browser* | all, but only in a time zone with daylight saving time (Europe/Sofia); green in UTC, where CI runs | #2419 |
| `DATEEDITOR-REPEATED-HOUR` | igDateEditor reads its edit text back on blur, and the text of a time in the second of the two hours that the end of daylight saving time repeats reads as the first: the value moves an hour earlier when the editor gets and loses focus, though nobody edited it (wrong data) | `editors/date-editor/time-zones.spec.js` › *keeps a value in the second of the two hours when it gets and loses focus* | all, but only in a time zone with daylight saving time (Europe/Sofia); green in UTC, where CI runs | #2420 |
| `DATEEDITOR-OFFSET-RUNTIME` | `displayTimeOffset` set at runtime while igDateEditor does not have focus changes its display text but not its edit text, which it reads back at the new offset on blur: the value moves by the difference when the editor gets and loses focus (wrong data) | `editors/date-editor/time-zones.spec.js` › *shows its edit text at a displayTimeOffset set at runtime without focus, and keeps its value when it gets and loses focus* | all | #2425 |
| `DATEPICKER-YEARSHIFT-PICK` | With `yearShift`, igDatePicker takes a day picked in its calendar in the year minus `yearShift` (1474 for a day picked in 2017 with a shift of 543): the calendar shows the year without the shift, and the pick takes the shift off once more (wrong data) | `editors/date-picker/picking.spec.js` › *with yearShift, takes a picked day in the year the calendar shows, and shows it with the shift* | all | #2449 |
| `DATEPICKER-OPTIONS-MAXDATE` | `maxDate` of igDatePicker's `datepickerOptions` does not become its `maxValue` when it is given without `minDate` at creation, or together with `minDate` at runtime (where the calendar loses it too), so the editor holds and submits dates past it (wrong data) | `editors/date-picker/options.spec.js` › *takes maxDate of datepickerOptions given without minDate as maxValue when it is created*, *takes minDate and maxDate of datepickerOptions set together at runtime as its limits, also in the calendar* | all | #2450 |

A test's name (or the comment above it) carries the key and the issue number, for example
`// Known bug <KEY>, #<issue> (tests/README.md): …`. When a fix lands, its tests turn green: remove the
row and the key in the same pull request.

Every test passes on every jQuery line, except the tests the table lists for that line. Any other red
test is a regression. The number of tests is not recorded here: it changes with the specs, and each
pull request states its own count.

CI (`.github/workflows/igniteui-ci.yml`) runs the same three jQuery versions as the jobs
`Tests (jQuery 3)`, `Tests (jQuery 1.9)` and `Tests (jQuery 4)`. A job is green unless the table lists
a known bug for its line. To tell an intended red job from a broken one, compare the job's failure
annotations with the table. Each job uploads `test-results-jquery-<version>` with the JUnit report.

`Tests (jQuery 3)` also measures coverage. It posts a comment on the pull request with the totals and
the coverage of the files the pull request changes, writes the same report to the job summary, and adds
the full report to its artifact. The report is written even when tests fail.

The `Coverage` job then compares the totals with those of the master commit the pull request merges
into, from the `coverage-summary` artifact of the latest master run of that commit or an ancestor of it
(`npm run coverage:compare`, `build/compare-coverage.mjs`). It fails when lines, statements, functions or
branches fall more than 0.01 percentage points, and lists the files whose covered lines fell in its job
summary. The percentages come from the covered and total counts, not the rounded `pct` fields. Unchanged
sources give the same coverage from run to run within a line of timer-dependent code (about 0.003
points), so the tolerance only absorbs that. Without a baseline (none yet, or older than the artifact's
90 days) the job passes with a notice. To compare locally, download a `coverage-summary` artifact and run
`npm run coverage:compare -- --base <its coverage-summary.json>` after `npm run test:coverage`.

## Layout

```
tests/
  spec/                 Vitest specs, one folder per control and feature
    bundles/            checks of what the combined files (infragistics.dv.js, …) carry
    grid/paging/        *.spec.js plus pager.js, a page object for the pager markup
    harness/            checks of the harness itself
  harness/              helpers the specs import as `#harness`
    server/             Node side: source resolution, the raw file server, jQuery lines
  data/                 shared test data (functions returning fresh copies)
  unit/                 the QUnit tests of the open-source controls, until they are ported
```

## Writing a spec

```js
// tests/spec/grid/<feature>/navigation.spec.js
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';

const $ = await loadIgnite({ modules: ['igGridPaging', 'igGridUpdating'] });

describe('igGridPaging navigation', () => {
    it('shows the next page when next is clicked', async () => {
        const $grid = await createGrid({
            columns: productColumns(), autoGenerateColumns: false, dataSource: products(),
            features: [{ name: 'Paging', pageSize: 10 }],
        });

        await click($grid.closest('.ui-iggrid').find('.ui-iggrid-nextpage'));

        expect(dataRows($grid).first().children().first().text()).toBe('11');
    });
});
```

### Loading the product: `loadIgnite`

`await loadIgnite({ modules, locale, regional, libraries, theme })` at the top of the spec loads what
the spec needs into its page, as classic scripts in dependency order, and returns `$`.

- `modules` — widget names (`igGridPaging`) or module names (`infragistics.ui.grid.paging`,
  `modules/i18n/regional/infragistics.ui.regional-ja`). Dependencies come from each module's AMD
  `define([...])` list, so naming the feature is enough.
- `locale` — `en` by default; the localization file of every loaded module is loaded first, the way
  the combined files carry them.
- `regional` — extra regional settings to load, for example `['ja']`.
- `libraries` — third-party libraries the product works with but does not depend on, loaded right
  after jQuery: `['jsrender']` for `templatingEngine: "jsRender"`. They are npm packages listed in
  `LIBRARIES` in `harness/server/sources.mjs`. A module that names one of them in its AMD wrapper
  loads it without being asked: the Knockout extensions in `js/extensions` bring Knockout, the
  global `ko` (see `spec/knockout/knockout.js`). `['knockout.mapping']` adds the Knockout mapping
  plugin (`ko.mapping`), which pages use to build view models from JSON, after Knockout.
- `theme` — a folder under `css/themes` (`infragistics` by default) or `false`. The structure style
  sheet of every loaded control is added automatically (`infragistics.ui.grid.*` →
  `structure/modules/infragistics.ui.grid.css`).

Files come from two sources with the build's precedence: the controls in `src`, open-source and
commercial, then the xplatform package's unminified `Debug/` files. They are served byte for byte at their real paths, not through Vite's module
pipeline, so non-strict code runs as shipped and V8 coverage maps back to the files.

Each spec file runs in its own iframe, so what one file loads does not leak into another. Tests in
one file share the loaded scripts but not the DOM.

### The combined files: `loadBundles`

`await loadBundles({ bundles: ['core', 'dv'], then: ['modules/encoding/infragistics.encoding_shift_jis'] })`
builds the page of someone who uses `infragistics.core.js` and `infragistics.dv.js`: the files in the
lists of `build/bundles.mjs`, in their order, with **no** dependency resolution, so a module the bundle
does not carry is missing, as it is on that page. `then` loads modules on their own after the bundles.
A file a list names that is in none of the sources fails the call, as it fails the build. Use it only
to check what a bundle carries; `loadIgnite` is for everything else.

### The product as a folder: `/product`

The Infragistics loader (`$.ig.loader`) builds its URLs from the `js/` and `css/` folders of the
shipped package (`scriptPath`, `cssPath`). For such code the test server shows the sources as one
folder, `/product/js/` and `/product/css/` ([`harness/server/product-folder.mjs`](harness/server/product-folder.mjs)).
A request there is redirected to the file `loadIgnite` would load for it, from the two sources with
the same precedence and names matched without regard to case; `css/` is `src/css`, and a
file in none of the sources is a 404. Coverage keeps the `/product` URLs, so what runs from there does
not count towards the coverage of `src/js`. The loader specs (`spec/loader/loader.js`) start
from a page with only jQuery, jQuery UI and the loader, because the loader skips files that are
already on the page.

### Helpers (`#harness`)

| Helper | Use |
|---|---|
| `createGrid(options)` | Creates an igGrid on a `<table>` with a unique id in the fixture and resolves once it has rendered (after the response, for remote data). |
| `mount(widget, options, { tag })` | The same for any widget; returns the jQuery object. |
| `fixture()`, `uniqueId(prefix)`, `track($el, widget)` | The container tests render into; unique ids (widgets derive child ids from them); register a widget created by hand for cleanup. |
| `dataRows`, `rowTexts`, `columnTexts`, `renderedRecordIds` | Read what an igGrid rendered. |
| `click`, `hover`, `unhover`, `type`, `press`, `fill`, `dragAndDrop` | Real user input through Vitest's `userEvent` (Playwright): trusted events in the order a user produces them. |
| `trigger(el, type, props)` | A synthetic jQuery event. Last resort; say in the test why real input cannot do it. |
| `waitForEvent($el, 'iggridpagingpageindexchanged')` | Resolves the next time a widget event fires; start waiting before acting. |
| `recordEvents($el, [names])` | Collects events with their `ui` arguments, to assert order and payload. |
| `nextFrame()`, `delay(ms)` | Waits. Prefer `await expect.poll(() => value).toBe(x)` or `vi.waitFor`; use `delay` only for a product timer, with a comment. |
| `fakeRemote(...handlers)`, `http`, `HttpResponse`, `jsonp`, `odataPage` | Fake remote data with [MSW](https://mswjs.io) request handlers, caught in the page around XHR and `fetch`: `$.ajax` (JSON, XML, same-origin JSONP) is answered on every jQuery line without patching jQuery or the product. |

After every test the harness destroys mounted widgets, empties the fixture, removes anything else left
in `<body>` (drop-downs, tooltips) and removes the test's request handlers.

## Porting QUnit tests

The QUnit tests of the open-source controls, in [`unit/`](unit), are ported to Vitest with this setup
(#2315). The Grunt and karma setup that ran them no longer installs, so they do not run until they are
ported.
The old tests were not written well, but their cases were built with intent, and many of them are
regression tests added after a bug was found. **The gate of a port is the test cases:** every old
test case, meaning what it set out to check, has a new test that checks it, or the pull request says
why it was dropped. A full rewrite is fine. The number of assertions is not expected to match: many old
assertions could not fail or repeated each other. Port one page per pull request; for `unit/`, one
control's folder, or one test file of a large folder.

1. **Read the old page and list the intent of each test.** Note the bug or work item number in its
   comment, if any. Expect noise: many tests check several unrelated things, and some check nothing
   (see the pitfalls). Commented-out tests check nothing; mention them in the mapping.
2. **Group by behaviour, not by old module.** One spec file per area a reader would look for
   (rendering, navigation, options, remote data, interaction with other features). Name tests after the
   behaviour (`'stays on the last page when next is clicked there'`), keep bug numbers in a comment.
3. **Load only the features the file needs** with `loadIgnite`; it resolves the rest.
4. **Give every test a fresh widget.** QUnit pages often create one grid per module and let tests
   share and change it, so their results depend on order. Use the data functions in `data/`, which
   return new arrays: igGridUpdating writes into the array it is bound to.
5. **Put markup knowledge in a page object** next to the specs (see `spec/grid/paging/pager.js`) so
   the tests read as behaviour.
6. **Replace `stop()`/`start()`/`setTimeout` with `await`:** `createGrid`, `waitForEvent`,
   `expect.poll`. Most operations on local data are synchronous; check before adding waits.
7. **Replace `.trigger('mousedown')` with real input** (`click`, `hover`, `type`, `press`). If real
   input cannot work, use `trigger` and explain.
8. **Replace live URLs and mockjax with `fakeRemote`.** Answer with the shape the product expects;
   `odataPage` applies the `$skip`/`$top` that remote paging sends; `jsonp` wraps JSONP responses.
   Assert on the requests the product made when that is the behaviour (remote paging asks for one page).
9. **Do not change product code to make a test pass.** If an old assertion was wrong, write the correct
   one and note it. If the product is wrong, decide whether the defect is critical, a regression or a
   memory leak (see [Known product bugs](#known-product-bugs)):
   - **Critical, a regression or a leak:** keep the correct assertion and let the test **fail**. Log the
     defect as an issue of type Bug, add it to [Known product bugs](#known-product-bugs) with
     a key, and put the key (and the issue number) in the test's name or a comment directly above it.
     No `it.fails`, `it.skip` or exclusions. A defect that hangs the page gets a test of a symptom that
     fails without hanging, never one that triggers the hang.
   - **Anything else:** leave the check out, log nothing, and list it in the pull request under
     *Noticed, not logged*.
10. **Delete the old page** in the same pull request, with anything that only it used.
11. **Record the mapping in the pull request:** every old test case and the new test (or tests) that
    check it, and every case you dropped and why. Reviewers check the mapping, case by case; the old
    and new test counts are context, not a target.
12. **Run it several times** (`npm test` three times in a row), and once each with `JQUERY=1.9` and
    `JQUERY=4`. The only red tests should be the ones in [Known product bugs](#known-product-bugs); add a
    new one to its table in the same pull request.

### Pitfalls found so far

- **QUnit 1 assertions that cannot fail.** `equal` compares with `==`; `throws(fn, "text")` treats the
  string as the message, not the expected error; assertions inside a `catch` pass when nothing throws;
  selectors that can never match make "is removed" checks pass (the old paging destroy test looked
  for the drop-down inside the `<table>`). Check that each new assertion can fail.
- **Order-dependent expectations.** Old expected values sometimes include rows added by an earlier
  test (`of 26 records` for 25 products). Work out the value from the test's own setup.
- **igEditor ids start with a digit** (`1795017788053EditingInput`). Vitest 5.1's `userEvent.type` and
  `fill` locate elements by a CSS path that breaks on such ids; the harness `type` clicks and then
  uses the keyboard instead.
- **One class on two elements.** The paging drop-down's class is on its wrapping `<div>` and on the
  editor `<span>`; jQuery picks the first. Select by tag too.
- **`rendered` fires once**, at the end of the first data render. After `dataBind`, wait for
  `iggriddatarendered`.
- **No service workers.** All spec iframes share one origin. With files running in parallel, MSW's
  service worker made other files' iframes hang at start-up (about 1 run in 8), even when each file
  scoped its worker to its own iframe. `fakeRemote` therefore intercepts in the page instead
  (`@mswjs/interceptors` around XHR and `fetch`). Do not call MSW's `setupWorker`.
- **Fake endpoints must be same-origin** (`/api/…`). jQuery 1.9, 3 and 4 send same-origin JSONP over
  XHR, which the interceptor sees; cross-origin JSONP is a `<script>` tag, which it does not.
- **Real input needs a visible element.** The viewport is 1280×1024; Playwright scrolls an element into
  view but will not click one that is hidden or covered.
- **Wait for the state you act on, not for time.** Drop-downs and dialogs animate, and many ignore
  clicks while they do (igGridGroupBy's layouts drop-down slides for 400ms; igGridColumnMoving's
  drop-down for about 200ms). A click during the animation can be lost or land on something that is
  still in the way, and only on a busy machine. Before the next click, wait until the element is in
  the state you need and no longer `:animated` (`expect.poll`, as `selectLayout` in
  `spec/grid/groupby/group-by-dialog.js` does), or wait for the widget's event for the end of the
  animation. Do not wait for the first of several events either (one filter per key press): wait for
  the one that matches the state. Tests that still fail now and then are tracked in #139.
- **Scrollbars take room, as they do for users.** Playwright starts headless Chromium with
  `--hide-scrollbars`; `vitest.config.mjs` turns that off, and a harness test fails if scrollbars are
  hidden again. Take sizes that depend on a scrollbar from `$.ig.util.getScrollWidth()` and
  `getScrollHeight()` instead of writing them as numbers. A horizontal scrollbar takes height from the
  rows (fewer rows fit with virtualization), and a grid's last column reaches under the vertical
  scrollbar, padded by its width.
- **AMD dependencies the harness does not provide** fail with a clear message. A third-party library
  the product names there goes into `LIBRARIES` in `harness/server/sources.mjs`, as a dev dependency
  (Knockout is there). Libraries a page only uses itself, such as the Knockout mapping plugin
  (`knockout.mapping`), need an entry too, and the spec asks for them with `libraries`; a plugin
  is listed in `PLUGIN_OF` there with the library it extends, which then loads before it.
- **Aim the mouse at the widget, not at a part a layer may cover.** Playwright clicks and hovers an
  element only when it gets the pointer at that point, and otherwise waits until the action times out
  (5 s). Widgets that show a layer when the pointer arrives cover their own parts: igRating's hover votes
  lie over its votes, so a click on a vote never lands. Click the container at a `position` instead
  (`votePoint` in `spec/rating/rating.js`). Aim off the centre when the result depends on the point: at
  the centre of a square part, x and y are the same, and a widget that reads the wrong one still passes.
- **The test browser is not "Chrome" to the product.** `$.ig.util.isChrome` is `window.chrome`, which
  Playwright's headless Chromium does not have, so the product takes the code paths it has for other
  browsers. The editors, for one, apply `selectionOnFocus` at once instead of on Chrome's 100 ms timer,
  so the old tests' waits after focusing an editor are not needed (`focusSettled` in
  `spec/editors/editors.js` still waits if the product would use the timer). Chrome-only branches get
  no coverage.
- **jQuery keeps handlers of its own.** jQuery 3.4 and later leave a `focus` and a `blur` handler (and
  `click` on checkboxes) on an element that once had such handlers, after every `.off()`. They have
  `namespace: false` in `$._data(element, 'events')`; leave them out before calling anything left
  there a leak (`spec/combo/rendering.spec.js` does).
