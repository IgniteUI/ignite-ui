// Expanding and collapsing parent rows: with the expander, with the expand, collapse and toggle
// methods and their callbacks, and the state the methods report.
import { describe, expect, it } from 'vitest';
import { loadIgnite, nextFrame } from '#harness';
import { customersGrid, customersWithLayouts } from './grids.js';
import {
    callRowMethod, childGrid, childGridsOf, childGridsRow, clickExpander, collapseRow, createHierarchicalGrid, expandButton,
    expanderCell, expandRow, parentRow, parentRows,
} from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid'] });

/** Checks everything that shows a row as expanded, and that its child grids are visible. */
function expectExpanded($grid, $row) {
    expect($row.attr('state')).toBe('e');
    expect($row.attr('aria-expanded')).toBe('true');
    expect($grid.igHierarchicalGrid('expanded', $row)).toBe(true);
    expect(childGridsRow($row).is(':visible')).toBe(true);
    const $button = expandButton($row);
    expect($button.hasClass('ui-iggrid-expandbuttonexpanded')).toBe(true);
    expect($button.hasClass('ui-icon-minus')).toBe(true);
    expect($button.hasClass('ui-icon-plus')).toBe(false);
    expect($button.attr('title')).toBe(window.jQuery.ig.HierarchicalGrid.locale.collapseTooltip);
}

/** Checks everything that shows a row as collapsed, and that its child grids are hidden. */
function expectCollapsed($grid, $row) {
    expect($row.attr('state')).toBe('c');
    expect($row.attr('aria-expanded')).toBe('false');
    expect($grid.igHierarchicalGrid('expanded', $row)).toBe(false);
    expect(childGridsRow($row).is(':visible')).toBe(false);
    const $button = expandButton($row);
    expect($button.hasClass('ui-iggrid-expandbuttonexpanded')).toBe(false);
    expect($button.hasClass('ui-icon-minus')).toBe(false);
    expect($button.hasClass('ui-icon-plus')).toBe(true);
    expect($button.attr('title')).toBe(window.jQuery.ig.HierarchicalGrid.locale.expandTooltip);
}

describe('igHierarchicalGrid expanding with the expander', () => {
    it('shows the child grids of a root row when its expander is clicked', async () => {
        const $grid = await customersWithLayouts();
        const $row = parentRow($grid, 1);

        await clickExpander($grid, $row);

        expect($grid.find('.ui-iggrid-childarea')).toHaveLength(1);
        expect(childGridsOf($row).map((_, table) => table.id).get()).toEqual([
            childGrid($grid, 1, 'CustomerAddresses').attr('id'), childGrid($grid, 1, 'SalesPersons').attr('id'),
        ]);
        expect(childGridsRow($row).is(':visible')).toBe(true);
    });

    it('expands a row of a child grid', async () => {
        const $grid = await customersWithLayouts();
        await clickExpander($grid, parentRow($grid, 1));
        const $address = parentRow(childGrid($grid, 1, 'CustomerAddresses'), 832);

        await clickExpander($grid, $address);

        expect($grid.find('.ui-iggrid-childarea')).toHaveLength(2);
        expect(childGrid($grid, 832, 'StoreContacts').is(':visible')).toBe(true);
    });

    it('hides the child grids when the expander is clicked again', async () => {
        const $grid = await customersWithLayouts();
        const $row = parentRow($grid, 1);
        await clickExpander($grid, $row);

        await clickExpander($grid, $row);

        expect($grid.find('.ui-iggrid-childarea')).toHaveLength(0);
        expect($grid.find('.ui-iggrid-childarea-collapsed').is(':visible')).toBe(false);
        expect(childGridsOf($row)).toHaveLength(2);
    });
});

