// igUpload in single mode: one file at a time. Choosing a file shows its row and uploads it at once
// (autostartupload); the browse button waits until it is done or cancelled; a new file replaces the
// row of the previous one.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, waitForEvent } from '#harness';
import {
    browseButton, choose, createUpload, fakeServer, file, fileCancelButton, fileContainer, fileIcon, fileName, fileProgressBar, fileRow, fileSize,
    filesData, initBrowseButton, isDisabled, progressOf, startUploadButton,
} from './upload.js';

await loadIgnite({ modules: ['igUpload'] });

/** A single-mode upload that starts uploading each file it is given. */
const autoUpload = (options) => createUpload({ mode: 'single', autostartupload: true, ...options });

describe('igUpload single mode', () => {
    it('uploads a chosen file at once, and waits with the browse button meanwhile', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = autoUpload();

        await choose($upload, file('test.xml', 1000));

        expect(initBrowseButton($upload)[0]).not.toBeVisible();
        expect(fileContainer($upload)[0]).toBeVisible();
        expect(fileRow($upload, 0)).toHaveLength(1);
        expect(fileName($upload, 0).text()).toBe('test.xml');
        expect(fileSize($upload, 0).text()).toBe('0B/1000B');
        expect(isDisabled(browseButton($upload))).toBe(true);
        expect(isDisabled(fileCancelButton($upload, 0))).toBe(false);
        expect(filesData($upload).filesInfo).toHaveLength(1);
        await expect.poll(() => server.posts.length).toBe(1);
        expect(server.posts[0].files).toEqual(['test.xml']);
        expect(server.posts[0].url.pathname).toBe('/api/upload');
        expect(server.posts[0].url.searchParams.get('key')).toBe(filesData($upload).filesInfo[0].key);
        server.release();
    });

    it('keeps what it knows of the file: its name, size and key', async () => {
        await fakeServer({ hold: true });
        const $upload = autoUpload();

        await choose($upload, file('test.xml', 1000));

        const data = filesData($upload);
        expect(data.formNumber).toBe(1);
        expect(data.filesInfo).toHaveLength(1);
        expect(data.filesInfo[0]).toMatchObject({ path: 'test.xml', sizeBytes: 1000 });
        expect(data.filesInfo[0].key).toMatch(/^\w{30}$/);
    });

    it.each([
        ['photo.png', 'ui-icon-image'],
        ['notes.xyz', 'ui-igupload-progressbar-icon-default'],
    ])('shows the icon of the extension of %s, or the default one', async (name, css) => {
        await fakeServer({ hold: true });
        const $upload = autoUpload();

        await choose($upload, file(name));

        expect(fileIcon($upload, 0)[0]).toHaveClass(css);
    });

    it.each([
        ['photo.png', 'png-icon'],
        ['test.xml', 'any-file-icon'],
    ])('shows the icon of fileExtensionIcons for %s', async (name, css) => {
        await fakeServer({ hold: true });
        const $upload = autoUpload({ fileExtensionIcons: [{ ext: ['png'], css: 'png-icon', def: false }, { ext: [], css: 'any-file-icon', def: true }] });

        await choose($upload, file(name));

        expect(fileIcon($upload, 0)[0]).toHaveClass(css);
    });

    it('fires fileUploaded when the server has the file, shows it complete and lets the user choose another', async () => {
        await fakeServer();
        const $upload = autoUpload();
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');

        await choose($upload, file('test.xml', 1000));
        const { ui } = await uploaded;

        expect(ui).toMatchObject({ fileId: 0, filePath: 'test.xml', totalSize: 1000 });
        expect(ui.owner).toBe($upload.data('igUpload'));
        const [done, total] = fileSize($upload, 0).text().split('/');
        expect(done).toBe(total);
        expect(progressOf(fileProgressBar($upload, 0))).toBe(100);
        expect(isDisabled(fileCancelButton($upload, 0))).toBe(true);
        expect(isDisabled(browseButton($upload))).toBe(false);
        expect(filesData($upload).filesInfo[0]).toMatchObject({ uploadedBytes: 1000, sizeBytes: 1000 });
    });

    it('replaces the row of the previous file with the next file it uploads', async () => {
        const server = await fakeServer();
        const $upload = autoUpload();
        const first = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file('first.xml'));
        await first;
        server.posts.length = 0;

        await choose($upload, file('second.xml'));

        expect(fileContainer($upload).children()).toHaveLength(1);
        expect(fileRow($upload, 0)).toHaveLength(0);
        expect(fileName($upload, 1).text()).toBe('second.xml');
        expect(filesData($upload).filesInfo).toHaveLength(2);
        await expect.poll(() => server.posts.map(({ files }) => files)).toEqual([['second.xml']]);
    });

    it('waits with the browse button while the next file uploads', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = autoUpload();
        const first = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file('first.xml'));
        await expect.poll(() => server.posts.length).toBe(1);
        server.release();
        await first;

        await choose($upload, file('second.xml'));

        expect(isDisabled(browseButton($upload))).toBe(true);
        expect(isDisabled(fileCancelButton($upload, 1))).toBe(false);
        server.release();
    });

    it('cancels the file that uploads when its cancel button is clicked, and lets the user choose another', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = autoUpload();
        const aborted = waitForEvent($upload, 'iguploadfileuploadaborted');
        await choose($upload, file('test.xml'));
        await expect.poll(() => server.posts.length).toBe(1);

        await click(fileCancelButton($upload, 0));
        const { ui } = await aborted;

        expect(ui).toMatchObject({ fileId: 0, filePath: 'test.xml' });
        expect(fileProgressBar($upload, 0)).toHaveLength(0);
        expect(fileCancelButton($upload, 0)).toHaveLength(0);
        expect(isDisabled(browseButton($upload))).toBe(false);
        expect(filesData($upload).filesInfo[0].status).toBe(4);
        server.release();
    });

    it('cancels the next file while it uploads, after the first one finished, and keeps both in its data', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = autoUpload();
        const first = waitForEvent($upload, 'iguploadfileuploaded');
        await choose($upload, file('first.xml'));
        await expect.poll(() => server.posts.length).toBe(1);
        server.release();
        await first;
        const aborted = waitForEvent($upload, 'iguploadfileuploadaborted');
        await choose($upload, file('second.xml'));
        await expect.poll(() => server.posts.length).toBe(2);

        await click(fileCancelButton($upload, 1));
        const { ui } = await aborted;

        expect(ui).toMatchObject({ fileId: 1, filePath: 'second.xml' });
        expect(fileProgressBar($upload, 1)).toHaveLength(0);
        expect(fileCancelButton($upload, 1)).toHaveLength(0);
        expect(isDisabled(browseButton($upload))).toBe(false);
        expect(filesData($upload).filesInfo).toHaveLength(2);
        server.release();
    });

    it('waits for the Upload button without autostartupload, and uploads on a click on it', async () => {
        const server = await fakeServer({ hold: true });
        const $upload = createUpload({ mode: 'single', autostartupload: false });
        const uploaded = waitForEvent($upload, 'iguploadfileuploaded');

        await choose($upload, file('test.xml'));
        expect(startUploadButton($upload)[0]).toBeVisible();
        expect(server.posts).toHaveLength(0);
        await click(startUploadButton($upload));

        await expect.poll(() => server.posts.map(({ files }) => files)).toEqual([['test.xml']]);
        expect(startUploadButton($upload)[0]).not.toBeVisible();
        expect(isDisabled(browseButton($upload))).toBe(true);
        server.release();
        await uploaded;
        expect(isDisabled(browseButton($upload))).toBe(false);
    });

    it('drops a file that waits for the Upload button when its cancel button is clicked, and lets the user choose another', async () => {
        const server = await fakeServer();
        const $upload = createUpload({ mode: 'single', autostartupload: false });
        const aborted = waitForEvent($upload, 'iguploadfileuploadaborted');
        await choose($upload, file('test.xml'));

        await click(fileCancelButton($upload, 0));

        expect((await aborted).ui).toMatchObject({ fileId: 0, status: 0 });
        expect(fileRow($upload, 0)).toHaveLength(0);
        expect(startUploadButton($upload)[0]).not.toBeVisible();
        expect(isDisabled(browseButton($upload))).toBe(false);
        expect(server.posts).toHaveLength(0);
    });

    it('shows the label it is given on the init browse button', () => {
        const $upload = autoUpload();

        $upload.igUpload('option', 'locale', { labelUploadButton: 'upload it now' });

        expect(initBrowseButton($upload).text()).toBe('upload it now');
    });
});
