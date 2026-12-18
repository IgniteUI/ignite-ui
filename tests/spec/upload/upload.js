// Page object for igUpload, and a fake server for it.
//
// igUpload starts with one button (the "init browse button") over a hidden <input type="file">.
// Once a file is chosen, it shows a container with a browse button and one row per file: an icon,
// the name, the size, a progress bar and a cancel button. In multiple mode it also shows a summary:
// a progress bar for all files, a button that starts or cancels them, "Show/Hide details" and
// "Clear all". The ids of all these parts start with the upload's id.
//
// The specs choose real files (Playwright sets them on the <input type="file">), so the upload
// takes the path of every supported browser: each file is posted with XMLHttpRequest and FormData
// to `uploadUrl`, and the server's answer finishes it. The fake server answers those posts.
import { userEvent } from 'vitest/browser';
import { HttpResponse, fakeRemote, fixture, http, track, uniqueId } from '#harness';

const jq = () => window.jQuery;

export const UPLOAD_URL = '/api/upload';
export const PROGRESS_URL = '/api/upload/progress';

/** Creates an igUpload with `options` (and the fake server's URLs) on a `<div>` in the fixture; destroyed after the test. */
export function createUpload(options = {}, { id = uniqueId('upload') } = {}) {
    const $upload = jq()('<div></div>').attr('id', id).appendTo(fixture());
    track($upload, 'igUpload');
    $upload.igUpload({ uploadUrl: UPLOAD_URL, progressUrl: PROGRESS_URL, ...options });
    return $upload;
}

/** A file of `size` bytes named `name`. */
export function file(name = 'test.xml', size = 1000) {
    return new File(['x'.repeat(size)], name, { type: 'text/xml' });
}

const part = ($upload, suffix) => jq()(`#${$upload.attr('id')}${suffix}`);
/** The button the upload starts with, and its file input. */
export const initBrowseButton = ($upload) => part($upload, '_ibb');
/** The browse button of the container shown once a file is chosen. */
export const browseButton = ($upload) => part($upload, '_bb');
/** The file input of a browse button, which the button moves under the pointer. */
export const fileInput = ($button) => jq()(`#${$button.attr('id')}_fp`);
export const fileContainer = ($upload) => part($upload, '_fc');
/** The row of the file with `fileId`. */
export const fileRow = ($upload, fileId) => part($upload, `_${fileId}__fus`);
export const fileProgressBar = ($upload, fileId) => part($upload, `_${fileId}__snglpbar`);
export const fileCancelButton = ($upload, fileId) => part($upload, `_${fileId}__cbtn`);
export const fileIcon = ($upload, fileId) => part($upload, `_${fileId}__icn`);
export const fileName = ($upload, fileId) => part($upload, `_${fileId}__pbrflnm`);
export const fileSize = ($upload, fileId) => part($upload, `_${fileId}__pbrflsz`);
export const summary = ($upload) => part($upload, '_spbcntr');
export const summaryProgressBar = ($upload) => part($upload, '_summpbar');
/** The summary button: "Upload" while files wait, "Cancel all" while they upload. */
export const summaryButton = ($upload) => part($upload, '_spbtncncl');
export const showHideDetailsButton = ($upload) => part($upload, '_shdbtn');
export const clearAllButton = ($upload) => part($upload, '_clrabtn');
/** The "Upload" button of single mode without autostartupload. */
export const startUploadButton = ($upload) => part($upload, '_strtuplbtn');

/** The `disabled` option of an igButton or igBrowseButton. */
export function isDisabled($button) {
    return $button.data('igBrowseButton') ? $button.igBrowseButton('option', 'disabled') : $button.igButton('option', 'disabled');
}

/** The value (0 to 100) of an igProgressBar. */
export const progressOf = ($bar) => $bar.igProgressBar('option', 'value');

/** What igUpload keeps about its files (`fileInfoData`): counts, sizes and one entry per file. */
export const filesData = ($upload) => $upload.data('igUpload').fileInfoData;

/**
 * Chooses `files` with the file input under the button the user would click: the first time the
 * init browse button's, afterwards the browse button's.
 */
export function choose($upload, ...files) {
    const $button = browseButton($upload).length ? browseButton($upload) : initBrowseButton($upload);
    return userEvent.upload($button.igBrowseButton('getFilePicker')[0], files);
}

/**
 * Answers the uploads: each post finishes its files with an empty 200 response, at once or, with
 * `hold`, only when `release()` is called (which lets through the posts waiting until then; later
 * posts wait for the next call). Returns what the server saw: `posts` (the URL and the names of the
 * files of each post) and `release`.
 */
export async function fakeServer({ hold = false } = {}) {
    const posts = [];
    let waiting = [];
    await fakeRemote(http.post(UPLOAD_URL, async ({ request }) => {
        const form = await request.formData();
        posts.push({ url: new URL(request.url), files: [...form.values()].map((value) => value.name) });
        if (hold) {
            await new Promise((resolve) => waiting.push(resolve));
        }
        return new HttpResponse(null, { status: 200 });
    }));
    return {
        posts,
        release: () => {
            const released = waiting;
            waiting = [];
            released.forEach((resolve) => resolve());
        },
    };
}
