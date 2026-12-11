// igGridUpdating with columns edited with an igMaskEditor (editorType "mask"). While the user types, a
// mask with required positions can leave some of them empty. The grid checks its editors on every text
// change (for the Done button), and judges such text only when the edit ends, as a standalone
// igMaskEditor does when the user leaves it: it reverts it to the last valid value with a warning, or
// with revertIfNotValid false keeps it with a warning.
import { describe, expect, it, vi } from 'vitest';
import { createGrid, loadIgnite, press, recordEvents } from '#harness';
import {
    cell, clickOutside, doneButton, editorInput, editorOf, endEditWith, isDisabled, startEdit, updatingEvent,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

/** The warnings of igMaskEditor, from its locale strings. */
const REVERTED = 'All required positions should be filled, that is why the value was reverted to the last valid one.';
const REQUIRED = 'All required positions should be filled';

/**
 * A grid of two records, 1 with the State "CA" and 2 without one, whose State column is edited with a
 * mask editor with `inputMask`. `editorOptions` go to the editor, the rest of `setting` to the column's
 * settings.
 */
function statesGrid(inputMask, { editMode = 'cell', editorOptions = {}, ...setting } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: 'ID',
        width: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
            { headerText: 'State', key: 'State', dataType: 'string', width: '200px' },
        ],
        dataSource: [{ ID: 1, State: 'CA' }, { ID: 2, State: null }],
        features: [{
            name: 'Updating',
            editMode,
            enableAddRow: false,
            enableDeleteRow: false,
            columnSettings: [{ columnKey: 'State', editorType: 'mask', editorOptions: { inputMask, ...editorOptions }, ...setting }],
        }],
    });
}

/**
 * The warning the State editor shows, or '' while it shows none. The editor's igNotifier is in
 * `<body>`, not in the grid's container, where `visibleMessages` looks.
 */
function warning($grid) {
    const notifier = editorOf($grid, 'State').igMaskEditor('editorContainer').data('igNotifier');
    return notifier?.isVisible() ? notifier.container().text() : '';
}

/** Types `keys` one at a time into the State editor; after each, what it shows and its warning. */
async function typeKeys($grid, keys) {
    const steps = [];
    for (const key of keys) {
        await press(key);
        steps.push([editorInput($grid, 'State').val(), warning($grid)]);
    }
    return steps;
}

/** The value of record `id` in the State column. */
const stateOf = ($grid, id) => $grid.data('igGrid').getCellValue(id, 'State');

