// igNumericEditor: a small number typed with all the decimal places minDecimals and maxDecimals allow.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { enterText } from './numeric-editor.js';

await loadEditors();

describe('igNumericEditor small numbers with many decimal places', () => {
    // Bug 1205: the number was rounded when the focus left the editor.
    it('keeps the ten decimal places of a typed number when the focus leaves', async () => {
        const editor = createEditor('igNumericEditor', { minDecimals: 10, maxDecimals: 10 });

        await enterText(editor, '0.0000005880');

        expect(editor.text()).toBe('0.0000005880');
        expect(editor.value()).toBe(0.000000588);
    });
});
