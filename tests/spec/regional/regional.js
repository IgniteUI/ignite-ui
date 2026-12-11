// What the regional specs expect a value to look like, worked out from the regional settings
// themselves (`$.ig.regional.<name>`: separators, symbols, patterns, month and day names) rather than
// written out, and the cells they read it from.
//
// A grid's `regional` option (or a column's) names an entry of `$.ig.regional`; what that entry
// leaves out comes from the global settings, `$.ig.regional.defaults` (en-US in these specs).
import { createGrid } from '#harness';
import { productColumns, products } from './data.js';

const jq = () => window.jQuery;

/**
 * An igGrid of `products()`, 800px by 400px. `columns` adds options to columns by key, as
 * `productColumns` does: `productsGrid({ regional: 'de', columns: { DateAdded: { regional: 'bg' } } })`.
 */
export function productsGrid({ columns = {}, ...options } = {}) {
    return createGrid({
        dataSource: products(),
        autoGenerateColumns: false,
        primaryKey: 'ProductID',
        width: '800px',
        height: '400px',
        columns: productColumns(columns),
        ...options,
    });
}

/** What the `UnitPrice` cells of `products()` show with the regional settings `name`, in data order. */
export function priceTexts(name) {
    return products().map(({ UnitPrice }) => currencyText(name, UnitPrice));
}

/** What the `DateAdded` cells of `products()` show with the regional settings `name` and a format. */
export function dateAddedTexts(name, format) {
    return products().map(({ DateAdded }) => dateText(name, DateAdded, format));
}

/** The settings a regional name formats with: its entry of `$.ig.regional` over the global ones. */
export function settingsOf(name) {
    const { regional } = jq().ig;
    if (!regional[name]) {
        throw new Error(`No regional settings "${name}" are loaded.`);
    }
    return { ...regional.defaults, ...regional[name] };
}

/**
 * An amount as the regional settings show a currency: rounded to their maximum of decimals, with
 * trailing zeros dropped down to their minimum, the integer part grouped by threes (as in every
 * regional setting the specs use), their separators, and their pattern and symbol.
 */
export function currencyText(name, value) {
    const settings = settingsOf(name);
    const minDecimals = settings.currencyMinDecimals || 0;
    let [whole, fraction = ''] = Math.abs(value).toFixed(settings.currencyMaxDecimals || 0).split('.');
    while (fraction.length > minDecimals && fraction.endsWith('0')) {
        fraction = fraction.slice(0, -1);
    }
    whole = whole.replace(/\B(?=(\d{3})+$)/g, settings.currencyGroupSeparator);
    const number = fraction ? whole + settings.currencyDecimalSeparator + fraction : whole;
    const pattern = value < 0 ? settings.currencyNegativePattern : settings.currencyPositivePattern;
    // One pass over the pattern's placeholders, so that a value put in for one is not read as another.
    const values = { '-': settings.negativeSign, n: number, $: settings.currencySymbol };
    return pattern.replace(/[-n$]/g, (placeholder) => values[placeholder]);
}

const pad = (number) => String(number).padStart(2, '0');

/**
 * A date as the regional settings show it with a column format: `date` (the default, the
 * `datePattern`) or `dateLong` (the `dateLongPattern`). Patterns of days, months and years only.
 */
export function dateText(name, date, format = 'date') {
    const settings = settingsOf(name);
    const tokens = {
        dddd: settings.dayNames[date.getDay()],
        MMMM: settings.monthNames[date.getMonth()],
        yyyy: String(date.getFullYear()),
        MM: pad(date.getMonth() + 1),
        M: String(date.getMonth() + 1),
        dd: pad(date.getDate()),
        d: String(date.getDate()),
    };
    return settings[`${format}Pattern`].replace(/dddd|MMMM|yyyy|MM|M|dd|d/g, (token) => tokens[token]);
}

/** The cell of a grid, a child grid or a tree grid in column `key` of a row (`<tr>`). */
function cellOf($row, key) {
    return $row.children(`td[aria-describedby='${$row.closest('table').attr('id')}_${key}']`);
}

/** The text of the cell of record `id` in column `key` of a grid, a child grid or a tree grid. */
export function cellText($grid, id, key) {
    return cellOf($grid.children('tbody').children(`tr[data-id='${id}']`), key).text().trim();
}

/**
 * The texts of column `key` in the data rows of a grid, a child grid or a tree grid, top down:
 * without group rows and summary rows.
 */
export function columnTexts($grid, key) {
    return $grid.children('tbody').children('tr[data-id]').not('[data-grouprow], [data-summaryrow]')
        .map((_, row) => cellOf(jq()(row), key).text().trim()).get();
}
