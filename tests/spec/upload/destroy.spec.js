// igUpload destroy: the element gets its markup back, and nothing of the upload stays behind in
// the page: no file inputs, and no handlers on document or on the element.
import { describe, expect, it, onTestFinished, vi } from 'vitest';
import { click, fixture, hover, loadIgnite, recordEvents, track, uniqueId, waitForEvent } from '#harness';
import {
    PROGRESS_URL, UPLOAD_URL, browseButton, choose, createUpload, fakeServer, file, initBrowseButton, isDisabled, startUploadButton,
} from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;

/** Every handler jQuery holds on `target`, by type: the functions themselves, so that a test can tell whose they are. */
const handlersOf = (target) => Object.fromEntries(Object.entries($._data(target, 'events') ?? {})
    .map(([type, list]) => [type, list.map(({ handler }) => handler)]));

/** Every handler jQuery holds on document, by type. */
const documentHandlers = () => handlersOf(document);

/** Chooses `files` (one file by default) and waits until the first of them has uploaded. */
async function upload($upload, ...files) {
    const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
    await choose($upload, ...(files.length ? files : [file()]));
    await uploaded;
}

/**
 * Drops `files` on the upload. Playwright cannot drag files from the desktop into the page, so this
 * dispatches the `drop` event the browser would, with the files in its DataTransfer.
 */
function drop($upload, ...files) {
    const dataTransfer = new DataTransfer();
    files.forEach((dropped) => dataTransfer.items.add(dropped));
    $upload[0].dispatchEvent(new DragEvent('drop', { bubbles: true, cancelable: true, dataTransfer }));
}

/** The file input of a browse button, which igBrowseButton moves under the pointer while it is over the button. */
const filePicker = ($button) => $(`#${$button.attr('id')}_fp`);

/** The centre of an element, in the coordinates of the viewport. */
function centre($element) {
    const { left, top, width, height } = $element[0].getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
}

/**
 * Moves the pointer to the centre of `$button`, a browse button of `$upload`. Aimed at the upload's
 * element: the button puts its file input under the pointer, which Playwright would take for
 * something in the way if it were aimed at the button.
 */
