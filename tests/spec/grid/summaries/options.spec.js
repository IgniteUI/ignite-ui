// igGridSummaries options: column settings (allowSummaries, summaryOperands with their labels and
// formats, the columns' own formats), options changed after the grid was created, and the
// summaries the API returns.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, waitForEvent } from '#harness';
import { allTexts, PRODUCT_KEYS, productColumns, products, textsOf } from './data.js';
import {
    cancelButton, chooseSummaries, dropDown, dropDownButton, dropDownButtons, dropDownChoices, headerButton, okButton,
    openDropDown, summaryCells, summaryTexts, summaryTextsByColumn,
} from './summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries'] });

/** The products in a 500px high grid with summaries; `columns` change the product columns. */
function grid({ summaries = {}, columns = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns().map((column) => ({ ...column, ...columns[column.key] })),
        dataSource: products(),
        height: '500px',
        features: [{ name: 'Summaries', dropDownDialogAnimationDuration: 100, ...summaries }],
        ...options,
    });
}

describe('igGridSummaries column settings', () => {
    /**
     * The old page's third grid: Reorder Point and Sell Start Date have formats, Name has no
     * summaries, and List Price shows a count with a label of its own and a sum with a format.
     */
    function settingsGrid() {
        return grid({
            columns: { ReorderPoint: { format: 'currency' }, SellStartDate: { format: 'dd/MM/yy' } },
            summaries: {
                columnSettings: [
                    { columnKey: 'Name', allowSummaries: false },
                    {
                        columnKey: 'ListPrice',
                        summaryOperands: [{ type: 'count', rowDisplayLabel: 'My count' }, { type: 'sum', format: 'currency' }],
                    },
                ],
            },
        });
    }

    it('shows no summaries, drop-down or header button for a column with allowSummaries: false', async () => {
        const $grid = await settingsGrid();

        expect(summaryTexts($grid, 'Name')).toEqual(['', '', '', '', '']);
        expect(dropDownButton($grid, 'Name')).toHaveLength(0);
        expect(dropDown($grid, 'Name')).toHaveLength(0);
        expect(headerButton($grid, 'Name')).toHaveLength(0);
        expect(dropDownButton($grid, 'ProductID')).toHaveLength(1);
        expect(headerButton($grid, 'ProductID')).toHaveLength(1);
    });

    it('shows only the summaryOperands of a column, with their rowDisplayLabel and format', async () => {
        const $grid = await settingsGrid();

        expect(summaryTexts($grid, 'ListPrice')).toEqual(['My count = 5', 'Sum = $5,192.28', '', '', '']);
        expect(dropDownChoices($grid, 'ListPrice')).toEqual({ count: true, sum: true });
        expect(dropDown($grid, 'ListPrice').find('label').map((_, label) => label.textContent).get()).toEqual(['My count', 'Sum']);
    });

    it('formats the earliest and latest date with the format of the column', async () => {
        const $grid = await settingsGrid();

        expect(summaryTexts($grid, 'SellStartDate')).toEqual(['Count = 5', 'Min = 01/06/98', 'Max = 01/07/03', '', '']);
    });

    // Bug 128404: the summaries of a column with the currency format were not formatted as currency.
    it('formats min, max, sum and average with the currency format of the column, but not the count', async () => {
        const $grid = await settingsGrid();

        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(['Count = 5', 'Min = $3.00', 'Max = $750.00', 'Sum = $1,200.00', 'Avg = $240.00']);
    });

    // Bug 244927: the summaries come from the column settings again whenever the data is bound.
    it('restores the summaries of the column settings when the data is bound again', async () => {
        const $grid = await grid();
        $grid.igGridSummaries('option', 'columnSettings', [{
            columnKey: 'ReorderPoint',
            summaryOperands: [
                { rowDisplayLabel: 'Count', type: 'count', active: true, order: 0 },
                { rowDisplayLabel: 'Sum', type: 'sum', active: false, order: 0 },
            ],
        }]);

        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(textsOf('ReorderPoint', 'count', '', '', '', ''));
        expect(dropDownChoices($grid, 'ReorderPoint')).toEqual({ count: true, sum: false });

        await chooseSummaries($grid, 'ReorderPoint', { sum: true });

        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(textsOf('ReorderPoint', 'count', 'sum', '', '', ''));

        const rendered = waitForEvent($grid, 'iggriddatarendered');
        $grid.igGrid('dataBind');
        await rendered;

        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(textsOf('ReorderPoint', 'count', '', '', '', ''));
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'count', 'min', 'max', 'sum', 'avg'));
        // The drop-down sets its checkboxes when it opens.
        await openDropDown($grid, 'ReorderPoint');
        expect(dropDownChoices($grid, 'ReorderPoint')).toEqual({ count: true, sum: false });
    });

    it('takes new column settings after the grid was created', async () => {
        const $grid = await grid();

        $grid.igGridSummaries('option', 'columnSettings', [{
            columnKey: 'ProductID', summaryOperands: [{ rowDisplayLabel: 'count1', type: 'count' }],
        }]);

        expect(summaryTexts($grid, 'ProductID')).toEqual(['count1 = 5', '', '', '', '']);
        expect(dropDownChoices($grid, 'ProductID')).toEqual({ count: true });
        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(textsOf('ReorderPoint', 'count', 'min', 'max', 'sum', 'avg'));
    });
});

