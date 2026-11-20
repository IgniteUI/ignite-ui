// igGrid on a touch-only device (see touchOnly in scroll.js), where igScroll moves the rows with a
// transform: the grid sets igScroll's position when what it shows changes (a column unfixed, a row
// deleted, a new data source), when a row selected through the API must come into view, and from
// scrollSettings when it is created. The checks read igScroll's position and where the rows are on
// the page.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { box, igScrollPosition, isInView, parts, productGrid, products, rowsOffset, touchOnly } from './scroll.js';

await loadIgnite({ modules: ['igGridColumnFixing', 'igGridUpdating', 'igGridSelection'] });

/** Scrolls the rows of `$grid` to the end through igScroll. */
function scrollToEnd($grid) {
    parts($grid).scroll().igScroll('option', 'scrollTop', 100000);
}

/** The scroll position at the end of the rows: the rows' height less their viewport's (as igScroll measures them). */
function endOfRows($grid) {
    return $grid.height() - parts($grid).scroll().height();
}

/** Checks that the rows of `$grid` are scrolled to their end, igScroll's position and on the page. */
function expectScrolledToEnd($grid) {
    const $scroll = parts($grid).scroll();
    expect(igScrollPosition($scroll)).toBeGreaterThan(0);
    expect(Math.abs(igScrollPosition($scroll) - endOfRows($grid))).toBeLessThanOrEqual(1);
    // No empty space under the last row.
    expect(Math.abs(box($grid.igGrid('rows').last()).bottom - box($scroll).bottom)).toBeLessThanOrEqual(1);
}

/**
 * Waits until igScroll has scrolled the rows of `$grid` so that `row` is in view. Focusing the row
 * scrolls the viewport natively first; igScroll then turns that into its own position on the next
 * frame, so the check waits for igScroll and then checks that the rows are where it says.
 */
async function expectScrolledTo($grid, row) {
    const $scroll = parts($grid).scroll();
    await expect.poll(() => igScrollPosition($scroll)).toBeGreaterThan(0);
    await expect.poll(() => rowsOffset($grid).top).toBeCloseTo(igScrollPosition($scroll), 0);
    expect(isInView(row, $scroll)).toBe(true);
}

describe('igGrid scroll position on a touch-only device', () => {
    // Bug 227013: unfixing a column on a touch-only device left igScroll at its old position.
    it('scrolls back to the top left when a column is unfixed', async () => {
        touchOnly();
        const $grid = await productGrid({
            dataSource: products(50),
            width: '600px',
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }],
        });
        const $scroll = parts($grid).scroll();
        $scroll.igScroll('option', 'scrollTop', 200);
        $scroll.igScroll('option', 'scrollLeft', 100);
        expect(igScrollPosition($scroll, 'scrollTop')).toBe(200);
        expect(igScrollPosition($scroll, 'scrollLeft')).toBe(100);
        expect(rowsOffset($grid).top).toBeCloseTo(200, 0);
        expect(rowsOffset($grid).left).toBeCloseTo(100, 0);

        $grid.igGridColumnFixing('unfixColumn', 'ProductID', false);

        expect(igScrollPosition($scroll, 'scrollTop')).toBeCloseTo(0, 0);
        expect(igScrollPosition($scroll, 'scrollLeft')).toBeCloseTo(0, 0);
        expect(rowsOffset($grid).top).toBeCloseTo(0, 0);
        expect(rowsOffset($grid).left).toBeCloseTo(0, 0);
    });

    // Bug 227168: deleting the last row while scrolled to the end left empty space under the rows.
    it('stays at the end of the rows when the last row is deleted through igGridUpdating', async () => {
        touchOnly();
        const $grid = await productGrid({ features: [{ name: 'Updating' }] });
        scrollToEnd($grid);
        expectScrolledToEnd($grid);

        $grid.igGridUpdating('deleteRow', 500);

        expect($grid.igGrid('rowById', 500)).toHaveLength(0);
        expectScrolledToEnd($grid);
    });

    // Bug 227168, with the row deleted from the data source and committed.
    it('stays at the end of the rows when the last row is deleted from the data source and committed', async () => {
        touchOnly();
        const $grid = await productGrid({ features: [{ name: 'Updating' }] });
        scrollToEnd($grid);

        $grid.data('igGrid').dataSource.deleteRow(500);
        $grid.igGrid('commit');

        expect($grid.igGrid('rowById', 500)).toHaveLength(0);
        expectScrolledToEnd($grid);
    });

    // Bug 234065: setting a shorter data source while scrolled to the end left a blank area.
    it('scrolls back to the top when a shorter data source is set while scrolled to the end', async () => {
        touchOnly();
        const $grid = await productGrid();
        scrollToEnd($grid);
        expect(igScrollPosition(parts($grid).scroll())).toBeGreaterThan(0);

        $grid.igGrid('option', 'dataSource', products(8));

        expect($grid.igGrid('rows')).toHaveLength(8);
        expect(igScrollPosition(parts($grid).scroll())).toBeCloseTo(0, 0);
        expect(rowsOffset($grid).top).toBeCloseTo(0, 0);
    });

    describe('selectRow', () => {
        // Bug 245327: selecting a row through the API did not scroll it into view.
        it('scrolls down to a row selected through the API', async () => {
            touchOnly();
            const $grid = await productGrid({ features: [{ name: 'Selection', mode: 'row' }] });
            const $scroll = parts($grid).scroll();
            expect(isInView($grid.igGrid('rowAt', 60), $scroll)).toBe(false);

            $grid.igGridSelection('selectRow', 60);

            await expectScrolledTo($grid, $grid.igGrid('rowAt', 60));
        });

        // Bug 245327: igScroll moves the rows with a transform, and the grid did not scroll up to a row
        // selected above the rows in view.
        it('scrolls up to a row selected through the API', async () => {
            touchOnly();
            const $grid = await productGrid({ features: [{ name: 'Selection', mode: 'row' }] });
            const $scroll = parts($grid).scroll();
            scrollToEnd($grid);
            expect(isInView($grid.igGrid('rowAt', 60), $scroll)).toBe(false);

            $grid.igGridSelection('selectRow', 60);

            await expectScrolledTo($grid, $grid.igGrid('rowAt', 60));
        });
    });

    // Bug 244504: scrollSettings.scrollTop did not scroll the rows when the grid was created.
    it('starts scrolled to scrollSettings.scrollTop', async () => {
        touchOnly();
        const $grid = await productGrid({ scrollSettings: { scrollTop: 2000 } });
        const $scroll = parts($grid).scroll();

        await expect.poll(() => rowsOffset($grid).top).toBeCloseTo(2000, 0);
        expect(igScrollPosition($scroll)).toBe(2000);
    });
});
