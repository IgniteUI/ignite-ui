// Data and data sources of the $.ig.DataSource filtering specs. They call `window.jQuery`, so a spec
// loads the data source with loadIgnite (see ../datasource.js) before it uses them.
import { odataProducts, productTable, productTableFields } from '../data.js';

/** The names (col3) of the products table of data.js, in its order. Laptop is in it twice. */
export const TABLE_NAMES = ['Laptop', 'Hamburger', 'mobile phone', 'Beer', 'trainers', 'coffee cup', 'BMW 323 CI', 'mouse', 'keyboard', 'fish', 'Laptop'];

/** The names of the products of data.js, in their order (ID 0 to 8). */
export const PRODUCT_NAMES = ['Bread', 'Milk', 'Vint Soda', 'Havina Cola', 'Fruit Punch', 'Cranberry Juice', 'Pink Lemonade', 'DVD Player', 'LCD HDTV'];

/** `/Date(ms)/` (data.js) as an ISO string, which a date field parses; the old page's dates were ISO. */
const isoDate = (msAjaxDate) => (msAjaxDate === null ? null : new Date(Number(/-?\d+/.exec(msAjaxDate)[0])).toISOString());

/**
 * The nine products of data.js the way the old filtering page had them: `ReleaseDate` and
 * `DiscontinuedDate` (null for all but Havina Cola) as ISO strings, and no description (null) for
 * Vint Soda.
 */
export function products() {
    return odataProducts().map((product) => ({
        ...product,
        Description: product.Name === 'Vint Soda' ? null : product.Description,
        ReleaseDate: isoDate(product.ReleaseDate),
        DiscontinuedDate: isoDate(product.DiscontinuedDate),
    }));
}

/** Schema fields of the products: `ID` a number, `Name` and `Description` strings, `ReleaseDate` a date. */
export function productFields() {
    return [
        { name: 'ID', type: 'number' },
        { name: 'Name', type: 'string' },
        { name: 'Description', type: 'string' },
        { name: 'ReleaseDate', type: 'date' },
    ];
}

/**
 * A bound data source of `data` (the products by default) with local filtering, the schema fields
 * `fields` (productFields() by default) and other `options`.
 */
export function productsDataSource({ data = products(), fields = productFields(), filtering, ...options } = {}) {
    return new window.jQuery.ig.DataSource({
        filtering: { type: 'local', ...filtering },
        dataSource: data,
        schema: { fields },
        ...options,
    }).dataBind();
}

/**
 * A bound data source of the products table (data.js) with local filtering and its six columns
 * typed: `col2` (units) a number, `col3` (name) untyped, `col5` a date, `col6` (flag) a boolean.
 * The old page's table had other flags and another row order, and malformed rows the browser
 * repaired; the specs work out what they expect from this one.
 */
export function tableDataSource() {
    return new window.jQuery.ig.DataSource({
        filtering: { type: 'local' },
        schema: { fields: productTableFields() },
        dataSource: productTable(),
    }).dataBind();
}
