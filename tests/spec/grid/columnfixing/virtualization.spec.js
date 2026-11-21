// igGridColumnFixing with row virtualization, fixed and continuous: fixing a column splits the rows
// the grid renders, both parts render the same records while the grid scrolls down to the last
// record and back, unfixAllColumns joins the grid again, a grid with a fixed column binds to an
// empty data source, and with fixingDirection "right" hiding a column keeps the headers over their
// cells, the widths of both parts and the horizontal scrollbar right.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createGrid, loadIgnite, nextFrame } from '#harness';
import {
    bodyRows, colWidths, expectSplitLayout, fixColumn, headerCell, hideColumn, horizontalScrollbar, scrollbarWidth, unfixColumn,
} from './fixed-layout.js';
import { columnKeys, columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridHiding'] });

/** More records than a grid renders at a time, so that it renders only those around the rows in view. */
const RECORDS = 200;

function grid({ columnFixing = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        primaryKey: 'ProductID',
        dataSource: records(RECORDS),
        width: '800px',
        height: '300px',
        rowVirtualization: true,
        features: [{ name: 'ColumnFixing', ...columnFixing }, ...features],
        ...options,
    });
}

/** ProductID fixed from the start. */
const productIdFixed = { columnSettings: [{ columnKey: 'ProductID', isFixed: true }] };

/** The vertical scrollbar of a virtual grid. */
function verticalScrollbar($grid) {
    return $(`#${$grid.attr('id')}_scrollContainer`);
}

/** The area that shows the rows of the unfixed part. */
function displayContainer($grid) {
    return $(`#${$grid.attr('id')}_displayContainer`);
}

/** The index of the first record the grid renders (the records' ProductIDs are their indexes). */
function firstRenderedRecord($grid) {
    return Number(bodyRows($grid).unfixed.first().attr('data-id'));
}

/**
 * Turns the mouse wheel over `element` a notch at a time, `notches` times, `delta` px a notch (less
 * than 0 up). The element has to stay in the page: rows do not, the grid renders them again as it
 * scrolls.
 */
async function turnWheel(element, notches, delta) {
    await userEvent.hover(element);
    for (let i = 0; i < notches; i++) {
        await userEvent.wheel(element, { delta: { y: delta } });
        await nextFrame();
    }
}

/** The left edge and the width of each shown header cell of the unfixed part and of the cells of its first row (px). */
function unfixedColumnBoxes($grid) {
    const box = (element) => {
        const { left, width } = element.getBoundingClientRect();
        return [Math.round(left), Math.round(width)];
    };
    const key = (element) => (element.id || element.getAttribute('aria-describedby')).slice($grid.attr('id').length + 1);
    return {
        headers: $grid.igGrid('headersTable').children('thead').children('tr').first().children('th:visible')
            .map((_, th) => [[key(th), ...box(th)]]).get(),
        cells: bodyRows($grid).unfixed.first().children('td:visible').map((_, td) => [[key(td), ...box(td)]]).get(),
    };
}

