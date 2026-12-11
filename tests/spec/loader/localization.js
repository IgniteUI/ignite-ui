// What the locale specs load: resources whose modules each have a localization file, and those files.

/** Resources whose modules (rating, tile manager with layout manager and splitter, zoombar) are localized. */
export const LOCALIZED_RESOURCES = 'igTemplating, igShared, igRating, igTileManager, igZoombar';

/** The localization files of the modules LOCALIZED_RESOURCES loads, in the language `code`, by path under js/. */
export function localizations(code) {
    return [
        'infragistics.util', 'infragistics.templating', 'infragistics.shared', 'infragistics.datasource',
        'infragistics.ui.rating', 'infragistics.ui.splitter', 'infragistics.ui.zoombar', 'infragistics.ui.tilemanager',
    ].map((name) => `modules/i18n/${name}-${code}.js`);
}
