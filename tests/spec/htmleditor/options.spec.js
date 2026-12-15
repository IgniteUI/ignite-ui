// igHtmlEditor options: width and height, value, the show options of the toolbars and toolbarSettings,
// set at creation and at runtime.
import { describe, expect, it } from 'vitest';
import { press } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor, textStyle } from './htmleditor.js';

await loadHtmlEditor();

describe('igHtmlEditor options', () => {
    it('is 725px wide by default', () => {
        const $editor = createHtmlEditor();

        expect($editor.igHtmlEditor('option', 'width')).toBe(725);
        expect($editor.width()).toBe(725);
    });

    it('takes the width set at runtime', () => {
        const $editor = createHtmlEditor();

        $editor.igHtmlEditor('option', 'width', 500);
        expect($editor.igHtmlEditor('option', 'width')).toBe(500);
        expect($editor.width()).toBe(500);

        $editor.igHtmlEditor('option', 'width', 725);
        expect($editor.igHtmlEditor('option', 'width')).toBe(725);
        expect($editor.width()).toBe(725);
    });

    // toolbarSettings name a toolbar and set its options, or the props of its items: isBold sets the
    // Bold button's and formats the content bold from the start.
    it('applies toolbarSettings and the show options at creation, and value, size, show options and toolbarSettings set at runtime', async () => {
        const $editor = createHtmlEditor({
            showCopyPasteToolbar: false,
            toolbarSettings: [{ name: 'textToolbar', isExpanded: false, isBold: true }],
        });
        const editor = htmlEditor($editor);
        expect($editor.igHtmlEditor('option', 'toolbarSettings')).toHaveLength(1);
        expect(editor.toolbar('textToolbar').igToolbar('option', 'isExpanded')).toBe(false);
        expect(editor.toolbar('copyPasteToolbar').is(':visible')).toBe(false);
        expect(editor.toolbar('textToolbar').igToolbar('option', 'items')[0].getProperties().isBold.value).toBe(true);
        expect(editor.isSelected('Bold')).toBe(true);
        await editor.clickIn(editor.body().firstChild);
        await press('abc');
        expect(textStyle(editor.textNode('abc')).fontWeight).toBe('700');

        $editor.igHtmlEditor('option', 'value', 'Set and modify toolbar settings');
        $editor.igHtmlEditor('option', 'height', 400);
        $editor.igHtmlEditor('option', 'width', 700);
        $editor.igHtmlEditor('option', 'showFormattingToolbar', true);
        $editor.igHtmlEditor('option', 'showCopyPasteToolbar', false);
        $editor.igHtmlEditor('option', 'toolbarSettings', [{ name: 'textToolbar', isExpanded: true }, { name: 'copyPasteToolbar', isExpanded: false }]);
        // A value of undefined is ignored.
        $editor.igHtmlEditor('option', 'value', undefined);

        expect($editor.igHtmlEditor('option', 'value')).toBe('Set and modify toolbar settings');
        expect($editor.igHtmlEditor('getContent', 'text')).toBe('Set and modify toolbar settings');
        expect($editor.igHtmlEditor('option', 'height')).toBe(400);
        expect($editor.igHtmlEditor('option', 'width')).toBe(700);
        expect([$editor.width(), $editor.height()]).toEqual([700, 400]);
        expect($editor.igHtmlEditor('option', 'showFormattingToolbar')).toBe(true);
        expect(editor.toolbar('formattingToolbar').is(':visible')).toBe(true);
        expect($editor.igHtmlEditor('option', 'showCopyPasteToolbar')).toBe(false);
        expect(editor.toolbar('copyPasteToolbar').is(':visible')).toBe(false);
        expect($editor.igHtmlEditor('option', 'toolbarSettings')).toHaveLength(2);
        expect(editor.toolbar('textToolbar').igToolbar('option', 'isExpanded')).toBe(true);
    });
});