function pointAt($upload, $button) {
    const { left, top } = $upload[0].getBoundingClientRect();
    const { x, y } = centre($button);
    return hover($upload, { position: { x: x - left, y: y - top } });
}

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

    // #2391: until it was fixed, destroy left on document the mousemove handler of each browse button
    // that had one (the pointer on the button, or the button enabled again) and, always, the
    // dragenter, dragover and dragleave handlers of the upload; a change of mode bound those again.
    it.each([
        ['right after it is created', {}, async () => {}],
        ['with the pointer on its button', {}, ($upload) => pointAt($upload, initBrowseButton($upload))],
        ['after it was disabled and enabled again', {}, ($upload) => {
            $upload.igUpload('option', 'disabled', true);
            $upload.igUpload('option', 'disabled', false);
        }],
        ['after its mode changed with the pointer on its button', {}, async ($upload) => {
            await pointAt($upload, initBrowseButton($upload));
            $upload.igUpload('option', 'mode', 'multiple');
        }],
        ['while a file uploads', { autostartupload: true }, async ($upload) => {
            const server = await fakeServer({ hold: true });
            await choose($upload, file());
            await expect.poll(() => server.posts.length).toBe(1);
        }],
        ['after a file uploaded with the Upload button', {}, async ($upload) => {
            await fakeServer();
            await choose($upload, file());
            const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
            await click(startUploadButton($upload));
            await uploaded;
        }],
        ['after a dropped file uploaded', { autostartupload: true }, async ($upload) => {
            await fakeServer();
            const uploaded = waitForEvent($upload, 'iguploadfileuploaded');
            drop($upload, file());
            await uploaded;
        }],
        ['in multiple mode, after a file uploaded, the pointer on the browse button', { mode: 'multiple', autostartupload: true }, async ($upload) => {
            await fakeServer();
            await upload($upload);
            await pointAt($upload, browseButton($upload));
        }],
        ['in multiple mode, while files upload, the pointer on the browse button', { mode: 'multiple', autostartupload: true }, async ($upload) => {
            const server = await fakeServer({ hold: true });
            await choose($upload, file('first.xml'));
            await choose($upload, file('second.xml'));
            await pointAt($upload, browseButton($upload));
            await expect.poll(() => server.posts.length).toBe(1);
        }],
    ])('leaves document with the handlers it had before: %s', async (state, options, act) => {
        const before = documentHandlers();
        const $upload = createUpload({ mode: 'single', ...options });
        await act($upload);
        expect(documentHandlers()).not.toEqual(before);

        $upload.igUpload('destroy');

        expect(documentHandlers()).toEqual(before);
    });

    // #2391: destroy removes the handlers of the upload it destroys, and no other upload's or the
    // page's, even one the page bound in a namespace named after the upload.
    it('leaves the handlers of another upload and of the page on document, and the other upload still works', async () => {
        await fakeServer();
        const id = uniqueId('upload');
        const page = { mousemove: vi.fn(), dragover: vi.fn() };
        $(document).on('mousemove', page.mousemove).on(`dragover.${id}`, page.dragover);
        onTestFinished(() => $(document).off('mousemove', page.mousemove).off('dragover', page.dragover));
        const $other = createUpload({ mode: 'single', autostartupload: true });
        await upload($other);
        const $otherButton = browseButton($other);
        // The pointer on the other upload's browse button puts its file input under the pointer.
        await pointAt($other, $otherButton);
        expect(document.elementFromPoint(centre($otherButton).x, centre($otherButton).y)).toBe(filePicker($otherButton)[0]);
        const kept = documentHandlers();
        const $upload = createUpload({ mode: 'single', autostartupload: true }, { id });
        await upload($upload);
        expect(handlers('mousemove')).toBe(kept.mousemove.length + 1);

        $upload.igUpload('destroy');

        expect(documentHandlers()).toEqual(kept);
        // The other upload's mousemove handler still takes its file input from under the pointer
        // when the pointer leaves its browse button, so that the input does not cover the page.
        const $elsewhere = $('<div style="width: 100px; height: 100px;">Elsewhere</div>').appendTo(fixture());
        await hover($elsewhere);
        expect(page.mousemove).toHaveBeenCalled();
        expect(document.elementFromPoint(centre($otherButton).x, centre($otherButton).y)).not.toBe(filePicker($otherButton)[0]);
        expect([filePicker($otherButton).width(), filePicker($otherButton).height()]).toEqual([1, 1]);
        // It still opens its file dialog: a click on its browse button lands on its file input, and
        // igUpload fires fileSelecting (cancelled here, so that the dialog stays closed).
        await pointAt($other, $otherButton);
        const $input = filePicker($otherButton);
        const point = centre($otherButton);
        const { left, top } = $input[0].getBoundingClientRect();
        const selecting = waitForEvent($other, 'iguploadfileselecting');
        const keepClosed = () => false;
        $other.on('iguploadfileselecting', keepClosed);
        await click($input, { position: { x: point.x - left, y: point.y - top } });
        expect((await selecting).ui.owner).toBe($other.data('igUpload'));
        // And it still uploads.
        $other.off('iguploadfileselecting', keepClosed);
        await upload($other, file('next.xml'));
    });

    // #2391: an upload whose creation threw (here on a malformed fileExtensionIcons) has bound none of
    // its handlers on document, and destroying it leaves the page's handlers of the same types there.
    it('leaves the page\'s handlers on document when it is destroyed after its creation threw', () => {
        const page = vi.fn();
        $(document).on('dragenter dragover dragleave', page);
        onTestFinished(() => $(document).off('dragenter dragover dragleave', page));
        const before = documentHandlers();
        const $upload = track($('<div></div>').attr('id', uniqueId('upload')).appendTo(fixture()), 'igUpload');
        expect(() => $upload.igUpload({ fileExtensionIcons: [null] })).toThrow();

        $upload.igUpload('destroy');

        expect(documentHandlers()).toEqual(before);
    });

    // #2391: a browse button whose creation threw before it bound its own handlers has none to remove,
    // and its destroy (which jQuery UI also runs when the element is removed) leaves the page's
    // handlers on document and on the button. A button whose id is not a valid selector (browse[1])
    // throws there for real, but its destroy then throws on the id too, so the test makes
    // _createFilePicker throw instead.
    it('leaves the page\'s handlers on document and on the button when a browse button whose creation threw is destroyed', () => {
        const page = vi.fn();
        $(document).on('mousemove', page);
        onTestFinished(() => $(document).off('mousemove', page));
        const $button = track($('<button></button>').attr('id', uniqueId('browse')).appendTo(fixture()), 'igBrowseButton');
        $button.on('mouseover', page);
        const before = documentHandlers();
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

        expect(documentHandlers()).toEqual(before);
        expect($._data($button[0], 'events')?.mouseover?.map(({ handler }) => handler)).toEqual([page]);
    });

    // #2458: until it was fixed, an upload created on a <div> left the drop handler it binds on the div
    // (its container), which kept the destroyed upload, and each change of mode bound one more.
    it('leaves its div with the handlers the div had before', () => {
        const $div = track($('<div></div>').attr('id', uniqueId('upload')).appendTo(fixture()), 'igUpload');
        const page = vi.fn();
        $div.on('drop', page);
        const before = handlersOf($div[0]);
        $div.igUpload({ uploadUrl: UPLOAD_URL, progressUrl: PROGRESS_URL, mode: 'single', autostartupload: true });
        expect(handlersOf($div[0])).not.toEqual(before);

        $div.igUpload('destroy');

        expect(handlersOf($div[0])).toEqual(before);
    });

    // #2458: until it was fixed, the destroyed upload's drop handler threw "Cannot read properties of
    // undefined (reading 'files')" on a file dropped on its div.
    it('does nothing with a file dropped on its div after it is destroyed', async () => {
        const server = await fakeServer();
        const $upload = createUpload({ mode: 'single', autostartupload: true });
        $upload.igUpload('destroy');
        const errors = [];
        const onError = (event) => {
            errors.push(event.message);
            event.preventDefault();
        };
        window.addEventListener('error', onError);
        onTestFinished(() => window.removeEventListener('error', onError));
        const events = recordEvents($upload, ['iguploadfileselected', 'iguploadonformdatasubmit']);

        drop($upload, file());

        expect(errors).toEqual([]);
        expect(events).toHaveLength(0);
        expect(server.posts).toEqual([]);
        expect($upload.html()).toBe('');
    });

    // #2458: until it was fixed, each change of mode bound one more drop handler, and a dropped file
    // was added and posted once per handler.
    it('keeps one drop handler on its div when its mode changes, and adds a dropped file once', async () => {
        await fakeServer();
        const $upload = createUpload({ mode: 'multiple', autostartupload: true });

        $upload.igUpload('option', 'mode', 'single');

        expect($._data($upload[0], 'events').drop).toHaveLength(1);
        const selected = recordEvents($upload, ['iguploadfileselected']);
        drop($upload, file());
        expect(selected).toHaveLength(1);
    });

    // #2458: until it was fixed, the destroyed upload's drop handler also took a file dropped on an
    // upload created again on the same div, which then posted the file twice.
    it('posts a dropped file once when an upload is created again on its div', async () => {
        const server = await fakeServer();
        const $upload = createUpload({ mode: 'single', autostartupload: true });
        $upload.igUpload('destroy');
        $upload.igUpload({ uploadUrl: UPLOAD_URL, progressUrl: PROGRESS_URL, mode: 'single', autostartupload: true });
        const submitted = recordEvents($upload, ['iguploadonformdatasubmit']);
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');

        drop($upload, file());

        expect(submitted).toHaveLength(1);
        await uploaded;
        expect(server.posts).toHaveLength(1);
    });
});
