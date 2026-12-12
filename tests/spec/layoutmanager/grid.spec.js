// igLayoutManager grid layout: rows and columns worked out from the items and the size, moved again
// (animated) when the width, height or gridLayout change; columnWidth and columnHeight in pixels,
// percent, * and arrays of them, with items spanning rows and columns; and destroy.
import { describe, expect, it } from 'vitest';
import { createLayoutManager, loadLayoutManager, windowResizeHandlers } from './layoutmanager.js';

const $ = await loadLayoutManager();

const ONE_BY_ONE = Array.from({ length: 5 }, () => ({ rowSpan: 1, colSpan: 1 }));
const distinct = (values) => [...new Set(values)].length;
/**
 * Waits for the items to stop moving: as an animation ends, the layout manager may reflow again, and
 * a test that ends first leaves that to the next one (uncaught errors in a full run).
 */
const settled = ($layout) => expect.poll(() => $layout.children().is(':animated')).toBe(false);
const positions = ($layout) => $layout.children().toArray().map((item) => ({ left: item.style.left, top: item.style.top }));

describe('igLayoutManager grid layout', () => {
    /** Five items in 3 rows: 2 columns. */
    const fiveItems = () => createLayoutManager(
        { layoutMode: 'grid', height: 600, width: 1000, items: ONE_BY_ONE, gridLayout: { rows: 3, animationDuration: 100 } },
        { css: { top: 0, left: 0, position: 'absolute', width: '600px' } },
    );

    it('works out the columns from the items and the rows, and sizes the items to fill it less the margins', () => {
        const $layout = fiveItems();

        expect($layout.children()).toHaveLength(5);
        expect(distinct(positions($layout).map(({ left }) => left))).toBe(2);
        expect(distinct(positions($layout).map(({ top }) => top))).toBe(3);
        expect($layout.children().first().width()).toBe(490);
        expect($layout.children().first().height()).toBe(190);
    });

    it('keeps the rows when the width changes, and moves the items down, animated, when the height does', async () => {
        const $layout = fiveItems();
        const third = () => $layout.children().eq(2).css('top');

        $layout.igLayoutManager('option', 'width', 800);
        expect(third()).toBe('200px');
        $layout.igLayoutManager('option', 'height', 800);
        expect(third()).toBe('200px');

        // animationDuration is 100 ms.
        await expect.poll(third).toBe('266px');
        await settled($layout);
    });

    it('takes a width set while its items move, once they stop', async () => {
        const $layout = fiveItems();

        $layout.igLayoutManager('option', 'height', 800);
        $layout.igLayoutManager('option', 'width', 800);
        await settled($layout);

        expect($layout.children().first().width()).toBe(390);
        expect($layout.children().eq(2).css('top')).toBe('266px');
    });

    it('sizes the items to a columnHeight set in gridLayout', async () => {
        const $layout = fiveItems();
        $layout.igLayoutManager('option', 'width', 800);

        $layout.igLayoutManager('option', 'gridLayout', { columnHeight: 250 });

        expect($layout.children()).toHaveLength(5);
        expect(distinct(positions($layout).map(({ left }) => left))).toBe(2);
        expect($layout.children().first().width()).toBe(390);
        expect($layout.children().first().height()).toBe(240);
        $layout.igLayoutManager('option', 'height', 800);
        expect($layout.children().eq(2).css('top')).toBe('250px');
        await settled($layout);
    });

    it('takes away the items it rendered from items on destroy', () => {
        const $layout = fiveItems();
        expect($layout.children()).toHaveLength(5);

        $layout.igLayoutManager('destroy');

        expect($layout.children()).toHaveLength(0);
    });

    it('renders rows times cols items without items, and takes them away on destroy', () => {
        const $layout = createLayoutManager({ layoutMode: 'grid', height: 600, width: 900, gridLayout: { rows: 3, cols: 3 } });

        expect($layout.children()).toHaveLength(9);
        expect($layout.children().first().outerWidth()).toBe(300);
        expect($layout.children().first().outerHeight()).toBe(200);

        $layout.igLayoutManager('destroy');
        expect($layout.children()).toHaveLength(0);
    });

    it('stops following the size of the window on destroy', () => {
        const before = windowResizeHandlers();
        const $layout = createLayoutManager({ layoutMode: 'grid', height: 600, width: 900, gridLayout: { rows: 3, cols: 3 } });
        expect(windowResizeHandlers()).toBe(before + 1);

        $layout.igLayoutManager('destroy');

        expect(windowResizeHandlers()).toBe(before);
    });
});

describe('igLayoutManager grid layout with columnWidth and columnHeight lists', () => {
    const ITEMS = [
        { rowSpan: 2, colSpan: 2, colIndex: 0, rowIndex: 0 },
        { rowSpan: 1, colSpan: 1, rowIndex: 0, colIndex: 2 },
        { rowSpan: 1, colSpan: 1, rowIndex: 1, colIndex: 2 },
        { rowSpan: 1, colSpan: 3, colIndex: 0, rowIndex: 2 },
    ];

    /** Four items spanning rows and columns of an 800×500 grid. */
    function spanned() {
        const $layout = createLayoutManager({
            layoutMode: 'grid', width: '800px', height: '500px', items: ITEMS,
            gridLayout: { columnHeight: ['20%', '200px', '*'], columnWidth: ['20%', '*', '*'] },
        }, { markup: [1, 2, 3, 4].map((n) => `<div class="layout-manager-item">${n}</div>`).join('') });
        return $layout;
    }

    /** Each item's outer size and its position, which the layout gives relative to the document. */
    function boxes($layout) {
        const offset = $layout.igOffset();
        return $layout.data('igLayoutManager')._opt.gridLayout.elements.toArray().map((item) => {
            const $item = $(item);
            return [$item.outerWidth(), $item.outerHeight(), parseFloat($item.css('top')) - offset.top, parseFloat($item.css('left')) - offset.left];
        });
    }

    it('sizes the columns and rows of percents, pixels and *', () => {
        const $layout = spanned();
        const { gridLayout } = $layout.data('igLayoutManager')._opt;

        expect([gridLayout.cols, gridLayout.rows, gridLayout.elements.length]).toEqual([3, 3, 4]);
        expect(boxes($layout)).toEqual([[480, 300, 0, 0], [320, 100, 0, 480], [320, 200, 100, 480], [800, 200, 300, 0]]);
    });

    it.each([
        ['columnWidth *', { columnHeight: ['20%', '200px', '*'], columnWidth: '*', cols: 3 },
            [[532, 300, 0, 0], [266, 100, 0, 532], [266, 200, 100, 532], [798, 200, 300, 0]]],
        ['columnHeight *', { columnHeight: '*', columnWidth: ['20%', '*', '*'], rows: 3 },
            [[480, 332, 0, 0], [320, 166, 0, 480], [320, 166, 166, 480], [800, 166, 332, 0]]],
        ['both *', { columnHeight: '*', columnWidth: '*', rows: 3, cols: 3 },
            [[532, 332, 0, 0], [266, 166, 0, 532], [266, 166, 166, 532], [798, 166, 332, 0]]],
    ])('sizes them again when gridLayout is set with %s', (name, gridLayout, expected) => {
        const $layout = spanned();

        $layout.igLayoutManager('option', 'gridLayout', gridLayout);

        expect(boxes($layout)).toEqual(expected);
    });
});
