# Changelog

All notable changes to Ignite UI for jQuery: the controls, the product packages and the ASP.NET MVC
and ASP.NET Core wrappers. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).
Releases are listed newest first; service releases of different lines that shipped on the same day are
listed together. Customers read the same entries in the documentation's
[General Changelog](https://www.igniteui.com/help/general-changelog).

<!--
Every bug fix and new feature in the controls (src, or a bump of the xplatform package) or in the MVC and
ASP.NET Core wrappers (packages/mvc) adds an entry under "Unreleased" in the same pull request.

- Sections, in this order: Added, Changed, Breaking Changes, Deprecated, Removed, Fixed, Security.
- A section with more than about ten entries is divided by area, each under a "####" heading, in this order
  and without the areas that have no entry:
    Grids & Lists: igGrid and its features, igHierarchicalGrid, igTreeGrid, the pivot controls, igTree
    Data Visualization: the charts, gauges, maps and barcodes, igZoombar
    Editors: the editors, igCombo, igHtmlEditor, igValidator, igRating
    Interactions: igDialog, igPopover, igNotifier, igScroll, igUpload, igVideoPlayer, igToolbar, igColorPicker,
      the buttons
    Layouts: igLayoutManager, igSplitter, igTileManager
    Scheduling: igScheduler
    Frameworks & Packages: igDataSource, the loader, templating, the themes, the combined files, the packages
    ASP.NET MVC & ASP.NET Core: the wrappers
  In an area, an entry goes next to the others of its control, and a Knockout binding after its control. An
  entry about several controls goes with the first one it names.
- Start the entry with the control or package (igGridPaging, ASP.NET Core, ...) and write it for
  customers: what they see, not how the code changed.
- End it with a link to the issue: ([#123](https://github.com/IgniteUI/ignite-ui/issues/123)). Entries from
  before December 2026 can name an issue of the private repository the code came from, such as
  IgniteUI/igniteui-jquery#123. Those are dropped when the entry is copied to the documentation.
- At release, "Unreleased" becomes "<version> - <yyyy-mm-dd>". A fix that also ships in a service
  release of another line is listed under that release's version too.
-->

## Unreleased

### Added

- jQuery 4: the controls, the loader and the Knockout extensions support jQuery 4, with jQuery UI 1.14, which
  jQuery 4 needs. They no longer use what jQuery 4 removed, such as `jQuery.trim`, `jQuery.camelCase`,
  `jQuery.type`, `jQuery.support.cors` and the array methods of jQuery objects, and they handle boolean attributes
  as jQuery 4 reads and sets them. Pages on earlier versions of jQuery work as before.
  ([#2302](https://github.com/IgniteUI/ignite-ui/issues/2302)) ([#2304](https://github.com/IgniteUI/ignite-ui/issues/2304))
  (IgniteUI/igniteui-jquery#73) (IgniteUI/igniteui-jquery#90) (IgniteUI/igniteui-jquery#94)
  (IgniteUI/igniteui-jquery#97) (IgniteUI/igniteui-jquery#103) (IgniteUI/igniteui-jquery#133)
- TypeScript: the npm packages `@infragistics/ignite-ui-full` and `@infragistics/ignite-ui-trial` contain the typings
  of their own version. They no longer depend on `@types/ignite-ui`, which describes Ignite UI 20.1. The typings
  have the controls, options, methods and events added since then, the Excel library (`$.ig.excel`), and the
  `extend` method of the `$.ig` classes, which custom editor providers for igGrid are made with. To use them, name
  the package in `tsconfig.json`: `"types": ["@infragistics/ignite-ui-full"]`. The `typings` folder on the CDN has
  the same file. ([#2553](https://github.com/IgniteUI/ignite-ui/issues/2553))

### Changed

- ASP.NET MVC, ASP.NET Core: the wrapper assemblies (`Infragistics.Web.Mvc`, `Infragistics.Web.AspNetCore` and their
  Japanese resource assemblies) are Authenticode-signed by Infragistics, like the NuGet packages.
  (IgniteUI/igniteui-jquery#31)
- ASP.NET Core: `Infragistics.Web.AspNetCore` is strong-named, with the same key as the MVC wrappers (public key
  token `7dd5c3163f2cd0cb`). (IgniteUI/igniteui-jquery#31)

### Breaking Changes

- ASP.NET Core: the package no longer contains a build for .NET Framework 4.6 (`lib/net46`), which ran
  on ASP.NET Core 1.0. Microsoft supports neither any more. Applications on .NET 5 or later are not
  affected; applications that run ASP.NET Core on .NET Framework can keep using an earlier version of
  the package. (IgniteUI/igniteui-jquery#17)
- igPopover: without a `contentTemplate`, the popover shows the title of its element as text, as the browser shows a
  title, both on a single target and with `selectors`. A title with markup, such as `Line 1<br/><b>Line 2</b>`, used to
  show formatted and now shows its tags; `<` and `&` in a title were read as markup and entities. To show the markup of
  titles the page trusts, as before, set `contentTemplate: function () { return this.getAttribute("title"); }`. Use it
  only for such titles: the result is rendered as HTML. A `contentTemplate` is still HTML. ([#2547](https://github.com/IgniteUI/ignite-ui/pull/2547))
- TypeScript: code written for `@types/ignite-ui` 20.1 can need changes to compile with the typings in the packages.
  Nothing changes at run time. ([#2553](https://github.com/IgniteUI/ignite-ui/issues/2553))
  - TypeScript 5 and earlier loaded `@types/ignite-ui` without being told to. The package has to be named in the
    `types` of `tsconfig.json`.
  - Methods the controls no longer have, or do not document, are not members of what `$(…).data("igDateEditor")`
    returns: the drop-down and spin methods of igMaskEditor, the drop-down methods of igDateEditor and some of
    igDatePicker, `getSelectedText`, `getSelectionStart` and `getSelectionEnd` of the numeric editors, `selectDate` of
    igTimePicker, `getLegend` of igChartLegend, and `changeGlobalLanguage` and `changeGlobalRegional` of the igGrid
    and igTreeGrid features. Calls such as `$(…).igDateEditor("showDropDown")` still compile.
  - Methods and event arguments that give an element are typed as `JQuery`, which they are, and no longer as `string`.
  - The types of the internal widgets igEditorFilter, igLoading and igTooltip are gone, and so are those of the
    classes for the selection and the responsive modes of igGrid (`SelectionCollection`, `BootstrapMode` and others)
    and of the classes `SimpleTextMarkerTemplate`, `ToolbarHelper`, `DvCommonWidget` and `igTemplating`.
    `$.ig.tmpl` is still typed.
  - The classes of the validation rules have the names they have at run time: `Infragistics.igValidatorRequiredRule`,
    not `IgValidatorRequiredRule`.
  - The event types `DragEvent`, `ErrorEvent` and `ProgressEvent` are `IgDragEvent`, `IgErrorEvent` and
    `IgProgressEvent`. The old names changed the types of the browser's own events.

### Removed

- Ignite UI Scaffolder: the Visual Studio extension (NuGet `Infragistics.jQuery.Extension.Scaffolder`) is no
  longer built or shipped. It installs only into Visual Studio 2013 to 2017. (IgniteUI/igniteui-jquery#161)

### Fixed

#### Grids & Lists

- igGrid: changing the `regional` option of a grid grouped with igGridGroupBy and `groupSummaries` formats
  each record's values in its own row. From the first group summary row on, the formatted columns showed
  other records' values, and the group summary rows lost their summaries. (IgniteUI/igniteui-jquery#229)
- igGrid Knockout extension: the bridge the `igGrid` binding adds to the grid's table is destroyed with the grid
  and leaves none of its event handlers behind. `igGrid("destroy")` left it on the table with all its
  handlers, and its own `destroy` left one of them, which kept it in memory. (IgniteUI/igniteui-jquery#245)
- igGridColumnMoving: loaded through an AMD loader, the module also loads `infragistics.templating.advanced`,
  which its moving dialog needs. Without it the dialog showed its template's markup and its Move up and Move
  down buttons threw. Pages that load the combined files or the scripts with script tags are not affected.
  (IgniteUI/igniteui-jquery#238)
- igGridExcelExporter: the Excel table of an exported igTreeGrid covers every record also when the last
  top-level records have no child records. It ended at the last child row, leaving those records out of
  the table's filtering, sorting and styling. (IgniteUI/igniteui-jquery#236)
- igGridExcelExporter: every export starts from the default `gridFeatureOptions`. An export turned on the
  options of its grid's features (for example `hiding: "applied"`) for every later export on the page, so
  the same grid could export differently depending on which grids were exported before it.
  (IgniteUI/igniteui-jquery#235)
- igGridExcelExporter: dates an igHierarchicalGrid holds as `"/Date(…)/"` strings, as the ASP.NET MVC wrapper
  sends them, are exported as dates again instead of the text `NaN`. (IgniteUI/igniteui-jquery#231)
- igGridFiltering: with the Japanese resources, the aria-label of each filter editor names its column
  instead of reading `${columName}`. (IgniteUI/igniteui-jquery#131)
- igGridFiltering: a grid with `showHeader: false` and filtering in simple mode renders again. Since 18.2 it
  threw `Cannot read properties of undefined (reading 'getEditor')`; filtering it through the `filter` method
  works as well. (IgniteUI/igniteui-jquery#250)
- igGridGroupBy: with local grouping, `dataBind` on a grid grouped by an unbound column ungroups it as
  before and now shows the column's values; every cell of the column was empty until the next
  `dataBind`. With several unbound columns grouped, all of them are ungrouped. (IgniteUI/igniteui-jquery#149)
- igGridGroupBy: a grid set to group an unbound column from the start (`columnSettings` with
  `isGroupBy: true`) is created instead of throwing `Cannot read properties of undefined (reading
  'show')`. With local grouping it starts ungrouped, as `dataBind` leaves such a grid, because the
  values of unbound columns are computed after the data is grouped. (IgniteUI/igniteui-jquery#145)
- igGridHiding: `hideMultiColumns` and `showMultiColumns` hide or show every listed column when the
  list contains the key of a multi-column header followed by other keys. The keys after the header were
  ignored, and when the header came later in the list than it has columns, the call never returned and
  the page stopped responding. (IgniteUI/igniteui-jquery#127)
- igGridHiding, igGridRowSelectors: with the Japanese resources, the column chooser labels the button that
  hides a column 非表示 and the one that shows it 表示; the two were swapped. With the Bulgarian resources,
  the deselect-all overlay shows the number of deselected records instead of the text `${checked}`.
  (IgniteUI/igniteui-jquery#237)
- igGridPaging: `destroy` removes the page size drop-down shown above the grid. (IgniteUI/igniteui-jquery#70)
- igGridPaging, igTreeGridPaging: `destroy` shows every record again instead of keeping the current
  page until the grid is bound again, also when the grid was given a data source instance. As
  documented, it now rebinds the grid: `dataBinding` and `dataBound` fire, and remote data is
  requested once more without paging parameters. (IgniteUI/igniteui-jquery#71)
- igGridPaging: changing `type`, `showPageSizeDropDown`, `pageSizeDropDownLocation`,
  `showPagerRecordsLabel` or `visiblePageCount` after initialization still throws, but no longer
  changes the option's value. A refused change of `type` to `"remote"` no longer stops local paging at
  the next data bind. (IgniteUI/igniteui-jquery#72)
- igGridSelection: in cell mode, Left on the first cell of a row and Right on the last cell move the
  active cell to the previous or next row also when the cell was made active without a click, for
  example with `selectCell`. The first such key press threw `Cannot read properties of undefined` and
  the active cell did not move. (IgniteUI/igniteui-jquery#180)
- igGridSorting: in multiple sorting mode, Apply in the sorting dialog keeps a local filter when it
  removes the last sort. It showed every record again, also those the filter hides, while the filter
  stayed applied. (IgniteUI/igniteui-jquery#189)
- igGridTooltips: `destroy` removes the feature's mouse handlers from the grid's rows and stops its
  pending show and hide timers. Destroying the feature while the grid stayed kept it in memory, its
  tooltip events kept firing when cells were hovered, and with `style: "popover"` moving to another
  cell threw `cannot call methods on igPopover prior to initialization`. (IgniteUI/igniteui-jquery#210)
- igGridUpdating: with `templatingEngine: "jsRender"` and jQuery 1.9, the row edit dialog opens when the
  template that `rowEditDialogOptions.editorsTemplateSelector` or `dialogTemplateSelector` points to
  starts with white space, as the examples in the API documentation do. Opening the dialog threw
  `Syntax error, unrecognized expression`, so rows could not be edited. (IgniteUI/igniteui-jquery#177)
- igGridUpdating: `destroy` removes the feature's handlers that start editing from the grid's container,
  and leaves the click handlers others bound there. Destroying the feature while the grid stayed kept it
  in memory, F2 or Enter in a cell then threw `Cannot read properties of undefined (reading
  'errorShowing')`, and every click handler on the container, also the application's, was removed.
  (IgniteUI/igniteui-jquery#218)
- igHierarchicalGrid: with continuous virtualization, expand animations turned off and more than one
  child layout, the vertical scrollbar takes the full height of the expanded rows. It grew by less, so
  with enough rows expanded the records after them could not be scrolled to. (IgniteUI/igniteui-jquery#134)
- igPivotGrid, igPivotDataSelector, igPivotView: `destroy` and setting `dataSource` or `dataSourceOptions` remove every
  handler from the old data source. They stayed, so a page that kept the data source also kept the destroyed pivot
  grid in memory, and updating the old data source rendered the grid again. Destroying the data selector before
  remote data arrives no longer throws, a hidden pivot grid that is destroyed stops its timer, and the data selector's
  element stops being a drop target. ([#2574](https://github.com/IgniteUI/ignite-ui/issues/2574))
- igPivotDataSelector, igPivotView: with jQuery 3.5 and later, the icons of the metadata tree are in front of the
  captions again. They lay over the first letters. ([#2571](https://github.com/IgniteUI/ignite-ui/issues/2571))
- igPivotDataSelector, igPivotGrid, igPivotView: the box shown while an item is dragged shows the item's whole
  caption when the caption contains `$'`, `$&` or `` $` ``, such as `Revenue ($'000)`. It showed part of the caption
  followed by markup. ([#2545](https://github.com/IgniteUI/ignite-ui/pull/2545))
- igPivotGrid, igPivotView: with jQuery 3, the last column, usually the total, keeps its width when the columns need
  more room than the pivot grid has. It was 0 pixels wide in a pivot grid without a height, and after the width of a
  pivot grid changed, such as when the data selector of an igPivotView is collapsed or expanded. The horizontal
  scrollbar disappeared then too. ([#2576](https://github.com/IgniteUI/ignite-ui/issues/2576))
- igPivotView: setting `width` or `height` at runtime resizes the pivot grid and the data selector. It resized only the
  splitter around them, and the option kept its old value. The data selector keeps its width, and the pivot grid takes
  the rest. A pivot view created with a width or a height in percent no longer applies it twice: with `width: "50%"`
  the grid and the data selector had only a quarter of the parent. ([#2578](https://github.com/IgniteUI/ignite-ui/pull/2578))
- igPivotDataSelector, igPivotGrid, igPivotView: the measures of the data selector have their caption again, in
  English and fourteen other languages, and the "Defer Update" check box its label in Japanese. The French pivot grid
  shows its text in an empty measures area, and misspelled French, Spanish and German texts are corrected. The texts
  had been damaged since 2017. ([#2570](https://github.com/IgniteUI/ignite-ui/issues/2570))
- igTree: with `checkboxMode: "triState"`, the data item of a node that loses a child (`removeAt`,
  `removeNodesByValue`, or a child dragged away) gets the same checked state as its checkbox. It kept the state from
  before: a checked node that lost its last child was shown unchecked, but took two clicks to be checked, and was
  checked again when the tree was bound anew or, with the Knockout binding, when its item changed. A node that has a
  partially checked child left, and no checked one, stays partially checked; it was shown unchecked.
  ([#2555](https://github.com/IgniteUI/ignite-ui/pull/2555))
- igTree: a node whose primary key (when the bindings name a `primaryKey`) or value contains a quote keeps it in
  its path and value. The quote ended the node's `data-path` or `data-value` attribute: a node keyed `O'Brien` got
  the path `O`, and its children were lost. `nodeByPath`, `childrenByPath`, `expandToNode`, `removeAt` and drag and
  drop work with such a node, also when a key has a backslash; a dragged node used to disappear from the tree.
  ([#2547](https://github.com/IgniteUI/ignite-ui/pull/2547))
- igTree Knockout binding: a change of the data source, or of an array of children, no longer leaves the nodes
  the tree replaced bound to the items. Each change added one more subscription to the observables of the items
  and more handlers to the tree, which kept the replaced nodes in memory until the item changed, also after the
  tree was removed. A child node removed with a tree's `removeAt` now disappears from the other trees and lists
  bound to the same array also when no other node of that tree shows the array, and when it was the last child;
  they could keep showing it. A node whose array of children is empty, from the start or because its children were
  removed, now shows the children the array gets later; only the tree whose `addNode` added them showed them.
  A node added with a tree's `addNode` no longer binds the nodes the tree already shows once more; every added
  node left more subscriptions and handlers, and a change of an item was applied to its node once for each.
  A node that shows another item, or another array of children, after a node is added no longer also follows the
  item or the array it showed before.
  ([#2538](https://github.com/IgniteUI/ignite-ui/issues/2538))
- igTree Knockout binding: a node removed with the tree's `removeAt` or `removeNodesByValue`, or dragged away, no
  longer stays in memory through the view model. Its bindings stayed subscribed to the item, to the children and, in
  a tree with a `primaryKey`, to the keys of the items before it, also after the tree was removed. The same goes for
  the list of children of a node that loses its last child.
  The children added with `addNode` to a root node that has none, or no longer has any, now show the changes of their
  items and of the array of children, and when one of them is removed with `removeAt`, the other trees and lists bound
  to the array no longer keep showing it. Adding a child to an item whose children are `null` or not an observable
  array no longer throws an error.
  ([#2541](https://github.com/IgniteUI/ignite-ui/issues/2541))
- igTree Knockout binding: a tree that is destroyed, also by jQuery's `remove`, or removed by Knockout (an `if`
  that turns false, a `foreach` item that is removed), no longer stays in memory through the view model: the
  bindings of its nodes stayed subscribed to the items and to their arrays of children, and the binding of a
  destroyed tree to the data source too. After `destroy`, changing the data source, or Knockout removing the
  element, no longer throws `cannot call methods on igTree prior to initialization`.
  ([#2537](https://github.com/IgniteUI/ignite-ui/issues/2537))

#### Data Visualization

- igQRCodeBarcode: a page that loads a character encoding file, such as `infragistics.encoding_shift_jis.js`,
  after `infragistics.dv.js` no longer fails to draw the QR code: `infragistics.dv.js` now includes
  `infragistics.encoding.core.js`, which the encoding files build on. (IgniteUI/igniteui-jquery#327)
- igZoombar: with `zoomAction: "deferred"`, dropping the zoom window or one of its handles zooms the chart to that
  window, with `zoomChanging` and `zoomChanged`. The window used to go back to where the drag started, the chart was
  not zoomed, and the zoombar then ignored the next zoom of the chart. A click anywhere on the page also no longer
  throws `Cannot read properties of undefined (reading 'left')` before the first drag, or puts the window and the
  chart back where the last drag started. ([#2379](https://github.com/IgniteUI/ignite-ui/issues/2379))
- igZoombar: with jQuery UI 1.14 the left and right scroll buttons of the zoombar's scrollbar show their arrows
  again. jQuery UI 1.14 ignores the `icons` and `text` options the zoombar gave the buttons, so they were empty.
  ([#2304](https://github.com/IgniteUI/ignite-ui/issues/2304))

#### Editors

- Editors: `destroy` of an editor created on a `<div>` removes the editor's `mousemove` handler from the element,
  and igCheckboxEditor's `keyup` and `keypress` handlers too. They used to stay, which kept the destroyed editor in
  memory and its events firing. ([#2321](https://github.com/IgniteUI/ignite-ui/issues/2321))
- Editors: with jQuery 1.9, destroying an editor created on an `<input>` or a `<span>` no longer throws
  `NotFoundError: Failed to execute 'insertBefore' on 'Node'` while an igValidator that the page created on the
  editor's element or on its form validates it. `destroy` stopped half way and took the element the editor was
  created on out of the page. An editor's own validator, from `validatorOptions`, was not affected.
  ([#2309](https://github.com/IgniteUI/ignite-ui/issues/2309))
- igCheckboxEditor: a click on the `<label>` of a read-only checkbox no longer changes what its form submits. The
  checkbox kept its state, but its hidden input was toggled, so the form sent a value the checkbox did not show, or
  left out the one it showed. A script that clicked the input did the same.
  ([#2364](https://github.com/IgniteUI/ignite-ui/issues/2364))
- igDateEditor, igDatePicker, igTimePicker: `getSelectedDate` returns `null` when the editor is empty. It threw
  `TypeError: Cannot read properties of null (reading 'getTime')`, for example when a form read the date of an
  optional field the user had left empty or cleared. ([#2418](https://github.com/IgniteUI/ignite-ui/issues/2418))
- igNumericEditor, igCurrencyEditor, igPercentEditor: the `sbyte` and `int` data modes take the smallest value of
  their type, -128 and -2147483648, and the `byte` data mode ends at 255. A typed -128 or -2147483648 became -127 or
  -2147483647, with a warning that it was below the minimum, and a `byte` editor took and submitted 256, which a byte
  cannot hold. ([#2385](https://github.com/IgniteUI/ignite-ui/issues/2385))
- igNumericEditor, igCurrencyEditor, igPercentEditor: a `decimalSeparator` or `groupSeparator` equal to the other
  separator, or an unknown `scientificFormat`, set after initialization still throws, but no longer changes the
  option's value. The refused separator stayed set, so the editor then read its own decimal separator as a group
  separator and changed 1.01 into 101 when it was focused and left; a refused `scientificFormat` was shown in the
  value and made the editor throw every time it got the focus.
  ([#2387](https://github.com/IgniteUI/ignite-ui/issues/2387))
- igNumericEditor, igCurrencyEditor, igPercentEditor: with "." as the group separator (the German regional settings
  and many others), an editor that goes back to its last value keeps it. After text that is not a number,
  `value(null)` or, with `isLimitedToListValues`, a number that is not in the list, it read its last value without
  the decimal point, so 1234.5 became 12345 and 0.125 in an igPercentEditor became 125.
  ([#2399](https://github.com/IgniteUI/ignite-ui/issues/2399))
- igNumericEditor, igCurrencyEditor, igPercentEditor: a value given as text, such as `"$5,000.00"` or `"1.234,5"`,
  to the `value` method, to the `value` option or as the initial value is kept within `minValue` and `maxValue`, as
  a number is. Text with a currency or percent symbol, group separators or a decimal comma went past them, so an
  editor with `maxValue: 100` held and submitted 5000. ([#2400](https://github.com/IgniteUI/ignite-ui/issues/2400))
- igNumericEditor, igCurrencyEditor, igPercentEditor: the decimal places that come from the regional settings follow
  them when the `regional` option, or the page's regional settings, change at runtime, and the value is rounded to
  them. The editor kept those of the settings it was created with: switched from Arabic (three decimal places) to
  en-US, an igCurrencyEditor kept 1234.567 and took a typed 99.999. `minDecimals` and `maxDecimals` set on the
  editor stay as they are. ([#2408](https://github.com/IgniteUI/ignite-ui/issues/2408))
- igCurrencyEditor: regional settings that give the currency no decimal places, such as `regional: "ja"` (and ko,
  id and ms), give the editor none on a page with other regional settings too. It took the page's two decimal
  places, so it showed the value 1234.5 as ¥1,234.50 and kept it, where the Japanese settings give ¥1,235. A setting
  of 0 in regional settings given as an object now counts for igNumericEditor and igPercentEditor as well.
  ([#2401](https://github.com/IgniteUI/ignite-ui/issues/2401))
- igPercentEditor: an editor with `allowNullValue` whose value is null no longer throws
  `TypeError: Cannot read properties of null (reading 'toString')` when it sets the state of its spin buttons. It
  could not be created with spin buttons and no value, and in igGrid, editing a percent column with spin buttons
  threw as editing started and showed no editor, whatever the record's value. Setting `spinWrapAround`, `minValue`,
  `maxValue`, `minDecimals` or `maxDecimals` at runtime, or leaving the field empty with `isLimitedToListValues`,
  threw too while the value was null. The value stays null and both spin buttons are enabled, as in igNumericEditor.
  ([#2465](https://github.com/IgniteUI/ignite-ui/issues/2465))
- Editors' Knockout bindings (igTextEditor, igNumericEditor, igCurrencyEditor, igPercentEditor, igMaskEditor,
  igDateEditor, igDatePicker, igTimePicker, igCheckboxEditor): an editor that is destroyed, also by jQuery's
  `remove`, no longer stays in memory through the view model. The binding kept its subscription to the bound
  observable and its handlers on the element, and changing the observable afterwards, or Knockout removing the
  element, threw `cannot call methods on igTextEditor prior to initialization`.
  ([#2466](https://github.com/IgniteUI/ignite-ui/issues/2466))
- Editors' Knockout bindings (igNumericEditor, igCurrencyEditor, igPercentEditor) with `updateMode: "immediate"`:
  the editor shows the value the view model sets after the user has been in it. Since 17.1, once the user had
  clicked into the editor and out again, it ignored the next value the view model set, for example from a reset
  button, kept showing and submitting its old value, and wrote that back into the view model when the user entered
  and left it again. This happened whenever the editor shows its value formatted: always for igCurrencyEditor and
  igPercentEditor, and for igNumericEditor with group separators.
  ([#2530](https://github.com/IgniteUI/ignite-ui/issues/2530))
- igCombo: `destroy` stops the timers that process typed and pasted text. A combo destroyed within a quarter of a
  second of a key press used to open its removed drop-down afterwards and start a timer that never stopped, which
  kept the combo in memory. ([#2329](https://github.com/IgniteUI/ignite-ui/issues/2329))
- igCombo: setting `enableClearButton` to `false` at runtime hides the clear button when it is shown. Since 17.2 the
  button stayed on screen, and a click on it still cleared the selection.
  ([#2444](https://github.com/IgniteUI/ignite-ui/issues/2444))
- igCombo: an item whose text is empty, `null` or missing is blank in the drop-down list again. Since 16.2 it showed
  the text `&nbsp;`. ([#2446](https://github.com/IgniteUI/ignite-ui/issues/2446))
- igCombo: the placeholder comes back when an item whose text is empty is deselected. Since 17.2 the empty field
  showed no placeholder from then on. ([#2447](https://github.com/IgniteUI/ignite-ui/issues/2447))
- igCombo Knockout binding: a combo that is destroyed, or removed by Knockout (an `if` that turns false, a
  `foreach` item that is removed), no longer stays in memory through the view model. Its drop-down and items kept
  their bindings to the data source and to the records, and a destroyed combo kept them all, together with the
  binding's `selectionChanged` handler, and changing `selectedItems` afterwards threw
  `cannot call methods on igCombo prior to initialization`.
  ([#2461](https://github.com/IgniteUI/ignite-ui/issues/2461))
- igCombo Knockout binding: a change of the data source no longer leaves the list items it replaced bound to
  the records that are observables. Each change added one more subscription to every such record, which kept
  the combo in memory until the record changed, also after the combo was removed.
  ([#2490](https://github.com/IgniteUI/ignite-ui/issues/2490))
- igHtmlEditor: `destroy` removes the editor's `click` handler from `document`, its `resize` handler from `window` and
  its handler of the `actionExecuted` event from the element the editor was created on. They used to stay, so every
  destroyed editor stayed in memory and kept handling clicks on the page and window resizes.
  ([#2523](https://github.com/IgniteUI/ignite-ui/issues/2523))
- igHtmlEditor: with jQuery 3 and 4, Add Row, Add Column, Remove Row and Remove Column work on a table inserted with
  the table dialog. They did nothing on such a table, which had its rows directly in the `<table>`; it now has them
  in a `<tbody>`, as with jQuery 1.9, also in the HTML that `getContent` returns.
  ([#2524](https://github.com/IgniteUI/ignite-ui/issues/2524))
- igHtmlEditor: with jQuery 1.9, a toolbar button that toggles (Bold, Italic, Underline, Strikethrough, the align and
  list buttons) is selected after the click that applied its format and not selected after the click that removed
  it, as with jQuery 3 and 4. The button switched itself back after the click, so it showed the opposite of the
  text's format.
  ([#2526](https://github.com/IgniteUI/ignite-ui/issues/2526))
- igHtmlEditor: with jQuery 1.9, `destroy` removes the handlers the editor bound inside its content frame for keys,
  clicks, cut, copy and paste. They stayed in jQuery's data cache after the frame was gone, so every destroyed editor
  stayed in memory.
  ([#2528](https://github.com/IgniteUI/ignite-ui/issues/2528))
- igValidator: a validator on a checkbox or a radio whose name is not a plain identifier, such as the names
  ASP.NET MVC writes for a model's properties and collections (`Order.Tags`, `Order.Items[0].Tags`), finds the
  other checkboxes or radios of its group. Creating it threw `Syntax error, unrecognized expression`.
  ([#2545](https://github.com/IgniteUI/ignite-ui/pull/2545))
- igValidator: `destroy` of a validator on a checkbox or a radio that shares its name with others clears every
  checkbox or radio of the group, and so do `removeField` and `updateField` for such a field. They used to clear
  only the input of the validator or field: the others kept its event handlers, data and class, which kept the
  destroyed validator in memory, and leaving one of them threw `Cannot read properties of undefined (reading
  '_currentText')`. Each `updateField` also added another set of handlers to them, so the field was checked once
  more on each event there. ([#2421](https://github.com/IgniteUI/ignite-ui/issues/2421))

#### Interactions

- igColorPicker: `destroy` removes the colours it rendered and its class from the element. Until now they stayed,
  and a click on a colour of the destroyed picker still selected it and fired `colorSelected`.
  ([#2343](https://github.com/IgniteUI/ignite-ui/issues/2343))
- igDialog: setting `mainElement` or `imageClass` after the dialog is created throws the error that says the
  option cannot change at runtime again. Since 17.2 it threw `TypeError: this._getLoacleValue is not a function`.
  ([#2322](https://github.com/IgniteUI/ignite-ui/issues/2322))
- igPopover, igNotifier: `destroy` removes the handler the popover had bound to the window's `resize` event. It
  used to stay, so every destroyed popover and notifier stayed in memory and was repositioned on each resize.
  ([#2308](https://github.com/IgniteUI/ignite-ui/issues/2308))
- igScroll: holding the mouse button on the track of a custom scrollbar stops at the pointer also when a page moves
  the thumb farther than its own length, as the default page (`bigIncrementStep` not set) does unless the thumb is
  at its minimum size. Since 18.1 the thumb could jump over the pointer there, and the content scrolled on to its
  end or its start.
  ([#2507](https://github.com/IgniteUI/ignite-ui/issues/2507))
- igScroll: holding the mouse button on the track of a custom scrollbar scrolls the content a page at a time until
  the thumb reaches the pointer, and stops there. Since 17.2 it scrolled on past the pointer, usually to the end of
  the content; a press on the track beside the thumb, level with it, started such scrolling too, and on a track
  shorter than 100px a press just past the thumb did nothing.
  ([#2498](https://github.com/IgniteUI/ignite-ui/issues/2498))
- igScroll: `destroy` removes igScroll's event handlers from the scrolled content, also with `modifyDOM` (the
  default), and from the elements given as `scrollbarH` and `scrollbarV`. They used to stay, so the destroyed
  igScroll stayed in memory, and the keyboard, the mouse wheel and those elements still scrolled its content.
  ([#2493](https://github.com/IgniteUI/ignite-ui/issues/2493))
- igSplitButton: destroying a split button while its list is open, or right after its arrow lost the focus, no
  longer throws `Cannot read properties of undefined (reading 'hide')` 150 ms later and no longer fires
  `collapsing` on the destroyed widget. igColorPickerSplitButton, which threw `cannot call methods on igPopover
  prior to initialization` when destroyed with its colour picker open, is fixed with it.
  ([#2337](https://github.com/IgniteUI/ignite-ui/issues/2337))
- igToolbar: can be created with jQuery 3 and 4 on a page without igCombo, such as one where the loader loaded
  only igToolbar. It threw `Syntax error, unrecognized expression: unsupported pseudo: ui-igCombo`.
  ([#2338](https://github.com/IgniteUI/ignite-ui/issues/2338))
- igToolbar: `getUpdatedProperties()` of a toolbar item lists only the properties updated on that item with
  `updateProperty`. It listed those of every item of every toolbar on the page, and kept them after their
  toolbars were destroyed. ([#2340](https://github.com/IgniteUI/ignite-ui/issues/2340))
- igToolbar: `destroy` removes the toolbar's `resize` handler from `window`. The handler stayed, so every
  destroyed toolbar, also the toolbars of a destroyed igHtmlEditor, stayed in memory and kept handling window
  resizes. ([#2339](https://github.com/IgniteUI/ignite-ui/issues/2339))
- igUpload: a file over `maxFileSize`, or one the server refuses as too big, is reported in `onError` with the
  message `errorMessageFileSizeExceeded` of the upload's language or of its `locale` option again. Since 17.2 the
  message was empty, unless the `locale` option set `errorMessageMaxFileSizeExceeded`, which is still used when it
  is set. With `useSingleRequest`, the event had the ids of the files as its `errorMessage` and the message as its
  `fileId`; it now has the message as `errorMessage` and the ids as `fileId`.
  ([#2397](https://github.com/IgniteUI/ignite-ui/issues/2397))
- igUpload: `destroy` removes every handler the upload had bound to the document. The `mousemove` handler of a
  browse button stayed until the next mouse move when the upload was destroyed after a file had uploaded or with
  the pointer on the button, and the `dragenter`, `dragover` and `dragleave` handlers always stayed, which kept
  every destroyed upload in memory. Changing the `mode` option no longer adds another set of these handlers.
  ([#2391](https://github.com/IgniteUI/ignite-ui/issues/2391))
- igUpload: `destroy` of an upload created on a `<div>` removes the `drop` handler the upload had bound on the div. It
  used to stay and keep the destroyed upload in memory: a file dropped on the div afterwards threw `Cannot read
  properties of undefined (reading 'files')`, and an upload created again on the same div posted a dropped file
  twice. Changing the `mode` option no longer binds another such handler, which made the upload add and post a
  dropped file twice. ([#2458](https://github.com/IgniteUI/ignite-ui/issues/2458))
- igVideoPlayer: `destroy` stops the player's timers. A player destroyed less than 200 ms after it was created kept
  checking its video five times a second, and one with a `height` whose `bookmarks` had been set again kept resizing
  its video, as long as the page was open, which kept the destroyed player in memory. Destroyed while a banner with
  `autohide` showed, it still fired `bannerHidden` afterwards, and right after a click or drag on its progress
  slider, it still moved its video to that time. ([#2393](https://github.com/IgniteUI/ignite-ui/issues/2393))
- igVideoPlayer: `destroy` of a player created on a `<video>` removes the video of its linked commercials. It stayed
  in the page, next to the `<video>`, with its handlers, which kept the destroyed player in memory.
  ([#2406](https://github.com/IgniteUI/ignite-ui/issues/2406))
- igVideoPlayer: a click on the progress or volume slider no longer leaves a `mouseup` handler on the page. Each
  click that did not drag left one on `document`, which `destroy` did not remove either, so it kept the destroyed
  player in memory. On every later mouseup anywhere on the page, each of them fired the slider's `stop` event again,
  without a handle, and stopped the event, so that `mouseup` handlers on `window` no longer got it.
  ([#2482](https://github.com/IgniteUI/ignite-ui/issues/2482))

#### Layouts

- igSplitter: destroying a splitter whose element has no id, such as the one igPivotView creates, no longer
  breaks the other splitters of the page. The destroyed splitter stayed in memory, and resizing another splitter
  then threw `Cannot read properties of undefined (reading '_panelsLayout')`.
  ([#2372](https://github.com/IgniteUI/ignite-ui/issues/2372))
- igTileManager: setting `splitterOptions` with `collapsed` or `collapsible` after the tile manager is created throws
  "Error setting option." again, in the tile manager's language. Since 17.2 the error had an empty message, unless
  the `locale` option gave it one, which it still does.
  ([#2398](https://github.com/IgniteUI/ignite-ui/issues/2398))

#### Scheduling

- igScheduler: `destroy` removes the scheduler and its dialogs also after an occurrence of a recurring
  appointment was opened. It threw `Cannot read properties of undefined (reading 'igButton')` and stopped
  halfway, leaving the widget, its dialogs and their event handlers in the page. (IgniteUI/igniteui-jquery#294)
- igScheduler: with jQuery UI 1.14 the appointment dialog gets its class `ui-igscheduler-appointment-dialog`
  again, so the theme's styles for it apply. jQuery UI 1.14 ignores the `dialogClass` option the dialog was
  given it with. (IgniteUI/igniteui-jquery#293)

#### Frameworks & Packages

- igDataSource: `$.ig.RESTDataSource`, which igGrid uses when it has `restSettings`, takes a new record as saved
  when the server answers its POST with 200 OK or 204 No Content, as it already did with 201 Created. The record
  stayed in the transaction log, so the next `saveChanges` sent it again and the server created it twice.
  ([#2416](https://github.com/IgniteUI/ignite-ui/issues/2416))
- igDataSource: when an XML schema cannot read its data, the error says so again ("There was an error parsing
  the XML data and applying the defined data schema: ", in Japanese with the Japanese resources) before the
  cause. Since 17.2 the error had only the cause. ([#2354](https://github.com/IgniteUI/ignite-ui/issues/2354))
- igDataSource, date editors: dates are sent to the server with the right offset from UTC in time zones a
  fraction of an hour behind UTC, such as Newfoundland (-03:30). The offset used to be written one hour off there
  (-04:30), so `saveChanges` without `enableUTCDates` and the date editors' form values were an hour late.
  ([#2341](https://github.com/IgniteUI/ignite-ui/issues/2341))
- igDataSource, igGrid: `commit(rowId)` commits every pending change of the record. It skipped every second one, so
  of two pending changes the second stayed pending. The `autoCommit` argument of `setCellValue`, `updateRow`,
  `addRow`, `insertRow` and `deleteRow` commits the same way: for a record that already had a pending change,
  `deleteRow(rowId, true)` did not delete it, and `setCellValue` and `updateRow` could leave their own change pending.
  ([#2362](https://github.com/IgniteUI/ignite-ui/issues/2362))
- Combined files: `infragistics.core.js`, `infragistics.lob.js` and `infragistics.dv.js` load through an AMD
  loader or a bundler with jQuery UI 1.14, which jQuery 4 needs. They required `jquery-ui/ui/core`, which jQuery
  UI 1.14 removed, so the build failed with `Can't resolve 'jquery-ui/ui/core'`. Pages that load the files with
  script tags are not affected. ([#2291](https://github.com/IgniteUI/ignite-ui/issues/2291))

#### ASP.NET MVC & ASP.NET Core

- ASP.NET Core: `GridModel.GetData()` and `GetData(path, layout)` no longer ignore the grid's remote
  paging, sorting and filtering without a word when the model was created without the request
  (`new GridModel()`, as in ASP.NET MVC) and answered with the first page, unsorted and unfiltered.
  They now throw an `InvalidOperationException` that says how to pass the request: create the model
  with `new GridModel(HttpContext)`, or call the new `GetData(HttpContext)` or
  `GetData(HttpContext, path, layout)`. Models without remote features are not affected. (IgniteUI/igniteui-jquery#65)
- ASP.NET Core: a grid that requests its data with POST (`requestType: "POST"`) gets the page, sort
  order and filter it asks for. Through `[GridDataSourceAction]` such requests failed with an
  `ArgumentNullException`; `GridModel.GetData()` ignored their parameters, or applied them after the
  records were written. The new `GridModel.GetDataAsync` and `DataBindAsync` methods read the request
  without blocking a thread. (IgniteUI/igniteui-jquery#66)
- ASP.NET Core: a tree grid bound to a controller action with `[TreeGridDataSourceAction]` gets its
  data. The action failed with an `InvalidCastException` on every request, and remote filtering and
  paging of all levels failed with an `ArgumentNullException` as well. (IgniteUI/igniteui-jquery#58)
- ASP.NET Core: `LargeJsonResult` writes the value it is created with: `new LargeJsonResult(value)`
  wrote an empty body, because its `Value` property hid `JsonResult.Value`. `Value` is now
  `JsonResult.Value`. `LargeJsonResult` and `ComboJsonResult` also finish only when the whole body is
  written, so large answers are no longer cut off. (IgniteUI/igniteui-jquery#67)
- ASP.NET Core: the pivot grid, pivot view and pivot data selector get their data from an action with
  `[XmlaDataSourceAction]`, as with the ASP.NET MVC wrappers. Every request to such an action failed, also with
  `AllowSynchronousIO` set: the attribute could neither read the client's requests nor ask the XMLA server.
  ([#2565](https://github.com/IgniteUI/ignite-ui/issues/2565))
- ASP.NET Core: `TreeModel.GetData(path, binding)` answers igTree's load on demand requests with the child
  nodes' fields. It answered with an empty object per child, so expanding a node showed blank nodes.
  (IgniteUI/igniteui-jquery#60)
- ASP.NET Core: igUpload shows the errors and messages of the upload middleware, for example a file
  refused by an `UploadStarting` handler. The middleware answered in UTF-16, which igUpload cannot read,
  so a refused upload looked uploaded. It answers in UTF-8 now, as `text/xml`. (IgniteUI/igniteui-jquery#61)
- ASP.NET Core: the upload middleware works with the default settings of Kestrel and IIS, which refuse
  synchronous I/O. The file size request and uploads over the size limit failed with "Synchronous
  operations are disallowed" unless `AllowSynchronousIO` was set. (IgniteUI/igniteui-jquery#62)
- ASP.NET Core: `UseUploadHandlerMiddleware()` answers only igUpload's status requests, the requests for
  `IGUploadStatusHandler.ashx` (igUpload's default progress URL, relative to the page) in any folder, and
  other requests reach the rest of the application. It answered every request with `key` and `command`
  parameters, whatever its path, with the upload status, and then ran the rest of the pipeline on the
  started response, which logged an `InvalidOperationException`. For a progress URL with another file
  name, pass its path: `app.UseUploadHandlerMiddleware("/your/path")`. (IgniteUI/igniteui-jquery#63)
- ASP.NET Core: the upload middleware resolves a relative upload folder (`UploadAppSettings.FileUploadPath`,
  by default `~/Uploads`) against the application's content root and creates it when it is missing. It
  used the current directory of the process, so uploads went to an unexpected folder or failed when the
  application was started from another folder, for example as a service. Absolute folders are used as
  they are. (IgniteUI/igniteui-jquery#64)
- ASP.NET Core: the CategoryChart helper renders the chart's container. It wrote the text
  `Microsoft.AspNetCore.Mvc.Rendering.TagBuilder` in its place, so no chart appeared. (IgniteUI/igniteui-jquery#59)
- ASP.NET Core: the TileManager helper sets igTileManager's `splitterOptions` (enabled, collapsible,
  collapsed and the splitter's events) with `SplitterOptions(...)`, as the ASP.NET MVC helper does.
  Views ported from ASP.NET MVC that used it did not compile. (IgniteUI/igniteui-jquery#68)
- ASP.NET Core: the package's assemblies are built without the `DEBUG` symbol, so the wrapper's
  debug-only checks (`Debug.Assert`) are no longer compiled into them, and IntelliSense shows the
  descriptions of `GridUpdating.SaveChangesSuccessHandler`, `SaveChangesErrorHandler`, `WrapAround` and
  `RowEditDialogOptions`, `ComboModel.Disabled`, `GroupByColumnSettingWrapper.CompareFunc` and
  `SchedulerViewModeSettingsWrapper.View`, whose comments were malformed. (IgniteUI/igniteui-jquery#74)

### Security

- ASP.NET Core: on .NET 5 the package depends on Newtonsoft.Json 13.0.3 instead of 12.0.2, which has a
  known high severity vulnerability
  ([GHSA-5crp-9r3c-p9vr](https://github.com/advisories/GHSA-5crp-9r3c-p9vr)). (IgniteUI/igniteui-jquery#74)
- ASP.NET Core: the package no longer depends on the `IgniteUI` package of the client files (`IgniteUI.JP`
  for `Infragistics.Web.AspNetCore.JP`), which brought old jQuery packages with known moderate severity
  vulnerabilities (jQuery 3.0.0, jQuery UI 1.12.0) into every project that referenced the wrapper.
  ASP.NET Core projects could not use that package's files; get the client files from npm
  (`@infragistics/ignite-ui-full`) or the Infragistics CDN. (IgniteUI/igniteui-jquery#69)
- ASP.NET Core: on .NET 10 the package depends on Microsoft.AspNetCore.Mvc.NewtonsoftJson 10.0.16 instead of 10.0.0,
  which has a known high severity vulnerability
  ([GHSA-ffhp-5cmr-mj35](https://github.com/advisories/GHSA-ffhp-5cmr-mj35)). ([#2560](https://github.com/IgniteUI/ignite-ui/pull/2560))
- NuGet packages `IgniteUI` and `IgniteUI.JP`: they depend on jQuery 3.5.0, jQuery.UI.Combined 1.13.2 and Newtonsoft.Json
  13.0.1 or later instead of 3.0.0, 1.12.0 and 4.5.8, which have known moderate (jQuery, jQuery UI) and high
  ([GHSA-5crp-9r3c-p9vr](https://github.com/advisories/GHSA-5crp-9r3c-p9vr)) severity vulnerabilities. A project that
  has older versions of those packages gets them updated when it installs or updates IgniteUI. The MVC 4 and MVC 5
  wrapper packages get Json.NET through IgniteUI: Json.NET 13 runs them through a binding redirect, which NuGet adds,
  and by default reads JSON nested at most 64 levels deep. ([#2560](https://github.com/IgniteUI/ignite-ui/pull/2560)) ([#2561](https://github.com/IgniteUI/ignite-ui/pull/2561))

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
