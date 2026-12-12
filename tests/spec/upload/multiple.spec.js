// igUpload in multiple mode: a row per file, and a summary with a progress bar for all of them, a
// button that starts or cancels them, "Show/Hide details" and "Clear all". Files upload one at a
// time by default (maxSimultaneousFilesUploads), the others wait; or all in one request
// (useSingleRequest).
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, recordEvents } from '#harness';
import {
    browseButton, choose, clearAllButton, createUpload, fakeServer, file, fileCancelButton, fileContainer, fileName, fileProgressBar, fileRow,
    fileSize, filesData, initBrowseButton, isDisabled, progressOf, showHideDetailsButton, summary, summaryButton, summaryProgressBar,
} from './upload.js';

const $ = await loadIgnite({ modules: ['igUpload'] });

const STATUS = { notStarted: 0, started: 1, finished: 2, canceled: 4 };

/** A multiple-mode upload with `options`, and three files chosen one after the other. */
async function threeFiles(options) {
    const $upload = createUpload({ mode: 'multiple', ...options });
    await choose($upload, file('first.xml', 1000));
    await choose($upload, file('second.xml', 2000));
    await choose($upload, file('third.xml', 3000));
    return $upload;
}

describe('igUpload multiple mode, starting at once (autostartupload)', () => {
    it('shows a row per file and the summary, and uploads the files one at a time', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = await threeFiles({ autostartupload: true });

        expect(initBrowseButton($upload)[0]).not.toBeVisible();
        expect(browseButton($upload)[0]).toBeVisible();
        expect(summary($upload)[0]).toBeVisible();
        expect(clearAllButton($upload)[0]).toBeVisible();
        expect(isDisabled(clearAllButton($upload))).toBe(true);
        expect(showHideDetailsButton($upload).text()).toBe($.ig.Upload.locale.labelHideDetails);
        expect(progressOf(summaryProgressBar($upload))).toBe(0);
        expect([0, 1, 2].map((id) => fileName($upload, id).text())).toEqual(['first.xml', 'second.xml', 'third.xml']);
        for (const id of [0, 1, 2]) {
            expect(progressOf(fileProgressBar($upload, id))).toBe(0);
            expect(isDisabled(fileCancelButton($upload, id))).toBe(false);
        }
        expect(filesData($upload).formNumber).toBe(3);
        expect(filesData($upload).filesInfo.map(({ status }) => status)).toEqual([STATUS.started, STATUS.notStarted, STATUS.notStarted]);
        await expect.poll(() => server.posts.map(({ files }) => files)).toEqual([['first.xml']]);
        server.release();
    });

    it('fires fileUploading and fileUploaded for each file, then shows all of them complete', async () => {
        await fakeServer();
        const $upload = createUpload({ mode: 'multiple', autostartupload: true });
        const events = recordEvents($upload, ['iguploadfileuploading', 'iguploadfileuploaded']);

        await choose($upload, file('first.xml', 1000));
        await choose($upload, file('second.xml', 2000));
        await choose($upload, file('third.xml', 3000));
        await expect.poll(() => filesData($upload).countUploadingFiles).toBe(3);

        const uploaded = events.filter(({ type }) => type === 'iguploadfileuploaded').map(({ ui }) => [ui.fileId, ui.filePath, ui.totalSize]);
        expect(uploaded).toEqual([[0, 'first.xml', 1000], [1, 'second.xml', 2000], [2, 'third.xml', 3000]]);
        for (const { ui } of events.filter(({ type }) => type === 'iguploadfileuploading')) {
            expect([STATUS.started, STATUS.finished]).toContain(ui.fileStatus);
            expect(ui.uploadedBytes).toBeLessThanOrEqual(ui.totalSize);
        }
        expect(filesData($upload).countTotalFiles).toBe(3);
        expect(progressOf(summaryProgressBar($upload))).toBe(100);
        for (const id of [0, 1, 2]) {
            const [done, total] = fileSize($upload, id).text().split('/');
            expect(done).toBe(total);
            expect(progressOf(fileProgressBar($upload, id))).toBe(100);
            expect(isDisabled(fileCancelButton($upload, id))).toBe(true);
        }
        expect(isDisabled(clearAllButton($upload))).toBe(false);
    });

    it('cancels the uploading file and the waiting ones with the summary button', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = await threeFiles({ autostartupload: true });
        await expect.poll(() => server.posts.length).toBe(1);

        await click(summaryButton($upload));

        expect(isDisabled(summaryButton($upload))).toBe(true);
        expect([0, 1, 2].map((id) => fileRow($upload, id).length)).toEqual([0, 0, 0]);
        const data = filesData($upload);
        expect(data.filesInfo.map(({ status }) => status)).toEqual([STATUS.canceled, STATUS.canceled, STATUS.canceled]);
        expect(data.countUploadingFiles).toBe(data.countTotalFiles);
        expect(data.fileSizeUploaded).toBe(data.fileSizeTotal);
        expect(server.posts).toHaveLength(1);
        server.release();
    });

    it('hides the rows with "Hide details" and shows them again', async () => {
        await fakeServer({ hold: true });
        const $upload = await threeFiles({ autostartupload: true });

        await click(showHideDetailsButton($upload));
        await expect.poll(() => fileContainer($upload).is(':hidden') && !fileContainer($upload).is(':animated')).toBe(true);
        expect(showHideDetailsButton($upload).text()).toBe($.ig.Upload.locale.labelShowDetails);

        await click(showHideDetailsButton($upload));
        await expect.poll(() => fileContainer($upload).is(':visible') && !fileContainer($upload).is(':animated')).toBe(true);
        expect(showHideDetailsButton($upload).text()).toBe($.ig.Upload.locale.labelHideDetails);
    });
});

