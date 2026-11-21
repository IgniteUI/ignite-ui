// igGridSelection in cell mode with igGridCellMerging's physical merging and igGridColumnFixing: the
// arrow keys go through merged cells in the fixed part, in the unfixed part and across the two,
// fixed on the left or on the right, as they do without fixed columns (see
// with-cell-merging.spec.js). The keys follow the columns as the grid shows them: with the fixed
// part on the left, Right goes from its last column to the first unfixed column; on the right, Left
// goes from its first column to the last unfixed one; and at the end of a row the keys go on to the
// next or previous row, across the parts.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { expectPartsAligned } from '../columnfixing/fixed-layout.js';
import { fixedMergingGrid, KEYS } from './cell-merging.js';
import { cellOf, pressFrom } from './selection.js';

await loadIgnite({ modules: ['igGridSelection', 'igGridCellMerging', 'igGridColumnFixing'] });

/** UnitPrice (merged in rows 2–10 and 12–20) first, Country (merged in rows 5–9) last. */
const PRICE_FIRST = ['UnitPrice', 'ProductID', 'UnitsInStock', 'ProductDescription', 'Country'];
/** UnitPrice last. */
const PRICE_LAST = ['ProductID', 'UnitsInStock', 'ProductDescription', 'Country', 'UnitPrice'];
/** Country first, UnitPrice last. */
const COUNTRY_FIRST = ['Country', 'ProductID', 'ProductDescription', 'UnitsInStock', 'UnitPrice'];

