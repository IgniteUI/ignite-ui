// igPercentEditor: displayFactor, which sets apart the value from the number the user sees and types.
// With the factor 100 (the default) the value 0.25 shows as 25.00% and typed 25 becomes 0.25; with
// the factor 1 the value is the number shown. The value must come out exactly as the number the user
// typed divided by the factor, with no floating-point remainder (12.12 / 100 is 0.12119999999999999
// in plain JavaScript, and 0.57 * 100 is 56.99999999999999), and the editor submits it, not the text
// it shows.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from '../numeric-editor/numeric-editor.js';
import { MESSAGES } from './percent-editor.js';

const $ = await loadEditors();

describe('igPercentEditor displayFactor', () => {
    it.each([
        // display factor, value, display text, edit text
        [100, 0.05, '5.00%', '5'],
        [100, -2.14, '-214.00%', '-214'],
        [100, 0.57, '57.00%', '57'],
        [100, 0.0015, '0.15%', '0.15'],
        [100, 0.554, '55.40%', '55.4'],
        [100, 24.135, '2,413.50%', '2413.5'],
        [100, 123456.7891, '12,345,678.91%', '12345678.91'],
        [1, 10, '10.00%', '10'],
        [1, 0.57, '0.57%', '0.57'],
    ])('with the factor %i, shows the value %d as %j, and as %j while it has focus', async (displayFactor, value, displayText, editText) => {
        const editor = createEditor('igPercentEditor', { displayFactor, value });
        expect(editor.text()).toBe(displayText);
        expect(editor.displayValue()).toBe(displayText);

        await editor.focus();
        expect(editor.text()).toBe(editText);

        await editor.blur();
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);
    });

    it.each([
        // options, typed, value, display text
        // #207134: 12.12 was changed to 12.11.
        [{}, '12.12', 0.1212, '12.12%'],
        // #20719: the value was not right after the focus left.
        [{}, '33.33', 0.3333, '33.33%'],
        [{}, '15.50', 0.155, '15.50%'],
        [{}, '57', 0.57, '57.00%'],
        [{}, '29.01', 0.2901, '29.01%'],
        [{}, '1.15', 0.0115, '1.15%'],
        [{}, '16.7', 0.167, '16.70%'],
        [{}, '0.07', 0.0007, '0.07%'],
        [{}, '-14.3', -0.143, '-14.30%'],
        [{}, '2433', 24.33, '2,433.00%'],
        [{}, '1234567.89', 12345.6789, '1,234,567.89%'],
        [{ displayFactor: 1 }, '12.12', 12.12, '12.12%'],
        [{ displayFactor: 1, decimalSeparator: 'x' }, '1264x89', 1264.89, '1,264x89%'],
    ])('with %j, takes typed %j as the value %d and shows it as %j', async (options, typed, value, displayText) => {
        const editor = createEditor('igPercentEditor', options);

        await enterText(editor, typed);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);
    });

    it.each([
        // options, typed, value, display text
        [{}, '12.345', 0.1235, '12.35%'],
        [{ roundDecimals: false }, '12.345', 0.1234, '12.34%'],
        [{ maxDecimals: 3 }, '12.3456', 0.12346, '12.346%'],
        [{ displayFactor: 1 }, '12.345', 12.35, '12.35%'],
    ])('with %j, keeps two decimal places more in the value than maxDecimals shows with the factor 100: %j is %d', async (options, typed, value, displayText) => {
        const editor = createEditor('igPercentEditor', options);

        await enterText(editor, typed);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);
    });

    it('submits its value, not the number it shows', async () => {
        const form = $('<form></form>').appendTo(fixture());
        const editor = createEditor('igPercentEditor', { inputName: 'rate', value: 0.125 }, { parent: form[0] });
        expect(editor.text()).toBe('12.50%');
        expect([...new FormData(form[0])]).toEqual([['rate', '0.125']]);

        await enterText(editor, '7.5');

        expect([...new FormData(form[0])]).toEqual([['rate', '0.075']]);
    });

    it.each([50, 10, 0, '50', '100'])('refuses the display factor %j on creation', (displayFactor) => {
        // Not through createEditor: the editor is not created (see editors.js).
        const $element = $('<input>').appendTo(fixture());

        expect(() => $element.igPercentEditor({ displayFactor })).toThrow(MESSAGES.displayFactor);
    });

    it.each([14, 10, '14', '1', '100'])('refuses the display factor %j at runtime, and keeps its own', (displayFactor) => {
        const editor = createEditor('igPercentEditor', { value: 0.05 });

        expect(() => editor.option('displayFactor', displayFactor)).toThrow(MESSAGES.displayFactor);

        expect(editor.option('displayFactor')).toBe(100);
        expect(editor.displayValue()).toBe('5.00%');
    });

    it('takes the display factor 1 at runtime, and keeps its value, which it then shows as it is', async () => {
        const editor = createEditor('igPercentEditor', { value: 0.5 });

        editor.option('displayFactor', 1);

        expect(editor.option('displayFactor')).toBe(1);
        expect(editor.value()).toBe(0.5);
        expect(editor.displayValue()).toBe('0.50%');
        // The field shows it once it has had the focus (see the pull request).
        await editor.focus();
        expect(editor.text()).toBe('0.5');
        await enterText(editor, '25');
        expect(editor.value()).toBe(25);
    });
});
