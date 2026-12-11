// igGridSummaries interaction: choosing summaries in a column's drop-down (with OK and Cancel, or
// at once with calculateRenderMode "onselect"), how many summary rows that leaves in each
// compactRenderingMode, and hiding and showing the summary rows with the header buttons.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, loadIgnite, waitForEvent } from '#harness';
import { allTexts, PRODUCT_KEYS, productColumns, products, textsOf, timedColumns, timedProducts } from './data.js';
import {
    cancelButton, checkSummaries, chooseSummaries, dropDown, dropDownChoices, headerButton, okButton, openDropDown,
    summaryCells, summaryRows, summaryRowTypes, summaryTexts, summaryTextsByColumn,
} from './summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries'] });

/** The products in a 500px high grid with summaries. */
function grid(summaries = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '500px',
        features: [{
            name: 'Summaries',
            // Not 0 (the old page's value): the drop-down then slides for 1ms, which can end inside
            // the mousedown on its button, and the mousedown handler of the cell closes it again.
            dropDownDialogAnimationDuration: 100,
            ...summaries,
        }],
    });
}

const NONE = { count: false, min: false, max: false, sum: false, avg: false };
const ALL = { count: true, min: true, max: true, sum: true, avg: true };

/**
 * What stays the same whatever is chosen: the grid keeps its height, and only the cells of the first
 * summary row have a drop-down button.
 */
function expectGridAndButtons($grid) {
    expect($grid.igGrid('container').outerHeight()).toBe(500);
    for (const key of PRODUCT_KEYS) {
        const buttons = summaryCells($grid, key).map((_, td) => $(td).find('.ui-iggrid-summaries-footer-icon-container .ui-icon-calculator').length).get();
        expect(buttons, key).toEqual([1, ...Array(buttons.length - 1).fill(0)]);
    }
}

