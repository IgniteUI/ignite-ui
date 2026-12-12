// igNumericEditor: destroy gives the page back the input it was created on, and removes what it added.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

describe('igNumericEditor destroy', () => {
    it('removes its classes, its container and its drop-down list attached to the body', () => {
        const editor = createEditor('igNumericEditor', {
            value: '001',
            buttonType: 'clear',
            listItems: [111, 222, 333],
            dropDownAttachedToBody: true,
            allowNullValue: true,
            revertIfNotValid: false,
        });
        const list = editor.dropDown()[0];
        expect(document.body.contains(list)).toBe(true);

        editor.call('destroy');

        expect(editor.element.data('igNumericEditor')).toBeUndefined();
        expect(editor.element.attr('class')).toBeUndefined();
        expect(document.body.contains(list)).toBe(false);
        expect(document.querySelector('.ui-igedit-container')).toBeNull();
    });

    it('gives a disabled input back its attributes', () => {
        const editor = createEditor('igNumericEditor', { buttonType: 'clear,spin', dataMode: 'int', width: 300, height: 70 }, {
            attributes: { type: 'text', name: 'disabledEditor', tabindex: '1', disabled: 'disabled', readonly: 'readonly', value: 'disabled' },
        });
        const input = editor.element[0];

        editor.call('destroy');

        expect(editor.element.data('igNumericEditor')).toBeUndefined();
        expect(editor.element.attr('class')).toBeUndefined();
        expect(input.getAttribute('type')).toBe('text');
        expect(input.name).toBe('disabledEditor');
        expect(input.disabled).toBe(true);
        expect(input.readOnly).toBe(true);
        expect(input.value).toBe('disabled');
    });
});
