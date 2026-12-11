// Resizing columns of a grid with continuous virtualization, where the grid sizes its rows, header
// and horizontal scrollbar to the columns itself: the column gets exactly the width asked for, the
// other columns keep theirs, and the horizontal scrollbar scrolls through the new width. A grid with
// fixed virtualization refuses igGridResizing.
//
// The grid makes room for its vertical scrollbar, which takes `scrollbarWidth()` pixels: the last
// column of a virtual grid is that much narrower than its width option.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import { scrollbarWidth } from '../columnfixing/fixed-layout.js';
import { dragColumnEdgeTo, headerCell } from './resizing.js';
import { products } from './data.js';

const $ = await loadIgnite({ modules: ['igGridResizing', 'igGridSelection', 'igGridRowSelectors'] });

const COLUMNS = [
    ['Product ID', 'ProductID', 'number'], ['Product Name', 'Name', 'string'], ['Product Number', 'ProductNumber', 'string'],
    ['Make Flag', 'MakeFlag', 'bool'], ['Finished Goods', 'FinishedGoodsFlag', 'bool'], ['Safety Stock Level', 'SafetyStockLevel', 'number'],
    ['Standard Cost', 'StandardCost', 'number'], ['Days To Manufacture', 'DaysToManufacture', 'number'], ['Sell Start Date', 'SellStartDate', 'date'],
];

/** The first product columns, one per width. */
function columns(...widths) {
    return widths.map((width, index) => {
        const [headerText, key, dataType] = COLUMNS[index];
        return { headerText, key, dataType, width: `${width}px` };
    });
}

/** A grid with continuous row virtualization, 500px high. */
function virtualGrid(options, placement) {
    return createGrid({
        autoGenerateColumns: false,
        height: '500px',
        rowVirtualization: true,
        virtualizationMode: 'continuous',
        dataSource: products(),
        ...options,
        features: [{ name: 'Resizing' }, ...(options.features || [])],
    }, placement);
}

/** The horizontal scrollbar of a virtual grid: the bar, and the element in it as wide as what it scrolls. */
function horizontalScrollbar($grid) {
    const $bar = $grid.igGrid('container').find(`#${$grid.attr('id')}_horizontalScrollContainer`);
    return { bar: $bar, inner: $bar.children('div') };
}

/** The width (px) of a column's <col> in the body table. */
const bodyColWidth = ($grid, index) => $grid.children('colgroup').children('col').not('[data-skip=true]').eq(index).width();

