// Continuous row virtualization in an igHierarchicalGrid: in the root grid, also with expanded rows
// at the top and at the bottom, and in the child grids of a layout. The grid renders the rows around
// those in view while its scrollbar moves to the top, the middle and the end, straight or slowly.
// The specs of igHierarchicalGrid (hierarchical/virtualization.spec.js) check the scrollbar's range
// as rows expand.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { childGrid, createHierarchicalGrid, expandRow, parentRow, parentRows } from '../hierarchical/hierarchy.js';
import { contacts } from './data.js';
import { describeScrolling, expectFirstRowAtTop, expectLastRowAtBottom, moveScrollbarTo, scrollSlowly, watchRows } from './virtualization.js';

await loadIgnite({ modules: ['igHierarchicalGrid'] });

/**
 * The grid of the old page: 100 contacts with 100 addresses each, the addresses in a child layout
 * 500 × 200px. `childLayout` adds to the layout's options.
 */
async function contactsGrid(childLayout = {}) {
    const records = contacts(100, { addresses: 100 });
    const $grid = await createHierarchicalGrid({
        virtualization: true,
        expandCollapseAnimations: false,
        initialDataBindDepth: -1,
        dataSource: records,
        width: '800px',
        height: '300px',
        autoGenerateColumns: false,
        primaryKey: 'ID',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', width: '20%' },
            { headerText: 'Name', key: 'Name', dataType: 'string', width: '10%' },
            { headerText: 'Field1', key: 'Field1', dataType: 'string', width: '20%' },
            { headerText: 'Field2', key: 'Field2', dataType: 'string', width: '50%' },
        ],
        autoGenerateLayouts: false,
        defaultChildrenDataProperty: 'Addresses',
        columnLayouts: [{
            key: 'Addresses',
            autoGenerateColumns: false,
            primaryKey: 'ID',
            foreignKey: 'ID',
            height: '200px',
            width: '500px',
            columns: [
                { key: 'ID', headerText: 'ID' },
                { key: 'Address', headerText: 'Address' },
            ],
            ...childLayout,
        }],
    });
    return { $grid, records };
}

describe('igHierarchicalGrid with continuous row virtualization', () => {
    async function rootGrid() {
        const { $grid, records } = await contactsGrid({ virtualization: false });
        // virtualization: true is continuous in igHierarchicalGrid.
        expect($grid.igGrid('option', 'virtualizationMode')).toBe('continuous');
        return { $grid, expected: records.map(({ ID }) => `record ${ID}`), step: 50 };
    }

    describeScrolling(rootGrid);

    // The old test meant to expand the first three rows, but its expanding was commented out (it
    // raced other timers of the old page), so it only scrolled.
    it('renders the last row at the bottom when the scrollbar is moved slowly to the end after the first three rows were expanded', async () => {
        const { $grid, expected, step } = await rootGrid();
        const rows = watchRows($grid, { expected });
        for (const id of [1, 2, 3]) {
            await expandRow($grid, parentRow($grid, id));
        }
        expect(parentRows($grid).filter('[aria-expanded="true"]').map((_, row) => row.getAttribute('data-id')).get()).toEqual(['1', '2', '3']);
        rows.check();

        await scrollSlowly($grid, step, () => rows.check());

        expectLastRowAtBottom($grid, rows.check(), expected.length);
    });

    // The old test meant to expand the last three rows, but it looked for them beyond the rows the
    // grid renders, so it only scrolled.
    it('renders the first row at the top when the scrollbar is moved slowly back to the top after the last three rows were expanded', async () => {
        const { $grid, expected, step } = await rootGrid();
        const rows = watchRows($grid, { expected });
        await moveScrollbarTo($grid, 1);
        for (const id of [98, 99, 100]) {
            await expandRow($grid, parentRow($grid, id));
        }
        expect(parentRows($grid).filter('[aria-expanded="true"]').map((_, row) => row.getAttribute('data-id')).get()).toEqual(['98', '99', '100']);
        rows.check();

        await scrollSlowly($grid, -step, () => rows.check());

        expectFirstRowAtTop($grid, rows.check());
    });
});

describe('igHierarchicalGrid with continuous row virtualization in a child layout', () => {
    describeScrolling(async () => {
        const { $grid, records } = await contactsGrid({ virtualization: true, virtualizationMode: 'continuous' });
        await expandRow($grid, parentRow($grid, 1));
        const $child = childGrid($grid, 1, 'Addresses');
        expect($child).toHaveLength(1);
        return { $grid: $child, expected: records[0].Addresses.map(({ ID }) => `record ${ID}`), step: 50 };
    });
});
