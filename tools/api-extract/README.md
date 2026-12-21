# api-extract

Turns the API doc comments of Ignite UI for jQuery into one JSON model: the widgets, the classes and
their options, events, methods and theming classes, with the descriptions kept as Markdown. The API
reference is built from it, in the `IgniteUI/api-docs` repository (internal to the organization), and
the TypeScript typings are to be generated from it too.

The tool is self-contained: its own `package.json`, nothing imported from the rest of the repository,
so it runs from a sparse checkout of this folder.

## Run it

```bash
cd tools/api-extract
npm ci
node src/cli.mjs <folder or file>... --out ignite-ui.api.json [--report report.md] [--product-version 25.1.3]
npm test
```

The inputs are folders in the layout of the published package, read recursively, or single files:

- a published package: `node_modules/@infragistics/ignite-ui-full/debug/js` (the modules, the loader
  and the extensions);
- a local build: `dist/RELEASE/debug/js`, after `npm run build` at the root of the repository;
- the sources: `src/js`, which has the same layout. It gives the controls of this repository only: the
  data visualization modules come from `@infragistics/ignite-ui-xplatform` and are in a build;
- IntelliSense stubs (`*.intellisense.js`), for example those of `@infragistics/ignite-ui-xplatform`
  in its `Debug/js/modules`, until the full package ships them. Give the stub files, not that
  whole folder: its other modules are already in the full package.

`--report` writes a Markdown summary: the counts per type, the members without a comment, what was
left out and the diagnostics. Reading 25.1.3 takes about 20 seconds. Git ignores `ignite-ui.api.json`
and `report.md` in this folder. The command fails, and writes nothing, when the inputs document no
widget or class: the minified `js` folder instead of `debug/js` is the usual cause.

From code: `import { extract } from './src/extract.mjs'; const model = extract([folder]);`

## The model

[`schema/ignite-ui.api.schema.json`](schema/ignite-ui.api.schema.json) documents every field. In short:

- `types`: one entry per documented widget or class, ordered by full name (ignoring case, the same on
  every machine; the files are read in that order too). `name` is the name without
  its namespace (`igGrid`, `DataSource`, `Workbook`), `fullName` the one in the source (`ui.igGrid`,
  `ig.DataSource`, `ig.excel.Workbook`). Each has `options` (nested through `options`), `events` (with
  `arguments`), `methods` (with `signatures`, one per overload), `css` (the theming classes),
  `constructors`, and, for stub classes, `properties`.
