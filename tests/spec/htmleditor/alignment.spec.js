// igHtmlEditor paragraph alignment: left, center, right and justified, from the formatting toolbar's
// buttons and from executeAction, and the buttons showing the alignment of the paragraph the caret is in.
import { describe, expect, it } from 'vitest';
import { clickExactly } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

const ALIGN_BUTTONS = ['justifyleft', 'justifycenter', 'justifyright', 'justifyfull'];

/**
 * Each command, the paragraph it starts from and the alignment it gives it. justifyleft starts from a
 * centred paragraph: a paragraph without alignment is aligned left already (see the next test).
 */
const COMMANDS = [
    { command: 'justifyright', from: '<p>test</p>', align: 'right' },
    { command: 'justifyleft', from: '<p style="text-align: center;">test</p>', align: 'left' },
    { command: 'justifycenter', from: '<p>test</p>', align: 'center' },
    { command: 'justifyfull', from: '<p>test</p>', align: 'justify' },
];

/** An editor with the content `html` and the text "test" in it selected. */
function editorWithSelection(html) {
    const $editor = createHtmlEditor();
    const editor = htmlEditor($editor);
    $editor.igHtmlEditor('setContent', html, 'html');
    editor.select(editor.textNode('test'));
    return { $editor, editor };
}

/** The alignment buttons shown as selected. */
function selectedAlignButtons(editor) {
    return ALIGN_BUTTONS.filter((name) => editor.isSelected(name));
}

describe('igHtmlEditor alignment', () => {
    it.each(COMMANDS)('aligns the paragraph of the selected text with the $command button', async ({ command, from, align }) => {
        const { editor } = editorWithSelection(from);
        const paragraph = editor.body().firstChild;

        await clickExactly(editor.item(command));

        expect(editor.html()).toBe(`<p style="text-align: ${align};">test</p>`);
        expect(editor.contentWindow().getComputedStyle(paragraph).textAlign).toBe(align);
        expect(selectedAlignButtons(editor)).toEqual([command]);
    });

    it('selects only the align button clicked last', async () => {
        const { editor } = editorWithSelection('<p>test</p>');

        await clickExactly(editor.item('justifycenter'));
        expect(selectedAlignButtons(editor)).toEqual(['justifycenter']);
        await clickExactly(editor.item('justifyright'));

        expect(editor.html()).toBe('<p style="text-align: right;">test</p>');
        expect(selectedAlignButtons(editor)).toEqual(['justifyright']);
    });

    it.each(COMMANDS)('aligns the paragraph of the selected text with executeAction "$command", and selects its button', ({ command, from, align }) => {
        const { $editor, editor } = editorWithSelection(from);
        const paragraph = editor.body().firstChild;

        $editor.igHtmlEditor('executeAction', command);

        expect(editor.html()).toBe(`<p style="text-align: ${align};">test</p>`);
        expect(editor.contentWindow().getComputedStyle(paragraph).textAlign).toBe(align);
        expect(selectedAlignButtons(editor)).toEqual([command]);
    });

    // This browser's default alignment, "start", is left for left-to-right text.
    it('keeps a paragraph without alignment as it is with the justifyleft button', async () => {
        const { editor } = editorWithSelection('<p>test</p>');
        const paragraph = editor.body().firstChild;

        await clickExactly(editor.item('justifyleft'));

        expect(editor.html()).toBe('<p>test</p>');
        expect(editor.contentWindow().getComputedStyle(paragraph).textAlign).toBe('start');
        expect(selectedAlignButtons(editor)).toEqual(['justifyleft']);
    });

    it('keeps a paragraph without alignment as it is with executeAction "justifyleft", and selects its button', () => {
        const { $editor, editor } = editorWithSelection('<p>test</p>');
        const paragraph = editor.body().firstChild;

        $editor.igHtmlEditor('executeAction', 'justifyleft');

        expect(editor.html()).toBe('<p>test</p>');
        expect(editor.contentWindow().getComputedStyle(paragraph).textAlign).toBe('start');
        expect(selectedAlignButtons(editor)).toEqual(['justifyleft']);
    });

    // The editor's toolbar helper asks the content document's queryCommandState which alignment the
    // selection has, and selects that button.
    it.each([
        ['left', 'justifyleft'],
        ['right', 'justifyright'],
        ['center', 'justifycenter'],
        ['justify', 'justifyfull'],
    ])('selects the button of the alignment of a paragraph aligned %s when the caret goes into it', async (align, command) => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', `<p align="${align}">test</p>`, 'html');

        await editor.clickIn(editor.body().firstChild);

        expect(editor.contentDocument().queryCommandState(command)).toBe(true);
        expect(selectedAlignButtons(editor)).toEqual([command]);
    });
});
