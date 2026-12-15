// igHtmlEditor colours: the colour and the highlight (background colour) of the selected text, from the
// formatting toolbar's colour split buttons and from executeAction.
import { describe, expect, it } from 'vitest';
import { clickExactly } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor, pickColor, textStyle } from './htmleditor.js';

await loadHtmlEditor();

const RED = 'rgb(255, 0, 0)';

/** An editor with one paragraph, "test", selected. */
function editorWithSelectedParagraph() {
    const $editor = createHtmlEditor();
    const editor = htmlEditor($editor);
    $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
    editor.select(editor.textNode('test'));
    return { $editor, editor };
}

describe('igHtmlEditor colours', () => {
    // The font colour button applies its colour, red until another one is picked.
    it('colours the selected text red with the font colour button', async () => {
        const { editor } = editorWithSelectedParagraph();
        expect(editor.colorButton('textColor').shownColor()).toBe(RED);

        await clickExactly(editor.colorButton('textColor').defaultButton());

        expect(editor.html()).toBe('<p><span style="color: red;">test</span></p>');
        expect(textStyle(editor.textNode('test')).color).toBe(RED);
    });

    it('colours the selected text with executeAction "forecolor"', () => {
        const { $editor, editor } = editorWithSelectedParagraph();

        $editor.igHtmlEditor('executeAction', 'forecolor', 'red');

        expect(editor.html()).toBe('<p><span style="color: red;">test</span></p>');
        expect(textStyle(editor.textNode('test')).color).toBe(RED);
    });

    it('highlights the selected text with executeAction "backcolor"', () => {
        const { $editor, editor } = editorWithSelectedParagraph();

        $editor.igHtmlEditor('executeAction', 'backcolor', 'red');

        expect(editor.html()).toBe('<p><span style="background-color: red;">test</span></p>');
        expect(textStyle(editor.textNode('test')).backgroundColor).toBe(RED);
    });

    it('highlights the selected text in the colour picked in the drop-down of the highlight button', async () => {
        const { editor } = editorWithSelectedParagraph();
        const button = editor.colorButton('backgroundTextColor');

        await pickColor(button, '#ff0000');

        expect(editor.html()).toBe(`<p><span style="background-color: ${RED};">test</span></p>`);
        expect(textStyle(editor.textNode('test')).backgroundColor).toBe(RED);
        expect(button.shownColor()).toBe(RED);
    });
});
