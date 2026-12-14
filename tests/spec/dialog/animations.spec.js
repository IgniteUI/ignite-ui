// igDialog: open and close animations, and destroying a dialog while one runs.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { createDialog, overlay } from './dialog.js';

await loadIgnite({ modules: ['igDialog'] });

// A 1 × 1 transparent GIF, so the content needs no network.
const imageSource = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';

describe('igDialog animations', () => {
    // #1204: animations given as objects.
    it('fires animationEnded when open and close animations given as objects end', async () => {
        const ended = [];
        const $dialog = createDialog({
            modal: true,
            height: '400px',
            width: '600px',
            openAnimation: { effect: 'scale', duration: 200 },
            closeAnimation: { effect: 'explode', duration: 200 },
            animationEnded: (event, ui) => {
                ended.push(ui.action);
            },
        }, { content: '<h1>Hello World!</h1>' });
        expect(ended).toEqual([]);
        expect($dialog.is(':animated')).toBe(true);

        await expect.poll(() => ended).toEqual(['open']);
        expect($dialog[0]).toBeVisible();

        $dialog.igDialog('close');
        expect(ended).toEqual(['open']);

        await expect.poll(() => ended).toEqual(['open', 'close']);
        expect($dialog[0]).not.toBeVisible();
    });

    it('fires animationEnded for the close animation when a stateChanged handler removes the dialog on close', async () => {
        const ended = [];
        const $dialog = createDialog({
            modal: true,
            height: '400px',
            width: '600px',
            openAnimation: { effect: 'scale', duration: 200 },
            closeAnimation: { effect: 'explode', duration: 200 },
            stateChanged: (event, ui) => {
                if (ui.action === 'close') {
                    $dialog.remove();
                }
            },
            animationEnded: (event, ui) => {
                ended.push(ui.action);
            },
        }, { content: '<h1>Hello World!</h1>' });
        await expect.poll(() => ended).toEqual(['open']);

        $dialog.igDialog('close');
        expect(document.body.contains($dialog[0])).toBe(false);

        await expect.poll(() => ended).toEqual(['open', 'close']);
    });

    // #1391: a dialog destroyed while it animated stayed a dialog.
    it('is destroyed while its open animation runs and leaves its content as it was', () => {
        const $dialog = createDialog({
            height: 250,
            openAnimation: 'slide',
            closeAnimation: 'explode',
            modal: true,
        }, { content: `<img id="contentImg" class="content-image-class" style="width: 200px" src="${imageSource}">` });
        expect($dialog.is(':animated')).toBe(true);
        expect(overlay($dialog)).toHaveLength(1);

        $dialog.igDialog('destroy');

        expect($dialog.data('igDialog')).toBeUndefined();
        expect($dialog.is(':animated')).toBe(false);
        expect($dialog[0].className).toBe('');
        // Only the element is left: no overlay, shim or animation wrapper.
        expect([...fixture().children]).toEqual([$dialog[0]]);
        const children = $dialog.children();
        expect(children).toHaveLength(1);
        expect(children.attr('id')).toBe('contentImg');
        expect(children.attr('src')).toBe(imageSource);
        expect(children.attr('class')).toBe('content-image-class');
    });
});
