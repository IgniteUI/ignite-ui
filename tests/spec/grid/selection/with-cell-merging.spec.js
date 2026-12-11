// igGridSelection in cell mode with igGridCellMerging's physical merging, driven with the arrow keys:
// a merged cell is one stop. Left and Right pass through a merged cell and go on in the row they
// came from. Up and Down leave a merged cell from its first or last row. Left and Right from a
// merged cell reached with Up go on in its last row, and after Down in its first row; at the end
// of a row they go on to the row above or below that. At the edges of the grid the keys wrap
// around: Up and Down to the other end of the column, Left and Right to the other end of the grid,
// and the grid scrolls the cell they wrap to into view.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { inView, mergingGrid, mergingProducts } from './cell-merging.js';
import { cellOf, pressFrom } from './selection.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridCellMerging'] });

/** The columns with UnitPrice (merged in rows 2–10 and 12–20) first and Country last, or left out. */
const PRICE_FIRST = ['UnitPrice', 'ProductID', 'UnitsInStock', 'ProductDescription', 'Country'];
const PRICE_FIRST_NO_COUNTRY = ['UnitPrice', 'ProductID', 'UnitsInStock', 'ProductDescription'];
const PRICE_LAST = ['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice'];

/** `mergingProducts()` with product 2 at $ 1000, so that UnitPrice is merged in rows 0–10. */
function mergedFirstRow() {
    const data = mergingProducts();
    data[1].UnitPrice = '$ 1000';
    return data;
}

/** `inView` for the active cell: the grid scrolls it into view. */
function activeInView($grid) {
    return inView($grid, $grid.igGridSelection('activeCell').element);
}

