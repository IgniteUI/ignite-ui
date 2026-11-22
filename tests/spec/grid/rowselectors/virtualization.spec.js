// igGridRowSelectors with row virtualization: row selectors and numbers for the rendered rows,
// checkboxes that show the selection of the rows rendered on scrolling, the header checkbox with
// paging, and the number of rows rendered when the row selectors are added to wide rows. A grid with
// column virtualization refuses row selectors.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite } from '#harness';
import { productColumns, products } from './data.js';
import { checkboxOf, checkState, clickHeaderCheckbox, headerCell, headerCheckbox, rowNumbers, rowSelectorCells, selectionState } from './row-selectors.js';

const $ = await loadIgnite({ modules: ['igGridRowSelectors', 'igGridSelection', 'igGridPaging'] });

/** The rendered row of the record at `index` of the data view, by its `data-row-idx`. */
function rowAtIndex($grid, index) {
    return dataRows($grid).filter(`[data-row-idx='${index}']`);
}

/** The vertical scrollbar of a grid with continuous virtualization. */
function scrollContainer($grid) {
    return $(`#${$grid.attr('id')}_scrollContainer`);
}

describe('igGridRowSelectors with row virtualization', () => {
    it('renders a numbered row selector with a checkbox for the rendered rows only, numbered by record on scrolling (fixed virtualization)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            width: '600px',
            height: '400px',
            defaultColumnWidth: '90px',
            rowVirtualization: true,
            columnVirtualization: false,
            columns: productColumns(),
            dataSource: products(100),
            features: [
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: true, rowSelectorColumnWidth: 60 },
                { name: 'Selection' },
            ],
        });

        expect(headerCell($grid)).toHaveLength(1);
        expect(headerCheckbox($grid)).toHaveLength(0);
        const rendered = dataRows($grid).length;
        expect(rendered).toBeGreaterThan(5);
        expect(rendered).toBeLessThan(30);
        expect(rowSelectorCells($grid)).toHaveLength(rendered);
        expect(rowSelectorCells($grid).find("span[name='chk']")).toHaveLength(rendered);
        expect(rowNumbers($grid)).toEqual(Array.from({ length: rendered }, (_, i) => i + 1));

        $grid.igGrid('virtualScrollTo', 99);

        await expect.poll(() => rowNumbers($grid).at(-1)).toBe(100);
        expect(rowNumbers($grid)).toEqual(Array.from({ length: rendered }, (_, i) => 100 - rendered + i + 1));
    });

    // Bug 174462: selecting rows and scrolling threw "Cannot read property 'length' of undefined".
    it('shows the rows selected before and after scrolling as selected and checked (continuous virtualization)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ProductID',
            width: '600px',
            height: '600px',
            virtualization: true,
            virtualizationMode: 'continuous',
            columns: productColumns(),
            dataSource: products(300),
            features: [{ name: 'RowSelectors', enableCheckBoxes: true }, { name: 'Selection', multipleSelection: true }],
        });
        for (const index of [0, 1, 297, 298, 299]) {
            $grid.igGridSelection('selectRow', index);
        }

        $grid.igGrid('virtualScrollTo', 299);
        await expect.poll(() => rowAtIndex($grid, 299)).toHaveLength(1);
        $grid.igGridSelection('selectRow', 295);

        for (const index of [295, 297, 298, 299]) {
            expect(selectionState(rowAtIndex($grid, index)), `row ${index}`).toBe('selected');
        }
        expect(selectionState(rowAtIndex($grid, 296))).toBe('not selected');

        $grid.igGrid('virtualScrollTo', 0);
        await expect.poll(() => rowAtIndex($grid, 0)).toHaveLength(1);

        expect(selectionState(rowAtIndex($grid, 0))).toBe('selected');
        expect(selectionState(rowAtIndex($grid, 1))).toBe('selected');
        expect(selectionState(rowAtIndex($grid, 2))).toBe('not selected');
        expect($grid.igGridSelection('selectedRows')).toHaveLength(6);
    });

    // Bug 241412: the header checkbox showed checked again after scrolling.
    it('keeps the header checkbox unchecked on scrolling after a row of the page is deselected (continuous virtualization, paging)', async () => {
        const $grid = await createGrid({
            width: '300px',
            height: '400px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            autoGenerateColumns: false,
            columns: [{ key: 'Name', headerText: 'Name', dataType: 'string' }],
            dataSource: Array.from({ length: 1000 }, (_, i) => ({ Name: `Name${i}` })),
            features: [
                { name: 'Selection', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true },
                { name: 'Paging', pageSize: 100 },
            ],
        });

        await clickHeaderCheckbox($grid);
        expect(checkState(headerCheckbox($grid))).toBe('on');
        $grid.igGridSelection('deselectRow', 1);
        expect(checkState(headerCheckbox($grid))).toBe('off');

        const scroller = scrollContainer($grid)[0];
        scroller.scrollTop = scroller.scrollHeight;
        await expect.poll(() => rowAtIndex($grid, 99)).toHaveLength(1);

        expect(checkState(checkboxOf(rowAtIndex($grid, 99)))).toBe('on');
        expect(checkState(headerCheckbox($grid))).toBe('off');
    });

    // Bug 265660: with a wide first column the grid rendered fewer rows than fit and left a gap
    // under them. The nine rows are taller together than the grid.
    it('renders rows down to the bottom of the grid when the first column is wide (continuous virtualization)', async () => {
        const text = 'Lorem ipsum dolor sit amet, consectetuer adipiscing elit. Aenean';
        const $grid = await createGrid({
            width: '900px',
            height: '300px',
            virtualization: true,
            virtualizationMode: 'continuous',
            columns: [
                { key: 'LongText', dataType: 'string', width: '600px' },
                { key: 'Country', dataType: 'string' },
                { key: 'Age', dataType: 'number' },
            ],
            dataSource: ['Italy', 'USA', 'Canada', 'Italy', 'Canada', 'USA', 'USA', 'USA', 'Canada']
                .map((Country, i) => ({ ID: `c${i + 1}`, LongText: text, Country, Age: 20 + i })),
            features: [{ name: 'RowSelectors' }, { name: 'Selection' }],
        });

        expect(dataRows($grid)).toHaveLength(9);
        expect(rowNumbers($grid)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        expect(dataRows($grid).last()[0].getBoundingClientRect().bottom)
            .toBeGreaterThan($grid.igGrid('container')[0].getBoundingClientRect().bottom);
    });
});

describe('igGridRowSelectors with column virtualization', () => {
    // Row selectors do not work with column virtualization, so the grid refuses them when it is
    // created instead of rendering. igGridSelection is on, as row selectors require it by default:
    // without it the grid is refused for that first.
    it('throws when the grid is created', async () => {
        const message = $.ig.GridRowSelectors.locale.columnVirtualizationEnabled;
        expect(message, 'the localized message').toMatch(/virtualization/);

        await expect(createGrid({
            autoGenerateColumns: false,
            width: '400px',
            height: '400px',
            columnVirtualization: true,
            columns: productColumns(),
            dataSource: products(20),
            features: [{ name: 'RowSelectors' }, { name: 'Selection' }],
        })).rejects.toThrow(new Error(message));
    });
});