// A test goes through a drop-down up to ten times, about 40 clicks: on a busy machine that can take
// longer than the default timeout.
describe('igGridSummaries drop-down', { timeout: 30000 }, () => {
    it('opens the drop-down of the column whose button is clicked, and Cancel closes it', async () => {
        const $grid = await grid();

        await openDropDown($grid, 'Name');

        for (const key of PRODUCT_KEYS) {
            expect(dropDown($grid, key).is(':visible'), key).toBe(key === 'Name');
        }

        const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
        await clickExactly(cancelButton($grid, 'Name'));
        await closed;

        for (const key of PRODUCT_KEYS) {
            expect(dropDown($grid, key).is(':visible'), key).toBe(false);
        }
    });

    it('applies the checked summaries with OK and forgets the changes with Cancel', async () => {
        const $grid = await grid();

        await chooseSummaries($grid, 'ProductID', { min: false, max: false });

        // Compact (the default): what is left moves up.
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'count', 'sum', 'avg', '', ''));
        expect(dropDownChoices($grid, 'ProductID')).toEqual({ ...ALL, min: false, max: false });

        await chooseSummaries($grid, 'ProductID', { sum: false, min: true }, { cancel: true });

        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'count', 'sum', 'avg', '', ''));
        await openDropDown($grid, 'ProductID');
        expect(dropDownChoices($grid, 'ProductID')).toEqual({ ...ALL, min: false, max: false });
    });

    it('shows as many rows as the column with the most summaries needs, each column\'s summaries from the top (compactRenderingMode true)', async () => {
        const $grid = await grid();

        await chooseSummaries($grid, 'ProductID', NONE);
        await chooseSummaries($grid, 'ReorderPoint', NONE);

        // List Price still shows five summaries.
        expect(summaryRows($grid)).toHaveLength(5);
        expect(summaryTexts($grid, 'ProductID')).toEqual(['', '', '', '', '']);
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ListPrice', { sum: false, avg: false });

        expect(summaryRows($grid)).toHaveLength(3);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual({
            ProductID: ['', '', ''],
            Name: textsOf('Name', 'count', '', ''),
            ReorderPoint: ['', '', ''],
            ListPrice: textsOf('ListPrice', 'count', 'min', 'max'),
            SellStartDate: textsOf('SellStartDate', 'count', 'min', 'max'),
        });
        expectGridAndButtons($grid);

        // No summary left: one empty row keeps the buttons.
        await chooseSummaries($grid, 'Name', { count: false });
        await chooseSummaries($grid, 'SellStartDate', { count: false, min: false, max: false });
        await chooseSummaries($grid, 'ListPrice', NONE);

        expect(summaryRows($grid)).toHaveLength(1);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(Object.fromEntries(PRODUCT_KEYS.map((key) => [key, ['']])));
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ProductID', { ...ALL, avg: false });
        await chooseSummaries($grid, 'ReorderPoint', { min: true, avg: true });

        expect(summaryRows($grid)).toHaveLength(4);
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'count', 'min', 'max', 'sum'));
        expect(summaryTexts($grid, 'ReorderPoint')).toEqual(textsOf('ReorderPoint', 'min', 'avg', '', ''));
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ProductID', ALL);
        await chooseSummaries($grid, 'ReorderPoint', ALL);
        await chooseSummaries($grid, 'ListPrice', ALL);
        await chooseSummaries($grid, 'Name', { count: true });
        await chooseSummaries($grid, 'SellStartDate', { count: true, min: true, max: true });

        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(allTexts());
        expectGridAndButtons($grid);
    });

    it('shows a row for each summary that a column shows, in the order of the summaries (compactRenderingMode false)', async () => {
        const $grid = await grid();
        $grid.igGridSummaries('option', 'compactRenderingMode', false);

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(allTexts());

        await chooseSummaries($grid, 'ProductID', NONE);
        await chooseSummaries($grid, 'ReorderPoint', NONE);
        await chooseSummaries($grid, 'ListPrice', NONE);

        // Name and Sell Start Date: count, min and max.
        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max']);
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ProductID', { avg: true });
        await chooseSummaries($grid, 'ListPrice', { sum: true });

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', '', '', '', '', 'avg'));
        expect(summaryTexts($grid, 'ListPrice')).toEqual(textsOf('ListPrice', '', '', '', 'sum', ''));
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'SellStartDate', { count: false, min: false, max: false });

        expect(summaryRowTypes($grid)).toEqual(['count', 'sum', 'avg']);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual({
            ProductID: textsOf('ProductID', '', '', 'avg'),
            Name: textsOf('Name', 'count', '', ''),
            ReorderPoint: ['', '', ''],
            ListPrice: textsOf('ListPrice', '', 'sum', ''),
            SellStartDate: ['', '', ''],
        });
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'Name', { count: false });

        expect(summaryRowTypes($grid)).toEqual(['sum', 'avg']);
        expectGridAndButtons($grid);

        // New rows go where their summaries belong.
        await chooseSummaries($grid, 'ProductID', { min: true, max: true });

        expect(summaryRowTypes($grid)).toEqual(['min', 'max', 'sum', 'avg']);
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'min', 'max', '', 'avg'));
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'Name', { count: true });

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
        expect(summaryTexts($grid, 'Name')).toEqual(textsOf('Name', 'count', '', '', '', ''));
        expectGridAndButtons($grid);
    });

    it('shows one compact row when no column shows more than one summary, and a row per summary otherwise (compactRenderingMode "auto")', async () => {
        const $grid = await grid();
        $grid.igGridSummaries('option', 'compactRenderingMode', 'auto');

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(allTexts());

        await chooseSummaries($grid, 'ProductID', { ...NONE, avg: true });
        await chooseSummaries($grid, 'ReorderPoint', { ...NONE, max: true });
        await chooseSummaries($grid, 'ListPrice', { ...NONE, min: true });

        // Sell Start Date still shows three summaries: a row per summary.
        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'avg']);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual({
            ProductID: textsOf('ProductID', '', '', '', 'avg'),
            Name: textsOf('Name', 'count', '', '', ''),
            ReorderPoint: textsOf('ReorderPoint', '', '', 'max', ''),
            ListPrice: textsOf('ListPrice', '', 'min', '', ''),
            SellStartDate: textsOf('SellStartDate', 'count', 'min', 'max', ''),
        });
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'SellStartDate', { count: false, min: false });

        expect(summaryRows($grid)).toHaveLength(1);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual({
            ProductID: textsOf('ProductID', 'avg'),
            Name: textsOf('Name', 'count'),
            ReorderPoint: textsOf('ReorderPoint', 'max'),
            ListPrice: textsOf('ListPrice', 'min'),
            SellStartDate: textsOf('SellStartDate', 'max'),
        });
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ProductID', { max: true });

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'avg']);
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', '', '', 'max', 'avg'));
        expect(summaryTexts($grid, 'SellStartDate')).toEqual(textsOf('SellStartDate', '', '', 'max', ''));
        expectGridAndButtons($grid);

        await chooseSummaries($grid, 'ProductID', { max: false });

        expect(summaryRows($grid)).toHaveLength(1);
        expect(summaryTexts($grid, 'ProductID')).toEqual(textsOf('ProductID', 'avg'));
        expectGridAndButtons($grid);
    });

    it('applies each click at once for a time column with calculateRenderMode "onselect"', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: timedColumns(),
            dataSource: timedProducts(),
            primaryKey: 'ProductID',
            height: '500px',
            features: [{ name: 'Summaries', dropDownDialogAnimationDuration: 100 }],
        });

        await chooseSummaries($grid, 'TimeAdded', { count: false });

        expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Min = 12:01', 'Max = 13:07', '', '', '']);

        $grid.igGridSummaries('option', 'calculateRenderMode', 'onselect');
        await openDropDown($grid, 'TimeAdded');

        expect(okButton($grid, 'TimeAdded')).toHaveLength(0);
        expect(cancelButton($grid, 'TimeAdded')).toHaveLength(0);
        await checkSummaries($grid, 'TimeAdded', { min: false });

        expect(dropDown($grid, 'TimeAdded').is(':visible')).toBe(true);
        expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Max = 13:07', '', '', '', '']);

        // A click anywhere else closes the drop-down.
        const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
        await clickExactly(dataRows($grid).first().children('td').first());
        await closed;

        expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Max = 13:07', '', '', '', '']);
    });
});

describe('igGridSummaries header buttons', () => {
    it('hide and show the summary rows, and the grid keeps its height', async () => {
        const $grid = await grid();

        await clickExactly(headerButton($grid, 'ProductID'));

        expect($grid.igGrid('footersTable').children('tfoot')).toHaveLength(1);
        expect(summaryRows($grid)).toHaveLength(0);
        expect($grid.igGrid('container').outerHeight()).toBe(500);

        // Any column's button shows them again.
        await clickExactly(headerButton($grid, 'ListPrice'));

        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(allTexts());
        expectGridAndButtons($grid);
    });
});
