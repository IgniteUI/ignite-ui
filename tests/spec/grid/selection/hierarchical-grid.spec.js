// igGridSelection in an igHierarchicalGrid: rows are selected in one grid at a time. A click in a child
// grid moves the selection there from the root grid, Ctrl+click adds rows of that grid, and a
// Ctrl+click in another grid starts over there. The arrow keys move from row to row of the root grid
// past an expanded row. With persist, the selection stays after dataBind. Each grid reports only its
// own selected rows (bug 183468).
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { childGridsOf, createHierarchicalGrid, expandRow } from '../hierarchical/hierarchy.js';
import { inventoriesLayout, inventoryProductColumns, productInventories } from '../rowselectors/data.js';
import { cellOf, clickCell, reportedSelection, rowParts, shownActive, shownSelection } from './selection.js';

await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridSelection'] });

/**
 * 30 products with their inventories in a 600×400px igHierarchicalGrid, with multiple row selection.
 * With `persist`, the selection persists and the child grids inherit the feature, as on the old page.
 */
function inventoryGrid({ persist = false, primaryKeys = true } = {}) {
    return createHierarchicalGrid({
        initialDataBindDepth: 1,
        odata: true,
        dataSource: productInventories(30),
        dataSourceType: 'json',
        responseDataKey: 'Records',
        width: '600px',
        height: '400px',
        autoGenerateColumns: false,
        autoGenerateLayouts: false,
        primaryKey: primaryKeys ? 'ProductID' : null,
        loadOnDemand: false,
        animationDuration: 0,
        columns: inventoryProductColumns(),
        columnLayouts: [inventoriesLayout(primaryKeys ? {} : { primaryKey: null, foreignKey: null })],
        features: [{ name: 'Selection', multipleSelection: true, persist, ...(persist ? { inherit: true } : {}) }],
    });
}

/** What a grid of the hierarchy shows as selected and active: `{ selected, active }` (see selection.js). */
function shown($grid) {
    return { selected: shownSelection($grid), active: shownActive($grid) };
}

/**
 * The old page's scenario: selects root row 1 and expands it, selects rows 1 and 0 of its child grid,
 * then root row 1 again, and moves to root row 2 with Down. Checks every step and returns the grids.
 */
async function selectAcrossGrids($grid) {
    await clickCell(cellOf($grid, 1, 'Name'));
    expect(shown($grid)).toEqual({ selected: ['row 1'], active: ['row 1'] });

    await expandRow($grid, rowParts($grid, 1)[0]);
    expect(shown($grid)).toEqual({ selected: ['row 1'], active: ['row 1'] });

    const $child = childGridsOf(rowParts($grid, 1));
    await clickCell(cellOf($child, 1, 'Shelf'));
    expect(shown($child)).toEqual({ selected: ['row 1'], active: ['row 1'] });
    expect(shown($grid)).toEqual({ selected: [], active: [] });

    await clickCell(cellOf($child, 0, 'Shelf'), { ctrl: true });
    expect(shown($child)).toEqual({ selected: ['row 0', 'row 1'], active: ['row 0'] });

    // A Ctrl+click in another grid does not add to the selection of this one.
    await clickCell(cellOf($grid, 1, 'Name'), { ctrl: true });
    expect(shown($child)).toEqual({ selected: [], active: [] });
    expect(shown($grid)).toEqual({ selected: ['row 1'], active: ['row 1'] });

    await clickCell(cellOf($grid, 1, 'Name'));
    await press('{ArrowDown}');
    expect(shown($grid)).toEqual({ selected: ['row 2'], active: ['row 2'] });
    expect(shown($child)).toEqual({ selected: [], active: [] });
    return { $grid, $child };
}

describe('igGridSelection in igHierarchicalGrid', () => {
    it('renders the root grid with igGridSelection on it', async () => {
        const $grid = await inventoryGrid();

        expect($grid.data('igGridSelection')).toBeTypeOf('object');
        expect($grid.children('tbody').children('tr:not([data-container])')).toHaveLength(30);
        expect(shown($grid)).toEqual({ selected: [], active: [] });
    });

    it('selects rows in one grid at a time: a click in a child grid moves the selection there, a Ctrl+click in the root grid moves it back', async () => {
        await selectAcrossGrids(await inventoryGrid());
    });

    describe.each([
        ['with primary keys', true],
        ['without primary keys (generated keys)', false],
    ])('with persist and inherited selection, %s', (_, primaryKeys) => {
        it('selects rows in one grid at a time, and keeps the selected root row after dataBind', async () => {
            const { $grid } = await selectAcrossGrids(await inventoryGrid({ persist: true, primaryKeys }));

            $grid.igHierarchicalGrid('dataBind');

            expect(shownSelection($grid)).toEqual(['row 2']);
            expect(reportedSelection($grid)).toEqual(['row 2']);
        });
    });

    // Bug 183468: the root grid reported the row selected in a child grid.
    it('reports a row selected in a child grid in that grid only', async () => {
        const $grid = await inventoryGrid({ persist: true });
        await expandRow($grid, rowParts($grid, 1)[0]);
        const $child = childGridsOf(rowParts($grid, 1));
        expect($child.attr('id')).toBe(`${$grid.attr('id')}_2_ProductInventories_child`);

        await clickCell(cellOf($child, 1, 'Shelf'));

        expect($grid.igGrid('selectedRow')).toBeNull();
        expect($grid.igGridSelection('selectedRows')).toEqual([]);
        expect($child.igGridSelection('selectedRows').map(({ index, id }) => ({ index, id }))).toEqual([{ index: 1, id: 2 }]);
    });
});
