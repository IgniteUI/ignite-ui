// igGridColumnFixing: fixing and unfixing columns with the pin buttons in the headers and through
// the API (fixColumn, unfixColumn, unfixAllColumns, getWidthOfFixedColumns), and what the two
// parts of the grid show afterwards.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { expectPartsAligned, expectSplitLayout, fixColumn, fixedPart, unfixColumn } from './fixed-layout.js';
import { columnKeys, columnKeysExcept, columns, employees, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSummaries'] });

function grid({ columnFixing = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        accessibilityRendering: true,
        features: [{ name: 'ColumnFixing', ...columnFixing }, ...features],
        ...options,
    });
}

/** ProductID fixed from the start. */
const productIdFixed = { columnSettings: [{ columnKey: 'ProductID', isFixed: true }] };

describe('igGridColumnFixing fixing and unfixing', () => {
    it.each([
        ['with fixed headers and a height', { fixedHeaders: true, primaryKey: 'ProductID' }],
        ['without a height', { fixedHeaders: true, height: null }],
        ['without fixed headers', { fixedHeaders: false }],
    ])('splits the grid when two columns are fixed with the pin buttons and joins it when they are unfixed, %s', async (_, options) => {
        const $grid = await grid(options);

        await fixColumn($grid, 'ProductID');
        await fixColumn($grid, 'UnitsInStock');

        expectSplitLayout($grid, { fixed: ['ProductID', 'UnitsInStock'], unfixed: columnKeysExcept('ProductID', 'UnitsInStock') });

        await unfixColumn($grid, 'ProductID');
        await unfixColumn($grid, 'UnitsInStock');

        // An unfixed column becomes the first unfixed column.
        expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', 'ProductID', ...columnKeysExcept('ProductID', 'UnitsInStock')] });
    });

    it('shows the fixed columns right of the others with fixingDirection "right"', async () => {
        const $grid = await grid({
            width: '1000px',
            height: '600px',
            fixedHeaders: true,
            columnFixing: { fixingDirection: 'right', ...productIdFixed },
            features: [{ name: 'Summaries' }],
        });

        expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID') });
        const fixedLeft = fixedPart($grid).body[0].getBoundingClientRect().left;
        expect(fixedLeft).toBeGreaterThanOrEqual($grid.igGrid('scrollContainer')[0].getBoundingClientRect().right - 1);
    });

    // Bug 225606: the fixed and unfixed rows got out of line after the last column was fixed.
    it('keeps the rows of both parts in line when the last column is fixed', async () => {
        const $grid = await createGrid({
            width: '500px',
            height: 500,
            autoGenerateColumns: false,
            dataSource: employees(999),
            columns: [
                { headerText: 'Employee ID', key: 'ID', dataType: 'number', width: '200px' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
                { headerText: 'Title', key: 'Title', dataType: 'string', width: '150px' },
                { headerText: 'Phone', key: 'Phone', dataType: 'string', width: '200px' },
            ],
            features: [{ name: 'ColumnFixing' }],
        });

        // The Phone header is out of view, so the column is fixed through the API.
        expect($grid.igGridColumnFixing('fixColumn', 'Phone').result).toBe(true);

        expectSplitLayout($grid, { fixed: ['Phone'], unfixed: ['ID', 'Name', 'Title'] });

        // The last rows too: scrolled to the bottom (as with the scrollbar; the mouse wheel scrolls
        // by 50px a turn), the fixed rows follow.
        const $rows = $grid.igGrid('scrollContainer');
        const bottom = $rows[0].scrollHeight - $rows[0].clientHeight;
        $rows.scrollTop(bottom);
        await expect.poll(() => $grid.igGrid('fixedBodyContainer').scrollTop()).toBe(bottom);
        expectPartsAligned($grid);
    });

    // Bug 231299: with minimalVisibleAreaWidth set, initial fixing failed although the column fitted.
    it('fixes a column initially when the unfixed columns keep minimalVisibleAreaWidth beside it', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Customer ID', key: 'ID', dataType: 'string', width: 246 },
                { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', width: 114 },
            ],
            dataSource: [{ ID: 'ALFKI', CompanyName: 'Alfreds Futterkiste' }],
            width: '360px',
            features: [{
                name: 'ColumnFixing',
                fixingDirection: 'left',
                // 360 - 246 = 114 px stay for the unfixed column; the grid has no height, so no
                // vertical scrollbar takes room from them.
                minimalVisibleAreaWidth: 113,
                columnSettings: [{ columnKey: 'ID', isFixed: true }, { columnKey: 'CompanyName', isFixed: false }],
            }],
        });

        expect($grid.igGrid('fixedBodyContainer')).toHaveLength(1);
        expect(fixedPart($grid).body.find('td').map((_, td) => td.textContent).get()).toEqual(['ALFKI']);
        expect($grid.igGrid('option', 'columns').map(({ key, fixed }) => [key, !!fixed])).toEqual([['ID', true], ['CompanyName', false]]);
    });

    describe('API', () => {
        it('refuses to fix a column that is fixed already or does not exist', async () => {
            const $grid = await grid({ columnFixing: productIdFixed });

            expect($grid.igGridColumnFixing('fixColumn', 'ProductID')).toMatchObject({ result: false, error: 'This column is already fixed.' });
            expect($grid.igGridColumnFixing('fixColumn', '')).toMatchObject({
                result: false,
                error: 'The specified column key is not valid. Provide a column key that matches the key of one of the defined grid columns.',
            });

            expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID') });
        });

        it('refuses to unfix a column that is not fixed or does not exist', async () => {
            const $grid = await grid({ columnFixing: productIdFixed });

            expect($grid.igGridColumnFixing('unfixColumn', 'UnitsInStock')).toMatchObject({ result: false, error: 'This column is already unfixed.' });
            expect($grid.igGridColumnFixing('unfixColumn', '')).toMatchObject({
                result: false,
                error: 'The specified column key is not valid. Provide a column key that matches the key of one of the defined grid columns.',
            });
            expect($grid.igGridColumnFixing('unfixColumn', 'ProductID').result).toBe(true);
            expect($grid.igGridColumnFixing('unfixColumn', 'ProductID')).toMatchObject({ result: false, error: 'This column is already unfixed.' });

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys() });
        });

        // Bug 187416.
        it('refuses to unfix a column that is not fixed with fixed row virtualization', async () => {
            const $grid = await grid({ rowVirtualization: true, virtualizationMode: 'fixed', fixedHeaders: true });

            expect($grid.igGridColumnFixing('unfixColumn', 'ProductID', false)).toMatchObject({ result: false, error: 'This column is already unfixed.' });
            expect(!!$grid.data('igGrid').hasFixedColumns()).toBe(false);
            expect($grid.igGrid('fixedContainer')).toHaveLength(0);
        });

        it('returns the width of the fixed columns from getWidthOfFixedColumns', async () => {
            const $grid = await grid();
            expect($grid.igGridColumnFixing('getWidthOfFixedColumns')).toBe(0);

            $grid.igGridColumnFixing('fixColumn', 'UnitsInStock');
            $grid.igGridColumnFixing('fixColumn', 'ProductDescription');

            expect($grid.igGridColumnFixing('getWidthOfFixedColumns')).toBe(120 + 150);
        });

        it('unfixes every column with unfixAllColumns, keeping their order, in front of the unfixed columns', async () => {
            const $grid = await grid({ columnFixing: productIdFixed });
            $grid.igGridColumnFixing('unfixColumn', 'ProductID');
            $grid.igGridColumnFixing('fixColumn', 'UnitsInStock');
            $grid.igGridColumnFixing('fixColumn', 'ProductDescription');
            expectSplitLayout($grid, { fixed: ['UnitsInStock', 'ProductDescription'], unfixed: columnKeysExcept('UnitsInStock', 'ProductDescription') });

            $grid.igGridColumnFixing('unfixAllColumns');

            expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', 'ProductDescription', ...columnKeysExcept('UnitsInStock', 'ProductDescription')] });
        });
    });
});
