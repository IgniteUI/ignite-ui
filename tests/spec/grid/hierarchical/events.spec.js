// The events of igHierarchicalGrid: the row events of the expander, and the child grid events of
// every child grid it creates.
import { describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { customersGrid } from './grids.js';
import { childGrid, clickExpander, collapseRow, createHierarchicalGrid, expandRow, parentRow } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid'] });

const ROW_EVENTS = [
    'ighierarchicalgridrowexpanding', 'ighierarchicalgridrowexpanded', 'ighierarchicalgridrowcollapsing', 'ighierarchicalgridrowcollapsed',
];

describe('igHierarchicalGrid events', () => {
    it('fires rowExpanding and rowExpanded, then rowCollapsing and rowCollapsed, for the expander', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);
        const fired = recordEvents($grid, ROW_EVENTS);

        await clickExpander($grid, $row);
        await clickExpander($grid, $row);

        expect(fired.map(({ type }) => type)).toEqual([
            'ighierarchicalgridrowexpanding', 'ighierarchicalgridrowexpanded', 'ighierarchicalgridrowcollapsing', 'ighierarchicalgridrowcollapsed',
        ]);
        for (const { ui } of fired) {
            expect(ui.owner).toBe($grid.data('igHierarchicalGrid'));
            expect(ui.parentrow.attr('data-id')).toBe('1');
        }
    });

    it('does not fire the row events for the expand and collapse methods', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);
        const fired = recordEvents($grid, ROW_EVENTS);

        await expandRow($grid, $row);
        await collapseRow($grid, $row);

        expect(fired.map(({ type }) => type)).toEqual([]);
    });

    it('fires igchildgridcreating and igchildgridcreated for each child grid of an expanded row', async () => {
        const $grid = await customersGrid();
        const fired = recordEvents($grid, ['igchildgridcreating', 'igchildgridcreated']);

        await expandRow($grid, parentRow($grid, 1));

        const addresses = childGrid($grid, 1, 'CustomerAddresses')[0];
        const salesPersons = childGrid($grid, 1, 'SalesPersons')[0];
        expect(fired.map(({ type, ui }) => [type, ui.element[0]])).toEqual([
            ['igchildgridcreating', addresses], ['igchildgridcreated', addresses],
            ['igchildgridcreating', salesPersons], ['igchildgridcreated', salesPersons],
        ]);
        const creating = fired[0].ui;
        expect(creating.owner).toBe($grid.data('igHierarchicalGrid'));
        expect(creating.id).toBe('CustomerID:1');
        expect(creating.path).toBe('CustomerAddresses');
        expect(creating.options.dataSource.Records.map(({ AddressID }) => AddressID)).toEqual([832]);
    });

    // Bug 232316: canceling igchildgridcreating still created the grid, or broke the separators
    // between the grids that were created.
    it('creates no child grid when igchildgridcreating is canceled', async () => {
        const memberColumns = () => [{ key: 'ID', headerText: 'ID', dataType: 'number' }, { key: 'Name', headerText: 'Member Name', dataType: 'string' }];
        const layout = (key, extra = {}) => ({ key, autoGenerateColumns: false, primaryKey: 'ID', columns: memberColumns(), ...extra });
        let canceled = 0;
        const $grid = await createHierarchicalGrid({
            dataSource: [{
                ID: 0, Name: 'Name', Child3: [], Child: [
                    { ID: 1, Name: 'Name', Child1: [], Child2: [{ ID: 2, Name: 'Name1' }], Child3: [] },
                    { ID: 3, Name: 'Name', Child1: [], Child2: [{ ID: 4, Name: 'Name1' }], Child3: [{ ID: 5, Name: 'Name1' }] },
                ],
            }],
            autoGenerateColumns: false,
            dataSourceType: 'json',
            primaryKey: 'ID',
            initialExpandDepth: 3,
            autoGenerateLayouts: true,
            expandCollapseAnimations: false,
            columns: [{ key: 'ID', headerText: 'ID', width: 200 }, { key: 'Name', headerText: 'Name', width: 200 }],
            columnLayouts: [
                layout('Child', { foreignKey: 'ID', columnLayouts: [layout('Child1'), layout('Child2'), layout('Child3')] }),
                layout('Child3', { foreignKey: 'ID' }),
            ],
        }, {
            on: {
                igchildgridcreating: (event, ui) => {
                    if (ui.options.dataSource.length === 0) {
                        canceled += 1;
                        return false;
                    }
                    return true;
                },
            },
        });

        // initialExpandDepth expands the rows level by level, on timers.
        await expect.poll(() => $grid.igHierarchicalGrid('allChildrenWidgets').length, { timeout: 5000 }).toBe(4);
        expect(canceled).toBe(4);
        expect($grid.igHierarchicalGrid('allChildrenWidgets').map((_, grid) => grid.element.attr('id')).get()).toEqual([
            childGrid($grid, 0, 'Child').attr('id'), childGrid($grid, 1, 'Child2').attr('id'),
            childGrid($grid, 3, 'Child2').attr('id'), childGrid($grid, 3, 'Child3').attr('id'),
        ]);
        // Only the row with two created grids gets a separator between them.
        expect($grid.find('.ui-iggrid-childgridseparator')).toHaveLength(1);
        expect(childGrid($grid, 0, 'Child3')).toHaveLength(1);
        expect(childGrid($grid, 0, 'Child3').data('igGrid')).toBeUndefined();
    });
});
