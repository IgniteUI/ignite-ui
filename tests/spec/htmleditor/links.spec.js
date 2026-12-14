// igHtmlEditor links: the link dialog of the insert object toolbar's link button inserts a link where
// the caret is, or closes without a change.
import { describe, expect, it } from 'vitest';
import { clickExactly, type } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

const URL = 'https://example.com/';

/** An editor with one paragraph, "test", and no selection: the caret goes before the text. */
function editorWithParagraph() {
    const $editor = createHtmlEditor();
    $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
    return htmlEditor($editor);
}

/** Clicks the link button and resolves once the link dialog shows. */
async function openLinkDialog(editor) {
    await clickExactly(editor.item('link'));
    await expect.poll(() => editor.linkDialog.shown()).toBe(true);
}

describe('igHtmlEditor links', () => {
    it('inserts a link to the URL typed into the link dialog, with the URL as its text, when Apply is clicked', async () => {
        const editor = editorWithParagraph();
        await openLinkDialog(editor);
        expect(editor.linkDialog.href().val()).toBe('');

        await type(editor.linkDialog.href(), URL);
        await clickExactly(editor.linkDialog.apply());

        // "New Window", the first choice of "Open In", is the default target.
        expect(editor.html()).toBe(`<p><a href="${URL}" target="_blank">${URL}</a>test</p>`);
        await expect.poll(() => editor.linkDialog.hidden()).toBe(true);
    });

    it('closes the link dialog without a change when Cancel is clicked', async () => {
        const editor = editorWithParagraph();
        await openLinkDialog(editor);
        await type(editor.linkDialog.href(), URL);
        await clickExactly(editor.linkDialog.apply());
        await expect.poll(() => editor.linkDialog.hidden()).toBe(true);
        const html = editor.html();
        await openLinkDialog(editor);

        await type(editor.linkDialog.href(), 'https://example.org/');
        await clickExactly(editor.linkDialog.cancel());

        await expect.poll(() => editor.linkDialog.hidden()).toBe(true);
        expect(editor.html()).toBe(html);
    });
});
