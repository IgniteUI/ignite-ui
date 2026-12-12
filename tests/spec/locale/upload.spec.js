// igUpload in other languages: its language option at creation and at runtime, the global language
// and its locale option, with the resources of seven languages loaded side by side. Texts are checked
// on its buttons, file list and summary once a file is chosen, and error messages on the errors it
// reports through its onError event. Files are chosen in the file input, as the user does; uploads go
// to a fake server (`fakeRemote`).
import { afterEach, describe, expect, it } from 'vitest';
import { click, fakeRemote, http, HttpResponse, loadIgnite, mount } from '#harness';
import { buttonLabel, textFile, uploadParts } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { dispose, languageChanges, resetGlobalLanguage } from './languages.js';

const $ = await loadLanguages({ modules: ['igUpload'] });

afterEach(resetGlobalLanguage);

const UPLOAD_URL = '/api/upload';
const STATUS_URL = '/api/upload-status';

/** An igUpload in multiple mode, as on the old locale page, that uploads to the fake server. */
const createUpload = (options = {}) => mount('igUpload', {
    mode: 'multiple', autostartupload: false, uploadUrl: UPLOAD_URL, progressUrl: STATUS_URL, ...options,
});

const CHANGES = languageChanges('igUpload');

/**
 * Drops `files` on an element. A drop of files from the desktop cannot be produced in the test
 * browser, so this dispatches the drop event the browser would, with the files in its data transfer.
 */
function dropFiles($target, files) {
    const dataTransfer = new DataTransfer();
    files.forEach((file) => dataTransfer.items.add(file));
    $target[0].dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true, cancelable: true }));
}

const chooseOne = (parts) => parts.chooseFiles([textFile()]);

/**
 * The errors of the old locale page that the upload can be made to report, each with what makes it
 * report it and, for a message with a placeholder, the message it fills in.
 */
const ERRORS = [
    {
        key: 'errorMessageValidatingFileExtension',
        what: 'a file of an extension it does not allow',
        options: { allowedExtensions: ['png'] },
        act: chooseOne,
    },
    {
        key: 'errorMessageMaxUploadedFiles',
        what: 'more files than it takes',
        options: { multipleFiles: true, maxUploadedFiles: 1 },
        act: (parts) => parts.chooseFiles([textFile('first.txt'), textFile('second.txt')]),
    },
    {
        key: 'errorMessageTryToStartNonExistingFile',
        what: 'starting a file it does not have',
        act: (parts, $upload) => $upload.igUpload('startUpload', 42),
        message: (text) => text.replace('{0}', '42'),
    },
    {
        key: 'errorMessageDropMultipleFilesWhenSingleModel',
        what: 'two files dropped on it in single mode',
        options: { mode: 'single' },
        act: (parts) => dropFiles(parts.startButton(), [textFile('first.txt'), textFile('second.txt')]),
    },
    {
        key: 'errorMessageMaxSimultaneousFiles',
        what: 'a file to upload while maxSimultaneousFilesUploads is 0',
        options: { autostartupload: true, maxSimultaneousFilesUploads: 0 },
        act: chooseOne,
    },
    {
        key: 'errorMessageOther',
        what: 'an upload the server answers with an error code',
        options: { autostartupload: true },
        server: () => [http.post(UPLOAD_URL, () => HttpResponse.json({ error: 5, serverMessage: 'The disk is full.' }))],
        act: chooseOne,
        message: (text) => text.replace('{0}', '5'),
    },
    {
        key: 'errorMessageGetFileStatus',
        what: 'an upload whose status it cannot get from the server',
        options: { autostartupload: true },
        server: () => [
            http.post(UPLOAD_URL, () => new HttpResponse(null, { status: 500 })),
            http.get(STATUS_URL, () => new HttpResponse(null, { status: 500 })),
        ],
        act: chooseOne,
    },
];

/** The ways a file over `maxFileSize` is reported: the files of `textFile` have 11 bytes. */
const FILE_SIZE_ERRORS = [
    {
        key: 'errorMessageFileSizeExceeded',
        what: 'a file over maxFileSize, when it starts to upload it',
        options: { autostartupload: true, maxFileSize: 5 },
        act: chooseOne,
    },
    {
        key: 'errorMessageFileSizeExceeded',
        what: 'a file over maxFileSize, when it sends all files in one request',
        options: { autostartupload: true, useSingleRequest: true, maxFileSize: 5 },
        act: chooseOne,
    },
    {
        key: 'errorMessageFileSizeExceeded',
        what: 'a file the server refuses as too big',
        options: { autostartupload: true },
        // Error code 2 is the server's "file size exceeded".
        server: () => [http.post(UPLOAD_URL, () => HttpResponse.json({ error: 2, serverMessage: 'The file is too big.' }))],
        act: chooseOne,
    },
];