describe('igHierarchicalGrid expand, collapse and toggle', () => {
    it('expands and collapses a row with the expand and collapse methods', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);

        $grid.igHierarchicalGrid('expand', $row);
        // Without a callback, the end of the slide animation shows that the row is expanded.
        await expect.poll(() => expandButton($row).hasClass('ui-icon-minus')).toBe(true);
        expect(childGridsRow($row).attr('data-container')).toBe('true');
        expectExpanded($grid, $row);

        $grid.igHierarchicalGrid('collapse', $row);
        await expect.poll(() => childGridsRow($row).is(':visible')).toBe(false);
        expectCollapsed($grid, $row);
    });

    it('calls the callback of expand and collapse with the hierarchical grid and the row, once the row is done', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);

        const expanded = await expandRow($grid, $row);

        expect(expanded.grid).toBe($grid.data('igHierarchicalGrid'));
        expect(expanded.row.attr('data-id')).toBe('1');
        expectExpanded($grid, $row);

        const collapsed = await collapseRow($grid, $row);

        expect(collapsed.grid).toBe($grid.data('igHierarchicalGrid'));
        expect(collapsed.row.attr('data-id')).toBe('1');
        expectCollapsed($grid, $row);
    });

    it('expands and collapses a row with the toggle method and calls its callback', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);

        const expanded = await callRowMethod($grid, 'toggle', $row);

        expect(expanded.grid).toBe($grid.data('igHierarchicalGrid'));
        expect(expanded.row.attr('data-id')).toBe('1');
        expectExpanded($grid, $row);

        const collapsed = await callRowMethod($grid, 'toggle', $row);

        expect(collapsed.row.attr('data-id')).toBe('1');
        expectCollapsed($grid, $row);
    });

    it('ignores a toggle while the row is still sliding', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);
        await expandRow($grid, $row);

        const collapsed = callRowMethod($grid, 'toggle', $row);
        $grid.igHierarchicalGrid('toggle', $row);
        await collapsed;

        expectCollapsed($grid, $row);
    });

    it('calls the expand callback right away when animations are off', async () => {
        const $grid = await customersGrid({ expandCollapseAnimations: false });
        const $row = parentRow($grid, 1);
        let called = false;

        $grid.igHierarchicalGrid('expand', $row, () => {
            called = true;
        });

        expect(called).toBe(true);
        expectExpanded($grid, $row);
    });

    it('lists the child grids of expanded rows in allChildren and allChildrenWidgets', async () => {
        const $grid = await customersGrid();
        expect($grid.igHierarchicalGrid('allChildren')).toHaveLength(0);

        await expandRow($grid, parentRow($grid, 1));

        const ids = [childGrid($grid, 1, 'CustomerAddresses').attr('id'), childGrid($grid, 1, 'SalesPersons').attr('id')];
        expect($grid.igHierarchicalGrid('allChildren').map((_, table) => table.id).get()).toEqual(ids);
        expect($grid.igHierarchicalGrid('allChildrenWidgets').map((_, grid) => grid.element.attr('id')).get()).toEqual(ids);
    });

    it('reports a row as populated once it has been expanded, and still after it is collapsed', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);
        expect($grid.igHierarchicalGrid('populated', $row)).toBe(false);

        await expandRow($grid, $row);
        expect($grid.igHierarchicalGrid('populated', $row)).toBe(true);

        await collapseRow($grid, $row);
        expect($grid.igHierarchicalGrid('populated', $row)).toBe(true);
    });

    // Bug 175830: with records that share their generated key, expand opened the first row only.
    it('expands each row when records have the same data', async () => {
        const beverages = () => ({ Name: 'Beverages', Products: [{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }] });
        const $grid = await createHierarchicalGrid({ autoGenerateLayouts: true, dataSource: [beverages(), beverages()], animationDuration: 5 });
        const rows = window.jQuery($grid.igHierarchicalGrid('rootWidget').allRows()).get();
        expect(rows).toHaveLength(2);
        // The generated keys of equal records are equal.
        expect(rows[1].getAttribute('data-id')).toBe(rows[0].getAttribute('data-id'));

        await Promise.all(rows.map((row) => expandRow($grid, row)));

        for (const row of parentRows($grid).get()) {
            expect(row.getAttribute('state')).toBe('e');
            expect(row.getAttribute('aria-expanded')).toBe('true');
        }
        expect($grid.find('.ui-iggrid-childarea')).toHaveLength(2);
    });

    // Bug 213538: calling expand from a dataRendered handler threw an uncaught TypeError.
    it('expands a row from a dataRendered handler', async () => {
        let error;
        const $grid = await customersWithLayouts({
            expandCollapseAnimations: false,
            // The root grid's dataRendered, while igHierarchicalGrid is still being created.
            dataRendered: (event, ui) => {
                try {
                    ui.owner.element.igHierarchicalGrid('expand', ui.owner.element.igGrid('rowAt', 5));
                } catch (e) {
                    error = e;
                }
            },
        });
        await nextFrame();

        expect(error).toBeUndefined();
        const $row = window.jQuery($grid.igGrid('rowAt', 5));
        expect($row.attr('aria-expanded')).toBe('true');
        expect(childGridsRow($row).children('.ui-iggrid-childarea')).toHaveLength(1);
        expect(expanderCell($row).hasClass('ui-iggrid-expandcolumn-expanded')).toBe(true);
    });
});