describe('igGridResizing with continuous virtualization', () => {
    // Bug 216890: the header grew 3px wider than the width the resize method was given.
    it('gives the column and its header exactly the width the resize method asks for', async () => {
        const $grid = await virtualGrid({ width: '600px', columns: columns(40, 200, 150, 100) });

        $grid.igGridResizing('resize', 'ProductID', 150);

        expect(bodyColWidth($grid, 0)).toBe(150);
        expect(headerCell($grid, 'ProductID').outerWidth()).toBe(150);
    });

    // Bug 209550: resizing one column changed the width of the others.
    it('keeps the widths of the other columns', async () => {
        const $grid = await virtualGrid({ width: '600px', columns: columns(40, 200, 150, 100) });
        // The last column fills the rest of the grid beside the vertical scrollbar.
        const lastWidth = 600 - 40 - 200 - 150 - scrollbarWidth();
        expect(bodyColWidth($grid, 3), 'MakeFlag before').toBe(lastWidth);
        expect(headerCell($grid, 'MakeFlag').outerWidth(), 'MakeFlag header before').toBe(lastWidth);

        $grid.igGridResizing('resize', 'ProductNumber', 50);

        expect(bodyColWidth($grid, 2)).toBe(50);
        expect(headerCell($grid, 'ProductNumber').outerWidth()).toBe(50);
        expect(bodyColWidth($grid, 3), 'MakeFlag').toBe(lastWidth);
        expect(headerCell($grid, 'MakeFlag').outerWidth(), 'MakeFlag header').toBe(lastWidth);
        expect([0, 1].map((index) => bodyColWidth($grid, index)), 'ProductID and Name').toEqual([40, 200]);
    });

    // Bug 217001: after a resize, the grid did not count the vertical scrollbar when it decided
    // whether to show the horizontal one, and the end of the last column could not be scrolled to.
    it('shows the horizontal scrollbar when the columns fit beside the vertical scrollbar no more', async () => {
        expect(scrollbarWidth(), 'scrollbars take room in the test browser').toBeGreaterThan(0);
        const widths = [40, 200, 150, 100, 150, 150, 150, 200, 150];
        const total = widths.reduce((sum, width) => sum + width, 0);
        // The columns fit the grid, but not beside the vertical scrollbar.
        const $grid = await virtualGrid({ width: `${total + Math.floor(scrollbarWidth() / 2)}px`, columns: columns(...widths) });

        $grid.igGridResizing('resize', 'SellStartDate', 150);

        expect(bodyColWidth($grid, 8)).toBe(150);
        const { bar } = horizontalScrollbar($grid);
        expect(bar.is(':visible'), 'horizontal scrollbar shown').toBe(true);
        expect(bar[0].scrollWidth, 'what the scrollbar scrolls through').toBeGreaterThan(bar[0].clientWidth);
    });

    // Bug 178284: changing the grid's width left the horizontal scrollbar as wide as before.
    it('resizes the horizontal scrollbar with the grid', async () => {
        const $grid = await virtualGrid({ width: '1200px', columns: columns(40, 200, 150, 100, 150, 150, 150, 200, 150) });

        $grid.igGrid('option', 'width', '500px');

        expect(horizontalScrollbar($grid).bar.outerWidth()).toBe(500);
    });

    // Bug 225036: dragging the last column of a virtual grid wider left the rows, the header and
    // the horizontal scrollbar at different widths.
    it('keeps the rows, the header and the horizontal scrollbar as wide as each other when the last column is dragged wider', async () => {
        const parent = $('<div style="width: 800px"></div>').appendTo(fixture())[0];
        const $grid = await virtualGrid({
            width: '100%',
            primaryKey: 'ProductID',
            columns: columns(40, 300, 550, 400, 450, 450, 450, 400, 150),
        }, { parent });
        const lastWidth = 150 - scrollbarWidth();
        expect(bodyColWidth($grid, 8), 'SellStartDate before').toBe(lastWidth);
        // Scroll to the end, where the last header is.
        const scroller = $grid.igGrid('container').find(`#${$grid.attr('id')}_hscroller`);
        scroller.scrollLeft(scroller[0].scrollWidth);
        await expect.poll(() => headerCell($grid, 'SellStartDate')[0].getBoundingClientRect().right).toBeLessThanOrEqual(800);

        await dragColumnEdgeTo($grid, 'SellStartDate', headerCell($grid, 'SellStartDate')[0].offsetWidth + 150);

        const inner = $grid.igGrid('container').find(`#${$grid.attr('id')}_hscroller_inner`);
        expect(bodyColWidth($grid, 8), 'SellStartDate').toBe(lastWidth + 150);
        expect($grid.width(), 'rows').toBe(inner.width());
        expect($grid.igGrid('headersTable').width(), 'header').toBe(inner.width());
    });

    // Bug 246575: the horizontal scrollbar did not scroll through the new width after a resize.
    it('makes the horizontal scrollbar scroll through the new width, with row selectors', async () => {
        const $grid = await createGrid({
            virtualization: true,
            virtualizationMode: 'continuous',
            autoGenerateColumns: false,
            width: '500px',
            height: '400px',
            primaryKey: 'ProductID',
            columns: columns(200, 200, 200, 200),
            dataSource: products(),
            features: [{ name: 'Resizing' }, { name: 'Selection' }, { name: 'RowSelectors' }],
        });
        const rowSelectorWidth = parseFloat($grid.children('colgroup').children('col[data-role=rs]')[0].style.width);

        $grid.igGridResizing('resize', 'Name', 400);

        // The last column is narrower by the vertical scrollbar.
        expect($grid.outerWidth(), 'rows').toBe(rowSelectorWidth + 200 + 400 + 200 + 200 - scrollbarWidth());
        expect(horizontalScrollbar($grid).inner.outerWidth(), 'scroll width').toBe($grid.outerWidth());
    });
});

describe('igGridResizing with fixed virtualization', () => {
    // Bug 187174: column resizing does not work with fixed virtualization, so the grid refuses it
    // when it is created instead of rendering.
    it('throws when the grid is created', async () => {
        const message = $.ig.GridResizing.locale.resizingAndFixedVirtualizationNotSupported;
        expect(message, 'the localized message').toMatch(/virtualization/);

        await expect(createGrid({
            autoGenerateColumns: false,
            width: '600px',
            height: '500px',
            virtualization: true,
            virtualizationMode: 'fixed',
            columns: columns(100, 200, 150),
            dataSource: products(),
            features: [{ name: 'Resizing' }],
        })).rejects.toThrow(new Error(message));
    });
});
