// igGridUpdating with validating editors: validatorOptions that check on blur and not while typing,
// a validating handler that cancels the check, the messages of an editor going away when the edit
// ends, and the Done button disabled when a record is added while a required editor is empty.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { productsGrid } from './data.js';
import {
    addRowButton, cancelButton, clickOutside, doneButton, editorInput, isDisabled, replaceText, startEdit, visibleMessages,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

describe('igGridUpdating validation', () => {
    // Bug 210676: with validatorOptions { onchange: false }, the message showed while typing.
    it('validates on blur and not while typing with validatorOptions onblur true and onchange false', async () => {
        const $grid = await productsGrid({
            editMode: 'cell',
            columnSettings: [{
                columnKey: 'Description',
                editorOptions: {
                    validatorOptions: {
                        onblur: true,
                        onchange: false,
                        custom(value) {
                            if (value === 'Invalid') {
                                $(this.element).igValidator('option', 'errorMessage', 'Invalid value');
                                return false;
                            }
                            return true;
                        },
                    },
                },
            }],
        });
        await startEdit($grid, 2, 'Description');

        await replaceText($grid, 'Description', 'Invalid');

        expect(editorInput($grid, 'Description').val()).toBe('Invalid');
        expect(visibleMessages($grid)).toHaveLength(0);

        await clickOutside();

        await expect.poll(() => visibleMessages($grid).length).toBe(1);
        expect(visibleMessages($grid).hasClass('ui-ignotify-error')).toBe(true);
        expect(visibleMessages($grid).text()).toBe('Invalid value');
        expect($grid.igGridUpdating('isEditing')).toBe(true);
    });

    // Bug 222515: the message showed although the validating handler cancelled the check.
    it('shows no message when the validating handler of the editor cancels the check', async () => {
        const fired = { validating: 0, errorShowing: 0 };
        const $grid = await productsGrid({
            columnSettings: [{
                columnKey: 'Description',
                required: true,
                editorOptions: {
                    validatorOptions: {
                        validating() {
                            fired.validating += 1;
                            return false;
                        },
                        errorShowing() {
                            fired.errorShowing += 1;
                        },
                    },
                },
            }],
        });
        await startEdit($grid, 2, 'Description');

        await replaceText($grid, 'Description', '');
        await clickOutside();

        expect(fired.validating).toBeGreaterThan(0);
        expect(fired.errorShowing).toBe(0);
        expect(visibleMessages($grid)).toHaveLength(0);
    });

    // Bug 220538: the message of an editor stayed after the edit ended.
    it('hides the message of an editor when the edit ends', async () => {
        const $grid = await productsGrid({
            columnSettings: [{
                columnKey: 'Date',
                defaultValue: new Date(1999, 5, 24),
                required: true,
                validation: true,
                editorType: 'datepicker',
                editorOptions: {
                    required: true,
                    nullable: false,
                    maxValue: new Date(2035, 11, 31),
                    datepickerOptions: { minDate: new Date(1999, 5, 24), maxDate: new Date(2035, 11, 31) },
                },
            }],
        });
        await startEdit($grid, 1, 'Date');

        await replaceText($grid, 'Date', '01012040');

        expect(visibleMessages($grid)).toHaveLength(1);
        expect(visibleMessages($grid).text()).toBe('Entry exceeded the maximum value of 12/31/2035 and was set to the maximum value');

        await clickExactly(cancelButton($grid));

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        await expect.poll(() => visibleMessages($grid).length).toBe(0);
    });

    // Bug 225647: the editors were not validated when adding started, so Done was enabled.
    it('disables Done when adding a record starts with a required editor empty', async () => {
        const $grid = await productsGrid({
            columnSettings: [{ columnKey: 'Date', editorType: 'datepicker', validation: true, required: true }],
        });

        await clickExactly(addRowButton($grid));

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(doneButton($grid)[0]).toBeVisible();
        expect(isDisabled(doneButton($grid))).toBe(true);
    });
});
