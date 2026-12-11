// igPercentEditor: the language and the regional settings. The titles of its buttons and the label of
// its field follow the language; the separators and the place of the percent symbol follow the
// regional settings, in the display and the edit text; what it submits does not change.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { createEditor } from '../editors.js';
import { enterText } from '../numeric-editor/numeric-editor.js';
import { loadEditorsWithRegionals } from './percent-editor.js';

const $ = await loadEditorsWithRegionals();

describe('igPercentEditor language and regional settings', () => {
    it('follows the language and the regional settings set at runtime', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', value: 1234567.123, displayFactor: 1 });
        expect(editor.displayValue()).toBe('1,234,567.12%');
        expect(editor.spinUpButton().attr('title')).toBe('Increment');
        expect(editor.field().attr('aria-label')).toBe('Percent Editor');

        editor.option('language', 'de');
        expect(editor.spinUpButton().attr('title')).toBe('Erhöhen');
        expect(editor.field().attr('aria-label')).toBe('Prozent-Editor');

        editor.option('regional', 'de');
        expect(editor.displayValue()).toBe('1.234.567,12%');
        expect(editor.text()).toBe('1.234.567,12%');

        await editor.focus();
        expect(editor.text()).toBe('1234567,12');

        editor.option('regional', 'en-US');
        expect(editor.text()).toBe('1234567.12');
        await editor.blur();
        expect(editor.text()).toBe('1,234,567.12%');
        expect(editor.value()).toBe(1234567.12);
    });

    // #695: with the German regional settings the value was multiplied by 10000 when the editor got the
    // focus.
    it('keeps its value through the focus with the German regional settings and the display factor 100 (#695)', async () => {
        const editor = createEditor('igPercentEditor', { value: 0.5, regional: 'de' });
        expect(editor.text()).toBe('50,00%');

        await editor.focus();
        expect(editor.text()).toBe('50');

        await editor.blur();
        expect(editor.value()).toBe(0.5);
        expect(editor.text()).toBe('50,00%');

        await enterText(editor, '12,34');
        expect(editor.value()).toBe(0.1234);
        expect(editor.text()).toBe('12,34%');
    });

    it('puts the percent symbol where the regional settings put it', async () => {
        const editor = createEditor('igPercentEditor', { value: -0.5, regional: 'tr' });
        expect(editor.text()).toBe('-%50,00');

        editor.value(1234.5);
        expect(editor.text()).toBe('%123.450,00');

        await editor.focus();
        expect(editor.text()).toBe('123450');
    });

    // Known bug NUMERIC-REVERT-GROUP-SEPARATOR, #2399 (tests/README.md): to go back to its value, the
    // editor reads the hidden input ("0.125") with its own separators, where "." groups digits.
    it.each([
        ['text that is not a number is entered', (editor) => enterText(editor, '-')],
        ['the value method is given null', (editor) => editor.value(null)],
    ])('keeps its value when %s, with the German separators (NUMERIC-REVERT-GROUP-SEPARATOR)', async (_, act) => {
        const editor = createEditor('igPercentEditor', { regional: 'de', value: 0.125 });

        await act(editor);

        expect(editor.value()).toBe(0.125);
        expect(editor.hiddenInput().val()).toBe('0.125');
        expect(editor.text()).toBe('12,50%');
    });

    it('submits its value with a decimal point whatever the regional settings', async () => {
        const form = $('<form></form>').appendTo(fixture());
        const editor = createEditor('igPercentEditor', { inputName: 'rate', regional: 'de' }, { parent: form[0] });

        await enterText(editor, '7,5');

        expect(editor.text()).toBe('7,50%');
        expect([...new FormData(form[0])]).toEqual([['rate', '0.075']]);
    });
});