- `excluded`: the definitions nothing documents, and the members marked `@Removed@` or `@Ignored@`.
- `diagnostics`: files that do not parse, lines that look like the grammar but are not read (see
  [Diagnostics](#diagnostics)), duplicate definitions, tokens without a value.

Every member has `documented` (whether a comment describes it), `deprecated` and `source` (file and
line); an inherited one has `inheritedFrom`.

## What it reads

### Widgets and classes with comments

The grammar is the one the old reference's parser used:

```js
/* Description of the widget, before $.widget(...). */
$.widget("ui.igGrid", $.ui.igWidget, {
    css: {
        /* classes applied to the top container element */
        baseClass: "ui-widget ui-helper-clearfix"
    },
    options: {
        /* type="string|number|null" Description, in Markdown.
        ```
            $(".selector").%%WidgetName%%({ width: "800px" });
        ```
            string type="string" One line per choice.
            null type="object" Fits the columns.
        */
        width: null,
        columns: [ { /* type="string" Nested options. */ headerText: null } ]
    },
    events: {
        /* cancel="true" Description.
        eventArgument="ui.owner" argType="object" One line per argument.
        */
        dataBinding: "dataBinding"
    },
    getCellValue: function (rowId, colKey) {
        /* The first comment in the body documents a method.
            paramType="object" One line per parameter, in order. optional="true" when it is.
                A line indented deeper than the one before continues it.
            returnType="object" What it returns.
        */
    }
});
```

- **Widgets**: every `$.widget(name, [base,] prototype)` outside a function of the module (a widget a
  method defines on demand is internal). Its description is the comment right before it; a
  `"use strict"` directive may stand between the two. Public methods are those whose name does not
  start with `_`.
- **Classes**: `$.ig.X = $.ig.X || Base.extend({...})`. The first comment in the body is the class's
  description, unless it has attributes: `/* type="object" ... */ settings: {...}` documents the
  member after it. A comment before the assignment is not read: there it is as often a note on the
  code as a description. Each object whose properties are documented (`settings`, `options`, `callbacks`) is
  an option with nested options, as the old reference showed them; `init` is the constructor.
- **Plugins**: `$.extend($.ig, { /* pluginName="loader" */ ... })` becomes a type named after the plugin.
- **Markers**: `@Removed@` and `@Ignored@` leave a member out, also of the widgets that derive from the
  one that marks it, and hide an inherited one; `@Deprecated@` sets `deprecated`. `@Inherited@` marks a
  member a widget documents again with the text of the widget it mirrors (igHierarchicalGrid repeats
  igGrid's options and events); it is removed, and the comment's own text documents the member. They
  can be anywhere in the comment, and before a method as well as inside it.
- **Continuation**: a line indented deeper than a `paramType`, `returnType` or `eventArgument` line,
  or than the line of a choice, continues its description (the options of an options object, the
  fields of a return value, the format of a value). A line at the same indentation, or after an empty
  line or a code sample, is the member's description again.
- **Required options**: `optional="false"` in the comment of an option marks one that has to be given,
  as the OLAP data sources and the pivot widgets do for their settings. The model has it as
  `optional`, which is `null` when the comment does not say.
- **Theming classes**: the value is the string of classes, also when it is written as string literals
  joined with `+` over several lines. Any other expression is kept as its source text.
- **Types**: an option that holds nested options and whose comment gives no type is `object`, or
  `array` for an array of objects (`elementType` is then `object`).
- **Tokens**: `%%WidgetName%%` and `%%WidgetNameLowered%%` become the widget's name (`igGrid`, `iggrid`),
  or the class's full name (`ig.DataSource`), and `%%ParentWidgetName%%` the widget a feature plugs
  into (`parentWidgetName="igGrid"`). Inherited documentation gets the derived widget's names.
- **Inheritance**: a widget or class gets the options, events, methods and theming classes of its base.
  One it redeclares without a comment keeps the base's documentation and its own default; nested
  options are merged, as jQuery UI merges option objects. One whose comment has no description, only
  a code sample, as many overrides of `destroy` have, takes the description of the base (and its
  return value, when it gives none) and keeps its own sample.
- Comments that are directives to linters (`/* jshint ... */`, `/* global ... */`) document nothing.

Which types are in the model is decided by the comments: a type is documented when it has a
description or a documented member, or derives from a documented type. All of its public members are
in the model, documented or not, as the old reference listed them; `documented: false` marks those
without a comment.

When a name is defined twice (the chart and map `*.template.js` files redefine their widgets), the
definition that documents more is used and the other is reported.

### Diagnostics

A comment the grammar cannot read is reported, not guessed at: `unparsed-line` lists, for any
comment (widget, class, option, event, theming class, method), the lines that

- start with an attribute the grammar does not know (`paremType="object"`, `cancel="true"` on a line
  of its own, which only the first line can carry);
- start with a grammar keyword and `=`, but are not written as the grammar (`returnType=element`
  without quotes, `* returnType="object"` or `//paramType="string"` after a stray `*` or `//`);
- are of a kind the member does not have (a `paramType` or `returnType` line in the comment of an
  option, an `eventArgument` line in the comment of a method), or carry another kind's attribute
  (`paramType="string" returnType="string"` on one line).

The first line is checked too. It can carry `type` and `optional` (an option), `cancel` (an event),
`parentWidgetName` and `pluginName`. Any other attribute there is reported and not read:
`deprecated="true"` (the marker is `@Deprecated@`), a misspelt `typle="number"`.

Lines of the first two kinds stay in the description as written; a line of a kind the member does not
have is left out, and one with two kinds' attributes is read as the first. An attribute of the first
line that is not read is left out of the description. Either way the fix is to
repair the comment in its source, not to teach this tool the spelling: in `src` for the modules of
this repository, open-source and commercial, by an issue for the cross-platform ones. Packages
published before the repair keep the diagnostic.

### IntelliSense stubs

The classes the cross-platform build generates (the Excel library, documents core) are documented in
stubs instead:

```js
intellisense.annotate(jQuery.ig.excel.Workbook, function () {
    /// <signature>
    ///   <summary>Creates a new instance of the Workbook class.</summary>
    ///   <param name='format' type='WorkbookFormat' >The file format.</param>
    /// </signature>
});
intellisense.annotate(jQuery.ig.excel.Workbook.prototype, { /* instance members */ });
```

Every file that calls `intellisense.annotate` is read as stubs, whatever namespace it documents: when
a package ships stubs for the spreadsheet or scheduler classes, the next run has them without a change
here. A plain `<summary>` in the first call describes the class; `<signature>`s are its constructors
(a summary that starts "Creates a new instance" does not describe the class). Static fields of the
class's own type, and nothing else, make an enumeration. The stubs do not say what a class derives
from; the generated code does (`$.ig.util.defType('excel.Worksheet', 'excel.Sheet', ...)`), so when
those modules are read too, a stub class gets the instance members of its nearest base that has a
stub.
