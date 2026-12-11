// igPercentEditor: minValue and maxValue, which are in the units of the value, not of the text: with
// the display factor 100, maxValue 0.6 lets the user enter up to 60%.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from '../numeric-editor/numeric-editor.js';
import { LIMIT_WARNINGS } from './percent-editor.js';

await loadEditors();

describe('igPercentEditor minValue and maxValue', () => {
    it('keeps its value within minValue and maxValue set at runtime, and says when it changed it', () => {
        const editor = createEditor('igPercentEditor', { value: 0.5 });

        editor.option('minValue', -1.5);
        editor.option('maxValue', 0.5);
        expect(editor.value()).toBe(0.5);
        expect(editor.message()).toBeNull();

        editor.option('maxValue', 0.4);
        expect(editor.value()).toBe(0.4);
        expect(editor.text()).toBe('40.00%');
        // The number in the message is left out (see LIMIT_WARNINGS).
        expect(editor.message()).toMatch(LIMIT_WARNINGS.maxExceededSet);

        editor.value(0);
        editor.option('minValue', 0.1);
        expect(editor.value()).toBe(0.1);
        expect(editor.text()).toBe('10.00%');
        expect(editor.message()).toMatch(LIMIT_WARNINGS.minExceededSet);
    });

    it('keeps a value set with the value method within them', () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', maxDecimals: 5, minValue: 0.2, maxValue: 0.6 });
        expect(editor.value()).toBe(0.2);

        editor.value(700);
        expect(editor.value()).toBe(0.6);
        expect(editor.text()).toBe('60.00%');

        editor.value(0.3);
        expect(editor.value()).toBe(0.3);
        expect(editor.text()).toBe('30.00%');
    });

    it.each([
        // typed, value, display text
        ['30', 0.3, '30.00%'],
        ['90', 0.6, '60.00%'],
        ['20', 0.2, '20.00%'],
        ['10', 0.2, '20.00%'],
    ])('takes typed %j as the value %d within minValue 0.2 and maxValue 0.6', async (typed, value, text) => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', maxDecimals: 5, minValue: 0.2, maxValue: 0.6, value: 0.5 });

        await enterText(editor, typed);

        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(text);
    });

    // Known bug NUMERIC-TEXT-VALUE-LIMITS, #2400 (tests/README.md): the value method and the initial value
    // compare the text they are given, not its number, with minValue and maxValue, so text with the
    // percent symbol goes past them.
    it.each([
        ['given to the value method', { value: 0.5 }, (editor) => editor.value('500%')],
        ['as the initial value', { value: '500%' }, () => {}],
    ])('keeps text with the percent symbol %s within maxValue (NUMERIC-TEXT-VALUE-LIMITS)', (_, options, act) => {
        const editor = createEditor('igPercentEditor', { maxValue: 1, ...options });

        act(editor);

        expect(editor.value()).toBe(1);
        expect(editor.hiddenInput().val()).toBe('1');
    });

    it('sets a value below minValue 0 to 0 with revertIfNotValid set at runtime', () => {
        const editor = createEditor('igPercentEditor', { minValue: 0 });
        editor.option('revertIfNotValid', true);

        editor.value(-1);

        expect(editor.value()).toBe(0);
        expect(editor.text()).toBe('0.00%');
    });
});
