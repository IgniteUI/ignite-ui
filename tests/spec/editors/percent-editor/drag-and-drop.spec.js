// igPercentEditor: text dragged from the page and dropped into its field. While text is dragged over
// it, the editor shows the edit text, the number in the units of the text without the percent
// symbol. Dropped text goes in at the drop point and the editor selects it; the number becomes the
// value divided by the display factor when the focus leaves, and a number above maxValue or below
// minValue puts the limit, multiplied by the display factor, into the field.
//
// A drop goes through the same code as a paste (igPercentEditor's `_insert`), with the dragged text in
// the drag's own data. These tests drop rather than paste because the clipboard is shared with the
// spec files that run at the same time: a copy here spoils a paste there (Ctrl+V in the numeric
// editors is tested in ../numeric-editor/paste.spec.js).
import { describe, expect, it } from 'vitest';
import { createEditor, outside } from '../editors.js';
import { loadEditorsWithGerman } from '../numeric-editor/numeric-editor.js';
import { dragOnto, dropText, LIMIT_WARNINGS, movePointer, releaseMouse, textSource } from './percent-editor.js';

await loadEditorsWithGerman();

describe('igPercentEditor drag and drop', () => {
    it('shows the edit text while text is dragged over it, and the display text again when it leaves', async () => {
        const editor = createEditor('igPercentEditor', { value: 0 }, { tag: 'div' });
        expect(editor.text()).toBe('0.00%');

        await dragOnto(textSource('33'), editor.field());
        try {
            expect(editor.text()).toBe('0');

            await movePointer(outside());
            expect(editor.text()).toBe('0.00%');

            await movePointer(editor.field());
            expect(editor.text()).toBe('0');
        } finally {
            await movePointer(outside());
            await releaseMouse();
        }
        expect(editor.text()).toBe('0.00%');
        expect(editor.value()).toBe(0);
        expect(editor.focused()).toBe(false);
    });

    it('takes the dropped numbers at the drop point, selects them, and divides the number by the display factor when the focus leaves', async () => {
        const editor = createEditor('igPercentEditor', { value: 0 }, { tag: 'div' });

        await dropText(editor, '33', 0, '0');
        expect(editor.text()).toBe('330');
        expect(editor.selection()).toEqual({ start: 0, end: 2 });
        // The drop gives the editor the focus.
        expect(editor.focused()).toBe(true);

        await dropText(editor, '5', 1, '330');
        expect(editor.text()).toBe('3530');
        expect(editor.selection()).toEqual({ start: 1, end: 2 });

        // The plus sign and the leading zeros go, and the selection with them.
        await dropText(editor, '+0024', 0, '3530');
        expect(editor.text()).toBe('243530');
        expect(editor.selection()).toEqual({ start: 2, end: 2 });

        await editor.blur();
        expect(editor.value()).toBe(2435.3);
        expect(editor.text()).toBe('243,530.00%');
    });

    it.each([
        // dropped, options, text, value
        ['22%', {}, '22', 0.22],
        ['12.5%', {}, '12.5', 0.125],
        ['%12', {}, '12', 0.12],
        ['50 %', {}, '50', 0.5],
        ['7pc', { percentSymbol: 'pc' }, '7', 0.07],
    ])('takes dropped %j with the percent symbol, with %j', async (dropped, options, text, value) => {
        const editor = createEditor('igPercentEditor', options);

        await dropText(editor, dropped, 0, '');
        expect(editor.text()).toBe(text);

        await editor.blur();
        expect(editor.value()).toBe(value);
    });

    it.each([
        // dropped, options, text, message, value
        ['9', { maxValue: 0.6 }, '60', LIMIT_WARNINGS.maxExceededSet, 0.6],
        ['-', { minValue: 0.2 }, '20', LIMIT_WARNINGS.minExceededSet, 0.2],
    ])('puts the limit into the field for %j dropped in front of 50, with %j, says so, and takes it as the value', async (dropped, options, text, message, value) => {
        const editor = createEditor('igPercentEditor', { value: 0.5, ...options });

        await dropText(editor, dropped, 0, '50');
        expect(editor.text()).toBe(text);
        expect(editor.message()).toMatch(message);

        await editor.blur();
        expect(editor.value()).toBe(value);
    });

    // Known bug PERCENT-PASTE-DECIMAL-SEPARATOR, #2402 (tests/README.md): the field shows the dropped (or
    // pasted) number with a dot whatever the decimal separator, and where the dot is the group separator,
    // the editor then drops it: 12,5 in German becomes 125%.
    it.each([
        // options, dropped, text, value, display text
        [{ regional: 'de' }, '12,5', '12,5', 0.125, '12,50%'],
        [{ decimalSeparator: ',', groupSeparator: '.' }, '1.234,5', '1234,5', 12.345, '1.234,50%'],
        // Where the dot is no separator, only the text is wrong.
        [{ displayFactor: 1, decimalSeparator: 'x' }, '1264x89%', '1264x89', 1264.89, '1,264x89%'],
    ])('with %j, shows dropped %j with its decimal separator and takes it (PERCENT-PASTE-DECIMAL-SEPARATOR)', async (options, dropped, text, value, displayText) => {
        const editor = createEditor('igPercentEditor', options);

        await dropText(editor, dropped, 0, '');
        expect(editor.text()).toBe(text);

        await editor.blur();
        expect(editor.value()).toBe(value);
        expect(editor.text()).toBe(displayText);
    });

    // Known bug PERCENT-LIMIT-FLOAT, #2403 (tests/README.md): the limit is multiplied by the display factor
    // in plain floating point, 0.57 * 100 = 56.99999999999999, which goes into the field and, without
    // roundDecimals, is cut to 56.99 for the value.
    it('puts maxValue 0.57 into the field as 57 for a drop above it, and takes it as the value without roundDecimals (PERCENT-LIMIT-FLOAT)', async () => {
        const editor = createEditor('igPercentEditor', { maxValue: 0.57, roundDecimals: false });

        await dropText(editor, '900', 0, '');
        expect(editor.text()).toBe('57');

        await editor.blur();
        expect(editor.value()).toBe(0.57);
        expect(editor.text()).toBe('57.00%');
    });
});
