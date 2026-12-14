// igToolbar in a window that gets narrower and wider: it hides the items at its end that no longer fit,
// and shows them again when there is room.
import { afterEach, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';
import { fixture, mount } from '#harness';
import { buttonItem, loadToolbar, toolbar } from './toolbar.js';

const $ = await loadToolbar();

const NAMES = ['Bold', 'Italic', 'Underline', 'Strikethrough', 'Superscript', 'Subscript'];
const { innerWidth: width, innerHeight: height } = window;

/**
 * Resizes the test page's window (a real `resize`) and resolves once the toolbar has handled the
 * resize at the new width: it fires `windowResized` at the end. The page has its new width before
 * the browser fires `resize`, on its next rendering step, so waiting for the width is not enough.
 */
async function resizeWindow($toolbar, newWidth) {
    const handledAt = [];
    $toolbar.on('igtoolbarwindowresized', () => handledAt.push(window.innerWidth));
    await page.viewport(newWidth, height);
    await expect.poll(() => handledAt.includes(newWidth)).toBe(true);
}

afterEach(async () => {
    if (window.innerWidth !== width) {
        await page.viewport(width, height);
        await expect.poll(() => window.innerWidth).toBe(width);
    }
});

describe('igToolbar resizing with the window', () => {
    it('hides the items at its end that do not fit when the window narrows, and shows them when it widens', async () => {
        // On one line, as igHtmlEditor lays out its toolbars; otherwise the items wrap.
        const $line = $('<div></div>').css('white-space', 'nowrap').appendTo(fixture());
        const $toolbar = mount('igToolbar', { items: NAMES.map((name) => buttonItem(name)) }, { parent: $line[0] });
        const t = toolbar($toolbar);
        expect(t.shownItemNames()).toEqual(NAMES);

        await resizeWindow($toolbar, 150);

        const shown = t.shownItemNames();
        expect(shown.length).toBeGreaterThan(0);
        expect(shown.length).toBeLessThan(NAMES.length);
        expect(shown).toEqual(NAMES.slice(0, shown.length));
        expect($toolbar.outerWidth()).toBeLessThanOrEqual($line.width());

        await resizeWindow($toolbar, width);

        expect(t.shownItemNames()).toEqual(NAMES);
    });
});
