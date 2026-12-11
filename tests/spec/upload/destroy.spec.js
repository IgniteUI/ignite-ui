// igUpload destroy: the element gets its markup back, and nothing of the upload stays behind in
// the page: no file inputs, and no handlers on document.
import { describe, expect, it } from 'vitest';
import { fixture, hover, loadIgnite, waitForEvent } from '#harness';
import { browseButton, choose, createUpload, fakeServer, file, isDisabled } from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;

describe('igUpload destroy', () => {
    it('gives its element back its own markup and attributes', () => {
        const $upload = createUpload({ mode: 'multiple' });
        $upload.removeAttr('id');
        const $element = $('<div id="upload-markup" class="mine" title="Files"><span>Pick</span></div>').appendTo($upload.parent());
        $element.igUpload({ mode: 'single' });

        $element.igUpload('destroy');

        expect($element.html()).toBe('<span>Pick</span>');
        expect([$element.attr('class'), $element.attr('title')]).toEqual(['mine', 'Files']);
        expect($element.data('igUpload')).toBeUndefined();
        $element.remove();
    });

    it('takes away its file inputs', async () => {
        await fakeServer();
        const $upload = createUpload({ mode: 'multiple', autostartupload: true });
        const id = $upload.attr('id');
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file());
        await uploaded;

        $upload.igUpload('destroy');

        expect($('input[type=file]').filter((i, input) => !input.id || input.id.startsWith(id))).toHaveLength(0);
    });

    it('removes its handlers from document when it is destroyed before the mouse moves', () => {
        const before = handlers('mousemove');
        const $upload = createUpload({ mode: 'single' });

        $upload.igUpload('destroy');

        expect(handlers('mousemove')).toBe(before);
    });

    it('removes its handler from document once the mouse leaves the browse button', async () => {
        await fakeServer();
        const before = handlers('mousemove');
        const $upload = createUpload({ mode: 'single', autostartupload: true });
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file());
        await uploaded;
        expect(handlers('mousemove')).toBe(before + 1);
        const $elsewhere = $('<div style="width: 100px; height: 100px;">Elsewhere</div>').appendTo(fixture());

        await hover($elsewhere);

        expect(handlers('mousemove')).toBe(before);
    });

    // Known bug UPLOAD-MOUSEMOVE, #2391 (tests/README.md): when the browse button is enabled again
    // (here after a finished upload), it adds a mousemove handler to document, which only a mouse
    // move outside the button removes; destroy does not, and the handler keeps the destroyed upload.
    it('removes its handlers from document after an upload', async () => {
        await fakeServer();
        const before = handlers('mousemove');
        const $upload = createUpload({ mode: 'single', autostartupload: true });
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file());
        await uploaded;
        expect(isDisabled(browseButton($upload))).toBe(false);

        $upload.igUpload('destroy');

        expect(handlers('mousemove')).toBe(before);
    });
});
