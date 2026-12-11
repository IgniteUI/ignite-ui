// Fixed row virtualization in igGrid: a grid 100% wide with columns in pixels scrolls horizontally,
// and a grid with fewer records than fit renders them at their own height, also after sorting.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite, nextFrame } from '#harness';
import { contacts } from './data.js';
import { displayContainer } from './virtualization.js';

const $ = await loadIgnite({ modules: ['igGridSorting'] });

describe('igGrid with fixed row virtualization', () => {
    it('shows a horizontal scrollbar that scrolls to the last column in a grid 100% wide with columns in pixels', async () => {
        const $grid = await createGrid({
            dataSource: contacts(100),
            primaryKey: 'ProductID',
            width: '100%',
            height: '330px',
            avgRowHeight: '33px',
            autoGenerateColumns: false,
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '400px' },
                { headerText: 'Field1', key: 'Field1', dataType: 'string', width: '400px' },
                { headerText: 'Field2', key: 'Field2', dataType: 'string', width: '400px' },
                { headerText: 'Field3', key: 'Field3', dataType: 'string', width: '400px' },
                { headerText: 'Field4', key: 'Field4', dataType: 'string', width: '400px' },
            ],
        });
        const id = $grid.attr('id');
        const scrollbar = document.getElementById(`${id}_hscroller`);
        const rows = displayContainer($grid);
        // The columns are wider than the page.
        expect($grid.igGrid('container').width()).toBeLessThan(2000);
        expect($(scrollbar).is(':visible'), 'horizontal scrollbar shown').toBe(true);
        expect(scrollbar.scrollWidth, 'width the scrollbar scrolls through').toBe(rows.scrollWidth);
        expect(scrollbar.clientWidth, 'width in view').toBe(rows.clientWidth);

        // Dragged to the end, as far as it goes.
        scrollbar.scrollLeft = scrollbar.scrollWidth;
        await expect.poll(() => rows.scrollLeft).toBe(scrollbar.scrollWidth - scrollbar.clientWidth);
        await nextFrame();

        // The last column ends where the rows in view end, its header above its cells.
        const right = rows.getBoundingClientRect().left + rows.clientWidth;
        const header = document.getElementById(`${id}_Field4`).getBoundingClientRect();
        const cell = $grid.children('tbody').children('tr').first().children('td').last()[0].getBoundingClientRect();
        expect(cell.right).toBeCloseTo(right, 0);
        expect(header.left).toBeCloseTo(cell.left, 0);
        expect(header.right).toBeCloseTo(cell.right, 0);
    });

    describe('with fewer records than fit', () => {
        /** The old page's grid: three records, half as wide as its container and as high as it (500px). */
        async function fewRecordsGrid() {
            const $container = $('<div style="height: 500px;"></div>').appendTo(fixture());
            return createGrid({
                virtualization: true,
                virtualizationMode: 'fixed',
                avgRowHeight: 30,
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'ID', key: 'ID', width: '50%', dataType: 'number' },
                    { headerText: 'Field1', key: 'Field1', width: '50%', dataType: 'string' },
                ],
                features: [{ name: 'Sorting' }],
                dataSource: contacts(3),
                width: '50%',
                height: '100%',
            }, { parent: $container[0] });
        }
        const rowHeights = ($grid) => $grid.children('tbody').children('tr').map((_, tr) => tr.getBoundingClientRect().height).get();
        const ids = ($grid) => $grid.children('tbody').children('tr').map((_, tr) => $(tr).children('td').first().text()).get();

        /** Checks that the rows are as high as a line of text each, far less than the grid. */
        function expectRowsNotStretched($grid) {
            const heights = rowHeights($grid);
            expect(new Set(heights.map(Math.round)).size, 'different row heights').toBe(1);
            expect(heights[0], 'row height').toBeLessThan(40);
            expect(heights.reduce((sum, height) => sum + height, 0), 'height of the rows').toBeLessThan(displayContainer($grid).clientHeight / 2);
        }

        // Bug 190052: with few records the rows grew to fill the height of the grid.
        it('renders the records at the height of a row, not stretched to the height of the grid', async () => {
            const $grid = await fewRecordsGrid();

            expect(ids($grid)).toEqual(['1', '2', '3']);
            expectRowsNotStretched($grid);
        });

        // Bug 219580: after sorting, the rows grew to fill the height of the grid.
        it('keeps the height of the rows when they are sorted', async () => {
            const $grid = await fewRecordsGrid();
            const heights = rowHeights($grid);

            $grid.igGridSorting('sortColumn', 1, 'descending');

            expect(ids($grid)).toEqual(['3', '2', '1']);
            expect(rowHeights($grid)).toEqual(heights);
            expectRowsNotStretched($grid);
        });
    });
});
