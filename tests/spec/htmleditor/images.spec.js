// igHtmlEditor images: the image dialog of the insert object toolbar's picture button inserts an image
// where the caret is, or closes without a change.
import { describe, expect, it } from 'vitest';
import { clickExactly, type } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

await loadHtmlEditor();

// Images of the product's theme, served by the test server.
const IMAGE = '/src/css/themes/infragistics/images/icon_sprite.png';
const OTHER_IMAGE = '/src/css/themes/infragistics/images/ui-anim_basic_16x16.gif';

/** An editor with one paragraph, "test", and no selection: the caret goes before the text. */
function editorWithParagraph() {
    const $editor = createHtmlEditor();
    $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
    return htmlEditor($editor);
}

/** Clicks the picture button and resolves once the image dialog shows. */
async function openImageDialog(editor) {
    await clickExactly(editor.item('image'));
    await expect.poll(() => editor.imageDialog.shown()).toBe(true);
}

/** The images of the content, as their URL and alternative text. */
function images(editor) {
    return [...editor.body().querySelectorAll('img')].map((img) => ({ src: img.getAttribute('src'), alt: img.getAttribute('alt') }));
}

describe('igHtmlEditor images', () => {
    it('inserts an image with the URL and the text typed into the image dialog, and Cancel then changes nothing', async () => {
        const editor = editorWithParagraph();
        await openImageDialog(editor);

        await type(editor.imageDialog.src(), IMAGE);
        await type(editor.imageDialog.alt(), 'image test');
        await clickExactly(editor.imageDialog.apply());

        expect(editor.html()).toBe(`<p><img src="${IMAGE}" alt="image test">test</p>`);
        await expect.poll(() => editor.imageDialog.hidden()).toBe(true);

        await openImageDialog(editor);
        await type(editor.imageDialog.src(), OTHER_IMAGE);
        await type(editor.imageDialog.alt(), 'other image');
        await clickExactly(editor.imageDialog.cancel());

        await expect.poll(() => editor.imageDialog.hidden()).toBe(true);
        expect(images(editor)).toEqual([{ src: IMAGE, alt: 'image test' }]);
    });

    it('inserts an image with only the URL typed into the image dialog', async () => {
        const editor = editorWithParagraph();
        await openImageDialog(editor);

        await type(editor.imageDialog.src(), IMAGE);
        await clickExactly(editor.imageDialog.apply());

        expect(images(editor)).toEqual([{ src: IMAGE, alt: '' }]);
        await expect.poll(() => editor.imageDialog.hidden()).toBe(true);
    });
});
