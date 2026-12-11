// The open-source files of `src/`: the scripts of the components LICENSE puts under the Apache
// License 2.0, and the style sheets, themes and images. Everything else in `src/` is under the
// commercial license.
//
// Patterns are relative to `src/`, as `expand` (fs-utils.mjs) reads them. A file is open source only
// when a pattern here matches it, so a new file is commercial until someone adds it on purpose. Keep
// the scripts in step with the components LICENSE names.
//
// `css/` is listed whole. It holds the style sheets of every control, the commercial ones included,
// and the `ignite-ui` package has always shipped all of them.
//
// Not listed, although it was in this repository before the commercial controls were merged in:
// `html/structure/modules/infragistics.ui.financialchart.templates.html`. It belongs to
// igFinancialChart, which LICENSE does not name, and no package ships it.
//
// Read by the product build (build.mjs) and by ESLint (eslint.config.mjs).

// The localization files of these modules, one per language: `js/modules/i18n/<name>-<language>.js`.
const LOCALIZED = [
    'infragistics.datasource',
    'infragistics.shared',
    'infragistics.templating',
    'infragistics.ui.combo',
    'infragistics.ui.dialog',
    'infragistics.ui.editors',
    'infragistics.ui.htmleditor',
    'infragistics.ui.notifier',
    'infragistics.ui.popover',
    'infragistics.ui.rating',
    'infragistics.ui.scroll',
    'infragistics.ui.splitter',
    'infragistics.ui.tilemanager',
    'infragistics.ui.toolbar',
    'infragistics.ui.tree',
    'infragistics.ui.upload',
    'infragistics.ui.validator',
    'infragistics.ui.videoplayer',
    'infragistics.ui.zoombar',
    'infragistics.util',
];

export const OPEN_SOURCE = [
    // Style sheets, themes and images, for every control.
    'css/**',

    'js/infragistics.loader.js',

    'js/extensions/infragistics.ui.combo.knockout-extensions.js',
    'js/extensions/infragistics.ui.editors.knockout-extensions.js',
    'js/extensions/infragistics.ui.tree.knockout-extensions.js',

    'js/modules/infragistics.datasource.js',
    'js/modules/infragistics.templating.advanced.js',
    'js/modules/infragistics.templating.js',
    'js/modules/infragistics.ui.colorpicker.js',
    'js/modules/infragistics.ui.colorpickersplitbutton.js',
    'js/modules/infragistics.ui.combo.js',
    'js/modules/infragistics.ui.dialog.js',
    'js/modules/infragistics.ui.editors.js',
    'js/modules/infragistics.ui.htmleditor.js',
    'js/modules/infragistics.ui.layoutmanager.js',
    'js/modules/infragistics.ui.notifier.js',
    'js/modules/infragistics.ui.popover.js',
    'js/modules/infragistics.ui.rating.js',
    'js/modules/infragistics.ui.scroll.js',
    'js/modules/infragistics.ui.shared.js',
    'js/modules/infragistics.ui.splitbutton.js',
    'js/modules/infragistics.ui.splitter.js',
    'js/modules/infragistics.ui.tilemanager.js',
    'js/modules/infragistics.ui.toolbar.js',
    'js/modules/infragistics.ui.toolbarbutton.js',
    'js/modules/infragistics.ui.tree.js',
    'js/modules/infragistics.ui.upload.js',
    'js/modules/infragistics.ui.validator.js',
    'js/modules/infragistics.ui.videoplayer.js',
    'js/modules/infragistics.ui.widget.js',
    'js/modules/infragistics.ui.zoombar.js',
    'js/modules/infragistics.util.jquery.js',
    'js/modules/infragistics.util.js',

    ...LOCALIZED.map((name) => `js/modules/i18n/${name}-*.js`),
    // Regional settings: number, date and currency formats per culture.
    'js/modules/i18n/regional/**',
];
