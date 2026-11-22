// igGridUpdating's date editors: a typed date is the date the record gets when the edit ends, and the
// calendar of a date picker closes when Enter moves editing to the next record.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { productsGrid } from './data.js';
import { cell, editingCells, editorOf, endEditWith, keyOf, replaceText, startEdit } from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

describe('igGridUpdating editors', () => {
    // Bug 213180: the date changed when the edit ended.
    it('gives the record the date typed in a date editor when Enter ends the edit', async () => {
        const $grid = await productsGrid({}, { autoCommit: true });
        await startEdit($grid, 1, 'Date');

        await replaceText($grid, 'Date', '03112000');
        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 1, update: true });
        const value = $grid.data('igGrid').getCellValue(1, 'Date');
        expect(value).toBeInstanceOf(Date);
        expect(value.toDateString()).toBe(new Date(2000, 2, 11).toDateString());
        expect(cell($grid, 1, 'Date').text()).toBe('3/11/2000');
    });

    // Bug 220506: the calendar of a date picker stayed open when editing moved to another cell.
    it('closes the calendar of a date picker when Enter moves editing to the next record', async () => {
        const $grid = await productsGrid({
            editMode: 'cell',
            enableAddRow: false,
            enableDeleteRow: false,
            columnSettings: [{ columnKey: 'Date', editorType: 'datepicker' }],
        }, { autoCommit: true });
        await startEdit($grid, 1, 'Date');
        const $editor = editorOf($grid, 'Date');
        const calendar = () => $('#ui-datepicker-div');

        await clickExactly(cell($grid, 1, 'Date').find('.ui-igedit-dropdown-button'));

        await expect.poll(() => $editor.igDatePicker('dropDownVisible')).toBe(true);
        expect(calendar()[0]).toBeVisible();

        await endEditWith($grid, '{Enter}');

        expect(editingCells($grid).closest('tr').attr('data-id')).toBe('2');
        expect(keyOf($grid, editingCells($grid)[0])).toBe('Date');
        await expect.poll(() => $editor.igDatePicker('dropDownVisible')).toBe(false);
        await expect.poll(() => calendar().is(':visible')).toBe(false);
    });
});