describe.each(['fixed', 'continuous'])('igGridColumnFixing with virtualizationMode "%s"', (virtualizationMode) => {
    // The old page's grid: without fixed headers, rows of about 40px.
    async function unitsInStockFixed() {
        const $grid = await grid({ virtualizationMode, avgRowHeight: '40px', fixedHeaders: false });
        await fixColumn($grid, 'UnitsInStock');
        return $grid;
    }
    // A virtual grid narrows its last column for the vertical scrollbar.
    const split = { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock'), widths: false };

    it('splits the rows it renders when a column is fixed with its pin button', async () => {
        const $grid = await unitsInStockFixed();

        expectSplitLayout($grid, split);
        expect(bodyRows($grid).unfixed.length, 'rendered rows').toBeLessThan(RECORDS / 2);
    });

    it('renders the same records in both parts while it scrolls to the last record and back', async () => {
        const $grid = await unitsInStockFixed();
        const $scrollbar = verticalScrollbar($grid);

        // Down with the mouse wheel over the unfixed rows (50px a notch).
        await turnWheel(displayContainer($grid)[0], 3, 100);
        await expect.poll(() => $scrollbar.scrollTop()).toBeGreaterThanOrEqual(100);
        expectSplitLayout($grid, { ...split, firstRecord: firstRenderedRecord($grid) });

        // To the end with the scrollbar, as the old test did.
        $scrollbar.scrollTop($scrollbar[0].scrollHeight);
        await expect.poll(() => bodyRows($grid).unfixed.last().attr('data-id')).toBe(String(RECORDS - 1));
        expectSplitLayout($grid, { ...split, firstRecord: RECORDS - bodyRows($grid).unfixed.length });
        // The last record is in view, at the bottom of the rows.
        const lastRowBottom = bodyRows($grid).unfixed.last()[0].getBoundingClientRect().bottom;
        expect(Math.abs(lastRowBottom - displayContainer($grid)[0].getBoundingClientRect().bottom)).toBeLessThanOrEqual(1);
        const end = $scrollbar.scrollTop();

        // Up with the mouse wheel over the fixed rows.
        await turnWheel($grid.igGrid('fixedBodyContainer')[0], 3, -100);
        await expect.poll(() => $scrollbar.scrollTop()).toBeLessThanOrEqual(end - 100);
        expectSplitLayout($grid, { ...split, firstRecord: firstRenderedRecord($grid) });
    });
});

describe('igGridColumnFixing with row virtualization', () => {
    // The old test's comment named bug 158504 (allowFixing and multi-column headers), which
    // multi-column-headers.spec.js covers; the test itself unfixed the columns of a virtual grid.
    it.each([
        ['continuous row virtualization', { virtualizationMode: 'continuous' }],
        ['fixed row virtualization', { virtualizationMode: 'fixed' }],
        ['continuous row virtualization, fixing right', { virtualizationMode: 'continuous', fixingDirection: 'right' }],
    ])('unfixes every column with unfixAllColumns, keeping their order, in front of the unfixed columns, with %s', async (_, { virtualizationMode, fixingDirection }) => {
        const fixed = ['UnitsInStock', 'ProductDescription'];
        const $grid = await grid({
            virtualizationMode,
            columnFixing: { fixingDirection, columnSettings: fixed.map((columnKey) => ({ columnKey, isFixed: true })) },
            features: [{ name: 'Hiding' }],
        });
        expectSplitLayout($grid, { fixed, unfixed: columnKeysExcept(...fixed), widths: false });

        $grid.igGridColumnFixing('unfixAllColumns');

        expectSplitLayout($grid, { fixed: [], unfixed: [...fixed, ...columnKeysExcept(...fixed)], widths: false });
    });

    // Bug 211113: binding to an empty data source threw with a fixed column and continuous
    // virtualization.
    it('binds to an empty data source with a fixed column and continuous row virtualization', async () => {
        const $grid = await grid({ width: '1500px', height: '600px', virtualizationMode: 'continuous', columnFixing: productIdFixed });
        const split = { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID'), widths: false };
        expect(bodyRows($grid).fixed.length).toBeGreaterThan(0);

        expect(() => {
            $grid.igGrid('option', 'dataSource', new $.ig.DataSource({ dataSource: [] }));
            $grid.igGrid('dataBind');
        }).not.toThrow();

        expect(bodyRows($grid).fixed.length + bodyRows($grid).unfixed.length, 'rows').toBe(0);
        expectSplitLayout($grid, split);
    });

    describe('hiding a column with fixingDirection "right" and continuous row virtualization', () => {
        /** The old tests' grid: six columns, ProductID fixed on the right from the start, 800 × 600px. */
        function rightFixedGrid() {
            return grid({
                columns: columns().slice(0, 6),
                height: '600px',
                virtualizationMode: 'continuous',
                columnFixing: { fixingDirection: 'right', ...productIdFixed },
                features: [{ name: 'Hiding' }],
            });
        }

        // Bug 216297: hiding a column after unfixing it with fixingDirection "right" hid the
        // horizontal scrollbar or did not render it properly.
        it('keeps the headers over their cells and the horizontal scrollbar as wide as the rows when the fixed column is unfixed and hidden', async () => {
            const $grid = await rightFixedGrid();

            await unfixColumn($grid, 'ProductID');
            await hideColumn($grid, 'ProductID');

            // The unfixed column becomes the first unfixed column.
            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys().slice(0, 6), widths: false });
            let boxes = unfixedColumnBoxes($grid);
            expect(boxes.headers.map(([key]) => key)).toEqual(columnKeys().slice(1, 6));
            expect(boxes.cells).toEqual(boxes.headers);
            const { container: $scrollbar, inner: $inner } = horizontalScrollbar($grid);
            expect($scrollbar.is(':visible'), 'horizontal scrollbar shown').toBe(true);
            expect($scrollbar.outerWidth(), 'horizontal scrollbar').toBe(800 - scrollbarWidth());
            expect($inner.outerWidth(), 'width it scrolls through').toBe($grid.outerWidth());

            // Scrolled to the end, the last column ends where the rows in view end.
            await userEvent.wheel(displayContainer($grid)[0], { delta: { x: 300 } });
            await expect.poll(() => $scrollbar.scrollLeft()).toBe($scrollbar[0].scrollWidth - $scrollbar[0].clientWidth);
            expect($scrollbar.scrollLeft(), 'scrolled').toBeGreaterThan(0);
            boxes = unfixedColumnBoxes($grid);
            expect(boxes.cells).toEqual(boxes.headers);
            const [, left, width] = boxes.headers[boxes.headers.length - 1];
            expect(left + width).toBe(Math.round(displayContainer($grid)[0].getBoundingClientRect().right));
        });

        // Bug 215774: hiding a column with a column fixed on the right made the fixed part narrower
        // and hid the feature chooser button of the last unfixed column.
        it('keeps the widths of both parts and shows the feature chooser button of the last unfixed column when a column is hidden', async () => {
            const $grid = await rightFixedGrid();

            await hideColumn($grid, 'UnitsInStock');

            expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeys().slice(1, 6) });
            expect(colWidths($grid.igGrid('headersTable'))).toEqual([150, 150, 250, 150]);
            expect(headerCell($grid, 'ProductID').outerWidth(), 'fixed header').toBe(120);
            expect($grid.igGrid('fixedBodyContainer').outerWidth(), 'fixed rows').toBe(120);
            const { container: $scrollbar, inner: $inner } = horizontalScrollbar($grid);
            expect($inner.outerWidth(), 'width the horizontal scrollbar scrolls through').toBe(700);
            expect($scrollbar[0].clientWidth, 'width of the unfixed part in view').toBe(800 - 120 - scrollbarWidth());

            // Scrolled to the end, the last unfixed column ends where the fixed part starts, and its
            // feature chooser button is in view.
            await userEvent.wheel(displayContainer($grid)[0], { delta: { x: 300 } });
            await expect.poll(() => $scrollbar.scrollLeft()).toBe(700 - $scrollbar[0].clientWidth);
            const fixedLeft = $grid.igGrid('fixedBodyContainer')[0].getBoundingClientRect().left;
            expect(headerCell($grid, 'Seller')[0].getBoundingClientRect().right).toBeCloseTo(fixedLeft, 0);
            const button = $(`#${$grid.attr('id')}_featureChooser_headerButton_Seller`)[0];
            const { left, top, width, height } = button.getBoundingClientRect();
            expect(button.contains(document.elementFromPoint(left + width / 2, top + height / 2)), 'feature chooser button in view').toBe(true);
            expect(left + width).toBeLessThanOrEqual(fixedLeft);
        });
    });
});