/**
 * Makes an upload report an error of ERRORS in each of the three ways it gets its language, and
 * expects the message in that language, once.
 */
async function expectReportedInItsLanguage({ key, options, server, act, message = (text) => text }) {
    if (server) {
        fakeRemote(...server());
    }
    for (const { way, language, apply } of CHANGES) {
        const reported = [];
        const onError = (event, ui) => {
            reported.push(ui.errorMessage);
        };
        const $upload = await apply((own) => createUpload({ ...options, ...own, onError }));

        await act(uploadParts($upload), $upload);

        await expect.poll(() => reported, { message: way }).toEqual([message(texts(language, 'Upload')(key))]);
        dispose($upload, 'igUpload');
    }
}

describe('igUpload language', () => {
    it.each(CHANGES)('$way: labels its buttons, file list and summary in that language', async ({ language, apply }) => {
        const $upload = await apply(createUpload);
        const parts = uploadParts($upload);
        const t = texts(language, 'Upload');
        expect(buttonLabel(parts.startButton()), 'the button that chooses the first file')
            .toEqual({ text: t('labelUploadButton'), title: t('titleUploadFileButtonInit') });

        await parts.chooseFiles([textFile()]);

        expect(buttonLabel(parts.addButton()), 'the add button').toEqual({ text: t('labelAddButton'), title: t('titleAddFileButton') });
        expect(buttonLabel(parts.clearAllButton()), 'the clear button').toEqual({ text: t('labelClearAllButton'), title: t('titleClearAllButton') });
        expect(parts.cancelButtons().attr('title'), 'the cancel button of the file').toBe(t('titleCancelUploadButton'));
        expect(parts.summaryLabel().text(), 'the summary').toBe(t('labelSummaryTemplate').replace('{0}', '0').replace('{1}', '1'));
        expect(parts.detailsButton().text(), 'the details link').toBe(t('labelHideDetails'));
        expect(buttonLabel(parts.summaryButton()), 'the summary button before the upload')
            .toEqual({ text: t('labelSummaryProgressButtonContinue'), title: t('titleSummaryProgressButtonContinue') });

        // The details slide in and out, and the link changes its text when they are done.
        await click(parts.detailsButton());
        await expect.poll(() => parts.detailsButton().text(), { message: 'the details link once the details are hidden' }).toBe(t('labelShowDetails'));
        await click(parts.detailsButton());
        await expect.poll(() => parts.detailsButton().text(), { message: 'the details link once they show again' }).toBe(t('labelHideDetails'));

        await click(parts.cancelButtons());
        expect(buttonLabel(parts.summaryButton()), 'the summary button once its only file is cancelled')
            .toEqual({ text: t('labelSummaryProgressButtonDone'), title: t('titleSummaryProgressButtonDone') });
    });

    it.each(ERRORS)('reports $what ("$key") in the language it is in, however it got it', expectReportedInItsLanguage);

    // #2397: from 17.2 until it was fixed, the upload read this message as errorMessageMaxFileSizeExceeded,
    // which the resources do not have, so it reported an empty one; when it sent all files in one request,
    // it also passed the file ids as the message.
    it.each(FILE_SIZE_ERRORS)('reports $what ("$key") in the language it is in, however it got it', expectReportedInItsLanguage);

    it('leaves an upload created with the language option in its language, and creates new uploads in the global language', () => {
        const $japanese = createUpload({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = createUpload();

        const expected = (language) => ({ text: texts(language, 'Upload')('labelUploadButton'), title: texts(language, 'Upload')('titleUploadFileButtonInit') });
        expect(buttonLabel(uploadParts($japanese).startButton()), 'the upload created in Japanese').toEqual(expected('ja'));
        expect(buttonLabel(uploadParts($created).startButton()), 'the upload created after the change').toEqual(expected('de'));
    });
});

/**
 * The arguments of the errors an upload reports once `act` makes it report one, without the upload
 * itself (`owner`). The upload is created with the options of the error and `own`.
 */
async function reportedErrors({ options, server, act }, own = {}) {
    if (server) {
        fakeRemote(...server());
    }
    const reported = [];
    const onError = (event, { owner, ...ui }) => {
        reported.push(ui);
    };
    const $upload = createUpload({ ...options, ...own, onError });

    await act(uploadParts($upload), $upload);

    await expect.poll(() => reported.length, { message: 'an error reported' }).toBeGreaterThan(0);
    return reported;
}

const messages = (reported) => reported.map((ui) => ui.errorMessage);

// #2397: the file size message in the ways the language tests above do not cover.
describe('igUpload file size message', () => {
    it.each(FILE_SIZE_ERRORS)('reports $what in English, the language loaded first, when created without a language', async (error) => {
        expect(messages(await reportedErrors(error))).toEqual([texts('en', 'Upload')('errorMessageFileSizeExceeded')]);
    });

    // errorMessageFileSizeExceeded is the name the resources and the locale option's documentation use.
    // From 17.2 until #2397 was fixed the upload read errorMessageMaxFileSizeExceeded, which a page could
    // set in the locale option to get a message: that page keeps its text.
    it.each(FILE_SIZE_ERRORS)('reports $what with the text of its locale option, under either name', async (error) => {
        const reportedWith = async (locale) => messages(await reportedErrors(error, { language: 'ja', locale }));

        expect(await reportedWith({ errorMessageFileSizeExceeded: 'Too big for this page.' }), 'the name of the resources')
            .toEqual(['Too big for this page.']);
        expect(await reportedWith({ errorMessageMaxFileSizeExceeded: 'Too big, under the old name.' }), 'the name it read until the fix')
            .toEqual(['Too big, under the old name.']);
        expect(await reportedWith({ errorMessageFileSizeExceeded: 'Too big for this page.', errorMessageMaxFileSizeExceeded: 'Too big, under the old name.' }),
            'both names: the one such a page got until the fix').toEqual(['Too big, under the old name.']);
    });

    it('reports a file over maxFileSize in the language of its language option when the resources of that language load after it is created', async () => {
        expect($.ig.locale.it?.Upload, 'the Italian resources, before the test loads them').toBeUndefined();
        fakeRemote(...FILE_SIZE_ERRORS[2].server());
        const uploads = FILE_SIZE_ERRORS.map(({ what, options, act }) => {
            const reported = [];
            const onError = (event, ui) => {
                reported.push(ui.errorMessage);
            };
            return { what, act, reported, $upload: createUpload({ ...options, language: 'it', onError }) };
        });

        await loadIgnite({ modules: ['igUpload'], locale: 'it' });

        for (const { what, act, reported, $upload } of uploads) {
            await act(uploadParts($upload), $upload);
            await expect.poll(() => reported, { message: what }).toEqual([texts('it', 'Upload')('errorMessageFileSizeExceeded')]);
        }
    });

    // Sent in one request, the files are reported together, with the ids of the request (as its
    // onXHRLoad event has them); until #2397 was fixed the ids were the message and the message the ids.
    it('reports a file over maxFileSize with the same code, type and server message when it sends all files in one request as when it sends each in its own', async () => {
        const selected = [];
        const fileSelected = (event, ui) => {
            selected.push(ui.fileId);
        };
        const [own] = await reportedErrors(FILE_SIZE_ERRORS[0], { fileSelected });
        const [one] = await reportedErrors(FILE_SIZE_ERRORS[1], { fileSelected });

        const expected = { errorCode: 9, errorMessage: texts('en', 'Upload')('errorMessageFileSizeExceeded'), errorType: 'clientside', serverMessage: '' };
        expect(own, 'each file in its own request').toEqual({ ...expected, fileId: selected[0] });
        expect(one, 'all files in one request').toEqual({ ...expected, fileId: [selected[1]] });
    });
});

describe('igUpload locale option', () => {
    it('labels the button that chooses the first file with the text of its locale option, at creation and when it changes, and titles it in its language', () => {
        const $upload = createUpload({ language: 'ja', locale: { labelUploadButton: 'Custom Upload Button text' } });
        const title = texts('ja', 'Upload')('titleUploadFileButtonInit');
        expect(buttonLabel(uploadParts($upload).startButton())).toEqual({ text: 'Custom Upload Button text', title });

        $upload.igUpload('option', 'locale', { labelUploadButton: 'Custom Upload Button text 2' });

        expect(buttonLabel(uploadParts($upload).startButton())).toEqual({ text: 'Custom Upload Button text 2', title });
    });
});
