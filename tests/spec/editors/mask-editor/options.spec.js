// igMaskEditor: creating one, its size, the options it does not take at runtime or at all, and the
// methods of igTextEditor it does not have.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { MESSAGES } from './mask-editor.js';

await loadEditors();

describe('igMaskEditor creation', () => {
    it('shows its value without focus, and the mask with prompts with focus', async () => {
        const editor = createEditor('igMaskEditor', { inputMask: '00-00', value: '1234' });

        expect(editor.value()).toBe('12-34');
        expect(editor.text()).toBe('12-34');

        await editor.focus();

        expect(editor.text()).toBe('12-34');
    });

    it('puts emptyChar into its value for the required positions an initial value leaves empty', async () => {
        // L and 0 are required, C optional: "aa1" leaves the second 0 and the C empty.
        const editor = createEditor('igMaskEditor', { inputMask: 'LL00C', emptyChar: '*', value: 'aa1' });

        expect(editor.value()).toBe('aa1*');
        // Without focus an empty required position shows padChar (a space by default), an empty
        // optional one nothing.
        expect(editor.text()).toBe('aa1 ');

        await editor.focus();

        expect(editor.text()).toBe('aa1__');
    });

    it('ignores maxLength and listItems: the mask decides the length, and there is no list', async () => {
        const editor = createEditor('igMaskEditor', {
            value: 'CCC',
            inputName: 'firstName',
            maxLength: 1,
            listItems: [1, 2, 3],
        });

        expect(editor.value()).toBe('CCC');
        expect(editor.option('maxLength')).toBeNull();
        expect(editor.option('listItems')).toBeNull();
        expect(editor.container().find('.ui-igedit-dropdown, .ui-igedit-dropdown-button')).toHaveLength(0);
        expect(editor.hiddenInput().attr('name')).toBe('firstName');

        await editor.focus();
        await editor.type('abcd');

        expect(editor.text()).toBe('abcd______');
    });
});

describe('igMaskEditor size', () => {
    it('is 32 pixels high in the default theme, and as wide as width', () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC', width: 400 });

        expect(editor.container().css('width')).toBe('400px');
        expect(editor.container().css('height')).toBe('32px');
    });

    it('takes width and height at creation, on a div too', () => {
        const editor = createEditor('igMaskEditor', { buttonType: 'clear', width: 300, height: 70 }, { tag: 'div' });

        expect(editor.container().css('width')).toBe('300px');
        expect(editor.container().css('height')).toBe('70px');
    });

    it('changes its size when width and height change at runtime', () => {
        const editor = createEditor('igMaskEditor', { value: 'CCC', width: 400 });

        editor.option('width', 100);
        editor.option('height', 100);

        expect(editor.container().css('width')).toBe('100px');
        expect(editor.container().css('height')).toBe('100px');
    });
});

describe('igMaskEditor options that cannot change at runtime', () => {
    it.each([
        ['inputMask', 'NM234K\\AOIU\\CY0FC9\\A&:C\\A\\L\\a\\9C'],
        ['excludeKeys', 'asds'],
        ['includeKeys', 'abe'],
        ['unfilledCharsPrompt', '*'],
    ])('throws when %s is set at runtime, and keeps the one it has', (option, value) => {
        const editor = createEditor('igMaskEditor', { inputMask: 'CCC' }, { tag: 'div' });
        const before = editor.option(option);

        expect(() => editor.option(option, value)).toThrow(MESSAGES.runtimeOption(option));

        expect(editor.option(option)).toBe(before);
    });
});

describe('igMaskEditor methods of igTextEditor it does not have', () => {
    it.each([
        'dropDownContainer', 'showDropDown', 'hideDropDown', 'dropDownButton', 'dropDownVisible',
        'spinUpButton', 'spinDownButton', 'spinUp', 'spinDown',
        'findListItemIndex', 'selectedListIndex', 'getSelectedListItem',
    ])('throws for %s', (method) => {
        const editor = createEditor('igMaskEditor', { inputMask: '###' });

        expect(() => editor.call(method)).toThrow(MESSAGES.noSuchMethod);
    });
});