describe('igGridSelection with igGridCellMerging (physical merging)', () => {
    describe('Left and Right through merged cells', () => {
        it('goes through a merged cell with Right on to the next cell in the row it came from', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 3, 'UnitsInStock'), ['ArrowRight', 'ArrowRight', 'ArrowRight'])).toEqual([
                'row 3 › UnitsInStock', 'row 3 › ProductDescription', 'row 2 › UnitPrice', 'row 3 › Country',
            ]);
        });

        it('goes through a merged cell with Left on to the previous cell in the row it came from', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 3, 'Country'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 3 › Country', 'row 2 › UnitPrice', 'row 3 › ProductDescription',
            ]);
        });

        it('goes through two merged cells of different sizes with Right on to the next cell in the row it came from', async () => {
            const $grid = await mergingGrid();

            // ProductDescription is merged in rows 16–17, UnitPrice in rows 12–20.
            expect(await pressFrom($grid, cellOf($grid, 17, 'UnitsInStock'), ['ArrowRight', 'ArrowRight', 'ArrowRight'])).toEqual([
                'row 17 › UnitsInStock', 'row 16 › ProductDescription', 'row 12 › UnitPrice', 'row 17 › Country',
            ]);
        });

        it('goes through two merged cells of different sizes with Left on to the previous cell in the row it came from', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 17, 'Country'), ['ArrowLeft', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 17 › Country', 'row 12 › UnitPrice', 'row 16 › ProductDescription', 'row 17 › UnitsInStock',
            ]);
        });

        it('goes on with Right from a clicked merged cell through a larger one to the next cell in the first row of the clicked one', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 16, 'ProductDescription'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 16 › ProductDescription', 'row 12 › UnitPrice', 'row 16 › Country',
            ]);
        });

        it('goes on with Left from a clicked merged cell through a larger one to the previous cell in the first row of the clicked one', async () => {
            const $grid = await mergingGrid({ keys: ['ProductID', 'UnitsInStock', 'UnitPrice', 'ProductDescription', 'Country'] });

            expect(await pressFrom($grid, cellOf($grid, 16, 'ProductDescription'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 16 › ProductDescription', 'row 12 › UnitPrice', 'row 16 › UnitsInStock',
            ]);
        });

        it('goes through a merged first cell with Left to the last cell of the row above', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST });

            expect(await pressFrom($grid, cellOf($grid, 3, 'ProductID'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 3 › ProductID', 'row 2 › UnitPrice', 'row 2 › Country',
            ]);
        });

        it('goes through a merged last cell with Right to the first cell of the row below', async () => {
            const $grid = await mergingGrid({ keys: PRICE_LAST });

            expect(await pressFrom($grid, cellOf($grid, 3, 'ProductDescription'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 3 › ProductDescription', 'row 2 › UnitPrice', 'row 4 › ProductID',
            ]);
        });

        it('goes on row by row with Left through the merged cells in the way', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST });

            // UnitPrice is merged in rows 2–10, Country in rows 5–9 and ProductDescription in rows 4–6.
            expect(await pressFrom($grid, cellOf($grid, 8, 'ProductID'), Array(9).fill('ArrowLeft'))).toEqual([
                'row 8 › ProductID', 'row 2 › UnitPrice',
                'row 5 › Country', 'row 7 › ProductDescription', 'row 7 › UnitsInStock', 'row 7 › ProductID', 'row 2 › UnitPrice',
                'row 5 › Country', 'row 4 › ProductDescription', 'row 6 › UnitsInStock',
            ]);
        });

        it('goes on row by row with Right through the merged cells in the way', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 5, 'UnitsInStock'), Array(9).fill('ArrowRight'))).toEqual([
                'row 5 › UnitsInStock', 'row 4 › ProductDescription', 'row 2 › UnitPrice', 'row 5 › Country',
                'row 6 › ProductID', 'row 6 › UnitsInStock', 'row 4 › ProductDescription', 'row 2 › UnitPrice', 'row 5 › Country',
                'row 7 › ProductID',
            ]);
        });
    });

    describe('leaving a clicked merged cell', () => {
        it('goes up from the first row of the merged cell with Up', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 2, 'UnitPrice'), ['ArrowUp'])).toEqual(['row 2 › UnitPrice', 'row 1 › UnitPrice']);
        });

        it('goes down from the last row of the merged cell with Down', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 2, 'UnitPrice'), ['ArrowDown'])).toEqual(['row 2 › UnitPrice', 'row 11 › UnitPrice']);
        });

        it('goes to the previous cell in the first row of the merged cell with Left', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 2, 'UnitPrice'), ['ArrowLeft'])).toEqual(['row 2 › UnitPrice', 'row 2 › ProductDescription']);
        });

        it('goes to the next cell in the first row of the merged cell with Right', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 2, 'UnitPrice'), ['ArrowRight'])).toEqual(['row 2 › UnitPrice', 'row 2 › Country']);
        });
    });

    describe('Left and Right from a merged cell reached with Up or Down', () => {
        it('goes to the previous cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › ProductDescription',
            ]);
        });

        it('goes to the next cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › Country',
            ]);
        });

        it('goes to the previous cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowLeft'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › ProductDescription',
            ]);
        });

        it('goes to the next cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowRight'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › Country',
            ]);
        });

        it('goes from a merged first cell reached with Up to the last cell of the row above its last row with Left', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST_NO_COUNTRY });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 9 › ProductDescription',
            ]);
        });

        it('comes back from there with Right through the merged first cell to the next cell in its last row', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST_NO_COUNTRY });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft', 'ArrowRight', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 9 › ProductDescription', 'row 2 › UnitPrice', 'row 10 › ProductID',
            ]);
        });

        it('goes from a merged last cell reached with Up to the first cell of the row below its last row with Right', async () => {
            const $grid = await mergingGrid({ keys: PRICE_LAST });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 11 › ProductID',
            ]);
        });

        it('goes from a merged first cell reached with Down to the last cell of the row above its first row with Left', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST_NO_COUNTRY });

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowLeft'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 1 › ProductDescription',
            ]);
        });

        it('goes from a merged last cell reached with Down to the first cell of the row below its first row with Right', async () => {
            const $grid = await mergingGrid({ keys: PRICE_LAST });

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowRight'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 3 › ProductID',
            ]);
        });
    });

    describe('wrapping around', () => {
        it('goes from the first row with Up to the merged cell at the bottom of the column', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 0, 'UnitPrice'), ['ArrowUp'])).toEqual(['row 0 › UnitPrice', 'row 32 › UnitPrice']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from a merged cell at the top with Up to the merged cell at the bottom of the column', async () => {
            const $grid = await mergingGrid({ data: mergedFirstRow() });

            expect(await pressFrom($grid, cellOf($grid, 0, 'UnitPrice'), ['ArrowUp'])).toEqual(['row 0 › UnitPrice', 'row 32 › UnitPrice']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from a merged cell at the bottom with Down to the first row of the column', async () => {
            const $grid = await mergingGrid();

            expect(await pressFrom($grid, cellOf($grid, 32, 'UnitPrice'), ['ArrowDown'])).toEqual(['row 32 › UnitPrice', 'row 0 › UnitPrice']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from a merged cell at the bottom with Down to the merged cell at the top of the column', async () => {
            const $grid = await mergingGrid({ data: mergedFirstRow() });

            expect(await pressFrom($grid, cellOf($grid, 32, 'UnitPrice'), ['ArrowDown'])).toEqual(['row 32 › UnitPrice', 'row 0 › UnitPrice']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from a merged first cell in the first row with Left to the last cell of the last row, also when the merged cell was clicked', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST_NO_COUNTRY, data: mergedFirstRow() });

            expect(await pressFrom($grid, cellOf($grid, 0, 'ProductID'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 0 › ProductID', 'row 0 › UnitPrice', 'row 39 › ProductDescription',
            ]);
            expect(activeInView($grid)).toBe('in view');
            expect(await pressFrom($grid, cellOf($grid, 0, 'UnitPrice'), ['ArrowLeft'])).toEqual(['row 0 › UnitPrice', 'row 39 › ProductDescription']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from a merged first cell in the first row with Left to the merged last cell of the last row, and on in the last row', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST, data: mergedFirstRow() });

            // Country is merged in rows 38–39.
            expect(await pressFrom($grid, cellOf($grid, 0, 'ProductID'), ['ArrowLeft', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 0 › ProductID', 'row 0 › UnitPrice', 'row 38 › Country', 'row 39 › ProductDescription',
            ]);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from the last row through a merged last cell with Right to the first cell of the first row, and from the clicked merged cell to the first cell of its last row', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST });

            expect(await pressFrom($grid, cellOf($grid, 39, 'ProductDescription'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 39 › ProductDescription', 'row 38 › Country', 'row 0 › UnitPrice',
            ]);
            expect(activeInView($grid)).toBe('in view');
            // Clicked, the merged cell is in row 38, and the row below it is row 39, whose first
            // cell is part of the merged UnitPrice cell of rows 32–39.
            expect(await pressFrom($grid, cellOf($grid, 38, 'Country'), ['ArrowRight'])).toEqual(['row 38 › Country', 'row 32 › UnitPrice']);
            expect(activeInView($grid)).toBe('in view');
        });

        it('goes from the last row through a merged last cell with Right to the merged first cell of the first row, and on in the first row', async () => {
            const $grid = await mergingGrid({ keys: PRICE_FIRST, data: mergedFirstRow() });

            expect(await pressFrom($grid, cellOf($grid, 39, 'ProductDescription'), ['ArrowRight', 'ArrowRight', 'ArrowRight'])).toEqual([
                'row 39 › ProductDescription', 'row 38 › Country', 'row 0 › UnitPrice', 'row 0 › ProductID',
            ]);
            expect(activeInView($grid)).toBe('in view');
        });

        describe('in a grid of five records', () => {
            /** Five records whose UnitsInStock is merged in rows 0–1 and 2–4, in two columns 300px wide. */
            function smallGrid() {
                return createGrid({
                    width: '500px',
                    defaultColumnWidth: '300px',
                    primaryKey: 'ProductID',
                    autoGenerateColumns: false,
                    columns: [
                        { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                        { headerText: 'Units In Stock', key: 'UnitsInStock', dataType: 'number' },
                    ],
                    dataSource: [[1, 1000], [2, 1000], [3, 999], [4, 999], [5, 999]].map(([ProductID, UnitsInStock]) => ({ ProductID, UnitsInStock })),
                    features: [
                        { name: 'CellMerging', mergeOn: 'always', mergeType: 'physical' },
                        { name: 'Selection', mode: 'cell' },
                    ],
                });
            }

            it('goes from a merged cell at the top with Up to the merged cell at the bottom, and on with Left to the first cell of the last row', async () => {
                const $grid = await smallGrid();

                expect(await pressFrom($grid, cellOf($grid, 0, 'UnitsInStock'), ['ArrowUp', 'ArrowLeft'])).toEqual([
                    'row 0 › UnitsInStock', 'row 2 › UnitsInStock', 'row 4 › ProductID',
                ]);
            });

            it('goes from a cell with Right into a merged cell, with Down to the next merged cell and with Left to the cell below the first one', async () => {
                const $grid = await smallGrid();

                expect(await pressFrom($grid, cellOf($grid, 1, 'ProductID'), ['ArrowRight', 'ArrowDown', 'ArrowLeft'])).toEqual([
                    'row 1 › ProductID', 'row 0 › UnitsInStock', 'row 2 › UnitsInStock', 'row 2 › ProductID',
                ]);
            });
        });
    });
});
