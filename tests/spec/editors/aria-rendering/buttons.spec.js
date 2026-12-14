// igEditors: their buttons for assistive technology. Each has the role "button", a title from the locale
// strings and an id made from the id of the editor's element; the locale option set at runtime changes
// the titles.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';
import { createOldEditor, locale } from './aria-rendering.js';

await loadEditors();

describe('igEditors ARIA buttons', () => {
    it.each([
        // the button, how the page object finds it, its id, the locale string of its title
        ['drop-down', (editor) => editor.dropDownButton(), '#igTextEditor_dropDownButton', 'buttonTitle'],
        ['clear', (editor) => editor.clearButton(), '#igTextEditor_clearButton', 'clearTitle'],
        ['spin up', (editor) => editor.spinUpButton(), '#igTextEditor_spinUpButton', 'spinUpperTitle'],
        ['spin down', (editor) => editor.spinDownButton(), '#igTextEditor_spinDownButton', 'spinLowerTitle'],
    ])('gives the %s button of a text editor the role "button", the title from the locale strings and an id after its element', (_, button, id, title) => {
        const editor = createOldEditor('igTextEditor');

        expect(button(editor).attr('role')).toBe('button');
        expect(button(editor).attr('title')).toBe(locale()[title]);
        expect(button(editor).attr('id')).toBe(id);
    });

    it('titles the buttons of a date picker with the strings of the locale option set at runtime', () => {
        const editor = createEditor('igDatePicker', {
            buttonType: 'dropdown,spin,clear',
            placeHolder: 'Select Date',
            width: 400,
        }, { tag: 'div', id: 'igDatePickerId' });
        expect(editor.dropDownButton().attr('title')).toBe(locale().datePickerButtonTitle);
        expect(editor.spinUpButton().attr('title')).toBe(locale().spinUpperTitle);
        expect(editor.spinDownButton().attr('title')).toBe(locale().spinLowerTitle);

        editor.option('locale', {
            datePickerButtonTitle: 'New DD Title',
            spinUpperTitle: 'New SU Title',
            spinLowerTitle: 'New SL Title',
        });

        expect(editor.dropDownButton().attr('id')).toBe('igDatePickerId_calendarButton');
        expect(editor.dropDownButton().attr('title')).toBe('New DD Title');
        expect(editor.spinUpButton().attr('id')).toBe('igDatePickerId_spinUpButton');
        expect(editor.spinUpButton().attr('title')).toBe('New SU Title');
        expect(editor.spinDownButton().attr('id')).toBe('igDatePickerId_spinDownButton');
        expect(editor.spinDownButton().attr('title')).toBe('New SL Title');
        // A string the option leaves out stays that of the language.
        expect(editor.clearButton().attr('title')).toBe(locale().clearTitle);
    });
});
