// igGridSummaries rendering: which summaries the summary rows show for which columns and how, where
// the rows are with and without fixed footers, and the buttons and drop-downs that come with them.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, fixture, loadIgnite, track, uniqueId } from '#harness';
import {
    allTexts, categorizedColumns, categorizedProducts, PRODUCT_KEYS, productColumns, products, timedColumns, timedProducts,
} from './data.js';
import {
    cancelButton, chooseSummaries, dropDown, dropDownButton, dropDownChoices, headerButton, okButton, summaryCells,
    summaryRows, summaryRowTypes, summaryTexts, summaryTextsByColumn,
} from './summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries'] });

/** The products in a grid with summaries; 500px high unless `options` say otherwise. */
function grid({ summaries = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: products(),
        height: '500px',
        features: [{ name: 'Summaries', ...summaries }],
        ...options,
    });
}

/** The left edge and width of an element, rounded to whole pixels. */
function box(element) {
    const { left, width } = element.getBoundingClientRect();
    return { left: Math.round(left), width: Math.round(width) };
}

describe('igGridSummaries rendering', () => {
    it.each([
        ['with fixed footers, in a footer of their own below the rows', { height: '500px' }, true],
        // The old page's second grid: no height, and the onselect and one-row-per-summary modes.
        ['without fixed footers, in the footer of the grid\'s table', {
            height: null, fixedFooters: false, summaries: { calculateRenderMode: 'onselect', compactRenderingMode: false },
        }, false],
    ])('shows count, min, max, sum and average of number columns, the count of text columns and count, min and max of date columns in five rows %s', async (_, options, fixed) => {
        const $grid = await grid(options);

        expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
        expect(summaryTextsByColumn($grid, PRODUCT_KEYS)).toEqual(allTexts());
        const $footers = $grid.igGrid('footersTable');
        if (fixed) {
            expect($footers[0]).not.toBe($grid[0]);
            expect($footers.parent().attr('id')).toBe(`${$grid.attr('id')}_footer_container`);
        } else {
            expect($footers[0]).toBe($grid[0]);
        }
    });

    it('lines the summary cells up with the header cells, keeps the grid\'s height and puts a drop-down button in each cell of the first row only', async () => {
        const $grid = await grid();

        const $headers = $grid.igGrid('headersTable').find('thead th[id]');
        expect($headers.map((_, th) => th.id.slice($grid.attr('id').length + 1)).get()).toEqual(PRODUCT_KEYS);
        const $firstRow = summaryRows($grid).first();
        expect($firstRow.children('td')).toHaveLength(PRODUCT_KEYS.length);
        PRODUCT_KEYS.forEach((key, index) => {
            const header = box($headers[index]);
            const cell = box($firstRow.children(`td[data-key="${key}"]`)[0]);
            expect(Math.abs(cell.left - header.left), key).toBeLessThanOrEqual(1);
            expect(Math.abs(cell.width - header.width), key).toBeLessThanOrEqual(1);
        });
        expect($grid.igGrid('footersTable').children('colgroup').children('col')).toHaveLength(PRODUCT_KEYS.length);
        expect($grid.igGrid('container').outerHeight()).toBe(500);

        for (const key of PRODUCT_KEYS) {
            const buttons = summaryCells($grid, key).map((_, td) => $(td).find('.ui-iggrid-summaries-footer-icon-container .ui-icon-calculator').length).get();
            expect(buttons, key).toEqual([1, 0, 0, 0, 0]);
        }
    });

    it('lists the summaries of its column\'s type in each drop-down, all checked, with OK and Cancel', async () => {
        const $grid = await grid();

        const numbers = { count: true, min: true, max: true, sum: true, avg: true };
        expect(dropDownChoices($grid, 'ProductID')).toEqual(numbers);
        expect(dropDownChoices($grid, 'ReorderPoint')).toEqual(numbers);
        expect(dropDownChoices($grid, 'ListPrice')).toEqual(numbers);
        expect(dropDownChoices($grid, 'Name')).toEqual({ count: true });
        expect(dropDownChoices($grid, 'SellStartDate')).toEqual({ count: true, min: true, max: true });
        for (const key of PRODUCT_KEYS) {
            expect(dropDown($grid, key).is(':visible'), key).toBe(false);
            expect(dropDown($grid, key).find('label').map((_, label) => label.textContent).get(), key)
                .toEqual(['Count', 'Min', 'Max', 'Sum', 'Avg'].slice(0, Object.keys(dropDownChoices($grid, key)).length));
            expect(okButton($grid, key).text(), key).toBe('OK');
            expect(cancelButton($grid, key).text(), key).toBe('Cancel');
        }
    });

    it('shows a calculator icon on the summaries buttons of the headers and of the summary cells', async () => {
        const $grid = await grid();

        for (const key of PRODUCT_KEYS) {
            expect(headerButton($grid, key).children('span').hasClass('ui-icon-calculator'), key).toBe(true);
            expect(dropDownButton($grid, key).children('span').hasClass('ui-icon-calculator'), key).toBe(true);
        }
    });

    // Bug 219899: summaries did not work on a grid created on an element that was not in the
    // document yet.
    it('works on a grid created before its element was added to the document', async () => {
        const id = uniqueId('grid');
        const $wrapper = $(`<div><table id="${id}"></table></div>`);
        const $grid = track($wrapper.find('table'), 'igGrid');
        $grid.igGrid({
            width: 500,
            height: 400,
            primaryKey: 'id',
            dataSource: [{ id: 1, Name: 'John Smith', Age: 45 }, { id: 2, Name: 'Mary Johnson', Age: 32 }, { id: 3, Name: 'Bob Ferguson', Age: 27 }],
            columns: [
                { headerText: 'id', key: 'id', dataType: 'number', width: 200 },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                { headerText: 'Age', key: 'Age', dataType: 'number', width: 200 },
            ],
            features: [{ name: 'Summaries', dropDownDialogAnimationDuration: 100 }],
        });
        $wrapper.appendTo(fixture());

        for (const key of ['id', 'Name', 'Age']) {
            expect(dropDownButton($grid, key), key).toHaveLength(1);
            expect(dropDownButton($grid, key)[0], key).toBeVisible();
            expect(headerButton($grid, key), key).toHaveLength(1);
            expect(headerButton($grid, key)[0], key).toBeVisible();
        }

        await chooseSummaries($grid, 'id', { count: false });

        expect($grid.igGridSummaries('summariesFor', 'id').map(({ type }) => type)).toEqual(['min', 'max', 'sum', 'avg']);
        // Age still shows five summaries: five rows.
        expect(summaryTexts($grid, 'id')).toEqual(['Min = 1', 'Max = 3', 'Sum = 6', 'Avg = 2', '']);
    });

    // Bug 160199: the last summary row had no bottom border.
    it('draws a bottom border under the last summary row of a grid without a height', async () => {
        const $grid = await grid({ height: null, fixedFooters: false });

        const $cells = summaryRows($grid).last().children('td');
        expect($cells).toHaveLength(PRODUCT_KEYS.length);
        for (const cell of $cells.get()) {
            expect($(cell).css('border-bottom-style'), cell.getAttribute('data-key')).toBe('solid');
            expect($(cell).css('border-bottom-width'), cell.getAttribute('data-key')).toBe('1px');
        }
    });

    // Bug 160199, with fixed footers: the border is the footer's, right under the last row.
    it('draws a bottom border under the last summary row of a grid with a height', async () => {
        const $grid = await grid();

        const $footer = $grid.igGrid('footersTable').parent();
        expect($footer.css('border-bottom-style')).toBe('solid');
        expect($footer.css('border-bottom-width')).toBe('1px');
        const rowBottom = summaryRows($grid).last()[0].getBoundingClientRect().bottom;
        expect(Math.abs($footer[0].getBoundingClientRect().bottom - 1 - rowBottom)).toBeLessThanOrEqual(0.5);
    });

    // Bug 184933: with row virtualization, rows that took less than the grid's height were stretched
    // to fill it once the summary rows were shown.
    it('keeps the rows of a virtual grid as high as they are when they do not fill the grid', async () => {
        const $plain = await grid({ height: '600px' });
        const $virtual = await grid({ height: '600px', rowVirtualization: true, virtualizationMode: 'continuous' });

        const heights = ($grid) => dataRows($grid).map((_, tr) => Math.round(tr.getBoundingClientRect().height)).get();
        expect(heights($virtual)).toHaveLength(5);
        expect(heights($virtual)).toEqual(heights($plain));
        const total = heights($virtual).reduce((sum, height) => sum + height, 0);
        expect(total).toBeLessThan($(`#${$virtual.attr('id')}_displayContainer`).height() / 2);
    });

    describe('a column with a mapper', () => {
        function categoriesGrid(summaries = {}) {
            return createGrid({
                autoGenerateColumns: false,
                columns: categorizedColumns(),
                dataSource: categorizedProducts(),
                height: '500px',
                features: [{ name: 'Summaries', ...summaries }],
            });
        }

        it('summarizes the values the mapper returns', async () => {
            const $grid = await categoriesGrid();

            expect(summaryTexts($grid, 'Category')).toEqual(['Count = 10', 'Min = 0', 'Max = 2', 'Sum = 9', 'Avg = 0.9']);
        });

        it('passes the values the mapper returns to a custom summary', async () => {
            const $grid = await categoriesGrid({
                columnSettings: [{
                    columnKey: 'Category',
                    summaryOperands: [{
                        rowDisplayLabel: 'Count Food 1',
                        type: 'custom',
                        summaryCalculator: (values) => values.filter((value) => value === 1).length,
                        order: 0,
                    }],
                }],
            });

            expect(summaryTexts($grid, 'Category')[0]).toBe('Count Food 1 = 3');
        });
    });

    describe('a time column', () => {
        it('shows the count and the earliest and latest time of the day, in the column\'s format', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                columns: timedColumns(),
                dataSource: timedProducts(),
                primaryKey: 'ProductID',
                features: [{ name: 'Summaries' }],
            });

            expect(summaryRowTypes($grid)).toEqual(['count', 'min', 'max', 'sum', 'avg']);
            expect(summaryTexts($grid, 'TimeAdded')).toEqual(['Count = 4', 'Min = 12:01', 'Max = 13:07', '', '']);
            expect(dropDownChoices($grid, 'TimeAdded')).toEqual({ count: true, min: true, max: true });
        });
    });
});
