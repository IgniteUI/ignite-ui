// igGridColumnFixing and the width of the grid: changing the width option (in pixels or percent,
// fixing left or right, with and without row virtualization) resizes the grid and its unfixed part
// but keeps the column widths; a grid with a width in percent follows its container; fixing the
// last column of a virtual grid; the horizontal scrollbar under the unfixed part.
//
// The grid makes room for its vertical scrollbar, which takes `scrollbarWidth()` pixels (0 when the
// test browser hides scrollbars): with fixingDirection "left" the last unfixed column reaches under
// the scrollbar, so the horizontal scrollbar stops that much short of the end of the unfixed table;
// in a virtual grid the last column is that much narrower instead.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import {
    colWidths, expectSplitLayout, fixedPart, horizontalScrollbar, scrollbarWidth, unfixedPart,
} from './fixed-layout.js';
import { columnKeysExcept, columns, employees, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSummaries'] });

/** A grid of `columns()` (1240px) with ProductID (120px) fixed; the unfixed columns take 1120px. */
function grid({ columnFixing = {}, features = [], ...options } = {}, parent = fixture()) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }], ...columnFixing }, ...features],
        ...options,
    }, { parent });
}

/** A container of `width` px in the fixture, for grids with a width in percent. */
function container(width) {
    return $('<div></div>').css('width', `${width}px`).appendTo(fixture())[0];
}

/** The rendered width of the column's header cell. */
function headerWidth($grid, key) {
    return $(`#${$grid.attr('id')}_${key}`).outerWidth();
}

/** The part of the header of a virtual grid in which the unfixed headers scroll. */
function visibleHeaders($grid) {
    return $(`#${$grid.attr('id')}_headers_v`);
}

const directions = ['left', 'right'];

