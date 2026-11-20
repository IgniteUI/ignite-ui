# Changelog

All notable changes to Ignite UI for jQuery: the controls, the product packages and the ASP.NET MVC
and ASP.NET Core wrappers. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Releases are listed newest first; service releases of different lines that shipped on the same day are
listed together. Customers read the same entries in the documentation's
[General Changelog](https://www.igniteui.com/help/general-changelog).

<!--
Every bug fix and new feature in the controls (packages/igniteui/Source, or a bump of the pinned
open-source commit or the xplatform package) or in the MVC and ASP.NET Core wrappers (packages/mvc)
adds an entry under "Unreleased" in the same pull request.

- Sections, in this order: Added, Changed, Breaking Changes, Deprecated, Removed, Fixed, Security.
- Start the entry with the control or package (igGridPaging, ASP.NET Core, ...) and write it for
  customers: what they see, not how the code changed.
- End it with the issue: a link for a public IgniteUI/ignite-ui issue, "(#123)" for an issue in this
  repository. Issues of this repository are dropped when the entry is copied to the documentation.
- At release, "Unreleased" becomes "<version> - <yyyy-mm-dd>". A fix that also ships in a service
  release of another line is listed under that release's version too.
-->

## Unreleased

### Breaking Changes

- ASP.NET Core: the package no longer contains a build for .NET Framework 4.6 (`lib/net46`), which ran
  on ASP.NET Core 1.0. Microsoft supports neither any more. Applications on .NET 5 or later are not
  affected; applications that run ASP.NET Core on .NET Framework can keep using an earlier version of
  the package. (#17)

### Fixed

- igGrid: no longer throws `children.push is not a function` with jQuery 4 when it has a `height` and
  `fixedHeaders: false`, which kept such a grid from being created. jQuery 4 removed the array methods
  of jQuery objects. (#94)
- igGridPaging: `destroy` removes the page size drop-down shown above the grid. (#70)
- igGridPaging, igTreeGridPaging: `destroy` shows every record again instead of keeping the current
  page until the grid is bound again, also when the grid was given a data source instance. As
  documented, it now rebinds the grid: `dataBinding` and `dataBound` fire, and remote data is
  requested once more without paging parameters. (#71)
- igGridPaging: changing `type`, `showPageSizeDropDown`, `pageSizeDropDownLocation`,
  `showPagerRecordsLabel` or `visiblePageCount` after initialization still throws, but no longer
  changes the option's value. A refused change of `type` to `"remote"` no longer stops local paging at
  the next data bind. (#72)
- igDataSource, igHtmlEditor and the loader: no longer throw `$.trim is not a function` with jQuery 4,
  which removed `jQuery.trim`. With igDataSource this broke remote data and filtering in every control
  bound through it. ([#2302](https://github.com/IgniteUI/ignite-ui/issues/2302)) (#73)
- igGridCellMerging: no longer throws `elements.splice is not a function` with jQuery 4, which removed
  the array methods of jQuery objects. On jQuery 4 a grid grouped with igGridGroupBy did not initialize
  with cell merging, and expanding a row of an igHierarchicalGrid with a merged column threw. (#90)
- igGridHiding: no longer throws `fHCells.push is not a function` with jQuery 4 in a grid with
  multi-column headers and fixed columns, which broke fixing, unfixing, hiding, showing and moving
  columns there. (#97)
- igGridMultiColumnHeaders, igGridRowSelectors, knockout extensions: work with jQuery 4, whose
  `.attr(name, false)` removes the attribute instead of setting it to "false". With jQuery 4 the
  collapse button of a multi-column header kept the "Expand" tooltip after its group was expanded
  again, `changeLocale` skipped the buttons of collapsed groups and the deselect-all overlay of
  igGridRowSelectors, and an igHierarchicalGrid bound with knockout could create a child grid twice.
  (#133)

### Security

- ASP.NET Core: on .NET 5 the package depends on Newtonsoft.Json 13.0.3 instead of 12.0.2, which has a
  known high severity vulnerability
  ([GHSA-5crp-9r3c-p9vr](https://github.com/advisories/GHSA-5crp-9r3c-p9vr)). (#74)

## 25.1.3 - 2026-06-03

### Fixed

- Resolved CSP violations coming from the usage of inline styles in disposable element created for
  measurements ([#2292](https://github.com/IgniteUI/ignite-ui/issues/2292))

## 24.2.20 - 2026-06-03

### Fixed

- Resolved CSP violations coming from the usage of inline styles in disposable element created for
  measurements ([#2292](https://github.com/IgniteUI/ignite-ui/issues/2292))

## 25.1.2 - 2025-12-12

### Added

- Ignite UI for ASP.NET Core now supports ASP.NET Core for .NET 10 projects. For more information see
  the [Using Ignite UI for ASP.NET Core](https://www.igniteui.com/help/using-igniteui-controls-in-asp.net-core-project)
  topic.

### Breaking Changes

- Ignite UI for ASP.NET Core no longer supports ASP.NET Core 3.1.

## 24.2.12 - 2025-07-29

### Fixed

- Bug #36448 - Radial label format properties do not work. (eg. Title, SubTitles)
- Bug #37244 - Excel Library - Custom DataValidation not working
- Bug #37023 - DataChart - Tooltips are cut-off/offscreen if overflow is set to hidden
- Bug #37685 - Spreadsheet - Poor rendering of numbers formatted with Arial font

## 24.1.16 - 2025-07-29

### Fixed

- Bug #36448 - Radial label format properties do not work. (eg. Title, SubTitles)
- Bug #37244 - Excel Library - Custom DataValidation not working

## 24.2.10 - 2025-07-04

### Breaking Changes

- Separated `igTemplating` into two modules. The original `igTemplating` no longer allows conditions and
  iterations (`{{if}}` and `{{each}}` clauses). This allows it to be CSP-compliant as it doesn't rely on
  the creation of dynamic functions. To use conditions and iterations, you need to include the new
  `igAdvancedTemplating` in your loader config or as a file `infragistics.templating.advanced.js`. The
  `infragistics.core.js` bundle continues to include both modules and therefore the full functionality
  of `igTemplating`.

## 24.2.8 - 2025-05-27

### Fixed

- Replaced usage of left-over deprecated jQuery API functions
- String functions such as `startsWith` and `endsWith` are now not replaced by a polyfill in modern
  browsers

## 24.1.14 - 2025-05-27

### Fixed

- Replaced usage of left-over deprecated jQuery API functions
- String functions such as `startsWith` and `endsWith` are now not replaced by a polyfill in modern
  browsers

## 24.2.7 - 2025-04-03

### Fixed

- Replaced usage of additional deprecated jQuery API functions such as
    - setting `outline` to 0 through `jQuery.css`
    - `jQuery.isArray`
    - shorthand functions such as `keydown`, `mousedown`, `dblclick`, `focus`, `select`

## 24.1.12 - 2025-04-03

### Fixed

- Replaced usage of additional deprecated jQuery API functions such as
    - setting `outline` to 0 through `jQuery.css`
    - `jQuery.isArray`
    - shorthand functions such as `keydown`, `mousedown`, `dblclick`, `focus`, `select`

## 24.2.6 - 2025-02-28

### Fixed

- Replaced usage of deprecated jQuery API from various 3.x releases

## 24.1.11 - 2025-02-28

### Fixed

- Replaced usage of deprecated jQuery API from various 3.x releases

## 23.2.60 - 2025-02-28

### Fixed

- Replaced usage of deprecated jQuery API from various 3.x releases

## 24.2.3 - 2025-01-14

### Added

- Ignite UI for ASP.NET Core now supports ASP.NET Core for .NET 9 projects. For more information see
  the [Using Ignite UI for ASP.NET Core](https://www.igniteui.com/help/using-igniteui-controls-in-asp.net-core-project)
  topic.
- Ignite UI for jQuery now supports the recently released jQuery 3.7 and jQuery UI 1.14.
- igGrid and igHierarchicalGrid
    - new property `rowAttributeTemplate` allows for adding arbitrary attributes to rows
      ([#2249](https://github.com/IgniteUI/ignite-ui/issues/2249))
- igGridFiltering
    - new property `filterCellLabelTemplate` (overridable per column through the corresponding column
      setting) allows for displaying visual labels in header cells providing additional information
      regarding the column filter ([#2244](https://github.com/IgniteUI/ignite-ui/issues/2244))

## 24.1.9 - 2024-09-24

### Added

- Grid Filtering - ARIA attributes indicating expand/collapse state of the conditions dropdown
  ([#2241](https://github.com/IgniteUI/ignite-ui/issues/2241), [#2243](https://github.com/IgniteUI/ignite-ui/issues/2243))
- Grid Filtering - ARIA roles for buttons in the filtering row ([#2240](https://github.com/IgniteUI/ignite-ui/issues/2240))
- Grid Filtering - more verbose ARIA label for filter inputs ([#2242](https://github.com/IgniteUI/ignite-ui/issues/2242))

### Changed

- Grid - the grid's container element is no longer focusable ([#2251](https://github.com/IgniteUI/ignite-ui/issues/2251))

### Fixed

- Grid Filtering - Conditions dropdown can now be navigated when using an accessibility tool
  ([#2245](https://github.com/IgniteUI/ignite-ui/issues/2245))

## 23.2.58 - 2024-09-24

### Added

- Grid Filtering - ARIA attributes indicating expand/collapse state of the conditions dropdown
  ([#2241](https://github.com/IgniteUI/ignite-ui/issues/2241), [#2243](https://github.com/IgniteUI/ignite-ui/issues/2243))
- Grid Filtering - ARIA roles for buttons in the filtering row ([#2240](https://github.com/IgniteUI/ignite-ui/issues/2240))
- Grid Filtering - more verbose ARIA label for filter inputs ([#2242](https://github.com/IgniteUI/ignite-ui/issues/2242))

### Changed

- Grid - the grid's container element is no longer focusable ([#2251](https://github.com/IgniteUI/ignite-ui/issues/2251))

### Fixed

- Grid Filtering - Conditions dropdown can now be navigated when using an accessibility tool
  ([#2245](https://github.com/IgniteUI/ignite-ui/issues/2245))

## Earlier releases

Releases before 23.2.58 are described in the documentation's
[Revision History](https://www.igniteui.com/help/jquery-whats-new-revision-history): one "What's New"
topic per volume, from 2011 Volume 2 to 2023 Volume 2.
