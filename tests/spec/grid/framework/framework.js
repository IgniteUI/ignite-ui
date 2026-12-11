// What the igGrid framework specs share: the grids and records of the old QUnit page, rebuilt from
// fresh data for every test, a fake products service, and the parts of the grid's markup the specs
// look at (`<grid id>_container`, `<grid id>_caption`, `<grid id>_headers`, …). Keeping the markup
// knowledge here lets the specs read as behaviour.
import { userEvent } from 'vitest/browser';
import { createGrid, fakeRemote, http, jsonp, odataPage } from '#harness';
import { products } from '../../../data/northwind.js';

/**
 * `count` records shaped like the ones the old page generated: ProductID 0…count-1, text in the
 * "number" columns, a date and a bool (odd ids are in stock).
 */
function stockRecords(count = 100) {
    return Array.from({ length: count }, (_, index) => ({
        ProductID: index,
        UnitsInStock: `${index + 1} units`,
        ProductDescription: `Model ${index + 1}`,
        UnitPrice: `$${index + 100}`,
        DateAdded: new Date(2020, 0, 1 + index),
        InStock: index % 2 === 1,
    }));
}

/** The six columns of `stockRecords`, without widths. */
function stockColumns() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool' },
    ];
}

/** Three 150px columns of `stockRecords` (450px together). */
export function threeColumns() {
    return [
        { headerText: 'ProductID', key: 'ProductID', width: '150px' },
        { headerText: 'ProductDescription', key: 'ProductDescription', width: '150px' },
        { headerText: 'UnitPrice', key: 'UnitPrice', width: '150px' },
    ];
}

/**
 * The grid most tests of the old page started from: 100 `stockRecords`, 800×300px, columns 250px
 * wide by default. `options` override any of it.
 */
export function stockGrid(options = {}, createOptions) {
    return createGrid({
        dataSource: stockRecords(),
        primaryKey: 'ProductID',
        width: '800px',
        height: '300px',
        defaultColumnWidth: 250,
        columns: stockColumns(),
        ...options,
    }, createOptions);
}

/** Records with a few more fields than `stockRecords`, the old page's `namedDataMch`. */
export function sellerRecords() {
    const sellers = ['Petko', 'Petko', 'Todor', 'Todor', 'Todor', 'Todor', 'Petko', 'Petko', 'Petko', 'Petko'];
    const descriptions = ['Laptop', 'Hamburger', 'Beer', 'mobile phone', 'trainers', 'coffee cup', 'BMW 323 CI', 'mouse', 'keyboard', 'fish'];
    return sellers.map((seller, index) => ({
        ProductID: index + 1,
        UnitsInStock: String((index * 17) % 100),
        ProductDescription: descriptions[index],
        UnitPrice: index < 5 ? '$ 1000' : '$ 2100',
        Seller: seller,
        Office: 'IG Bulgaria',
        PositionLevel: 'Intern',
        BirthDate: new Date(2011, 6, 26 + index),
        IsActive: index % 3 === 0,
    }));
}

/** Four columns of `sellerRecords`, 500px together. */
export function sellerColumns() {
    return [
        { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
        { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'number', width: '110px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '150px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string', width: '140px' },
    ];
}

/**
 * Serves the 25 Northwind products of `data/northwind.js` at /api/products as JSONP, one page when
 * the request has OData paging parameters (`$skip`, `$top`). `shape(records, total)` shapes the
 * response (`{ d: { results: [...] } }` by default). Returns the URLs of the requests.
 */
export async function productsService(shape = (records) => ({ d: { results: records } })) {
    const requests = [];
    await fakeRemote(http.get('/api/products', ({ request }) => {
        requests.push(new URL(request.url));
        const { page, total } = odataPage(request, products());
        return jsonp(request, shape(page, total));
    }));
    return requests;
}

/** A JSONPDataSource for `productsService`. */
export function productsJsonp(responseDataKey = 'd.results') {
    return new window.jQuery.ig.JSONPDataSource({ dataSource: '/api/products?callback=?', responseDataKey });
}

/** Parts of the grid `$grid`, found by the ids igGrid gives them. Each accessor queries afresh. */
export function parts($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const byId = (suffix) => () => $(`#${id}${suffix}`);
    return {
        id,
        /** The outer `<div>` that holds everything the grid renders. */
        container: byId('_container'),
        caption: byId('_caption'),
        /** The table with the headers when they are fixed (outside the data table). */
        headersTable: byId('_headers'),
        /** The `<div>` that scrolls the data table. */
        scroll: byId('_scroll'),
        hscrollerContainer: byId('_hscroller_container'),
        hscroller: byId('_hscroller'),
        hscrollerInner: byId('_hscroller_inner'),
        /** With virtualization: the visible part of the rows and the native scrollbar beside it. */
        displayContainer: byId('_displayContainer'),
        scrollContainer: byId('_scrollContainer'),
        virtualContainer: byId('_virtualContainer'),
        virtualHeaders: byId('_headers_v'),
        /** The header cell of a column. */
        header: (key) => $(`#${id}_${key}`),
        /** The texts of the header cells of the columns (`tr[data-header-row]`), in order. */
        headerTexts: () => $grid.igGrid('container').find('thead tr[data-header-row] th').map((_, th) => $(th).text()).get(),
    };
}

/** The width an element takes on the page, in pixels (not rounded, unlike `outerWidth()` on jQuery 1.9). */
export function width(element) {
    return window.jQuery(element)[0].getBoundingClientRect().width;
}

/** The height an element takes on the page, in pixels. */
export function height(element) {
    return window.jQuery(element)[0].getBoundingClientRect().height;
}

/** Clicks an element with the right mouse button, which opens the context menu. */
export function rightClick(element) {
    return userEvent.click(window.jQuery(element)[0], { button: 'right' });
}
