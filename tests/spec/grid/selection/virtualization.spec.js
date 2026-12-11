// igGridSelection with virtualization. selectRow selects a record whose row is not rendered (bug
// 215793). A click on a cell keeps the horizontal scroll position (bug 185023). The selection shows
// only on the rows and cells rendered for the selected records, with column virtualization (bug
// 188821) and with fixed row virtualization, which renders other records in the same rows (bug
// 218972). After the data source changes, a clicked row reports its new index (bug 230725).
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { employeeColumns, employees } from './data.js';
import { productGrid } from './grids.js';
import { cellOf, clickCell, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igGridSelection'] });

/** The left edge of an element in the viewport. */
function leftOf(element) {
    return window.jQuery(element)[0].getBoundingClientRect().left;
}

/** The scroll container of a virtual grid's horizontal scrollbar (`#<id>_horizontalScrollContainer`). */
function horizontalScrollbar($grid) {
    return document.getElementById(`${$grid.attr('id')}_horizontalScrollContainer`);
}

/** The keys of the columns whose headers a grid has rendered, in order. */
function renderedHeaderKeys($grid) {
    return $grid.igGrid('headersTable').find('thead th[id]').map((_, th) => th.id.replace(`${$grid.attr('id')}_`, '')).get();
}

describe('igGridSelection with virtualization', () => {
    // Bug 215793.
    it('selects a record whose row is not rendered with selectRow (continuous virtualization), shown once it is scrolled to', async () => {
        const $grid = await productGrid({
            count: 500,
            height: '600px',
            primaryKey: 'ProductID',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            selection: { multipleSelection: true },
        });
        expect(rowParts($grid, 0).length).toBe(1);
        expect($grid.children('tbody').children('tr').length).toBeLessThan(100);

        $grid.igGridSelection('selectRow', 499);

        expect($grid.igGridSelection('selectedRows').map(({ id, index }) => ({ id, index }))).toEqual([{ id: 500, index: 499 }]);
        expect(shownSelection($grid)).toEqual([]);

        $grid.igGrid('virtualScrollTo', 499);
        await expect.poll(() => $grid.children('tbody').children("tr[data-id='500']").length).toBe(1);
        expect(shownSelection($grid)).toEqual([`row ${$grid.children('tbody').children('tr').index($grid.children('tbody').children("tr[data-id='500']"))}`]);

        $grid.igGridSelection('deselectRowById', 500);

        expect($grid.igGridSelection('selectedRows')).toEqual([]);
        expect(shownSelection($grid)).toEqual([]);
    });

    // Bug 185023: a click on a cell scrolled the grid back to the left.
    it('keeps the horizontal scroll position when a cell is clicked (continuous virtualization)', async () => {
        const $grid = await productGrid({
            width: '400px',
            height: '200px',
            defaultColumnWidth: '150px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
        });
        const scrollbar = horizontalScrollbar($grid);
        scrollbar.scrollLeft = 10000;
        const header = document.getElementById(`${$grid.attr('id')}_ProductID`);
        await expect.poll(() => leftOf(header)).toBeLessThan(leftOf($grid.igGrid('container')) - 100);
        const headerLeft = leftOf(header);
        expect(leftOf(cellOf($grid, 0, 'ProductID'))).toBeCloseTo(headerLeft, 0);

        await clickCell(cellOf($grid, 0, 'SafetyStockLevel'));

        expect(shownSelection($grid)).toEqual(['row 0']);
        expect(leftOf(header)).toBe(headerLeft);
        expect(leftOf(cellOf($grid, 0, 'ProductID'))).toBeCloseTo(headerLeft, 0);
    });

    // Bug 188821.
    it('shows a selected cell only while its column is rendered, and reports it all along (column virtualization)', async () => {
        const $grid = await productGrid({
            width: '400px',
            height: '200px',
            defaultColumnWidth: '200px',
            virtualization: true,
            columnVirtualization: true,
            selection: { mode: 'cell' },
        });
        $grid.igGridSelection('selectCell', 0, 0);
        expect(shownSelection($grid)).toEqual(['row 0 › ProductID']);

        horizontalScrollbar($grid).scrollLeft = 10000;
        await expect.poll(() => renderedHeaderKeys($grid)).not.toContain('ProductID');

        // The selected classes go; aria-selected stays on the cell that now shows another column
        // (noticed, not logged).
        expect($grid.children('tbody').find('td.ui-iggrid-selectedcell')).toHaveLength(0);
        expect(reportedSelection($grid)).toEqual(['row 0 › ProductID']);

        horizontalScrollbar($grid).scrollLeft = 0;
        await expect.poll(() => renderedHeaderKeys($grid)[0]).toBe('ProductID');

        expect(shownSelection($grid)).toEqual(['row 0 › ProductID']);
        const cell = $grid.igGridSelection('selectedCell');
        expect({ rowIndex: cell.rowIndex, index: cell.index }).toEqual({ rowIndex: 0, index: 0 });
    });

    // Bug 218972.
    it('shows no selection on the rows that show other records after scrolling with fixed virtualization, and on the selected record again when it is scrolled back', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: employeeColumns(),
            dataSource: employees(),
            height: '500px',
            width: '900px',
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            features: [{ name: 'Selection', multipleSelection: true }],
        });
        $grid.igGridSelection('selectRow', 3);
        expect(shownSelection($grid)).toEqual(['row 3']);

        $grid.igGrid('virtualScrollTo', 100);
        await expect.poll(() => cellOf($grid, 0, 'Age').text()).not.toBe('20');

        // The selected classes go; aria-selected stays on the row, which now shows another record
        // (noticed, not logged).
        expect($grid.children('tbody').find('.ui-iggrid-selectedcell')).toHaveLength(0);
        expect(shownActive($grid)).toEqual([]);

        $grid.igGrid('virtualScrollTo', 0);
        await expect.poll(() => cellOf($grid, 0, 'Age').text()).toBe('20');

        expect(shownSelection($grid)).toEqual(['row 3']);
    });

    // Bug 230725: after the data source changed in a grid scrolled down, a clicked row reported a
    // wrong index.
    it('reports the index and id of a clicked row after the data source of a scrolled grid changed (continuous virtualization)', async () => {
        // Enough records that the rows rendered after scrolling down start well after the first one
        // whatever the row height (with 25, as on the old page, they can still start at the first).
        const records = Array.from({ length: 100 }, (_, Key) => ({ Key, Value: `Value${Key}` }));
        const $grid = await createGrid({
            width: '500px',
            height: '200px',
            virtualization: true,
            virtualizationMode: 'continuous',
            primaryKey: 'Key',
            columns: [
                { headerText: 'Key', key: 'Key', dataType: 'string' },
                { headerText: 'Value', key: 'Value', dataType: 'string' },
            ],
            dataSource: records,
            features: [{ name: 'Selection', multipleSelection: true, persist: false }],
        });
        $grid.igGrid('virtualScrollTo', 1000);
        await expect.poll(() => Number(cellOf($grid, 0, 'Key').text())).toBeGreaterThan(10);

        $grid.igGrid('option', 'dataSource', records.slice(0, 3));
        await expect.poll(() => $grid.children('tbody').children('tr').map((_, row) => window.jQuery(row).children('td').first().text()).get())
            .toEqual(['0', '1', '2']);

        await clickCell(cellOf($grid, 0, 'Key'));

        expect($grid.igGridSelection('selectedRows').map(({ id, index }) => ({ id, index }))).toEqual([{ id: '0', index: 0 }]);
        expect(shownSelection($grid)).toEqual(['row 0']);
    });
});