describe('igUpload multiple mode, starting on the summary button', () => {
    it('keeps the files it is given until the summary button is clicked', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = createUpload({ mode: 'multiple', autostartupload: false });

        await choose($upload, file('first.xml'));
        await choose($upload, file('second.xml'));

        const data = filesData($upload);
        expect(data.countUploadingFiles).toBe(0);
        expect(data.countTotalFiles).toBe(2);
        expect(initBrowseButton($upload)[0]).not.toBeVisible();
        expect(isDisabled(clearAllButton($upload))).toBe(true);
        expect(isDisabled(summaryButton($upload))).toBe(false);
        expect(summaryButton($upload).text()).toBe($.ig.Upload.locale.labelSummaryProgressButtonContinue);
        expect(server.posts).toHaveLength(0);
    });

    it('starts the files with the summary button, and cancels them with a second click', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = createUpload({ mode: 'multiple', autostartupload: false });
        await choose($upload, file('first.xml'));
        await choose($upload, file('second.xml'));

        await click(summaryButton($upload));
        await expect.poll(() => server.posts.length).toBe(1);
        expect(summaryButton($upload).text()).toBe($.ig.Upload.locale.labelSummaryProgressButtonCancel);
        await click(summaryButton($upload));

        const data = filesData($upload);
        expect(data.batch).toHaveLength(0);
        expect(data.countUploadingFiles).toBe(0);
        expect(progressOf(summaryProgressBar($upload))).toBe(0);
        expect(isDisabled(summaryButton($upload))).toBe(true);
        expect([0, 1].map((id) => fileRow($upload, id).length)).toEqual([0, 0]);
        server.release();
    });

    it('clears the rows of the finished files with "Clear all"', async () => {
        await fakeServer();
        const $upload = createUpload({ mode: 'multiple', autostartupload: true });
        await choose($upload, file('first.xml'));
        await expect.poll(() => filesData($upload).countUploadingFiles).toBe(1);
        expect(fileRow($upload, 0)).toHaveLength(1);

        await click(clearAllButton($upload));

        expect(fileRow($upload, 0)).toHaveLength(0);
        expect(isDisabled(clearAllButton($upload))).toBe(true);
    });
});

describe('igUpload multiple mode, other options', () => {
    // Bug 243975: the name of the file was cut when the upload's container was not at the left edge.
    it('shows the whole name of a file with a long name in a container away from the left edge', async () => {
        await fakeServer({ hold: true });
        const $upload = createUpload({ mode: 'multiple', controlId: 'serverID1' });
        $upload.css('margin-left', '200px');

        await choose($upload, file('FileWithLoooongText.xml'));

        expect(fileRow($upload, 0).find('span.ui-igupload-progressbar-filename').text()).toBe('FileWithLoooongText.xml');
    });

    it('sends all the files in one request with useSingleRequest', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = createUpload({ mode: 'multiple', controlId: 'serverID1', useSingleRequest: true });
        await choose($upload, file('first.xml'));
        await choose($upload, file('second.xml'));
        await choose($upload, file('third.xml'));
        expect(server.posts).toHaveLength(0);

        await click(summaryButton($upload));

        await expect.poll(() => server.posts.length).toBe(1);
        expect(server.posts[0].files).toEqual(['first.xml', 'second.xml', 'third.xml']);
        expect(server.posts[0].url.searchParams.get('cid')).toBe('serverID1');
        expect(server.posts[0].url.searchParams.get('key').split(';')).toEqual(filesData($upload).filesInfo.map(({ key }) => key));
        const { filesInfo } = filesData($upload);
        expect(filesInfo[0].xhr).toBeInstanceOf(XMLHttpRequest);
        expect(filesInfo[1].xhr).toBe(filesInfo[0].xhr);
        expect(filesInfo[2].xhr).toBe(filesInfo[0].xhr);
        server.release();
    });
});
