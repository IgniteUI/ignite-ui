// igPercentEditor: scientificFormat. The editor shows the number in the units of the text in
// E-notation, with the percent symbol after it; the value stays divided by the display factor.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from '../numeric-editor/numeric-editor.js';

await loadEditors();

describe('igPercentEditor scientificFormat', () => {
    it('shows the number in E-notation with the percent symbol, also in the format set at runtime', async () => {
        const editor = createEditor('igPercentEditor', { scientificFormat: 'e' });

        await enterText(editor, '10');
        expect(editor.value()).toBe(0.1);
        expect(editor.displayValue()).toBe('1e1%');
        expect(editor.text()).toBe('1e1%');

        editor.option('scientificFormat', 'e+');
        editor.value(0.57);
        expect(editor.displayValue()).toBe('5.7e+1%');
        expect(editor.text()).toBe('5.7e+1%');
    });

    it('spins the number in E-notation while it has focus, and takes it divided by the display factor', async () => {
        const editor = createEditor('igPercentEditor', { buttonType: 'spin', minValue: 0, scientificFormat: 'E' });
        await editor.focus();
        expect(editor.text()).toBe('0E0');

        await press('{ArrowUp}');
        expect(editor.text()).toBe('1E0');

        await editor.blur();
        expect(editor.value()).toBe(0.01);
        expect(editor.text()).toBe('1E+0%');
    });
});
