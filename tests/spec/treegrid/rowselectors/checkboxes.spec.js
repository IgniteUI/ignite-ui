// igTreeGridRowSelectors checkboxes. Bi-state checkboxes (the default) select their rows, as in
// igGrid, with a header checkbox for multiple selection only. Tri-state checkboxes do not follow the
// selection and cascade: a row checks or unchecks the rows under it, and its parent rows show checked
// or partially checked from their child rows; the header checkbox checks every row and shows whether
// all are checked.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { checkState, checkStates, clickCheckbox, clickHeaderCheckbox, headerCheckbox, selectionState } from '../../grid/rowselectors/row-selectors.js';
import { TASK_IDS_IN_TREE_ORDER, descendantIdsOf } from '../data.js';
import { callRowMethod, clickExpander, row, rows, shownIds } from '../treegrid.js';
import { clickRecord, employeesGrid, indicatorOf, recordSelection, tasksGrid, triStates } from './rowselectors.js';

await loadIgnite({ modules: ['igTreeGridRowSelectors', 'igTreeGridSelection'] });

const TRI_STATE = { enableCheckBoxes: true, checkBoxMode: 'triState' };

/** `{ id: state }` for each of `ids`. */
const each = (ids, state) => Object.fromEntries(ids.map((id) => [id, state]));

describe('igTreeGridRowSelectors bi-state checkboxes', () => {
    it('render unchecked in every row, without a header checkbox, and select and deselect the row they are clicked in (single selection)', async () => {
        const $grid = await tasksGrid({ rowSelectors: { enableCheckBoxes: true, rowSelectorNumberingMode: 'hierarchical' } });
        expect(checkStates($grid)).toEqual(Array(15).fill('off'));
        expect(headerCheckbox($grid)).toHaveLength(0);

        await clickCheckbox(row($grid, 0));

        expect(selectionState(row($grid, 0))).toBe('selected');
        expect(indicatorOf(row($grid, 0))).toBe('shown');
        expect(selectionState(row($grid, 1))).toBe('not selected');

        await clickCheckbox(row($grid, 0));

        expect(selectionState(row($grid, 0))).toBe('not selected');
        expect(indicatorOf(row($grid, 0))).toBe('hidden');
    });

    it('select every row with the header checkbox (multiple selection), which a row unchecked after unchecks', async () => {
        const $grid = await tasksGrid({
            selection: { multipleSelection: true },
            rowSelectors: { enableCheckBoxes: true, rowSelectorNumberingMode: 'hierarchical' },
        });
        expect(checkStates($grid)).toEqual(Array(15).fill('off'));
        expect(headerCheckbox($grid)).toHaveLength(1);

        await clickHeaderCheckbox($grid);

        expect(rows($grid).map((_, tr) => selectionState(tr)).get()).toEqual(Array(15).fill('selected'));
        expect(checkState(headerCheckbox($grid))).toBe('on');

        await clickCheckbox(row($grid, 3));

        expect(selectionState(row($grid, 3))).toBe('not selected');
        expect(selectionState(row($grid, 2))).toBe('selected');
        expect(checkState(headerCheckbox($grid))).toBe('off');
    });

    it('select a row rendered when its parent row is expanded under initialExpandDepth', async () => {
        const $grid = await employeesGrid({ initialExpandDepth: 0, selection: { multipleSelection: true }, rowSelectors: { enableCheckBoxes: true } });
        expect(row($grid, 4)).toHaveLength(0);

        await clickExpander($grid, row($grid, 0));
        await clickCheckbox(row($grid, 4));

        expect(selectionState(row($grid, 4))).toBe('selected');
        expect(selectionState(row($grid, 5))).toBe('not selected');
    });
});

