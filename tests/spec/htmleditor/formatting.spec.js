// igHtmlEditor text formatting: bold, italic, underline and strikethrough on the selected text or at
// the caret, from the text toolbar's buttons and from executeAction.
import { describe, expect, it } from 'vitest';
import { clickExactly, press } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor, textStyle } from './htmleditor.js';

await loadHtmlEditor();

/** What each command makes of a selected text in this browser, and how the text then looks. */
const FORMATS = {
    Bold: { style: 'font-weight: bold;', looks: { fontWeight: '700' } },
    Italic: { style: 'font-style: italic;', looks: { fontStyle: 'italic' } },
    Underline: { style: 'text-decoration-line: underline;', looks: { decorations: ['underline'] } },
    Strikethrough: { style: 'text-decoration-line: line-through;', looks: { decorations: ['line-through'] } },
};

/** An editor with the content `html` and the text `text` in it selected. */
function editorWithSelection(html, text) {
    const $editor = createHtmlEditor();
    const editor = htmlEditor($editor);
    $editor.igHtmlEditor('setContent', html, 'html');
    editor.select(editor.textNode(text));
    return { $editor, editor };
}

describe('igHtmlEditor text formatting', () => {
    it.each(Object.keys(FORMATS))('formats the selected text %s with its toolbar button', async (format) => {
        const { editor } = editorWithSelection('<p>test</p>', 'test');
        expect(editor.isSelected(format)).toBe(false);

        await clickExactly(editor.item(format));

        expect(editor.html()).toBe(`<p><span style="${FORMATS[format].style}">test</span></p>`);
        expect(textStyle(editor.textNode('test'))).toMatchObject(FORMATS[format].looks);
        expect(editor.isSelected(format)).toBe(true);
    });

    it('makes bold text normal again with a second click on the Bold button, and deselects the button', async () => {
        const { editor } = editorWithSelection('<p>test</p>', 'test');
        await clickExactly(editor.item('Bold'));
        expect(editor.isSelected('Bold')).toBe(true);

        await clickExactly(editor.item('Bold'));

        expect(textStyle(editor.textNode('test')).fontWeight).toBe('400');
        expect(editor.isSelected('Bold')).toBe(false);
    });

    it.each(Object.keys(FORMATS))('formats the selected text %s with executeAction, and its toolbar button shows it', (format) => {
        const { $editor, editor } = editorWithSelection('<p>test</p>', 'test');
        expect(editor.isSelected(format)).toBe(false);

        $editor.igHtmlEditor('executeAction', format);

        expect(editor.html()).toBe(`<p><span style="${FORMATS[format].style}">test</span></p>`);
        expect(textStyle(editor.textNode('test'))).toMatchObject(FORMATS[format].looks);
        // The editor reads the selection again after the command and selects the buttons of its formats.
        expect(editor.isSelected(format)).toBe(true);
    });

    it('makes the selected text bold, italic, underlined and struck through with the four buttons', async () => {
        const { editor } = editorWithSelection('<p>test</p>', 'test');

        for (const format of Object.keys(FORMATS)) {
            await clickExactly(editor.item(format));
        }

        expect(textStyle(editor.textNode('test'))).toMatchObject({
            fontWeight: '700', fontStyle: 'italic', decorations: ['line-through', 'underline'],
        });
        expect(Object.keys(FORMATS).filter((format) => editor.isSelected(format))).toEqual(Object.keys(FORMATS));
    });

    it('makes only the selected paragraph bold with executeAction, among other blocks', () => {
        const others = '<ul><li>list 1</li><li>list 2</li></ul><div>Something in a div</div>';
        const { $editor, editor } = editorWithSelection(`<p><br></p><p>Some text</p>${others}`, 'Some text');

        $editor.igHtmlEditor('executeAction', 'Bold');

        expect(editor.html()).toBe(`<p><br></p><p><span style="font-weight: bold;">Some text</span></p>${others}`);
        expect(textStyle(editor.textNode('list 1')).fontWeight).toBe('400');
    });

    it('keeps the caret a caret with executeAction, and underlines the text typed there', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        await editor.clickIn(editor.body().firstChild);
        expect($editor.igHtmlEditor('selection').type).toBe('Caret');

        $editor.igHtmlEditor('executeAction', 'Underline');

        expect($editor.igHtmlEditor('selection').type).toBe('Caret');
        await press('abc');
        expect(editor.html()).toBe('<p><span style="text-decoration-line: underline;">abc</span></p>');
        expect(textStyle(editor.textNode('abc')).decorations).toEqual(['underline']);
    });
});
