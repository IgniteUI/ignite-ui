// igTextEditor: what it renders for its text modes, sizes, buttons and list items, and the setups
// it refuses.
import { describe, expect, it } from 'vitest';
import { fixture, track } from '#harness';
import { createEditor, editorOf, loadEditors } from '../editors.js';
import { itemTexts } from './text-editor.js';

const $ = await loadEditors();
const locale = () => $.ig.Editor.locale;

/** A new `<tag>` in the fixture, without an editor (the fixture removes it after the test). */
function element(tag) {
    return $(`<${tag}></${tag}>`).appendTo(fixture());
}

describe('igTextEditor rendering', () => {
    it('renders a textarea, with a hidden textarea for the value, with textMode "multiline"', () => {
        const editor = createEditor('igTextEditor', { textMode: 'multiline', value: 'two\nlines' }, { tag: 'span' });

        expect(editor.field().is('textarea')).toBe(true);
        expect(editor.field().hasClass('ui-igedit-textarea')).toBe(true);
        expect(editor.hiddenInput().is('textarea')).toBe(true);
        expect(editor.hiddenInput().is(':visible')).toBe(false);
        expect(editor.hiddenInput().val()).toBe('two\nlines');
    });

    it.each(['input', 'div'])('renders a password field with textMode "password" (on <%s>)', (tag) => {
        const editor = createEditor('igTextEditor', { textMode: 'password', value: 'secret' }, { tag });

        expect(editor.field().attr('type')).toBe('password');
        expect(editor.text()).toBe('secret');
    });

    it('is 200 by 32 pixels by default, the size its style sheet gives it', () => {
        const editor = createEditor('igTextEditor', { buttonType: 'clear' });

        expect(editor.container().outerWidth()).toBe(200);
        expect(editor.container().outerHeight()).toBe(32);
    });

    it.each([
        [200, 20],
        [300, 70],
    ])('takes its size from width %i and height %i, and a new size from the options later', (width, height) => {
        const editor = createEditor('igTextEditor', { width, height, buttonType: 'clear', value: 'sized' });

        expect(editor.container().outerWidth()).toBe(width);
        expect(editor.container().outerHeight()).toBe(height);

        editor.option('width', 100);
        editor.option('height', 100);

        expect(editor.container().outerWidth()).toBe(100);
        expect(editor.container().outerHeight()).toBe(100);
    });

    it('leaves out the list items it cannot show: undefined, null and empty ones', () => {
        const editor = createEditor('igTextEditor', {
            listItems: [undefined, 'item1', 'item2', null, '', 'item3'],
            buttonType: 'dropdown',
        });

        expect(editor.option('listItems')).toEqual(['item1', 'item2', 'item3']);
        expect(itemTexts(editor)).toEqual(['item1', 'item2', 'item3']);
    });

    // #481: listItems could not be set at runtime when there were none at first.
    it('builds its drop-down list and button when listItems are set later', async () => {
        const editor = createEditor('igTextEditor');
        expect(editor.option('listItems')).toBeNull();
        expect(editor.dropDown()).toBeNull();
        expect(editor.container().find('.ui-igedit-dropdown-button')).toHaveLength(0);

        editor.option('listItems', ['item 1', 'item 2', 'item 3']);

        expect(editor.option('listItems')).toEqual(['item 1', 'item 2', 'item 3']);
        await editor.openDropDown();
        expect(itemTexts(editor)).toEqual(['item 1', 'item 2', 'item 3']);
    });

    it('shows its placeHolder in the empty field, also when it is set later', () => {
        const editor = createEditor('igTextEditor', { placeHolder: 'enter a value' });
        expect(editor.field().attr('placeholder')).toBe('enter a value');
        expect(editor.field().hasClass('ui-igedit-placeholder')).toBe(true);

        editor.option('placeHolder', 'Test set options');

        expect(editor.field().attr('placeholder')).toBe('Test set options');
    });

    it('has no placeholder without placeHolder', () => {
        const editor = createEditor('igTextEditor', { value: 'MaxLength' });

        expect(editor.field().attr('placeholder')).toBeUndefined();
    });

    it('names its parts after a time stamp when its element has no id', () => {
        const $input = track($('<input />').appendTo(fixture()), 'igTextEditor');
        $input.igTextEditor({ listItems: ['a', 'b'] });
        const editor = editorOf($input, 'igTextEditor');

        const [, stamp] = editor.field().attr('id').match(/^(\d+)EditingInput$/);
        expect(editor.dropDown().attr('id')).toBe(`${stamp}_list`);
        expect(editor.dropDownButton().attr('id')).toBe(`${stamp}_dropDownButton`);
    });
});

describe('igTextEditor setups it refuses', () => {
    it('refuses a buttonType it does not know', () => {
        expect(() => element('input').igTextEditor({ buttonType: 'dropdownbutton' })).toThrow(locale().btnValueNotSupported);
    });

    it('refuses an element it cannot edit in', () => {
        expect(() => element('img').igTextEditor()).toThrow(locale().targetNotSupported);
    });

    it.each([
        ['spin', null],
        ['dropdown', null],
        ['spin', []],
        ['dropdown', []],
    ])('refuses buttonType "%s" with listItems %j', (buttonType, listItems) => {
        expect(() => element('input').igTextEditor({ buttonType, listItems })).toThrow(locale().noListItemsNoButton);
    });
});