describe('igGridSummaries options changed after creation', () => {
    it('shows the texts of the locale option on OK and Cancel', async () => {
        const $grid = await grid();

        $grid.igGridSummaries('option', 'locale', { dialogButtonOKText: 'OK1', dialogButtonCancelText: 'Cancel1' });

        for (const key of PRODUCT_KEYS) {
            expect(okButton($grid, key).text(), key).toBe('OK1');
            expect(cancelButton($grid, key).text(), key).toBe('Cancel1');
        }
    });

    it('drops OK and Cancel from the drop-downs with calculateRenderMode "onselect" and brings them back with "okcancelbuttons"', async () => {
        const $grid = await grid();

        $grid.igGridSummaries('option', 'calculateRenderMode', 'onselect');

        for (const key of PRODUCT_KEYS) {
            expect(dropDown($grid, key), key).toHaveLength(1);
            expect(okButton($grid, key), key).toHaveLength(0);
            expect(cancelButton($grid, key), key).toHaveLength(0);
        }

        $grid.igGridSummaries('option', 'calculateRenderMode', 'okcancelbuttons');

        for (const key of PRODUCT_KEYS) {
            expect(okButton($grid, key).text(), key).toBe('OK');
            expect(cancelButton($grid, key).text(), key).toBe('Cancel');
        }
    });

    it('removes the header buttons with showSummariesButton: false and brings back one per header with true', async () => {
        const $grid = await grid();
        const containers = () => $grid.igGrid('headersTable').find('thead th .ui-iggrid-summaries-headerbuttoncontainer');

        $grid.igGridSummaries('option', 'showSummariesButton', false);

        expect(containers()).toHaveLength(PRODUCT_KEYS.length);
        for (const key of PRODUCT_KEYS) {
            expect(headerButton($grid, key), key).toHaveLength(0);
        }
        expect(containers().map((_, div) => div.innerHTML).get()).toEqual(PRODUCT_KEYS.map(() => ''));

        $grid.igGridSummaries('option', 'showSummariesButton', true);

        for (const key of PRODUCT_KEYS) {
            const $indicators = $(`#${$grid.attr('id')}_${key}`).find('.ui-iggrid-indicatorcontainer');
            expect($indicators.find('.ui-iggrid-summaries-headerbuttoncontainer'), key).toHaveLength(1);
            expect($indicators.find('.ui-iggrid-summaries-headerbuttoncontainer a'), key).toHaveLength(1);
            expect(headerButton($grid, key)[0], key).toBeVisible();
        }
    });

    it('removes the drop-down buttons with showDropDownButton: false and brings them back to the first row with true', async () => {
        const $grid = await grid();

        $grid.igGridSummaries('option', 'showDropDownButton', false);

        expect(dropDownButtons($grid)).toHaveLength(0);

        $grid.igGridSummaries('option', 'showDropDownButton', true);

        expect(dropDownButtons($grid)).toHaveLength(PRODUCT_KEYS.length);
        for (const key of PRODUCT_KEYS) {
            expect(summaryCells($grid, key).map((_, td) => $(td).find('.ui-icon-calculator').length).get(), key).toEqual([1, 0, 0, 0, 0]);
        }
    });

    it('puts label and value together the way resultTemplate says', async () => {
        const $grid = await grid();

        $grid.igGridSummaries('option', 'resultTemplate', '{0} : {1}');

        const colon = (texts) => texts.map((text) => text.replace(' = ', ' : '));
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(Object.fromEntries(Object.entries(allTexts()).map(([key, texts]) => [key, colon(texts)])));
        expect(summaryTexts($grid, 'ProductID')[0]).toBe('Count : 5');
    });
});

describe('igGridSummaries API', () => {
    it('returns the summaries of every column with their results and data types from summaryCollection', async () => {
        const $grid = await grid();

        const collection = $grid.igGridSummaries('summaryCollection');

        expect(Object.keys(collection).sort()).toEqual([...PRODUCT_KEYS].sort());
        const results = Object.fromEntries(Object.entries(collection).map(([key, summaries]) => [key, summaries.map(({ type, result, dataType }) => ({ type, result, dataType }))]));
        const numbers = (count, min, max, sum, avg) => [
            { type: 'count', result: count, dataType: 'number' },
            { type: 'min', result: min, dataType: 'number' },
            { type: 'max', result: max, dataType: 'number' },
            { type: 'sum', result: sum, dataType: 'number' },
            { type: 'avg', result: avg, dataType: 'number' },
        ];
        expect(results).toEqual({
            ProductID: numbers(5, 11, 21, 76, 15.2),
            Name: [{ type: 'count', result: 5, dataType: 'string' }],
            ReorderPoint: numbers(5, 3, 750, 1200, 240),
            ListPrice: numbers(5, 0.99, 3578.27, expect.closeTo(5192.28, 6), expect.closeTo(1038.456, 6)),
            // Dates as their time values.
            SellStartDate: [
                { type: 'count', result: 5, dataType: 'date' },
                { type: 'min', result: new Date(1998, 5, 1).getTime(), dataType: 'date' },
                { type: 'max', result: new Date(2003, 6, 1).getTime(), dataType: 'date' },
            ],
        });
        expect($grid.igGridSummaries('summariesFor', 'Name')).toBe(collection.Name);
    });
});
