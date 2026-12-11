// igPercentEditor: what it shows: its value multiplied by the display factor, with the percent symbol
// where positivePattern or negativePattern puts it, as the options, the percentSymbol method and the
// regional settings give them.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igPercentEditor rendering', () => {
    it.each(['input', 'div'])('is created on <%s> and shows its value as a percentage', (tag) => {
        const editor = createEditor('igPercentEditor', { value: 0.3 }, { tag });

        expect(editor.element.data('igPercentEditor')).toBeDefined();
        expect(editor.container().hasClass('ui-igedit-container')).toBe(true);
        expect(editor.field().attr('aria-label')).toBe('Percent Editor');
        expect(editor.value()).toBe(0.3);
        expect(editor.text()).toBe('30.00%');
    });

    it.each([
        // options, value, text
        [{ percentSymbol: '%%', displayFactor: 1, dataMode: 'float' }, 10, '10.00%%'],
        [{ positivePattern: '%(n)', displayFactor: 1 }, 30, '%(30.00)'],
        [{ positivePattern: '$ n' }, 0.25, '% 25.00'],
        [{ negativePattern: '(n$)' }, -0.5, '(50.00%)'],
        [{ negativePattern: '(n$)', percentSymbol: 'pc' }, -0.5, '(50.00pc)'],
        [{}, -0.5, '-50.00%'],
        // From regional settings given as an object; what they leave out comes from the page's.
        [{ regional: { percentSymbol: 'pc', percentPositivePattern: 'n $' } }, 0.5, '50.00 pc'],
    ])('with %j, shows %d as %j', (options, value, text) => {
        const editor = createEditor('igPercentEditor', { ...options, value });

        expect(editor.text()).toBe(text);
        expect(editor.displayValue()).toBe(text);
        expect(editor.value()).toBe(value);
    });

    // #207132: the group separator could not be set to "" and the decimal separator to "," at runtime.
    it.each([
        [1, 1264.89],
        [100, 12.6489],
    ])('with the factor %i, shows %d with the separators set at runtime', (displayFactor, value) => {
        const editor = createEditor('igPercentEditor', { displayFactor });

        editor.option('groupSeparator', '');
        editor.option('decimalSeparator', ',');
        editor.option('value', value);

        expect(editor.displayValue()).toBe('1264,89%');
        expect(editor.text()).toBe('1264,89%');
        expect(editor.value()).toBe(value);
    });

    it('shows the percent symbol of the percentSymbol method and the positivePattern set at runtime', async () => {
        const editor = createEditor('igPercentEditor', { value: 10, displayFactor: 1, percentSymbol: '%%' }, { tag: 'div' });
        expect(editor.call('percentSymbol')).toBe('%%');

        editor.call('percentSymbol', '%');
        expect(editor.call('percentSymbol')).toBe('%');
        expect(editor.option('percentSymbol')).toBe('%');
        expect(editor.displayValue()).toBe('10.00%');

        editor.option('positivePattern', '+n%');
        expect(editor.displayValue()).toBe('+10.00%');

        // The field shows them once it has had the focus (see the pull request).
        await editor.focus();
        expect(editor.text()).toBe('10');
        await editor.blur();
        expect(editor.text()).toBe('+10.00%');
        expect(editor.value()).toBe(10);
    });

    it('gives the percent symbol of the regional settings from the percentSymbol method without one of its own', () => {
        const editor = createEditor('igPercentEditor', { regional: { percentSymbol: 'pc' } });

        expect(editor.call('percentSymbol')).toBe('pc');
        expect(editor.option('percentSymbol')).toBeNull();
    });
});
