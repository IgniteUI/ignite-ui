// igScroll and the keys: the arrow keys scroll the content by smallIncrementStep (40px by default),
// Page Down and Space down by a page, Page Up and Shift+Space up by one; a page is the height of the
// element (400px here) unless bigIncrementStep says otherwise. igScroll takes the keys on its
// container, which takes the focus when it has a tabindex: igScroll gives it the element's.
import { describe, expect, it } from 'vitest';
import { loadIgnite, press } from '#harness';
import { clickContent, mountScroll, parts, scrolled } from './scroll.js';

await loadIgnite({ modules: ['igScroll'] });

describe('igScroll keyboard', () => {
    // The content scrolls 975px down and 200px to the right; every case starts where its key can
    // scroll the full step.
    it.each([
        { name: 'Arrow Down', key: '{ArrowDown}', way: 'down by smallIncrementStep', from: { top: 0, left: 0 }, to: { top: 40, left: 0 } },
        { name: 'Arrow Up', key: '{ArrowUp}', way: 'up by smallIncrementStep', from: { top: 100, left: 0 }, to: { top: 60, left: 0 } },
        { name: 'Arrow Left', key: '{ArrowLeft}', way: 'left by smallIncrementStep', from: { top: 0, left: 100 }, to: { top: 0, left: 60 } },
        { name: 'Arrow Right', key: '{ArrowRight}', way: 'right by smallIncrementStep', from: { top: 0, left: 0 }, to: { top: 0, left: 40 } },
        { name: 'Page Down', key: '{PageDown}', way: 'down by a page', from: { top: 0, left: 0 }, to: { top: 400, left: 0 } },
        { name: 'Page Up', key: '{PageUp}', way: 'up by a page', from: { top: 800, left: 0 }, to: { top: 400, left: 0 } },
        { name: 'Space', key: '[Space]', way: 'down by a page', from: { top: 0, left: 0 }, to: { top: 400, left: 0 } },
        { name: 'Shift+Space', key: '{Shift>}[Space]{/Shift}', way: 'up by a page', from: { top: 800, left: 0 }, to: { top: 400, left: 0 } },
    ])('scrolls the content $way with $name', async ({ key, from, to }) => {
        const $scroll = mountScroll({ scrollTop: from.top, scrollLeft: from.left }, { attributes: { tabindex: 0 } });
        await clickContent($scroll);
        expect(scrolled($scroll)).toEqual(from);

        await press(key);

        expect(scrolled($scroll)).toEqual(to);
    });
});

describe('igScroll focus', () => {
    it('gives its container the tabindex of the element, so that the container takes the focus', async () => {
        const $scroll = mountScroll({}, { attributes: { tabindex: 1 } });
        const container = parts($scroll).container()[0];
        expect(container).toHaveAttribute('tabindex', '1');

        await clickContent($scroll);

        expect(document.activeElement).toBe(container);
    });

    it('gives its container no tabindex when the element has none', () => {
        const $scroll = mountScroll();

        expect(parts($scroll).container()[0]).not.toHaveAttribute('tabindex');
    });
});
