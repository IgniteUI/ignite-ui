// igGridPaging: changing options after the grid has rendered, and destroying the feature.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, recordEvents } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';
import { pager } from './pager.js';

const $ = await loadIgnite({ modules: ['igGridPaging'] });

/** 25 products, 10 to a page: three pages. */
function pagedGrid(paging = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '400px',
        features: [{ name: 'Paging', pageSize: 10, ...paging }],
    });
}

describe('igGridPaging options after initialization', () => {
    it('relabels the buttons with a new locale', async () => {
        const $grid = await pagedGrid();

        $grid.igGridPaging('option', 'locale', {
            nextPageLabelText: 'Next Page',
            prevPageLabelText: 'Previous Page',
            firstPageLabelText: 'First Page',
            lastPageLabelText: 'Last Page',
        });

        const p = pager($grid);
        expect(p.root().find('.ui-iggrid-nextpagelabel').text()).toBe('Next Page');
        expect(p.root().find('.ui-iggrid-lastpagelabel').text()).toBe('Last Page');
        // First and previous are disabled on the first page; their labels carry the disabled class.
        expect(p.root().find('.ui-iggrid-prevpagelabeldisabled').text()).toBe('Previous Page');
        expect(p.root().find('.ui-iggrid-firstpagelabeldisabled').text()).toBe('First Page');
    });

    it.each([
        ['showFirstLastPages', ['first', 'last']],
        ['showPrevNextPages', ['prev', 'next']],
    ])('hides and shows buttons with %s', async (option, buttons) => {
        const $grid = await pagedGrid();
        const p = pager($grid);

        $grid.igGridPaging('option', option, false);
        for (const name of buttons) {
            expect(p.button(name)[0], name).not.toBeVisible();
        }

        $grid.igGridPaging('option', option, true);
        for (const name of buttons) {
            expect(p.button(name)[0], name).toBeVisible();
        }
    });

    it.each([
        ['type', 'remote'],
        ['showPageSizeDropDown', false],
        ['showPagerRecordsLabel', false],
        ['visiblePageCount', 10],
        ['pageSizeDropDownLocation', 'inpager'],
    ])('refuses to change %s', async (option, value) => {
        const $grid = await pagedGrid();

        expect(() => $grid.igGridPaging('option', option, value))
            .toThrow(`${option} cannot be edited after initialization. Its value should be set during initialization.`);
    });

    // IgniteUI/igniteui-jquery#72: the refused value used to be stored, and the next bind handed `type: "remote"` to the data source.
    it('keeps its type and keeps paging locally when a change of type is refused', async () => {
        const $grid = await pagedGrid();

        expect(() => $grid.igGridPaging('option', 'type', 'remote')).toThrow();
        expect($grid.igGridPaging('option', 'type')).toBe('local');

        $grid.igGrid('dataBind');

        expect(dataRows($grid)).toHaveLength(10);
        expect(pager($grid).label().text()).toBe('1 - 10 of 25 records');
    });
});

describe('igGridPaging destroy', () => {
    it('removes the pager and the widget instance', async () => {
        const $grid = await pagedGrid();

        $grid.igGridPaging('destroy');

        expect($grid.data('igGridPaging')).toBeUndefined();
        expect($(`#${$grid.attr('id')}_container .ui-iggrid-pager`)).toHaveLength(0);
    });

    // IgniteUI/igniteui-jquery#70. (The old QUnit test looked inside the <table> and could not fail.)
    it('removes the page size drop-down above the grid', async () => {
        const $grid = await pagedGrid();
        expect(pager($grid).pageSizeAbove()).toHaveLength(1);

        $grid.igGridPaging('destroy');

        expect(pager($grid).pageSizeAbove()).toHaveLength(0);
    });

    // IgniteUI/igniteui-jquery#71: destroy() used to call pageSize(0), which pageSize() treats as a read, so nothing rebound.
    it('shows every row once paging is destroyed', async () => {
        const $grid = await pagedGrid();
        expect(dataRows($grid)).toHaveLength(10);

        $grid.igGridPaging('destroy');

        expect(dataRows($grid)).toHaveLength(25);
    });

    it('rebinds the grid once, with the events a page size change fires', async () => {
        const $grid = await pagedGrid();
        const fired = recordEvents($grid, ['iggriddatabinding', 'iggriddatabound']);

        $grid.igGridPaging('destroy');

        expect(fired.map((e) => e.type)).toEqual(['iggriddatabinding', 'iggriddatabound']);
    });

    it('does not rebind when the grid itself is destroyed', async () => {
        const $grid = await pagedGrid();
        const fired = recordEvents($grid, ['iggriddatabinding', 'iggriddatabound']);

        $grid.igGrid('destroy');

        expect(fired.map((e) => e.type)).toEqual([]);
    });
});
