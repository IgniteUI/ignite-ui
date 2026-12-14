// The igCurrencyEditor Knockout binding's updateMode: "onchange" (the default) writes the value into
// the observable when the field loses the focus; "immediate" gives the editor the text as its value
// and writes it as the user types, writes the drop-down item the user picks, and writes what the field
// holds when it loses the focus. Any other updateMode is refused.
import { afterEach, describe, expect, it } from 'vitest';
import { click, fill } from '#harness';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindSharedNumber, bindView, cleanViews, expectAllToHold, loadKnockoutNumericEditors } from '../numeric-editor/numeric-editor.js';

const { $, ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

/**
 * The shared view of the numeric editors' specs with igCurrencyEditor, starting at 32 as the old page
 * did; `options` are those of the editor on the <input>.
 */
const bindShared = (options) => bindSharedNumber({ widget: 'igCurrencyEditor', value: 32, defaultValue: 32, options: { input: options } });

// The options of the old tests of immediate mode. displayFactor is an igPercentEditor option, which
// igCurrencyEditor ignores.
const IMMEDIATE = ", displayFactor: 1, dataMode: 'double', updateMode: 'immediate'";

const LIST = ", updateMode: 'immediate', listItems: ['25', '15', '263']";

describe('igCurrencyEditor Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onchange' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the value into the observable when the field loses the focus, not while the user types', async ({ updateMode }) => {
        const bound = bindShared(`, updateMode: '${updateMode}'`);
        const [editor] = bound.editors;
        await editor.focus();

        await retype(editor, '485');

        expect(editor.text()).toBe('485');
        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'while the user types');

        await editor.blur();

        expect(bound.model.numberValue()).toBe(485);
        expectAllToHold(bound, 485, 'after the field lost the focus', { text: '$485.00' });
    });

    it('with updateMode "immediate", writes a number put into the field without typing into the observable when the field loses the focus', async () => {
        const bound = bindShared(IMMEDIATE);
        const [editor] = bound.editors;
        await editor.focus();

        // In one step, with no key events, as text dropped in or filled in by the browser arrives.
        await fill(editor.field(), '485');
        expect(editor.text()).toBe('485');

        await editor.blur();

        expect(bound.model.numberValue()).toBe(485);
        expectAllToHold(bound, 485, 'after the field lost the focus', { text: '$485.00' });
    });

    it('with updateMode "immediate", gives the editor the text as its value and writes it into the observable on every key', async () => {
        const bound = bindShared(IMMEDIATE);
        const [editor, ...others] = bound.editors;
        await editor.focus();
        await retype(editor, '');
        expect(editor.text()).toBe('');

        for (const [key, number] of [['6', 6], ['8', 68], ['4', 684]]) {
            await editor.type(key);

            expect(bound.model.numberValue(), `after typing ${key}`).toBe(number);
            expectAllToHold(bound, number, `after typing ${key}`);
            expect(editor.text(), `the field after typing ${key}`).toBe(String(number));
            expect(others.map((other) => other.text()), `the other editors after typing ${key}`).toEqual([`$${number}.00`, `$${number}.00`]);
        }

        await editor.blur();

        expect(bound.model.numberValue()).toBe(684);
        expectAllToHold(bound, 684, 'after the field lost the focus', { text: '$684.00' });
    });

    it.each([
        // `button` is not an option of the editor; it adds its drop-down button for a list anyway.
        { label: 'the drop-down button the editor adds for its list', options: `${LIST}, button: 'dropdown'` },
        { label: 'buttonType "dropdown"', options: `${LIST}, buttonType: 'dropdown'` },
    ])('with updateMode "immediate", writes the drop-down item the user picks into the observable, with $label', async ({ options }) => {
        const bound = bindShared(options);
        const [editor] = bound.editors;

        await editor.openDropDown();
        await editor.chooseItem(2);

        expect(bound.model.numberValue()).toBe(263);
        expectAllToHold(bound, 263, 'after picking 263');
        expect(editor.text()).toBe('263');

        await editor.openDropDown();
        await editor.chooseItem(0);

        expect(bound.model.numberValue()).toBe(25);
        expectAllToHold(bound, 25, 'after picking 25');
        expect(editor.text()).toBe('25');

        await editor.blur();

        expect(bound.model.numberValue()).toBe(25);
        expectAllToHold(bound, 25, 'after the field lost the focus', { text: '$25.00' });
    });

    // Known bug KO-IMMEDIATE-IGNORES-MODEL, #2530 (tests/README.md): in immediate mode the binding marks
    // the editor not to take the next value of the observable whenever the editor's text changes, also
    // when it only goes from the display text to the edit text and back (focus, blur); the value does
    // not change then, so Knockout does not call the binding's update, which would clear the mark. The
    // editor then ignores the next value the view model sets (here 32, after the reset button took the
    // focus), and writes its own back into the observable when the user leaves it again.
    it('with updateMode "immediate", shows the value the view model sets after the user picked a drop-down item', async () => {
        const bound = bindShared(`${LIST}, button: 'dropdown'`);
        const [editor] = bound.editors;
        await editor.openDropDown();
        await editor.chooseItem(2);
        await editor.openDropDown();
        await editor.chooseItem(0);
        expect(bound.model.numberValue()).toBe(25);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the click binding set it', { text: '$32.00' });

        await editor.focus();
        await editor.blur();

        expect(bound.model.numberValue()).toBe(32);
        expectAllToHold(bound, 32, 'after the user entered the field and left it', { text: '$32.00' });
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { currencyNumber: ko.observable(32) };

        expect(() => bindView(model, '<input data-ref="editor" data-bind="igCurrencyEditor: { value: currencyNumber, width: 160, updateMode: \'none\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });
});
