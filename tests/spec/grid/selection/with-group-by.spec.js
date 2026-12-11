// igGridSelection with igGridGroupBy: without persist, grouping clears the selection, and the arrow
// keys can activate a group row but never select it. With persist, a selected row stays selected after
// grouping and keeps its cell templates (bug 186607). Dragging from a group row to a record selects
// the record's cells, not the group row, and throws nothing (bug 225607).
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { productColumns } from '../rowselectors/data.js';
import { errorsDuring, productGrid } from './grids.js';
import { cellOf, clickCell, dragSelect, rowParts, rowState, shownActive, shownSelection } from './selection.js';

const $ = await loadIgnite({ modules: ['igGridSelection', 'igGridGroupBy'] });

/** The text cell of a group row (`td[data-gbsummary]`, after its expander cell). */
function groupTextCell($grid, index) {
    return rowParts($grid, index).children('td[data-gbsummary]');
}

describe('igGridSelection with igGridGroupBy', () => {
    it('clears the selection when a column is grouped, and activates a group row reached with Up without selecting it', async () => {
        const $grid = await productGrid({
            selection: { mode: 'cell', multipleSelection: true, persist: false },
            features: [{ name: 'GroupBy', type: 'local', persist: false }],
        });
        await clickCell(cellOf($grid, 1, 'Name'));

        $grid.igGridGroupBy('groupByColumn', 'ReorderPoint');

        expect(shownSelection($grid)).toEqual([]);
        expect(shownActive($grid)).toEqual([]);
        // Row 0 groups the products with a reorder point of 100 (1, 8, 15, …).
        expect(groupTextCell($grid, 0).text()).toContain('100');

        await clickCell(cellOf($grid, 2, 'Name'));
        await press('{ArrowUp}');
        expect(shownSelection($grid)).toEqual(['row 1 › Name']);

        await press('{ArrowUp}');

        expect(document.activeElement).toBe(groupTextCell($grid, 0)[0]);
        expect(shownActive($grid)).toEqual(['row 0 › cell 1']);
        expect(shownSelection($grid)).toEqual([]);
        expect(groupTextCell($grid, 0).attr('aria-selected')).not.toBe('true');
    });

    // Bug 186607: the selected row lost its cell templates when the grid was grouped.
    it('keeps a selected row selected after grouping, with its cell template', async () => {
        const columns = productColumns();
        columns[0].template = "<a href='#'>${ProductID}</a>";
        const $grid = await productGrid({
            count: 11,
            primaryKey: 'ProductID',
            columns,
            selection: { mode: 'row' },
            features: [{ name: 'GroupBy' }],
        });
        $grid.igGridSelection('selectRow', 0);

        $grid.igGridGroupBy('groupByColumn', 'Name');

        // The groups are in text order: Product 1, Product 10, Product 11, Product 2, …
        const $row = $($grid.igGrid('rowById', 1));
        expect($row[0]).toBe(rowParts($grid, 1)[0]);
        expect(rowState($row)).toBe('selected');
        expect(shownSelection($grid)).toEqual(['row 1']);
        expect($row.children("td[aria-describedby$='_ProductID']").html()).toBe('<a href="#">1</a>');
    });

    // Bug 225607: dragging over a group row threw.
    it('selects the cells of a record, not the group row, when the mouse is dragged from a group row to the record', async () => {
        const $grid = await productGrid({
            count: 30,
            height: '500px',
            selection: { mode: 'cell', multipleSelection: true },
            features: [{ name: 'GroupBy' }],
        });
        $grid.igGridGroupBy('groupByColumn', 'Name');
        expect(rowParts($grid, 0).attr('data-grouprow')).toBe('true');

        const errors = await errorsDuring(() => dragSelect(groupTextCell($grid, 0), cellOf($grid, 1, 'ReorderPoint')));

        expect(errors).toEqual([]);
        expect(shownSelection($grid)).toEqual(['row 1 › ProductID', 'row 1 › Name', 'row 1 › ReorderPoint']);
        expect(shownActive($grid)).toEqual(['row 1 › ReorderPoint']);
        expect(rowParts($grid, 0).children("[aria-selected='true'], .ui-iggrid-selectedcell")).toHaveLength(0);
    });
});
