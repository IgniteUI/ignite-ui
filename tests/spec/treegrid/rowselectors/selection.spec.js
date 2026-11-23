// igTreeGridRowSelectors with igTreeGridSelection: a row selected with the API, a click on its row
// selector or on one of its cells shows selected, its row selector cell and row indicator included,
// also after dataBind; Control+click toggles a row; and (igTreeGridSelection alone) a click on a
// row's expander toggles it without selecting it.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, waitForEvent } from '#harness';
import { clickRowSelector } from '../../grid/rowselectors/row-selectors.js';
import { isActive } from '../../grid/selection/selection.js';
import { callRowMethod, cell, employeesTreeGrid, expanderContainer, expectCollapsed, row, rows } from '../treegrid.js';
import { employeesGrid, indicatorOf, recordSelection, tasksGrid, triStates } from './rowselectors.js';

await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection'] });

describe('igTreeGridRowSelectors with igTreeGridSelection', () => {
    it.each([
        ['with selectRow', ($grid) => $grid.igTreeGridSelection('selectRow', 0)],
        ['with a click on its row selector', ($grid) => clickRowSelector(row($grid, 0))],
        // Cell texts repeat ("1" is part of "10"): only a test id finds the cell.
        ['with a click on one of its cells', ($grid) => clickExactly(cell($grid, row($grid, 0), 'firstName'))],
    ])('shows a row selected %s as the active row, its row selector cell included, with its row indicator', async (_, select) => {
        const $grid = await employeesGrid();

        await select($grid);

        expect(recordSelection($grid, 0)).toBe('selected');
        expect(isActive(row($grid, 0))).toBe(true);
        expect(indicatorOf(row($grid, 0))).toBe('shown');
        expect(recordSelection($grid, 4)).toBe('not selected');
        expect(indicatorOf(row($grid, 4))).toBe('hidden');
    });

    it('keeps a selected row selected, with its row indicator, after dataBind', async () => {
        const $grid = await tasksGrid();
        $grid.igTreeGridSelection('selectRow', 0);

        $grid.igTreeGrid('dataBind');

        expect(recordSelection($grid, 0)).toBe('selected');
        expect(indicatorOf(row($grid, 0))).toBe('shown');
        expect(recordSelection($grid, 1)).toBe('not selected');
        expect(indicatorOf(row($grid, 1))).toBe('hidden');
    });

    it('selects a row clicked with Control instead of the selected one, and deselects it when it is clicked with Control again, without checking a tri-state checkbox', async () => {
        const $grid = await employeesGrid({ rowSelectors: { enableCheckBoxes: true, checkBoxMode: 'triState', rowSelectorNumberingMode: 'hierarchical' } });
        const ids = [0, 4, 5, 6, 7, 8, 9, 10];

        await clickExactly(cell($grid, row($grid, 0), 'firstName'));
        expect(recordSelection($grid, 0)).toBe('selected');
        await clickExactly(cell($grid, row($grid, 4), 'firstName'), { modifiers: ['Control'] });
        expect(recordSelection($grid, 4)).toBe('selected');
        expect(recordSelection($grid, 0)).toBe('not selected');
        await clickExactly(cell($grid, row($grid, 4), 'firstName'), { modifiers: ['Control'] });

        expect(ids.map((id) => recordSelection($grid, id))).toEqual(Array(ids.length).fill('not selected'));
        expect(triStates($grid, ids)).toEqual(Object.fromEntries(ids.map((id) => [id, 'off'])));
    });
});

describe('igTreeGridSelection and the expander', () => {
    // Bug 219952: a click on the expander's indent selected the row instead of toggling it, and the
    // row kept the active style when another row was selected.
    it('toggles a row without selecting it when its expander is clicked beside the icon, and leaves it unmarked when another row is selected', async () => {
        const $grid = await employeesTreeGrid({ features: [{ name: 'Selection' }] });
        const $container = expanderContainer(row($grid, 4));
        // The container indents the expander icon by the row's level: click into the indent.
        expect(parseFloat($container.css('padding-left'))).toBeGreaterThan(10);

        const collapsed = waitForEvent($grid, 'igtreegridrowcollapsed');
        await clickExactly($container, { position: { x: 4, y: Math.floor($container.outerHeight() / 2) } });
        await collapsed;

        expectCollapsed(row($grid, 4));
        expect(recordSelection($grid, 4)).toBe('not selected');

        await clickExactly(cell($grid, row($grid, 4), 'lastName'));
        expect(recordSelection($grid, 4)).toBe('selected');
        await callRowMethod($grid, 'expandRow', 4);
        await clickExactly(cell($grid, row($grid, 8), 'lastName'));

        expect(recordSelection($grid, 8)).toBe('selected');
        expect(isActive(row($grid, 8))).toBe(true);
        expect(recordSelection($grid, 4)).toBe('not selected');
        expect(rows($grid).filter('.ui-iggrid-activerow, .ui-state-focus').map((_, tr) => tr.getAttribute('data-id')).get()).toEqual(['8']);
    });
});