describe('igGridUpdating mask columns', () => {
    // #2438: until it was fixed, the grid took the text as the editor's value after every key, and the
    // editor reverted text with empty required positions, with its warning, so the text typed over the
    // value a cell starts editing with (it is selected) was gone after every key.
    it.each([
        // mask, record, text when editing starts, text after each key, saved value
        ['LL', 1, 'CA', ['u_', 'us'], 'us'],
        ['>LL', 2, '__', ['U_', 'US'], 'US'],
        // #2370: until it was fixed, a key typed over the selected text at a position with > or <
        // overwrote one character and kept the rest ("UA"), so such a column did not show #2438.
        ['>LL', 1, 'CA', ['U_', 'US'], 'US'],
    ])('with the mask %s, saves what is typed over the value of record %i, with no warning while typing', async (mask, id, start, texts, saved) => {
        const $grid = await statesGrid(mask);
        const ending = recordEvents($grid, [updatingEvent('editCellEnding')]);
        await startEdit($grid, id, 'State');
        const input = editorInput($grid, 'State')[0];
        expect([input.value, input.selectionStart, input.selectionEnd]).toEqual([start, 0, 2]);

        expect(await typeKeys($grid, ['u', 's'])).toEqual(texts.map((text) => [text, '']));
        const ui = await endEditWith($grid, '{Enter}');

        expect(ending).toHaveLength(1);
        expect(ending[0].ui).toMatchObject({ rowID: id, columnKey: 'State', value: saved, update: true });
        expect(ui).toMatchObject({ rowID: id, columnKey: 'State', value: saved, update: true });
        expect(stateOf($grid, id)).toBe(saved);
        expect(cell($grid, id, 'State').text()).toBe(saved);
        expect(warning($grid)).toBe('');
    });

    // #2438: the grid judged the text after every key. Now the editor judges it when the user leaves
    // it, as a standalone igMaskEditor does, and the grid when the edit ends.
    it('reverts text that leaves required positions empty when the user leaves the editor, with the warning', async () => {
        const $grid = await statesGrid('LL');
        await startEdit($grid, 1, 'State');

        expect(await typeKeys($grid, ['u'])).toEqual([['u_', '']]);
        await clickOutside();

        expect(editorInput($grid, 'State').val()).toBe('CA');
        expect(warning($grid)).toBe(REVERTED);
        expect($grid.igGridUpdating('isEditing')).toBe(true);
    });

    // Enter ends the edit and moves it to the next record, which takes the editor, and its warning,
    // out of the cell at once; a spy on igNotifier's notify records the warnings the editor raises.
    it('reverts text that leaves required positions empty when Enter ends the edit, with the warning', async () => {
        const notify = vi.spyOn($.ui.igNotifier.prototype, 'notify');
        try {
            const $grid = await statesGrid('LL');
            await startEdit($grid, 1, 'State');

            expect(await typeKeys($grid, ['u'])).toEqual([['u_', '']]);
            expect(notify).not.toHaveBeenCalled();
            const ui = await endEditWith($grid, '{Enter}');

            expect(notify.mock.calls).toEqual([['warning', REVERTED]]);
            expect(ui).toMatchObject({ rowID: 1, columnKey: 'State', value: 'CA', update: false });
            expect(stateOf($grid, 1)).toBe('CA');
            expect(cell($grid, 1, 'State').text()).toBe('CA');
        } finally {
            notify.mockRestore();
        }
    });

    // With revertIfNotValid false, the editor keeps incomplete text, with a warning, and reports its
    // value invalid, so the grid keeps the edit going. #2438: the warning showed after every key.
    it('with revertIfNotValid false, keeps incomplete text and the edit when it ends, with the warning', async () => {
        const $grid = await statesGrid('LL', { editorOptions: { revertIfNotValid: false } });
        await startEdit($grid, 1, 'State');

        expect(await typeKeys($grid, ['u'])).toEqual([['u_', '']]);
        await press('{Enter}');

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editorInput($grid, 'State').val()).toBe('u_');
        expect(warning($grid)).toBe(REQUIRED);
        expect(stateOf($grid, 1)).toBe('CA');
    });

    it('cancels the edit with Escape after incomplete text, and keeps the value', async () => {
        const $grid = await statesGrid('LL');
        await startEdit($grid, 1, 'State');
        await typeKeys($grid, ['u']);

        await press('{Escape}');

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(stateOf($grid, 1)).toBe('CA');
        expect(cell($grid, 1, 'State').text()).toBe('CA');
    });

    // #2438: in row edit mode too; the Done button follows the text while it is typed.
    it('in row edit mode, saves what is typed, with editRowEnding carrying it', async () => {
        const $grid = await statesGrid('LL', { editMode: 'row' });
        const ending = recordEvents($grid, [updatingEvent('editRowEnding')]);
        await startEdit($grid, 1, 'State');

        expect(await typeKeys($grid, ['u', 's'])).toEqual([['u_', ''], ['us', '']]);
        expect(isDisabled(doneButton($grid))).toBe(false);
        const ui = await endEditWith($grid, '{Enter}');

        expect(ending).toHaveLength(1);
        expect(ending[0].ui).toMatchObject({ rowID: 1, update: true, values: { State: 'us' }, oldValues: { State: 'CA' } });
        expect(ui).toMatchObject({ rowID: 1, update: true, values: { State: 'us' } });
        expect(stateOf($grid, 1)).toBe('us');
    });

    // With validation, the Done button is disabled while required positions are empty, and enabled once
    // they are filled. #2438: the text was reverted to the complete value, so it stayed enabled.
    it('in row edit mode with validation, disables Done while required positions are empty', async () => {
        const $grid = await statesGrid('LL', { editMode: 'row', validation: true });
        await startEdit($grid, 1, 'State');

        await typeKeys($grid, ['u']);
        expect(isDisabled(doneButton($grid))).toBe(true);
        await typeKeys($grid, ['s']);
        expect(isDisabled(doneButton($grid))).toBe(false);
    });

    // A mask whose positions are all optional takes the text as the value while it is typed, as before,
    // so a required column enables the Done button with the first key.
    it('with optional positions only, takes the text as the value while it is typed', async () => {
        const $grid = await statesGrid('CC', { editMode: 'row', validation: true, required: true });
        await startEdit($grid, 2, 'State');

        expect(await typeKeys($grid, ['u'])).toEqual([['u_', '']]);
        expect(isDisabled(doneButton($grid))).toBe(false);
        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 2, update: true, values: { State: 'u' } });
        expect(stateOf($grid, 2)).toBe('u');
    });
});
