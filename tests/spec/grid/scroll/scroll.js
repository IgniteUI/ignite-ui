// What the igGrid scrolling specs share: the products of the old page and the grid it started from,
// rebuilt from fresh data for every test; a touch-only device; and the parts of the markup that
// igScroll scrolls or adds (`<grid id>_scroll`, its scrollbars `<grid id>_scroll_vBar`, …).
//
// igGrid scrolls its rows with igScroll. On a desktop, and on a device with a mouse and a touch
// screen, igScroll scrolls the element natively (scrollTop, scrollLeft). On a touch-only device (a
// phone, a tablet) it moves the rows with a CSS transform instead, and the grid has it draw
// scrollbars of its own, because native scrollbars take no room there. igScroll decides this when it
// is created, from $.ig.util.isTouchDevice() and $.ig.util.getScrollWidth().
import { onTestFinished, vi } from 'vitest';
import { createGrid } from '#harness';

/**
 * Makes the product see a touch-only device until the test ends: a touch screen, and scrollbars that
 * take no room. The test browser is a desktop Chromium with 15px scrollbars, and Playwright cannot
 * make it a touch device for one spec, so the product's own checks answer as on a tablet (the old
 * page replaced them the same way). Call it before creating the grid.
 */
export function touchOnly() {
    const util = window.jQuery.ig.util;
    const spies = [
        vi.spyOn(util, 'isTouchDevice').mockReturnValue(true),
        vi.spyOn(util, 'getScrollWidth').mockReturnValue(0),
        vi.spyOn(util, 'getScrollHeight').mockReturnValue(0),
    ];
    onTestFinished(() => {
        spies.forEach((spy) => spy.mockRestore());
    });
}

/**
 * `count` products with the fields of the old page's AdventureWorks data: ProductID 1…count, a name,
 * a product number, prices and a color.
 */
export function products(count = 500) {
    const colors = ['Black', 'Silver', 'Red', 'Yellow', 'Blue'];
    return Array.from({ length: count }, (_, index) => ({
        ProductID: index + 1,
        Name: `Product ${index + 1}`,
        ProductNumber: `PN-${1000 + index}`,
        ListPrice: 100 + (index % 50) * 10,
        StandardCost: 60 + (index % 50) * 6,
        Color: colors[index % colors.length],
    }));
}

/** Five columns of `products`, 200px each (1000px together). */
export function productColumns() {
    return [
        { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '200px' },
        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' },
        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '200px' },
        { headerText: 'List Price', key: 'ListPrice', dataType: 'number', width: '200px' },
        { headerText: 'Standard Cost', key: 'StandardCost', dataType: 'number', width: '200px' },
    ];
}

/** A product row for igGridUpdating's addRow (the grid generates the ProductID). */
export function newProduct() {
    return { Name: 'Random Chair', ProductNumber: 'RC-0001', ListPrice: 999, StandardCost: 1010, Color: 'Red' };
}

/**
 * The grid the old page started from: 500 `products` in `productColumns`, 500px high, no width
 * (the columns' 1000px). `options` override any of it.
 */
export function productGrid(options = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        primaryKey: 'ProductID',
        autoCommit: true,
        height: '500px',
        ...options,
    });
}

/** Parts of the grid `$grid`, found by the ids igGrid and igScroll give them. Each accessor queries afresh. */
export function parts($grid) {
    const $ = window.jQuery;
    const id = $grid.attr('id');
    const byId = (suffix) => () => $(`#${id}${suffix}`);
    return {
        /** The `<div>` igScroll scrolls the data table in (without virtualization). */
        scroll: byId('_scroll'),
        /**
         * igScroll's vertical scrollbar on a touch-only device, as tall as the rows' viewport, and the
         * element inside it that is as tall as the rows, so that it scrolls as far as they do.
         */
        scrollbar: byId('_scroll_vBar'),
        scrollbarContent: byId('_scroll_vBar_inner'),
        /** The element the grid puts igScroll's scrollbars in on a touch device, after `scroll`. */
        scrollbarsWrapper: byId('_igscrolls_container'),
        /** With row virtualization: the `<div>` igScroll scrolls, and the thumb of the scrollbar it draws on a touch-only device. */
        displayContainer: byId('_displayContainer'),
        virtualScrollbarThumb: byId('_displayContainer_vBar_drag'),
    };
}

/**
 * igScroll's scroll position of `$element` on one axis (`'scrollTop'` or `'scrollLeft'`). Do not
 * read other igScroll options with `igScroll('option', name)`: igScroll passes the getter on as a
 * setter of undefined, which removes its scrollbars.
 */
export function igScrollPosition($element, axis = 'scrollTop') {
    return $element.igScroll('option', axis);
}

/** The element's box on the page. */
export function box(element) {
    return window.jQuery(element)[0].getBoundingClientRect();
}

/**
 * How far the rows of `$grid` are scrolled, as the page shows them: the distance from the top and
 * left of the viewport `scroll` to the top and left of the data table, however igScroll moved it.
 */
export function rowsOffset($grid) {
    const viewport = box(parts($grid).scroll());
    const table = box($grid);
    return { top: viewport.top - table.top, left: viewport.left - table.left };
}

/** Whether `row` is fully inside the scrolling viewport `$viewport`, give or take a pixel. */
export function isInView(row, $viewport) {
    const rowBox = box(row);
    const viewport = box($viewport);
    return rowBox.top >= viewport.top - 1 && rowBox.bottom <= viewport.bottom + 1;
}
