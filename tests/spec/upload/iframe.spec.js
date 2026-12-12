// igUpload in a browser without the File API (no `files` on the file input): it puts the file input
// into a form that posts into a hidden iframe, and asks `progressUrl` for the upload's status
// (`command=status`) until the server says it has finished, or tells it to cancel (`command=cancel`).
//
// The test browser has the File API. The specs hide it from the upload the way such a browser lacks
// it: the input's `files` reads undefined when the file is chosen. The form's post is stopped before
// the browser sends it (a jQuery submit handler on document prevents it, which jQuery's submit()
// honours), so nothing loads into the iframe; the fake server answers the status requests.
//
// The upload asks for the status on a timer that destroy does not stop, so each test lets its upload
// finish or cancel before it ends: a request left over would be answered by the next test's server.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { HttpResponse, click, fakeRemote, http, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { PROGRESS_URL, UPLOAD_URL, createUpload, file, fileCancelButton, fileProgressBar, initBrowseButton, progressOf } from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

/** The status the server reports: started with `uploaded` of `size` bytes, or finished. */
const started = (uploaded, size = 1000) => ({ bytesUploaded: uploaded, status: 1, size, error: -1 });
const finished = (size = 1000) => ({ bytesUploaded: size, status: 2, size, error: -1 });

/**
 * A fake progress handler at PROGRESS_URL: it answers each status request with the next of
 * `statuses` (the last one again once they run out) and a cancel request with {}. Returns the
 * commands it was sent.
 */
async function progressService(...statuses) {
    const commands = [];
    await fakeRemote(http.get(PROGRESS_URL, ({ request }) => {
        const command = new URL(request.url).searchParams.get('command');
        commands.push(command);
        if (command === 'status') {
            return HttpResponse.json(statuses.length > 1 ? statuses.shift() : statuses[0]);
        }
        return HttpResponse.json({});
    }));
    return commands;
}

/** Records the forms submitted, and stops them before the browser posts them. */
function stopSubmits() {
    const submitted = [];
    $(document).on('submit.iframespec', (event) => {
        submitted.push(event.target);
        event.preventDefault();
    });
    return submitted;
}

/** Chooses `chosen` with the init browse button's file input, which says it has no `files`. */
async function chooseWithoutFileApi($upload, chosen) {
    const picker = initBrowseButton($upload).igBrowseButton('getFilePicker')[0];
    const native = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'files');
    Object.defineProperty(picker, 'files', {
        configurable: true,
        get: () => undefined,
        set(value) {
            native.set.call(this, value);
        },
    });
    await userEvent.upload(picker, chosen);
}

const iframeOf = ($upload, fileId) => $(`#${$upload.attr('id')}_${fileId}__ifrm`);
const formOf = ($upload, fileId) => $(`#${$upload.attr('id')}_${fileId}__frm`);
const inputOf = ($upload, fileId) => $(`#${$upload.attr('id')}_${fileId}__frm_if`);

describe('igUpload without the File API', () => {
    it('posts the chosen file input in a form into a hidden iframe', async () => {
        await progressService(finished());
        const submitted = stopSubmits();
        try {
            const $upload = createUpload({ mode: 'single', autostartupload: true });
            const uploaded = waitForEvent($upload, 'iguploadfileuploaded');

            await chooseWithoutFileApi($upload, file('test.xml'));

            const $iframe = iframeOf($upload, 0);
            const $form = formOf($upload, 0);
            expect($iframe).toHaveLength(1);
            expect($iframe.is(':visible')).toBe(false);
            expect($form.attr('target')).toBe($iframe.attr('id'));
            expect($form.attr('method')).toBe('post');
            expect($form.attr('enctype')).toBe('multipart/form-data');
            expect($form.attr('action')).toMatch(new RegExp(`^${UPLOAD_URL}\\?key=\\w+&cid=`));
            expect(inputOf($upload, 0).attr('type')).toBe('file');
            expect(inputOf($upload, 0).parent()[0]).toBe($form[0]);
            expect(submitted).toEqual([$form[0]]);
            await uploaded;
        } finally {
            $(document).off('submit.iframespec');
        }
    });

    it('polls progressUrl for the status, shows the progress, and removes the iframe and the form when the upload finishes', async () => {
        const commands = await progressService(started(500), finished());
        stopSubmits();
        try {
            const $upload = createUpload({ mode: 'single', autostartupload: true });
            const events = recordEvents($upload, ['iguploadfileuploading', 'iguploadfileuploaded']);

            await chooseWithoutFileApi($upload, file('test.xml'));

            // The upload asks every 800 ms (progressUpdateInterval).
            await expect.poll(() => events.map(({ type }) => type), { timeout: 5000 })
                .toEqual(['iguploadfileuploading', 'iguploadfileuploading', 'iguploadfileuploaded']);
            expect(events[0].ui).toMatchObject({ fileId: 0, uploadedBytes: 500, totalSize: 1000 });
            expect(commands).toEqual(['status', 'status']);
            expect(progressOf(fileProgressBar($upload, 0))).toBe(100);
            expect(iframeOf($upload, 0)).toHaveLength(0);
            expect(formOf($upload, 0)).toHaveLength(0);
            expect(inputOf($upload, 0)).toHaveLength(0);
        } finally {
            $(document).off('submit.iframespec');
        }
    });

    it('cancels the upload through progressUrl, and removes the iframe and the form', async () => {
        const commands = await progressService(started(100));
        stopSubmits();
        try {
            const $upload = createUpload({ mode: 'single', autostartupload: true });
            const events = recordEvents($upload, ['iguploadfileuploadaborted']);
            await chooseWithoutFileApi($upload, file('test.xml'));
            await expect.poll(() => commands, { timeout: 5000 }).toContain('status');

            await click(fileCancelButton($upload, 0));

            await expect.poll(() => events, { timeout: 5000 }).toHaveLength(1);
            expect(commands).toContain('cancel');
            expect(iframeOf($upload, 0)).toHaveLength(0);
            expect(formOf($upload, 0)).toHaveLength(0);
            expect(inputOf($upload, 0)).toHaveLength(0);
        } finally {
            $(document).off('submit.iframespec');
        }
    });
});
