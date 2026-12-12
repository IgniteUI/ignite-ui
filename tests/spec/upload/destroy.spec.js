// igUpload destroy: the element gets its markup back, and nothing of the upload stays behind in
// the page: no file inputs, and no handlers on document or on the element.
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { fixture, hover, loadIgnite, track, uniqueId, waitForEvent } from '#harness';
import { browseButton, choose, createUpload, fakeServer, file, isDisabled } from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;

/** Every handler jQuery holds on `target`, by type: the functions themselves, so that a test can tell whose they are. */
const handlersOf = (target) => Object.fromEntries(Object.entries($._data(target, 'events') ?? {})
    .map(([type, list]) => [type, list.map(({ handler }) => handler)]));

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

    // #2391: until it was fixed, the browse button, enabled again (here after a finished upload),
    // added a mousemove handler to document that only a mouse move outside the button removed, and
    // destroy removed it from the button instead, so the handler kept the destroyed upload.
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

    // #2391: until it was fixed, destroy also left the dragenter, dragover and dragleave handlers the
    // upload binds on document, and each change of mode bound another set. Only the upload's own go:
    // the page's stay, also those in a namespace named after the upload's id.
    it('leaves document with the handlers it had before, also after a change of mode', () => {
        const id = uniqueId('upload');
        const page = vi.fn();
        $(document).on(`mousemove dragenter.${id} dragover.${id} dragleave.${id}`, page);
        onTestFinished(() => $(document).off('mousemove dragenter dragover dragleave', page));
        const before = handlersOf(document);
        const $upload = createUpload({ mode: 'single' }, { id });
        $upload.igUpload('option', 'mode', 'multiple');
        expect(handlersOf(document)).not.toEqual(before);

        $upload.igUpload('destroy');

        expect(handlersOf(document)).toEqual(before);
    });

    // #2391: a browse button whose creation threw before it made its mousemove handler has none to
    // remove, and its destroy (which jQuery UI also runs when the element is removed) leaves the page's
    // handlers on document. A button whose id is not a valid selector (browse[1]) throws there for
    // real, but its destroy then throws on the id too, so the test makes _createFilePicker throw instead.
    it('leaves the page\'s handlers on document when a browse button whose creation threw is destroyed', () => {
        const page = vi.fn();
        $(document).on('mousemove', page);
        onTestFinished(() => $(document).off('mousemove', page));
        const $button = track($('<button></button>').attr('id', uniqueId('browse')).appendTo(fixture()), 'igBrowseButton');
        const before = handlersOf(document);
        const createFilePicker = $.ui.igBrowseButton.prototype._createFilePicker;
        $.ui.igBrowseButton.prototype._createFilePicker = () => {
            throw new Error('No file input');
        };
        try {
            expect(() => $button.igBrowseButton()).toThrow('No file input');
        } finally {
            $.ui.igBrowseButton.prototype._createFilePicker = createFilePicker;
        }

        $button.igBrowseButton('destroy');

        expect(handlersOf(document)).toEqual(before);
    });

    // #2458: until it was fixed, an upload created on a <div> left the drop handler it binds on the div
    // (its container), which kept the destroyed upload, and each change of mode bound one more.
    it('leaves its div with the handlers the div had before, also after a change of mode', () => {
        const $div = track($('<div></div>').attr('id', uniqueId('upload')).appendTo(fixture()), 'igUpload');
        const page = vi.fn();
        $div.on('drop', page);
        const before = handlersOf($div[0]);
        $div.igUpload({ mode: 'single' });
        $div.igUpload('option', 'mode', 'multiple');
        expect(handlersOf($div[0])).not.toEqual(before);

        $div.igUpload('destroy');

        expect(handlersOf($div[0])).toEqual(before);
    });
});