describe('igGridSelection with igGridCellMerging (physical merging) and igGridColumnFixing', () => {
    it('lines up the merged rows of the fixed and the unfixed part', async () => {
        const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitsInStock', 'UnitPrice', 'ProductDescription'] });

        expectPartsAligned($grid);
        expect(cellOf($grid, 2, 'UnitPrice').attr('rowspan')).toBe('9');
        expect(cellOf($grid, 5, 'Country').attr('rowspan')).toBe('5');
    });

    describe('in the fixed part', () => {
        /** UnitsInStock, UnitPrice and ProductDescription fixed on the left, in this order. */
        function threeFixed() {
            return fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitsInStock', 'UnitPrice', 'ProductDescription'] });
        }

        it('goes through a merged cell with Left on to the previous cell in the row it came from', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 3, 'ProductDescription'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 3 › ProductDescription', 'row 2 › UnitPrice', 'row 3 › UnitsInStock',
            ]);
        });

        it('goes through a merged cell with Right on to the next cell in the row it came from', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 3, 'UnitsInStock'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 3 › UnitsInStock', 'row 2 › UnitPrice', 'row 3 › ProductDescription',
            ]);
        });

        it('goes up into a merged cell and up out of its first row with Up', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowUp'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 1 › UnitPrice',
            ]);
        });

        it('goes down into a merged cell and down out of its last row with Down', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowDown'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 11 › UnitPrice',
            ]);
        });

        it('goes to the previous cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › UnitsInStock',
            ]);
        });

        it('goes to the next cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › ProductDescription',
            ]);
        });

        it('goes to the previous cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowLeft'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › UnitsInStock',
            ]);
        });

        it('goes to the next cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await threeFixed();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowRight'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › ProductDescription',
            ]);
        });
    });

    describe('in the unfixed part, with UnitsInStock fixed', () => {
        function unitsFixed() {
            return fixedMergingGrid({ keys: KEYS, fixed: ['UnitsInStock'] });
        }

        it('goes to the previous cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › ProductDescription',
            ]);
        });

        it('goes to the next cell in the last row of a merged cell reached with Up', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 10 › Country',
            ]);
        });

        it('goes to the previous cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowLeft'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › ProductDescription',
            ]);
        });

        it('goes to the next cell in the first row of a merged cell reached with Down', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 1, 'UnitPrice'), ['ArrowDown', 'ArrowRight'])).toEqual([
                'row 1 › UnitPrice', 'row 2 › UnitPrice', 'row 2 › Country',
            ]);
        });

        it('comes back with Left from a merged cell entered with Right to the cell it came from', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 3, 'ProductDescription'), ['ArrowRight', 'ArrowLeft'])).toEqual([
                'row 3 › ProductDescription', 'row 2 › UnitPrice', 'row 3 › ProductDescription',
            ]);
        });

        it('comes back with Right from a merged cell entered with Left to the cell it came from', async () => {
            const $grid = await unitsFixed();

            expect(await pressFrom($grid, cellOf($grid, 3, 'Country'), ['ArrowLeft', 'ArrowRight'])).toEqual([
                'row 3 › Country', 'row 2 › UnitPrice', 'row 3 › Country',
            ]);
        });
    });

    describe('between the fixed and the unfixed part', () => {
        it('goes from a fixed cell on the left with Right to the merged first unfixed cell, and back with Left', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitsInStock'] });

            expect(await pressFrom($grid, cellOf($grid, 4, 'UnitsInStock'), ['ArrowRight', 'ArrowLeft'])).toEqual([
                'row 4 › UnitsInStock', 'row 2 › UnitPrice', 'row 4 › UnitsInStock',
            ]);
        });

        it('goes from a fixed cell on the right with Left to the merged last unfixed cell, and back with Right', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['UnitsInStock'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'UnitsInStock'), ['ArrowLeft', 'ArrowRight'])).toEqual([
                'row 4 › UnitsInStock', 'row 2 › UnitPrice', 'row 4 › UnitsInStock',
            ]);
        });

        it('goes from the first unfixed cell with Left to the merged fixed cell on the left, and back with Right', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitPrice'] });

            expect(await pressFrom($grid, cellOf($grid, 4, 'ProductID'), ['ArrowLeft', 'ArrowRight'])).toEqual([
                'row 4 › ProductID', 'row 2 › UnitPrice', 'row 4 › ProductID',
            ]);
        });

        it('goes from the last unfixed cell with Right to the merged fixed cell on the right, and back with Left', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitPrice'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'Country'), ['ArrowRight', 'ArrowLeft'])).toEqual([
                'row 4 › Country', 'row 2 › UnitPrice', 'row 4 › Country',
            ]);
        });

        it('goes on with Right from a fixed cell on the left through the merged first unfixed cell to the next unfixed cell', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['ProductID'] });

            expect(await pressFrom($grid, cellOf($grid, 4, 'ProductID'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 4 › ProductID', 'row 2 › UnitPrice', 'row 4 › UnitsInStock',
            ]);
        });

        it('goes on with Left from the first unfixed cell through a merged fixed cell on the left to the fixed cell before it', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['ProductID', 'UnitPrice'] });

            expect(await pressFrom($grid, cellOf($grid, 4, 'UnitsInStock'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 4 › UnitsInStock', 'row 2 › UnitPrice', 'row 4 › ProductID',
            ]);
        });

        it('goes on with Left from a fixed cell on the right through the merged last unfixed cell to the unfixed cell before it', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['ProductID'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'ProductID'), ['ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 4 › ProductID', 'row 2 › UnitPrice', 'row 4 › Country',
            ]);
        });

        it('goes on with Right from the last unfixed cell through a merged fixed cell on the right to the fixed cell after it', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['UnitPrice', 'ProductID'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'Country'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 4 › Country', 'row 2 › UnitPrice', 'row 4 › ProductID',
            ]);
        });
    });

    describe('on to the next or previous row, across the parts', () => {
        it('goes from a merged last unfixed cell with Right to the fixed first cell of the next row on the left, and on into the unfixed part', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['UnitsInStock'] });

            expect(await pressFrom($grid, cellOf($grid, 3, 'Country'), ['ArrowRight', 'ArrowRight', 'ArrowRight'])).toEqual([
                'row 3 › Country', 'row 2 › UnitPrice', 'row 4 › UnitsInStock', 'row 4 › ProductID',
            ]);
        });

        it('goes from a merged fixed first cell on the left with Left to the last unfixed cell of the previous row', async () => {
            const $grid = await fixedMergingGrid({ keys: COUNTRY_FIRST, fixed: ['UnitPrice'] });

            // Country is merged in rows 5–9.
            expect(await pressFrom($grid, cellOf($grid, 6, 'ProductID'), ['ArrowLeft', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 6 › ProductID', 'row 5 › Country', 'row 2 › UnitPrice', 'row 5 › UnitsInStock',
            ]);
        });

        it('goes from a merged fixed last cell on the right with Right to the first unfixed cell of the next row', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['UnitsInStock', 'UnitPrice'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'UnitsInStock'), ['ArrowRight', 'ArrowRight'])).toEqual([
                'row 4 › UnitsInStock', 'row 2 › UnitPrice', 'row 5 › ProductID',
            ]);
        });

        it('goes from the first unfixed cell with Left to the merged fixed last cell of the previous row on the right, and on through the fixed part into the unfixed one', async () => {
            const $grid = await fixedMergingGrid({ keys: COUNTRY_FIRST, fixed: ['ProductID', 'UnitPrice'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 4, 'Country'), ['ArrowLeft', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 4 › Country', 'row 2 › UnitPrice', 'row 3 › ProductID', 'row 3 › UnitsInStock',
            ]);
        });

        it('goes from a merged fixed first cell on the left, reached with Up, with Left to the merged last unfixed cell of the row above its last row, and on in that row', async () => {
            const $grid = await fixedMergingGrid({ keys: KEYS, fixed: ['UnitPrice'] });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 5 › Country', 'row 9 › ProductDescription',
            ]);
        });

        it('goes from a merged first unfixed cell, reached with Up, with Left to the merged fixed last cell on the right of the row above its last row, and on in that row', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['Country'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowLeft', 'ArrowLeft'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 5 › Country', 'row 9 › ProductDescription',
            ]);
        });

        it('goes from a merged fixed last cell on the right, reached with Up, with Right to the first unfixed cell of the row below its last row', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_FIRST, fixed: ['UnitPrice'], direction: 'right' });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 11 › ProductID',
            ]);
        });

        it('goes from a merged last unfixed cell, reached with Up, with Right to the fixed first cell on the left of the row below its last row', async () => {
            const $grid = await fixedMergingGrid({ keys: PRICE_LAST, fixed: ['ProductID'] });

            expect(await pressFrom($grid, cellOf($grid, 11, 'UnitPrice'), ['ArrowUp', 'ArrowRight'])).toEqual([
                'row 11 › UnitPrice', 'row 2 › UnitPrice', 'row 11 › ProductID',
            ]);
        });
    });
});
