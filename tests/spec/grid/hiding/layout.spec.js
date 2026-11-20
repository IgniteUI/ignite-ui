// igGridHiding and the size and layout of the grid: what hiding and showing a column does to the
// width of the grid, its caption, its scrolling area and its header.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { people, peopleColumns, products } from './data.js';
import { callHidingMethod, headerCell } from './hiding.js';

const $ = await loadIgnite({ modules: ['igGridHiding', 'igGridResizing', 'igGridColumnFixing'] });

/** A grid of three people in three 200px columns without a width, 400px high. */
function peopleGrid(options = {}) {
    return createGrid({
        dataSource: people(), height: 400, primaryKey: 'id', columns: peopleColumns(),
        features: [{ name: 'Hiding' }],
        ...options,
    });
}

describe('igGridHiding layout', () => {
    // Bug 205476: hiding a resized column made a grid whose columns have no width very narrow.
    it('keeps the width of a grid without column widths when a resized column is hidden', async () => {
        const $grid = await createGrid({
            primaryKey: '_rowId',
            autoGenerateColumns: false,
            dataSource: ['A', 'B', 'C', 'D'].map((col1, index) => ({ col1, _rowId: index + 1, col2: new Date('2015/03/18') })),
            columns: [
                { key: '_rowId', headerText: 'rowId(PK)', dataType: 'number' },
                { key: 'col1', headerText: 'col1', dataType: 'string' },
                { key: 'col2', headerText: 'col2', dataType: 'date' },
            ],
            features: [
                { name: 'Resizing', allowDoubleClickToResize: false },
                { name: 'Hiding', columnSettings: [{ columnKey: '_rowId', allowHiding: false }] },
            ],
        });
        const width = $grid.outerWidth();
        $grid.igGridResizing('resize', 'col1', 20);
        expect(headerCell($grid, 'col1').outerWidth(), 'col1 resized').toBeLessThan(width / 3);

        await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'col1');

        expect($grid.outerWidth()).toBe(width);
        expect($grid.igGrid('container').outerWidth()).toBe(width);
    });

    // Bug 237398: hiding and showing a column in a grid without a width added the width of a vertical
    // scrollbar to the grid, which has none.
    it('sizes a grid without a width to its visible columns when one is hidden and shown', async () => {
        const $grid = await peopleGrid();
        const $container = $grid.igGrid('container');

        await callHidingMethod($grid, 'igGrid', 'hideColumn', 'Name');
        expect($container.css('width'), 'after hiding').toBe('400px');

        await callHidingMethod($grid, 'igGrid', 'showColumn', 'Name');
        expect($container.css('width'), 'after showing').toBe('600px');
    });

    it('keeps the caption as wide as the grid when a column is hidden and shown', async () => {
        const $grid = await peopleGrid({ caption: 'Test caption' });
        const $container = $grid.igGrid('container');
        const $caption = $(`#${$grid.attr('id')}_caption`);
        const size = () => ({
            caption: Math.round($caption.outerWidth()), grid: Math.round($container.outerWidth()), height: $container.outerHeight(),
        });

        await callHidingMethod($grid, 'igGrid', 'hideColumn', 'Name');

        expect($container.children().first().is($caption), 'caption first').toBe(true);
        expect($caption.html()).toBe('Test caption');
        expect(size(), 'after hiding').toEqual({ caption: 400, grid: 400, height: 400 });

        await callHidingMethod($grid, 'igGrid', 'showColumn', 'Name');

        expect(size(), 'after showing').toEqual({ caption: 600, grid: 600, height: 400 });
    });

    // Bug 219581: with continuous row virtualization, showing a hidden column made the rows look
    // taller than they are, so a vertical scrollbar appeared although the rows fit in the grid.
    it('lays out the columns and rows again when a column is hidden and shown with row virtualization', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '200px' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
                { headerText: 'ProductNumber', key: 'ProductNumber', dataType: 'string', width: '200px' },
            ],
            autoGenerateColumns: false, dataSource: products(9), width: '1000px', height: '500px', primaryKey: 'ProductID',
            rowVirtualization: true, virtualizationMode: 'continuous',
            features: [{ name: 'Hiding' }],
        });
        const $headers = $grid.igGrid('headersTable');
        // In this mode the vertical scrollbar is an element of its own, with a spacer inside that is
        // as high as all the rows.
        const $scrollbar = $(`#${$grid.attr('id')}_scrollContainer`);
        const rowsHeight = () => $scrollbar.children().first().height();
        const layout = () => ({
            headerWidth: $headers.outerWidth(),
            colWidths: $headers.children('colgroup').children('col').map((_, col) => $(col).width()).get(),
            lastHeaderWidth: headerCell($grid, 'ProductNumber').outerWidth(),
            lastCellWidth: $grid.children('tbody').children('tr').first().children('td').last().outerWidth(),
        });
        const initial = layout();
        const height = rowsHeight();
        // The last column takes the rest of the width, apart from room for the scrollbar.
        const last = initial.colWidths[2];
        expect(initial).toEqual({ headerWidth: 1000, colWidths: [200, 200, last], lastHeaderWidth: last, lastCellWidth: last });
        expect(height, 'height of the rows').toBeLessThan($scrollbar.height());

        await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'ProductID');

        const wider = last + 200;
        expect(layout(), 'after hiding').toEqual({ headerWidth: 1000, colWidths: [200, wider], lastHeaderWidth: wider, lastCellWidth: wider });

        await callHidingMethod($grid, 'igGridHiding', 'showColumn', 'ProductID');

        expect(layout(), 'after showing').toEqual(initial);
        expect(rowsHeight(), 'height of the rows after showing').toBe(height);
    });

    // Bug 256760: in Safari, a grid with a fixed column and an initially hidden column kept its
    // header hidden.
    it('shows the header of a grid with fixed and initially hidden columns in Safari', async () => {
        const isSafari = $.ig.util.isSafari;
        $.ig.util.isSafari = true;
        try {
            const columns = peopleColumns();
            columns[0].hidden = true;
            const $grid = await peopleGrid({
                width: 500, dataSource: people().slice(0, 1), columns,
                features: [{ name: 'Hiding' }, { name: 'ColumnFixing', columnSettings: [{ columnKey: 'Name', isFixed: true }] }],
            });

            // In Safari the grid hides the header rows and shows them again after a timeout.
            await expect.poll(() => headerCell($grid, 'Name').is(':visible'), { message: 'fixed header' }).toBe(true);
            expect(headerCell($grid, 'Age').is(':visible'), 'unfixed header').toBe(true);
        } finally {
            $.ig.util.isSafari = isSafari;
        }
    });
});
