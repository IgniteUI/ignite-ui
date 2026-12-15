// The igNumericEditor Knockout binding's updateMode: "onchange" (the default) writes the value into the
// observable when the field loses the focus; "immediate" gives the editor the text as its value and
// writes it as the user types, and writes the drop-down item the user picks. Any other updateMode is
// refused.
import { afterEach, describe, expect, it } from 'vitest';
import { click } from '#harness';
import { retype } from '../../editors/numeric-editor/numeric-editor.js';
import { bindSharedNumber, bindView, cleanViews, expectAllToHold, loadKnockoutNumericEditors } from './numeric-editor.js';

const { $, ko } = await loadKnockoutNumericEditors();

afterEach(cleanViews);

describe('igNumericEditor Knockout binding: updateMode', () => {
    it.each([
        { updateMode: 'onchange' },
        { updateMode: 'onChange' },
    ])('with updateMode "$updateMode", writes the value into the observable when the field loses the focus, not while the user types', async ({ updateMode }) => {
        const bound = bindSharedNumber({ value: 25, defaultValue: 27, options: { input: `, updateMode: '${updateMode}'` } });
        const [editor] = bound.editors;
        await editor.focus();

        await retype(editor, '485');

        expect(editor.text()).toBe('485');
        expect(bound.model.numberValue()).toBe(25);
        expectAllToHold(bound, 25, 'while the user types');

        await editor.blur();

        expect(bound.model.numberValue()).toBe(485);
        expectAllToHold(bound, 485, 'after the field lost the focus', { text: '485' });
    });

    it('with updateMode "immediate", gives the editor the text as its value and writes it into the observable on every key', async () => {
        const bound = bindSharedNumber({ value: 25, defaultValue: 27, options: { input: ", updateMode: 'immediate'" } });
        const [editor] = bound.editors;
        await editor.focus();
        await retype(editor, '');
        expect(editor.text()).toBe('');

        for (const [key, number] of [['6', 6], ['8', 68], ['4', 684]]) {
            await editor.type(key);

            expect(bound.model.numberValue(), `after typing ${key}`).toBe(number);
            expectAllToHold(bound, number, `after typing ${key}`, { text: String(number) });
        }

        await editor.blur();

        expect(bound.model.numberValue()).toBe(684);
        expectAllToHold(bound, 684, 'after the field lost the focus', { text: '684' });
    });

    it('with updateMode "immediate", writes the drop-down item the user picks into the observable', async () => {
        const bound = bindSharedNumber({
            value: 25,
            defaultValue: 27,
            options: { input: ", updateMode: 'immediate', listItems: ['25', '15', '263'], buttonType: 'dropdown'" },
        });
        const [editor] = bound.editors;

        await editor.openDropDown();
        await editor.chooseItem(2);

        expect(bound.model.numberValue()).toBe(263);
        expectAllToHold(bound, 263, 'after picking 263', { text: '263' });

        await editor.openDropDown();
        await editor.chooseItem(0);

        expect(bound.model.numberValue()).toBe(25);
        expectAllToHold(bound, 25, 'after picking 25', { text: '25' });

        await click(bound.view.reset);

        expect(editor.value()).toBe(27);
        expect(editor.text()).toBe('27');
    });

    // #2530: with group separators the display text (1,234) differs from the edit text (1234), so the
    // editor's text also changes when it only goes from one to the other (focus, blur), with the same
    // value. The editor takes the next value the view model sets all the same (here after the reset
    // button took the focus), and does not write its own back when the user enters and leaves it again.
    it('with updateMode "immediate", shows the value the view model sets after the user typed into a field with group separators', async () => {
        const bound = bindSharedNumber({ value: 1234, defaultValue: 5678, options: { input: ", updateMode: 'immediate'" } });
        const [editor] = bound.editors;
        expect(editor.text()).toBe('1,234');
        await editor.focus();
        expect(editor.text()).toBe('1234');
        await retype(editor, '4321');
        expect(bound.model.numberValue()).toBe(4321);

        await click(bound.view.reset);

        expect(bound.model.numberValue()).toBe(5678);
        expectAllToHold(bound, 5678, 'after the click binding set it', { text: '5,678' });

        await editor.focus();
        await editor.blur();

        expect(bound.model.numberValue()).toBe(5678);
        expectAllToHold(bound, 5678, 'after the user entered the field and left it', { text: '5,678' });
    });

    it('throws the locale error for an updateMode other than "onChange" and "immediate"', () => {
        const model = { numberValue: ko.observable(25) };

        expect(() => bindView(model, '<input data-ref="editor" data-bind="igNumericEditor: { value: numberValue, width: \'160px\', updateMode: \'none\' }">'))
            .toThrow($.ig.Editor.locale.updateModeUnsupportedValue);
    });
});