describe('igTreeGridRowSelectors tri-state checkboxes', () => {
    it('stay unchecked, also for the child rows, when a parent row is selected', async () => {
        const $grid = await tasksGrid({ rowSelectors: TRI_STATE });

        await clickRecord($grid, 0);

        expect(recordSelection($grid, 0)).toBe('selected');
        expect(indicatorOf(row($grid, 0))).toBe('shown');
        expect(recordSelection($grid, 1)).toBe('not selected');
        expect(recordSelection($grid, 7)).toBe('not selected');
        expect(triStates($grid, TASK_IDS_IN_TREE_ORDER)).toEqual(each(TASK_IDS_IN_TREE_ORDER, 'off'));
    });

    it('show the parent rows of a checked row partially checked, also when the row is selected', async () => {
        const $grid = await tasksGrid({ rowSelectors: TRI_STATE });
        await clickRecord($grid, 8);
        expect(recordSelection($grid, 8)).toBe('selected');
        expect(triStates($grid, [8, 5, 0])).toEqual(each([8, 5, 0], 'off'));

        await clickCheckbox(row($grid, 8));

        expect(triStates($grid, [8, 9, 10, 5, 0])).toEqual({ 8: 'on', 9: 'off', 10: 'off', 5: 'partial', 0: 'partial' });
    });

    it('show a parent row checked when all its child rows are checked, and partially checked when one of them is unchecked, without selecting rows', async () => {
        const $grid = await employeesGrid({ rowSelectors: TRI_STATE });

        for (const id of [8, 9, 10]) {
            await clickCheckbox(row($grid, id));
        }

        expect(triStates($grid, [8, 9, 10, 4, 0])).toEqual({ 8: 'on', 9: 'on', 10: 'on', 4: 'on', 0: 'partial' });
        expect([8, 9, 10].map((id) => recordSelection($grid, id))).toEqual(Array(3).fill('not selected'));

        await clickCheckbox(row($grid, 8));

        expect(triStates($grid, [8, 9, 10, 4, 0])).toEqual({ 8: 'off', 9: 'on', 10: 'on', 4: 'partial', 0: 'partial' });
        expect([8, 9, 10].map((id) => recordSelection($grid, id))).toEqual(Array(3).fill('not selected'));
    });

    it('check every row under a checked row, and uncheck every row under an unchecked one, without selecting rows', async () => {
        const $grid = await employeesGrid({ rowSelectors: { ...TRI_STATE, rowSelectorNumberingMode: 'hierarchical' } });
        const under0 = descendantIdsOf(0);

        await clickCheckbox(row($grid, 0));

        expect(triStates($grid, [0, ...under0, 1])).toEqual({ ...each([0, ...under0], 'on'), 1: 'off' });

        await clickCheckbox(row($grid, 4));

        expect(triStates($grid, [0, ...under0])).toEqual({ 0: 'partial', ...each([4, 8, 9, 10], 'off'), ...each([5, 6, 7], 'on') });
        expect([0, ...under0].map((id) => recordSelection($grid, id))).toEqual(Array(8).fill('not selected'));
    });

    it('keep the rows checked when the selection moves from one checked row to another', async () => {
        const $grid = await employeesGrid({ rowSelectors: TRI_STATE });
        await clickCheckbox(row($grid, 0));

        await clickRecord($grid, 0);
        await clickRecord($grid, 4);

        expect(recordSelection($grid, 0)).toBe('not selected');
        expect(recordSelection($grid, 4)).toBe('selected');
        expect(triStates($grid, [0, 4])).toEqual({ 0: 'on', 4: 'on' });
    });

    it('are all checked by the header checkbox with initialExpandDepth, also in the rows rendered when a row is expanded', async () => {
        const $grid = await employeesGrid({ initialExpandDepth: 0, rowSelectors: TRI_STATE });
        expect(shownIds($grid)).toEqual([0, 1, 2, 3]);

        await clickHeaderCheckbox($grid);

        expect(triStates($grid, [0, 1, 2, 3])).toEqual(each([0, 1, 2, 3], 'on'));
        expect(checkState(headerCheckbox($grid))).toBe('on');

        await callRowMethod($grid, 'expandRow', 0);

        expect(triStates($grid, [4, 5, 6, 7])).toEqual(each([4, 5, 6, 7], 'on'));
    });

    // Bug 211091: the header checkbox did not show checked, or unchecked, when all rows were checked
    // and one was unchecked again while a row was selected.
    it('show the header checkbox checked when every root row is checked, and unchecked when the selected one is unchecked', async () => {
        const $grid = await employeesGrid({ rowSelectors: TRI_STATE });
        await clickRecord($grid, 1);
        expect(checkState(headerCheckbox($grid))).toBe('off');

        for (const id of [0, 1, 2, 3]) {
            await clickCheckbox(row($grid, id));
        }

        expect(checkState(headerCheckbox($grid))).toBe('on');

        await clickCheckbox(row($grid, 1));

        expect(checkState(headerCheckbox($grid))).toBe('off');
    });

    // Bug 228399: with localSchemaTransform false the header checkbox showed checked when the tree
    // grid rendered.
    it('show the header checkbox unchecked when the tree grid renders with localSchemaTransform false', async () => {
        const $grid = await employeesGrid({ localSchemaTransform: false, initialExpandDepth: 0, rowSelectors: TRI_STATE });

        expect(checkState(headerCheckbox($grid))).toBe('off');
        expect(triStates($grid, [0, 1, 2, 3])).toEqual(each([0, 1, 2, 3], 'off'));
    });
});
