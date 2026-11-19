// igGridPaging: how many rows a page holds, set through the API, the option or the drop-down.
import { describe, expect, it } from 'vitest';
import { click, createGrid, dataRows, loadIgnite, recordEvents } from '#harness';
import { productColumns, products } from '../../../data/northwind.js';
import { dropDownItems, pager } from './pager.js';

await loadIgnite({ modules: ['igGridPaging'] });

/** 25 products, 20 to a page. */
function pagedGrid(paging = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '400px',
        features: [{ name: 'Paging', pageSize: 20, ...paging }],
    });
}

async function openPageSizeDropDown($grid) {
    await click(pager($grid).pageSizeEditor().igNumericEditor('dropDownButton'));
    return dropDownItems(pager($grid).pageSizeEditor());
}

describe('igGridPaging page size', () => {
    it('re-renders with the size given to pageSize(size)', async () => {
        const $grid = await pagedGrid();

        $grid.igGridPaging('pageSize', 10);

        expect($grid.igGridPaging('option', 'pageSize')).toBe(10);
        expect(dataRows($grid)).toHaveLength(10);
        expect(pager($grid).pages()).toHaveLength(3);
    });

    it('re-renders with the size set through the pageSize option', async () => {
        const $grid = await pagedGrid();

        $grid.igGridPaging('option', 'pageSize', 10);

        expect($grid.igGridPaging('pageSize')).toBe(10);
        expect(dataRows($grid)).toHaveLength(10);
    });

    it.each([
        ['a comma-separated string', '1,2,3', ['1', '2', '3']],
        ['an array', [2, 4, 6], ['2', '4', '6']],
    ])('offers the pageSizeList values given as %s', async (_, pageSizeList, expected) => {
        const $grid = await pagedGrid();

        $grid.igGridPaging('option', 'pageSizeList', pageSizeList);
        const items = await openPageSizeDropDown($grid);

        expect(items.map((_, item) => item.textContent.trim()).get()).toEqual(expected);
    });

    it('switches to the size picked in the drop-down', async () => {
        const $grid = await pagedGrid({ pageSizeList: [2, 4, 6] });
        const fired = recordEvents($grid, ['iggridpagingpagesizechanging', 'iggridpagingpagesizechanged']);

        const items = await openPageSizeDropDown($grid);
        await click(items.first());

        expect($grid.igGridPaging('option', 'pageSize')).toBe(2);
        expect(dataRows($grid)).toHaveLength(2);
        expect(fired.map(({ type }) => type)).toEqual(['iggridpagingpagesizechanging', 'iggridpagingpagesizechanged']);
        expect(fired[0].ui).toMatchObject({ currentPageSize: 20, newPageSize: 2 });
        expect(fired[1].ui).toMatchObject({ pageSize: 2 });
    });
});
