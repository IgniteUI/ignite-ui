// igNumericEditor: the language and the regional settings changed at runtime: the titles of its buttons
// follow the language, the separators of its display and edit text follow the regional settings.
import { describe, expect, it } from 'vitest';
import { createEditor } from '../editors.js';
import { loadEditorsWithGerman } from './numeric-editor.js';

await loadEditorsWithGerman();

describe('igNumericEditor language and regional settings', () => {
    it('follows the language and the regional settings set at runtime', async () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'spin', value: 1234567.123 });
        expect(editor.displayValue()).toBe('1,234,567.12');
        expect(editor.spinUpButton().attr('title')).toBe('Increment');

        editor.option('language', 'de');
        expect(editor.spinUpButton().attr('title')).toBe('Erhöhen');
        expect(editor.spinDownButton().attr('title')).toBe('Verringern');

        editor.option('regional', 'de');
        expect(editor.displayValue()).toBe('1.234.567,12');
        expect(editor.text()).toBe('1.234.567,12');

        await editor.focus();
        expect(editor.text()).toBe('1234567,12');

        editor.option('regional', 'en-US');
        expect(editor.text()).toBe('1234567.12');
        await editor.blur();
        expect(editor.text()).toBe('1,234,567.12');
        expect(editor.value()).toBe(1234567.12);
    });
});
