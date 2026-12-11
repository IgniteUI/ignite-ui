// What the locale specs share: loading the resources of several languages side by side, reading the
// texts a widget should show from them, and the products grid the old locale pages used.
//
// The localization file of a module for a language (`infragistics.ui.grid-ja.js`) puts its texts in
// `$.ig.locale.<language>.<collection>` (`$.ig.locale.ja.GridSorting`). The first language loaded
// becomes the default (`$.ig.GridSorting.locale`); a widget whose `language` option names another
// loaded language takes its texts from that language's collection.
import { createGrid, loadIgnite } from '#harness';

/** The languages the old locale pages loaded next to each other. English first: it is the default. */
export const LANGUAGES = ['en', 'de', 'fr', 'ja', 'bg', 'ru', 'es'];

/**
 * Loads `modules` (see `loadIgnite`) with the resources of every language in `languages`, English
 * first, so a widget has to pick its language among several. Returns the page's jQuery.
 */
export async function loadLanguages({ languages = LANGUAGES, ...request }) {
    let $;
    for (const locale of languages) {
        $ = await loadIgnite({ ...request, locale });
    }
    return $;
}

/**
 * The text `key` of `collection` (`GridSorting`, `ColumnMoving`, …) in `language`, read from the
 * loaded resources. Throws when the text is missing, and, for a language other than English, when it
 * is the English text too: a check against it could not tell the language from the default.
 */
export function localeText(language, collection, key) {
    const text = resources(language, collection)[key];
    if (typeof text !== 'string' || text === '') {
        throw new Error(`$.ig.locale.${language}.${collection}.${key} is not a text: ${JSON.stringify(text)}.`);
    }
    if (language !== 'en' && text === resources('en', collection)[key]) {
        throw new Error(`$.ig.locale.${language}.${collection}.${key} is the English text "${text}": pick a text that differs.`);
    }
    return text;
}

/** A function that reads the texts of one collection in `language`: `const t = texts('ja', 'GridPaging'); t('nextPageTooltip')`. */
export function texts(language, collection) {
    return (key) => localeText(language, collection, key);
}

/** The loaded resources of `collection` in `language`. */
function resources(language, collection) {
    const $ = window.jQuery;
    const loaded = $.ig.locale?.[language]?.[collection];
    if (!loaded) {
        throw new Error(`The ${language} resources of ${collection} are not loaded.`);
    }
    return loaded;
}

/** The number of products in `products()`. */
export const PRODUCT_COUNT = 62;

/**
 * Products shaped like the data of the old locale pages: `ProductID` 1…62, a number, a string and a
 * date column next to it. Fresh objects on every call: igGridUpdating writes into the array.
 */
export function products(count = PRODUCT_COUNT) {
    return Array.from({ length: count }, (_, index) => ({
        ProductID: index + 1,
        UnitsInStock: (index * 37) % 1000,
        ProductDescription: `desc ${index + 1}`,
        UnitPrice: 50 + ((index * 53) % 900) + 0.25,
        DateAdded: new Date(1995 + (index % 15), index % 12, 1 + (index % 28)),
    }));
}

/** The columns of `products()`, a new array on every call: the grid writes into its columns. */
export function productColumns() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '100px' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '138px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '138px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '138px' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '138px' },
    ];
}

/** The grid of the old locale pages: the products in an 800px by 600px igGrid, with `options` on top. */
export function productsGrid(options = {}) {
    return createGrid({
        dataSource: products(),
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '800px',
        height: '600px',
        columns: productColumns(),
        ...options,
    });
}
