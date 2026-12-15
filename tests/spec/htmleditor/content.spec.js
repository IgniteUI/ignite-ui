// igHtmlEditor's content: the initial content, getContent and setContent as HTML and as text, isDirty,
// insertAtCaret, and what the keyboard does in the content.
import { describe, expect, it } from 'vitest';
import { press, recordEvents } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

describe('igHtmlEditor content', () => {
    it('takes the markup in its element as its content, and sets and gets content as HTML and as text', () => {
        const content = '<p>Some text</p><ul><li>list 1</li><li>list 2</li></ul><div>Something in a div</div>';
        const $editor = createHtmlEditor({}, { html: content });
        const editor = htmlEditor($editor);
        expect($editor.igHtmlEditor('getContent', 'html')).toBe(content);
        expect(editor.body().innerHTML).toBe(content);

        const newContent = '<div><span>text 1</span><span>text 2</span><table><tbody><tr><td>Cell 1</td><td>Cell 2</td></tr></tbody></table></div>';
        $editor.igHtmlEditor('setContent', newContent, 'html');
        expect($editor.igHtmlEditor('getContent', 'html')).toBe(newContent);
        expect(editor.body().querySelectorAll('td')).toHaveLength(2);
        expect($editor.igHtmlEditor('isDirty')).toBe(false);

        $editor.igHtmlEditor('setContent', 'Some new <b>text</b> content', 'text');
        expect($editor.igHtmlEditor('getContent', 'text')).toBe('Some new <b>text</b> content');
        expect(editor.body().children).toHaveLength(0);
    });

    it('becomes dirty when the content is clicked', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        expect($editor.igHtmlEditor('isDirty')).toBe(false);

        await editor.clickIn(editor.body().firstChild);

        expect($editor.igHtmlEditor('isDirty')).toBe(true);
        expect(editor.contentDocument().activeElement).toBe(editor.body());
    });

    it('inserts an element, a jQuery object or HTML at the start of the selection with insertAtCaret, and ignores anything else', () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', '<div>Some text.</div>', 'html');
        editor.select(editor.body().firstChild);

        $editor.igHtmlEditor('insertAtCaret', $('<div/>', { id: 'divElement', text: 'Add new text!' }));
        $editor.igHtmlEditor('insertAtCaret', 4);

        expect($editor.igHtmlEditor('getContent', 'text')).toBe('Add new text!Some text.');
        expect(editor.html()).toBe('<div><div id="divElement">Add new text!</div>Some text.</div>');

        const element = document.createElement('b');
        element.textContent = 'Bold ';
        $editor.igHtmlEditor('insertAtCaret', element);
        $editor.igHtmlEditor('insertAtCaret', '<i>Italic </i>');

        expect(editor.html()).toBe('<div><i>Italic </i><b>Bold </b><div id="divElement">Add new text!</div>Some text.</div>');
    });
});

describe('igHtmlEditor keyboard', () => {
    // Bug 182044: the browser would remove the paragraph and leave the content without one.
    it('keeps the empty paragraph when Backspace or Delete is pressed in an empty editor', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        expect(editor.html()).toBe('<p><br></p>');
        await editor.clickIn(editor.body().firstChild);

        await press('{Backspace}');
        expect(editor.html()).toBe('<p><br></p>');
        await press('{Delete}');
        expect(editor.html()).toBe('<p><br></p>');
    });

    it('fires undo for Ctrl+Z and redo for Ctrl+Y pressed in the content', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const fired = recordEvents($editor, ['ightmleditorundo', 'ightmleditorredo']);
        await editor.clickIn(editor.body().firstChild);

        await press('{Control>}z{/Control}');
        await press('{Control>}y{/Control}');

        expect(fired.map((event) => event.type)).toEqual(['ightmleditorundo', 'ightmleditorredo']);
        expect(fired[0].ui.owner).toBe($editor.igHtmlEditor('instance'));
    });
});
