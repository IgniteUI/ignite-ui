// igDialog modal: the overlay that covers the page under the dialog, and modal dialogs in each other.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, track, uniqueId } from '#harness';
import { box, content, createDialog, overlay, overlayShim } from './dialog.js';

await loadIgnite({ modules: ['igDialog'] });

function zIndex($element) {
    return Number.parseInt($element.css('z-index'), 10);
}

describe('igDialog modal', () => {
    // #1204 and #1966: with an open animation, the overlay appeared only once the dialog had opened,
    // and the page could be used meanwhile.
    it('shows the overlay as soon as the open animation starts', () => {
        const $dialog = createDialog({
            state: 'closed',
            modal: true,
            height: '400px',
            width: '600px',
            openAnimation: { effect: 'scale', duration: 300 },
        });
        expect(overlay($dialog)).toHaveLength(0);

        $dialog.igDialog('open');

        expect($dialog.is(':animated')).toBe(true);
        expect(overlay($dialog)).toHaveLength(1);
        expect(overlay($dialog)[0]).toBeVisible();
        expect(zIndex(overlay($dialog))).toBeGreaterThan(0);
    });

    // Bug 230989: after a "bounce" open animation, a modal dialog was under its overlay and could
    // not be used.
    it('is above its overlay when its open animation ends', async () => {
        const ended = [];
        const $dialog = createDialog({
            modal: true,
            closeOnEscape: false,
            draggable: false,
            resizable: false,
            openAnimation: 'bounce',
            closeAnimation: 'fade',
            width: '350px',
            animationEnded: (event, ui) => {
                ended.push(ui.action);
            },
        });

        await expect.poll(() => ended).toEqual(['open']);

        expect(zIndex($dialog)).toBe(zIndex(overlay($dialog)) + 1);
        const area = box($dialog);
        const top = document.elementFromPoint(area.left + area.width / 2, area.top + area.height / 2);
        expect($dialog[0].contains(top)).toBe(true);
    });

    // #1916: a modal dialog opened inside another one gave the outer dialog scrollbars.
    it('does not give the outer dialog scrollbars when a modal dialog opens inside it', async () => {
        const innerId = uniqueId('dialog');
        const $outer = createDialog({ width: 500, height: 400, modal: true }, {
            content: `<button type="button">open</button><div id="${innerId}"></div>`,
        });
        content($outer).children('button').on('click', () => {
            track(window.jQuery(`#${innerId}`), 'igDialog').igDialog({ width: 300, height: 200, modal: true });
        });

        await click(content($outer).children('button'));

        const $inner = window.jQuery(`#${innerId}`);
        expect($inner.data('igDialog')).toBeDefined();
        expect(overlay($inner)).toHaveLength(1);
        // The shim behind the overlay stays 1 × 1 pixel.
        expect(overlayShim($inner)).toHaveLength(1);
        expect(overlayShim($inner).width()).toBe(1);
        expect(overlayShim($inner).height()).toBe(1);
        const outerContent = content($outer)[0];
        expect(outerContent.scrollWidth).toBeLessThanOrEqual(outerContent.clientWidth);
        expect(outerContent.scrollHeight).toBeLessThanOrEqual(outerContent.clientHeight);
    });
});
