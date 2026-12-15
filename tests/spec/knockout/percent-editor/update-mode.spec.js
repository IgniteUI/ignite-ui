// The igPercentEditor Knockout binding's updateMode: "onchange" (the default) writes the value into the
// observable when the field loses the focus; "immediate" gives the editor the text as its value
// (divided by the displayFactor) and writes it as the user types, and writes the drop-down item the
// user picks. Any other updateMode is refused. The editor shows its value multiplied by its
// displayFactor (100 by default) and formatted while it does not have focus ("32.00%" for 0.32), and
// the plain number while it has ("32").
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { itemTexts, retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindSharedNumber, bindView, boundEditor, cleanViews, expectAllToHold, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';
import { SHARED_TEXTS_OF_32, WIDGET, bindSharedPercent, expectTexts } from './percent-editor.js';

const { $, ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

/**
 * An editor with the old page's drop-down list, in immediate mode and with `displayFactor`, bound in a
 * view of its own to the observable of a shared view (`bindSharedPercent`). `button` is not an option
 * of the editor; it adds its drop-down button for a list anyway.
 */
function bindList(bound, displayFactor) {
    const { list } = bindView(bound.model, `<input data-ref="list" data-bind="igPercentEditor: { value: numberValue,
        displayFactor: ${displayFactor}, width: 160, updateMode: 'immediate', listItems: ['25', '15', '263', '0.5'], button: 'dropdown' }">`);
    return boundEditor(list, WIDGET);
}

// What the fields of the shared view's three editors show for the items of the list.
const SHARED_TEXTS = {
    25: ['25.000%', '2,500.00%', '25.000%'],
    263: ['263.000%', '26,300.00%', '263.000%'],
    0.5: ['0.500%', '50.00%', '0.500%'],
};

// The list editors of the old test, the items it picked in each (index, value, the text of the list
// editor's field, which has the focus after a pick) and what the list editor shows without the focus
// for 25 and 32. The list shows its items multiplied by the displayFactor.
const LISTS = [
    {
        displayFactor: 1, items: ['25', '15', '263', '0.5'],
        picks: [[2, 263, '263'], [0, 25, '25']], textOf25: '25.00%', textOf32: '32.00%',
    },
    {
        displayFactor: 100, items: ['2500', '1500', '26300', '50'],
        picks: [[3, 0.5, '50'], [0, 25, '2500']], textOf25: '2,500.00%', textOf32: '3,200.00%',
    },
];

/**
 * Expects the item `number` the user picked in the observable, the shared view and the list editor, and
 * `text` in the list editor's field.
 */
function expectPicked(bound, list, [, number, text]) {
    const message = `after picking ${number}`;
    expect(bound.model.numberValue(), message).toBe(number);
    expectAllToHold(bound, number, message);
    expectTexts(bound, SHARED_TEXTS[number], message);
    expect(list.value(), `${message}: the list editor`).toBe(number);
    expect(list.text(), `${message}: the list editor's field`).toBe(text);
}

/** Opens the drop-down list of `list`, picks the item of `step` (`[index, value, text]`), and expects it everywhere. */
async function pick(bound, list, step) {
    await list.openDropDown();
    await list.chooseItem(step[0]);
    expectPicked(bound, list, step);
}

describe('igPercentEditor Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onchange' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the value into the observable when the field loses the focus, not while the user types', async ({ updateMode }) => {
        const bound = bindSharedPercent({ input: `, displayFactor: 1, updateMode: '${updateMode}'` });
        const [editor] = bound.editors;
        expectTexts(bound, ['32.00%', '3,200.00%', '32.000%'], 'initially');
        await editor.focus();

        await retype(editor, '485');

        expect(editor.text()).toBe('485');
        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'while the user types');

        await editor.blur();

        expect(bound.model.numberValue()).toBe(485);
        expectAllToHold(bound, 485, 'after the field lost the focus');
        expectTexts(bound, ['485.00%', '48,500.00%', '485.000%'], 'after the field lost the focus');
    });

    it('with updateMode "immediate", gives the editor the text, divided by its displayFactor, as its value and writes it into the observable on every key', async () => {
        // The editor on <input> has the default displayFactor, 100.
        const bound = bindSharedPercent({ input: ", updateMode: 'immediate'" });
        const [editor] = bound.editors;
        await editor.focus();
        expect(editor.text()).toBe('3200');
        await retype(editor, '');
        expect(editor.text()).toBe('');

        for (const [key, number, texts] of [
            ['6', 0.06, ['6', '6.00%', '0.060%']],
            ['8', 0.68, ['68', '68.00%', '0.680%']],
            ['4', 6.84, ['684', '684.00%', '6.840%']],
        ]) {
            await editor.type(key);

            expect(bound.model.numberValue(), `after typing ${key}`).toBe(number);
            expectAllToHold(bound, number, `after typing ${key}`);
            expectTexts(bound, texts, `after typing ${key}`);
        }

        await editor.blur();

        expect(bound.model.numberValue()).toBe(6.84);
        expectAllToHold(bound, 6.84, 'after the field lost the focus');
        expectTexts(bound, ['684.00%', '684.00%', '6.840%'], 'after the field lost the focus');
    });

    // #2530: the editor's text also changes when it only goes from the display text to the edit text
    // and back (focus, blur), with the same value. The editor takes the next value the view model sets
    // all the same (here after the reset button took the focus), and does not write its own back when
    // the user enters and leaves it again.
    it('with updateMode "immediate", shows the value the view model sets after the user typed', async () => {
        const bound = bindSharedNumber({ widget: 'igPercentEditor', value: 0.32, defaultValue: 0.5, options: { input: ", updateMode: 'immediate'" } });
        const [editor] = bound.editors;
        expect(editor.text()).toBe('32.00%');
        await editor.focus();
        expect(editor.text()).toBe('32');
        await retype(editor, '25');
        expect(bound.model.numberValue()).toBe(0.25);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(0.5);
        expectAllToHold(bound, 0.5, 'after the click binding set it', { text: '50.00%' });

        await editor.focus();
        await editor.blur();

        expect(bound.model.numberValue()).toBe(0.5);
        expectAllToHold(bound, 0.5, 'after the user entered the field and left it', { text: '50.00%' });
    });

    it.each(LISTS)('with updateMode "immediate", writes the drop-down item the user picks into the observable, with displayFactor $displayFactor', async ({ displayFactor, items, picks, textOf25 }) => {
        const bound = bindSharedPercent();
        const list = bindList(bound, displayFactor);
        await list.openDropDown();
        expect(itemTexts(list)).toEqual(items);

        await list.chooseItem(picks[0][0]);

        expectPicked(bound, list, picks[0]);

        await pick(bound, list, picks[1]);
        await list.blur();

        expect(bound.model.numberValue()).toBe(25);
        expectAllToHold(bound, 25, 'after the field lost the focus');
        expectTexts(bound, SHARED_TEXTS[25], 'after the field lost the focus');
        expect(list.text()).toBe(textOf25);
    });

    // #2530 (fixed): a real click on the reset button takes the focus from the list editor, whose text
    // then goes from the edit text to the display text with the same value.
    it.each(LISTS)('with updateMode "immediate", shows the value the view model sets after the user picked a drop-down item, and writes the next item the user picks, with displayFactor $displayFactor', async ({ displayFactor, picks, textOf32 }) => {
        const bound = bindSharedPercent();
        const list = bindList(bound, displayFactor);
        for (const step of picks) {
            await pick(bound, list, step);
        }

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the click binding set it');
        expectTexts(bound, SHARED_TEXTS_OF_32, 'after the click binding set it');
        expect(list.value()).toBe(32);
        expect(list.text()).toBe(textOf32);

        await list.focus();
        await list.blur();

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the user entered the list editor and left it');
        expect(list.value()).toBe(32);
        expect(list.text()).toBe(textOf32);

        await pick(bound, list, picks[0]);
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { percentNumber: ko.observable(32) };

        expect(() => bindView(model, '<input data-ref="editor" data-bind="igPercentEditor: { value: percentNumber, width: \'160px\', updateMode: \'none\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });
});
