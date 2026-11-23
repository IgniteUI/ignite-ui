// The check state API of igTreeGridRowSelectors: checkStateById, checkedRows, partiallyCheckedRows
// and uncheckedRows report the rows checked with a click or with changeCheckState(ById) and
// toggleCheckState(ById), which check and uncheck rows the way their checkboxes do: with bi-state
// checkboxes by selecting them, with tri-state checkboxes with the rows under them.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { checkboxOf, clickCheckbox, clickRowSelector, selectionState } from '../../grid/rowselectors/row-selectors.js';
import { employeeIdsInTreeOrder } from '../data.js';
import { row } from '../treegrid.js';
import { employeesGrid, triState, triStates } from './rowselectors.js';

await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection'] });

const ALL = employeeIdsInTreeOrder();

/** What the API reports: the check state of records `ids` by id, and the ids of the checked, partially checked and unchecked rows. */
function reported($grid, ids) {
    const rs = (...args) => $grid.igTreeGridRowSelectors(...args);
    const idsOf = (records) => records.map(({ id }) => id);
    return {
        states: Object.fromEntries(ids.map((id) => [id, rs('checkStateById', id)])),
        checked: idsOf(rs('checkedRows')),
        ...(rs('option', 'checkBoxMode') === 'triState' && { partial: idsOf(rs('partiallyCheckedRows')) }),
        unchecked: idsOf(rs('uncheckedRows')),
    };
}

/** The ids of all employees but `ids`, in the order the tree grid shows them. */
const allBut = (...ids) => ALL.filter((id) => !ids.includes(id));

describe('igTreeGridRowSelectors check state API with bi-state checkboxes', () => {
    it('reports no checked row at first, and the row checked with a click on its row selector (single selection)', async () => {
        const $grid = await employeesGrid({ rowSelectors: { enableCheckBoxes: true } });
        expect(reported($grid, [0])).toEqual({ states: { 0: 'off' }, checked: [], unchecked: ALL });

        await clickRowSelector(row($grid, 0));

        expect(selectionState(row($grid, 0))).toBe('selected');
        expect(reported($grid, [0, 1])).toEqual({ states: { 0: 'on', 1: 'off' }, checked: [0], unchecked: allBut(0) });
    });

    it('reports the rows checked with their checkboxes (multiple selection)', async () => {
        const $grid = await employeesGrid({ selection: { multipleSelection: true }, rowSelectors: { enableCheckBoxes: true } });
        expect(reported($grid, [0])).toEqual({ states: { 0: 'off' }, checked: [], unchecked: ALL });

        await clickCheckbox(row($grid, 0));
        await clickCheckbox(row($grid, 4));

        expect(reported($grid, [0, 4, 5])).toEqual({ states: { 0: 'on', 4: 'on', 5: 'off' }, checked: [0, 4], unchecked: allBut(0, 4) });
    });

    // The second row is the record 4: the row index counts the rows the tree grid shows.
    it.each([
        ['changeCheckStateById and changeCheckState', {}, ($grid) => $grid.igTreeGridRowSelectors('changeCheckStateById', 4, true), ($grid) => $grid.igTreeGridRowSelectors('changeCheckState', 1, false)],
        ['toggleCheckStateById and toggleCheckState', { multipleSelection: true }, ($grid) => $grid.igTreeGridRowSelectors('toggleCheckStateById', 4), ($grid) => $grid.igTreeGridRowSelectors('toggleCheckState', 1)],
    ])('checks a row by id, selecting it, and unchecks it by index with %s', async (_, selection, check, uncheck) => {
        const $grid = await employeesGrid({ selection, rowSelectors: { enableCheckBoxes: true } });
        expect(reported($grid, [4])).toEqual({ states: { 4: 'off' }, checked: [], unchecked: ALL });

        check($grid);

        expect(selectionState(row($grid, 4))).toBe('selected');
        expect(reported($grid, [4, 5])).toEqual({ states: { 4: 'on', 5: 'off' }, checked: [4], unchecked: allBut(4) });

        uncheck($grid);

        expect(selectionState(row($grid, 4))).toBe('not selected');
        expect(reported($grid, [4])).toEqual({ states: { 4: 'off' }, checked: [], unchecked: ALL });
    });
});

describe('igTreeGridRowSelectors check state API with tri-state checkboxes', () => {
    const TRI_STATE = { enableCheckBoxes: true, checkBoxMode: 'triState' };

    it('reports a row checked with its checkbox and the rows under it as checked, and its parent row as partially checked', async () => {
        const $grid = await employeesGrid({ rowSelectors: TRI_STATE });
        expect(reported($grid, [0])).toEqual({ states: { 0: 'off' }, checked: [], partial: [], unchecked: ALL });

        await clickCheckbox(row($grid, 4));

        expect(reported($grid, [0, 4, 8, 9, 10, 5])).toEqual({
            states: { 0: 'partial', 4: 'on', 8: 'on', 9: 'on', 10: 'on', 5: 'off' },
            checked: [4, 8, 9, 10],
            partial: [0],
            unchecked: allBut(0, 4, 8, 9, 10),
        });
    });

    // The rows at the indexes 2 to 4 are the records 8, 9 and 10, the child rows of 4.
    it.each([
        ['changeCheckStateById and changeCheckState', ($grid) => $grid.igTreeGridRowSelectors('changeCheckStateById', 4, true), ($grid, index) => $grid.igTreeGridRowSelectors('changeCheckState', index, false)],
        ['toggleCheckStateById and toggleCheckState', ($grid) => $grid.igTreeGridRowSelectors('toggleCheckStateById', 4), ($grid, index) => $grid.igTreeGridRowSelectors('toggleCheckState', index)],
    ])('checks a row with the rows under it by id, and unchecks it by unchecking those rows by index, with %s', async (_, check, uncheck) => {
        const $grid = await employeesGrid({ rowSelectors: TRI_STATE });
        expect(reported($grid, [0])).toEqual({ states: { 0: 'off' }, checked: [], partial: [], unchecked: ALL });

        check($grid);

        expect(triState(checkboxOf(row($grid, 4)))).toBe('on');
        expect(triStates($grid, [0, 8, 9, 10, 5])).toEqual({ 0: 'partial', 8: 'on', 9: 'on', 10: 'on', 5: 'off' });
        expect(reported($grid, [0, 4, 8, 9, 10, 5])).toEqual({
            states: { 0: 'partial', 4: 'on', 8: 'on', 9: 'on', 10: 'on', 5: 'off' },
            checked: [4, 8, 9, 10],
            partial: [0],
            unchecked: allBut(0, 4, 8, 9, 10),
        });

        for (const index of [2, 3, 4]) {
            uncheck($grid, index);
        }

        expect(triStates($grid, [0, 4, 8, 9, 10])).toEqual({ 0: 'off', 4: 'off', 8: 'off', 9: 'off', 10: 'off' });
        expect(reported($grid, [0, 4])).toEqual({ states: { 0: 'off', 4: 'off' }, checked: [], partial: [], unchecked: ALL });
    });
});
