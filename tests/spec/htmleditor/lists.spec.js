// igHtmlEditor lists and indentation: bulleted and numbered lists, indenting and outdenting, from the
// formatting toolbar's buttons and from executeAction, and the list buttons showing the list the
// caret is in.
import { describe, expect, it } from 'vitest';
import { clickExactly } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

/** The two ways to run a command: its button in the toolbar, or the executeAction method. */
const WAYS = {
    'its toolbar button': (editor, name) => clickExactly(editor.item(name)),
    'executeAction': (editor, name, $editor) => $editor.igHtmlEditor('executeAction', name),
};

/** An editor with one paragraph, "test", selected. */
function editorWithSelectedParagraph() {
    const $editor = createHtmlEditor();
    const editor = htmlEditor($editor);
    $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
    editor.select(editor.textNode('test'));
    return { $editor, editor };
}

/** The left edge of the text, in the content's coordinates. */
function textLeft(editor) {
    const range = editor.contentDocument().createRange();
    range.selectNodeContents(editor.textNode('test'));
    return range.getBoundingClientRect().left;
}

describe('igHtmlEditor lists', () => {
    // The tests that click a button do not check its state afterwards: with jQuery 1.9 a button that
    // toggles switches itself off again after the editor has selected it for the new format.
    // This browser puts the list into the paragraph.
    const LISTS = [{ command: 'InsertUnorderedList', list: 'ul' }, { command: 'InsertOrderedList', list: 'ol' }];

    it.each(LISTS)('makes the selected paragraph a $list with the $command button', async ({ command, list }) => {
        const { editor } = editorWithSelectedParagraph();

        await clickExactly(editor.item(command));

        expect(editor.html()).toBe(`<p><${list}><li>test</li></${list}></p>`);
    });

    it.each(LISTS)('makes the selected paragraph a $list with executeAction "$command", and selects its button', ({ command, list }) => {
        const { $editor, editor } = editorWithSelectedParagraph();
        expect(editor.isSelected(command)).toBe(false);

        $editor.igHtmlEditor('executeAction', command);

        expect(editor.html()).toBe(`<p><${list}><li>test</li></${list}></p>`);
        expect(editor.isSelected(command)).toBe(true);
    });

    // The editor's toolbar helper asks the content document's queryCommandState whether the selection is
    // in a list, and selects that list's button.
    it.each([
        { list: 'ol', command: 'insertorderedlist', button: 'InsertOrderedList', other: 'InsertUnorderedList' },
        { list: 'ul', command: 'insertunorderedlist', button: 'InsertUnorderedList', other: 'InsertOrderedList' },
    ])('selects the $button button when the caret goes into an item of a $list', async ({ list, command, button, other }) => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', `<${list}><li>first</li><li>second</li></${list}>`, 'html');

        await editor.clickIn(editor.body().querySelector('li'));

        expect(editor.contentDocument().queryCommandState(command)).toBe(true);
        expect(editor.isSelected(button)).toBe(true);
        expect(editor.isSelected(other)).toBe(false);
    });
});

describe('igHtmlEditor indentation', () => {
    // This browser indents a paragraph by putting it into a <blockquote> with a left margin of 40px.
    it.each(Object.keys(WAYS))('indents the selected paragraph by 40px through %s', async (way) => {
        const { $editor, editor } = editorWithSelectedParagraph();
        const left = textLeft(editor);

        await WAYS[way](editor, 'indent', $editor);

        expect(editor.html()).toBe('<blockquote style="margin: 0 0 0 40px; border: none; padding: 0px;"><p>test</p></blockquote>');
        expect(textLeft(editor)).toBe(left + 40);
    });

    it.each(Object.keys(WAYS))('outdents a paragraph indented with the toolbar button through %s', async (way) => {
        const { $editor, editor } = editorWithSelectedParagraph();
        const left = textLeft(editor);
        await clickExactly(editor.item('indent'));
        expect(textLeft(editor)).toBe(left + 40);

        await WAYS[way](editor, 'outdent', $editor);

        expect(editor.html()).toBe('<p>test</p>');
        expect(textLeft(editor)).toBe(left);
    });
});