describe('igGridColumnFixing and the grid width', () => {
    describe('width in pixels', () => {
        it.each(directions)('resizes the grid and keeps the column widths when the width changes, fixing %s', async (direction) => {
            const $grid = await grid({ columnFixing: { fixingDirection: direction } });
            const unfixedColumns = direction === 'left' ? 1120 - scrollbarWidth() : 1120;

            for (const width of [400, 1000]) {
                $grid.igGrid('option', 'width', width);

                expect($grid.igGrid('container').outerWidth(), `${width}px: grid`).toBe(width);
                expect($grid.igGrid('scrollContainer').outerWidth(), `${width}px: rows of the unfixed part`).toBe(width - 120);
                expect(headerWidth($grid, 'UnitPrice'), `${width}px: Unit Price`).toBe(250);
                expect(horizontalScrollbar($grid).inner.outerWidth(), `${width}px: scroll width`).toBe(unfixedColumns);
            }
        });

        it.each(directions)('resizes a virtual grid and keeps the column widths when the width changes, fixing %s', async (direction) => {
            const $grid = await grid({ width: '1000px', rowVirtualization: true, columnFixing: { fixingDirection: direction } });
            // Fixing right, the vertical scrollbar is between the unfixed and the fixed part.
            const scrollbar = direction === 'right' ? scrollbarWidth() : 0;

            for (const width of ['500px', '1200px']) {
                $grid.igGrid('option', 'width', width);

                expect($grid.igGrid('container')[0].style.width, `${width}: grid`).toBe(width);
                expect(headerWidth($grid, 'UnitPrice'), `${width}: Unit Price`).toBe(250);
                expect(visibleHeaders($grid).outerWidth(), `${width}: unfixed headers`).toBe(parseInt(width, 10) - 120 - scrollbar);
                expect(horizontalScrollbar($grid).inner.outerWidth(), `${width}: scroll width`).toBe($grid.outerWidth());
            }
        });
    });

    describe('width in percent', () => {
        it.each(directions)('resizes the grid and keeps the column widths when the width changes, fixing %s', async (direction) => {
            const $grid = await grid({ width: '50%', columnFixing: { fixingDirection: direction } }, container(1000));
            const unfixedColumns = direction === 'left' ? 1120 - scrollbarWidth() : 1120;

            for (const [width, px] of [['100%', 1000], ['30%', 300]]) {
                $grid.igGrid('option', 'width', width);

                expect($grid.igGrid('container')[0].style.width, `${width}: grid`).toBe(width);
                expect($grid.igGrid('container').outerWidth(), `${width}: grid`).toBe(px);
                // The fixed column plus minimalVisibleAreaWidth (30px).
                expect($grid.igGrid('container').css('min-width'), `${width}: min-width`).toBe('150px');
                expect(headerWidth($grid, 'UnitPrice'), `${width}: Unit Price`).toBe(250);
                expect(horizontalScrollbar($grid).inner.outerWidth(), `${width}: scroll width`).toBe(unfixedColumns);
            }
        });

        it.each([['left', '50%'], ['right', '60%']])('resizes a virtual grid and keeps the column widths when the width changes, fixing %s', async (direction, smaller) => {
            const $grid = await grid({ width: '70%', rowVirtualization: true, columnFixing: { fixingDirection: direction } }, container(1000));

            for (const width of ['100%', smaller]) {
                $grid.igGrid('option', 'width', width);

                expect($grid.igGrid('container')[0].style.width, `${width}: grid`).toBe(width);
                expect(headerWidth($grid, 'UnitPrice'), `${width}: Unit Price`).toBe(250);
                expect(horizontalScrollbar($grid).inner.outerWidth(), `${width}: scroll width`).toBe($grid.outerWidth());
                if (direction === 'left') {
                    expect(headerWidth($grid, 'Position'), `${width}: Position, the last column`).toBe(150 - scrollbarWidth());
                }
            }
        });

        // Bug 187416.
        it('keeps the min-width of the grid at the width of the fixed columns plus minimalVisibleAreaWidth', async () => {
            const $grid = await grid({ width: '100%', height: '600px' }, container(1000));
            const minWidth = () => $grid.igGrid('container')[0].style.minWidth;
            expect(minWidth()).toBe(`${120 + 30}px`);

            $grid.igGridColumnFixing('fixColumn', 'UnitsInStock');
            expect(minWidth()).toBe(`${120 + 120 + 30}px`);

            $grid.igGridColumnFixing('unfixAllColumns');
            expect(minWidth()).toBe('');
        });

        // Bug 187416.
        it('shows the horizontal scrollbar only while the unfixed columns do not fit when the container is resized', async () => {
            const parent = container(1000);
            const $grid = await grid({ width: '100%', height: '600px', accessibilityRendering: true, features: [{ name: 'Summaries' }] }, parent);
            const split = { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID') };
            expect(horizontalScrollbar($grid).container.is(':visible')).toBe(true);

            // 1300 - 120 = 1180px for the 1120px of unfixed columns. The grid checks the size of
            // its container on a timer.
            parent.style.width = '1300px';
            await expect.poll(() => $grid.igGrid('container').outerWidth(), { timeout: 3000 }).toBe(1300);
            await expect.poll(() => horizontalScrollbar($grid).container.is(':visible'), { timeout: 3000 }).toBe(false);
            expectSplitLayout($grid, split);

            parent.style.width = '1000px';
            await expect.poll(() => horizontalScrollbar($grid).container.is(':visible'), { timeout: 3000 }).toBe(true);
            expectSplitLayout($grid, split);
        });
    });

    // Bug 225423.
    it('keeps the column widths when the last column of a virtual grid is fixed, and when it is unfixed', async () => {
        const $grid = await grid({
            width: '400px',
            rowVirtualization: true,
            columnFixing: { columnSettings: [{ columnKey: 'Position', isFixed: true }] },
        });
        // The fixed part is as wide as Position is shown, in its header and its rows, and the
        // horizontal scrollbar scrolls through the unfixed columns.
        const position = headerWidth($grid, 'Position');
        const scrollWidth = () => horizontalScrollbar($grid).inner.outerWidth();
        expect(position).toBeGreaterThanOrEqual(150 - scrollbarWidth());
        expect(position).toBeLessThanOrEqual(150);
        expect(colWidths(fixedPart($grid).header)).toEqual([position]);
        expect(fixedPart($grid).header.outerWidth()).toBe(position);
        expect(colWidths(fixedPart($grid).body)).toEqual([position]);
        expect(scrollWidth()).toBe(1240 - 150);
        expect(unfixedPart($grid).body.outerWidth()).toBe(1240 - 150);

        $grid.igGridColumnFixing('fixColumn', 'ProductID');

        expect(colWidths(fixedPart($grid).header)).toEqual([position, 120]);
        expect(colWidths(fixedPart($grid).body)).toEqual([position, 120]);
        expect(scrollWidth()).toBe(1240 - 150 - 120);
        expect(unfixedPart($grid).body.outerWidth()).toBe(1240 - 150 - 120);

        $grid.igGridColumnFixing('unfixAllColumns');

        expect(headerWidth($grid, 'Position')).toBe(position);
        expect(headerWidth($grid, 'ProductID')).toBe(120);
        expect(scrollWidth()).toBe(1240 - 150 + position);
        expect(unfixedPart($grid).body.outerWidth()).toBe(1240 - 150 + position);
    });

    // Bug 219547.
    it('fixes the last column of a grid with continuous virtualization to the right at the width it was shown', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '150px' },
                { headerText: 'UnitsInStock', key: 'UnitsInStock', dataType: 'string', width: '330px' },
                { headerText: 'UnitPrice', key: 'UnitPrice', dataType: 'bool', width: '330px' },
                { headerText: 'Seller', key: 'Seller', dataType: 'string', width: '150px' },
            ],
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            dataSource: records(),
            width: '1000px',
            height: '400px',
            features: [{ name: 'ColumnFixing', fixingDirection: 'right' }],
        });
        // The 960px of columns are narrower than the grid, so the last column is widened to fill it.
        const seller = colWidths(unfixedPart($grid).header)[3];
        expect(seller).toBe(1000 - 960 - scrollbarWidth() + 150);

        expect($grid.igGridColumnFixing('fixColumn', 'Seller').result).toBe(true);

        expect(fixedPart($grid).body.outerWidth()).toBe(seller);
        expect(colWidths(fixedPart($grid).body)).toEqual([seller]);
        expect(fixedPart($grid).body.find('td').first().text()).toBe('Krisi0');
    });

    // Bug 231651. The rows scroll, so the unfixed columns are widened to fill the width beside the
    // fixed part and the vertical scrollbar.
    it.each([['with fixed headers', true], ['without fixed headers', false]])('leaves no gap between the parts with fixingDirection "right" and autofitLastColumn, %s', async (_, fixedHeaders) => {
        const $grid = await createGrid({
            width: '500px',
            height: 250,
            fixedHeaders,
            autoGenerateColumns: false,
            autofitLastColumn: true,
            dataSource: employees(20),
            columns: [
                { headerText: 'Employee ID', key: 'ID', dataType: 'number', width: '150px' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '150px' },
                { headerText: 'Title', key: 'Title', dataType: 'string', width: '150px' },
            ],
            features: [{ name: 'ColumnFixing', fixingDirection: 'right', columnSettings: [{ columnKey: 'ID', isFixed: true }] }],
        });

        const rows = $grid.igGrid('scrollContainer')[0];
        expect(rows.scrollHeight).toBeGreaterThan(rows.clientHeight);
        const unfixedRight = $grid[0].getBoundingClientRect().right;
        const fixedLeft = $grid.igGrid('fixedContainer')[0].getBoundingClientRect().left;
        expect(Math.abs(fixedLeft - unfixedRight)).toBeLessThanOrEqual(1);
        expect($grid.parent().width() - $grid.width()).toBeLessThanOrEqual(0);
        expect(horizontalScrollbar($grid).container.is(':visible')).toBe(false);
    });

    // Work items 204865 and 215019: the horizontal scrollbar was missing when the grid was created
    // in a hidden container (in a tile of igTileManager).
    it('shows the horizontal scrollbar when a grid created in a hidden container is shown', async () => {
        /** The scrollbar and the rows above it, as the user sees them. */
        const layout = ($grid) => {
            const { container: $scrollbar, inner } = horizontalScrollbar($grid);
            return {
                scrollbar: $scrollbar.is(':visible') && [$scrollbar.outerWidth(), $scrollbar.outerHeight(), inner.outerWidth()],
                rows: $grid.igGrid('scrollContainer').outerWidth(),
            };
        };
        // The same grid, created visible.
        const expected = layout(await grid({ width: '500px' }));
        expect(expected.rows).toBe(500 - 120);
        expect(expected.scrollbar).not.toBe(false);

        const parent = container(1000);
        parent.style.display = 'none';
        const $grid = await grid({ width: '500px' }, parent);

        parent.style.display = '';

        // The grid notices on a timer that it has become visible.
        await expect.poll(() => layout($grid), { timeout: 3000 }).toEqual(expected);
    });
});
