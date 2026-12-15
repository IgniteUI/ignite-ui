// Resizing the panels of igSplitter by dragging the split bar with the mouse: the copy of the bar
// that follows the pointer, both orientations, min and max sizes, panels that cannot be resized,
// the resize events, drags beyond the ends, and panels with an iframe.
import { afterEach, describe, expect, it } from 'vitest';
import { loadIgnite, recordEvents } from '#harness';
import { BAR_SIZE, LOREM, barCopies, createSplitter, dragBar, panelSizes } from './splitter.js';

const $ = await loadIgnite({ modules: ['igSplitter'] });

let stopWatching = () => {};
afterEach(() => stopWatching());

/** Calls `read` on every mouse move during the test (after the splitter's own handler) and collects what it returns. */
function watchMouseMoves(read) {
    const values = [];
    const listener = () => values.push(read());
    document.addEventListener('mousemove', listener);
    stopWatching = () => document.removeEventListener('mousemove', listener);
    return values;
}

describe('igSplitter dragging the bar', () => {
    it('resizes the panels of a vertical splitter when the bar is dragged to the right', async () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ size: 400 }, { size: 100, collapsible: true }] });

        await dragBar($splitter, 120);

        expect(panelSizes($splitter)).toEqual([520, 600 - 520 - BAR_SIZE]);
    });

    it('resizes the panels of a horizontal splitter when the bar is dragged down', async () => {
        const $splitter = createSplitter({
            width: 600, height: 400, orientation: 'horizontal', panels: [{ size: 100, collapsible: true }, { size: 300, collapsible: true }],
        });
        expect(panelSizes($splitter)).toEqual([100, 400 - 100 - BAR_SIZE]);

        await dragBar($splitter, 200);

        expect(panelSizes($splitter)).toEqual([300, 400 - 300 - BAR_SIZE]);
    });

    it('shows a see-through copy of the bar under the pointer while it is dragged, and removes it on the drop', async () => {
        const $splitter = createSplitter({ width: 600, height: 480, panels: [{ size: 400 }, { size: 100, collapsible: true }] });
        const seen = watchMouseMoves(() => barCopies().map((i, copy) => ({ opacity: Number($(copy).css('opacity')), left: Math.round($(copy).offset().left) })).get());
        const start = Math.round($splitter.children().eq(1).offset().left);

        await dragBar($splitter, 120);

        const during = seen.filter((copies) => copies.length);
        expect(during.length).toBeGreaterThan(1);
        expect(during.every((copies) => copies.length === 1 && copies[0].opacity === 0.7)).toBe(true);
        // The copy follows the pointer; the bar itself stays until the drop.
        expect(during.at(-1)[0].left).toBe(start + 120);
        expect(barCopies()).toHaveLength(0);
    });

    it('fires resizeStarted, resizing and resizeEnded, with the splitter as owner', async () => {
        const $splitter = createSplitter({ width: 200, height: 400 });
        const events = recordEvents($splitter, ['igsplitterresizestarted', 'igsplitterresizing', 'igsplitterresizeended']);

        await dragBar($splitter, 10);

        const types = events.map(({ type }) => type);
        expect(types[0]).toBe('igsplitterresizestarted');
        expect(types.slice(1, -1).every((type) => type === 'igsplitterresizing')).toBe(true);
        expect(types.length).toBeGreaterThan(2);
        expect(types.at(-1)).toBe('igsplitterresizeended');
        expect(events.every(({ ui }) => ui.owner === $splitter.data('igSplitter'))).toBe(true);
    });

    it('stops at the max size of the first panel and at its min size', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ size: 100, max: 90, min: 20 }, { size: 100, collapsible: true }] });
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);

        await dragBar($splitter, 100);
        expect(panelSizes($splitter)).toEqual([90, 200 - 90 - BAR_SIZE]);

        await dragBar($splitter, -100);
        expect(panelSizes($splitter)).toEqual([20, 200 - 20 - BAR_SIZE]);
    });

    it('does not resize, or show a copy of the bar, when a panel is not resizable', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ size: 100, resizable: false }, { size: 100, collapsible: true }] });
        const copies = watchMouseMoves(() => barCopies().length);

        await dragBar($splitter, -10);

        expect(copies.length).toBeGreaterThan(1);
        expect(copies.every((count) => count === 0)).toBe(true);
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);
    });

    it('stops at the end of the splitter when the bar is dragged beyond it to the right', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ collapsible: true }, { collapsible: true }] });
        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);

        await dragBar($splitter, 200);

        expect(panelSizes($splitter)).toEqual([200 - BAR_SIZE, 0]);
    });

    it('stops at the start of the splitter when the bar is dragged beyond it to the left', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ collapsible: true }, { collapsible: true }] });

        await dragBar($splitter, -400);

        expect(panelSizes($splitter)).toEqual([0, 200 - BAR_SIZE]);
    });

    it('ignores a drag shorter than dragDelta', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, dragDelta: 3 });

        await dragBar($splitter, 2);

        expect(panelSizes($splitter)).toEqual([100, 200 - 100 - BAR_SIZE]);
    });

    // Bug 173602: an iframe took the first mouse moves of a drag, so with an iframe in a panel the
    // splitter does not wait for dragDelta.
    it('resizes by less than dragDelta when a panel holds an iframe', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, dragDelta: 3 }, { content: [`<div>${LOREM}</div>`, '<div><iframe></iframe></div>'] });

        await dragBar($splitter, 2);

        expect(panelSizes($splitter)).toEqual([102, 200 - 102 - BAR_SIZE]);
    });

    // Bug 173602: an iframe in a panel took the mouse moves of the drag.
    it('resizes a panel that holds an iframe, which ignores the pointer while the bar is dragged', async () => {
        const $splitter = createSplitter({ width: 200, height: 400, panels: [{ collapsible: true }, { collapsible: true }] },
            { content: [`<div>${LOREM}</div>`, '<div><iframe></iframe></div>'] });
        const $iframe = $splitter.find('iframe');
        const pointerEvents = watchMouseMoves(() => $iframe.css('pointer-events'));

        await dragBar($splitter, 20);

        expect(pointerEvents).toContain('none');
        expect($iframe.css('pointer-events')).toBe('auto');
        expect(panelSizes($splitter)).toEqual([120, 200 - 120 - BAR_SIZE]);
    });
});
