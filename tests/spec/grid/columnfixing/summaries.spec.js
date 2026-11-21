// igGridColumnFixing with igGridSummaries: the summary rows are split between the fixed and the
// unfixed part like the data rows, and choosing summaries in the drop-down of a column adds and
// removes summary rows in both parts, compactly (compactRenderingMode true), one row per summary
// (false) or either way depending on the choice ('auto').
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, fixture, loadIgnite, waitForEvent } from '#harness';
import { expectPartsAligned, expectSplitLayout, fixColumn, fixedPart, unfixedPart } from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSummaries'] });

/**
 * 20 records: the numeric columns ProductID and UnitsInStock both hold 0 to 19. The grid is placed
 * 250px down the page: a summaries drop-down opens upwards from its button, and at the top of the
 * page most of it would be out of view.
 */
function grid({ columnFixing = {}, summaries = {}, ...options } = {}) {
    const parent = $('<div></div>').css('padding-top', '250px').appendTo(fixture());
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        primaryKey: 'ProductID',
        width: '800px',
        height: '300px',
        features: [
            { name: 'ColumnFixing', ...columnFixing },
            // Not 0 (the old page's value): the drop-down then slides for 1ms, which can end inside
            // the mousedown on its button, and the mousedown handler of the cell closes it again.
            { name: 'Summaries', dropDownDialogAnimationDuration: 100, ...summaries },
        ],
        ...options,
    }, { parent: parent[0] });
}

/** What each summary of the numeric columns shows for 0 to 19. */
const COUNT = 'Count = 20';
const MIN = 'Min = 0';
const MAX = 'Max = 19';
const SUM = 'Sum = 190';
const AVG = 'Avg = 9.5';

/** The summary rows of the fixed and of the unfixed part. */
function summaryRows($grid) {
    const rows = (part) => part.footer.children('tfoot').children('tr[data-role="summaryrow"]');
    return { fixed: rows(fixedPart($grid)), unfixed: rows(unfixedPart($grid)) };
}

/** How many summary rows the fixed and the unfixed part have. */
function summaryRowCounts($grid) {
    const { fixed, unfixed } = summaryRows($grid);
    return { fixed: fixed.length, unfixed: unfixed.length };
}

/** The texts of the column's summary cells, from the top summary row down, in the part the column is in. */
function summaryTexts($grid, key) {
    const { fixed, unfixed } = summaryRows($grid);
    const rows = $grid.igGrid('option', 'columns').find((column) => column.key === key).fixed ? fixed : unfixed;
    return rows.children(`td[data-key="${key}"]`).map((_, td) => td.textContent.trim()).get();
}

/**
 * Opens the column's summaries drop-down with the button in its summary cell, checks or unchecks
 * the summaries `choice` names (`{ min: false, max: true }`) where they are not in that state yet,
 * clicks OK and resolves once the drop-down has closed.
 */
async function chooseSummaries($grid, key, choice) {
    const id = $grid.attr('id');
    const opened = waitForEvent($grid, 'iggridsummariesdropdownopened');
    // The button is in the column's cell of the first summary row. Every button has the same empty
    // title and no text, so only a test id finds this one.
    await clickExactly($grid.igGrid('container').find(`td[data-key="${key}"] a[id^="${id}_summaries_footer_row_button_dd_"]`));
    await opened;
    for (const [summary, checked] of Object.entries(choice)) {
        const $checkbox = $(`#${id}_summaries_footer_checkbox_${summary}_${key}`);
        if (($checkbox.attr('data-chk') === 'on') !== checked) {
            await clickExactly($checkbox);
        }
    }
    const closed = waitForEvent($grid, 'iggridsummariesdropdownclosed');
    await clickExactly($(`#${id}_summaries_dialog_button_ok_${key}`));
    await closed;
}

// A test goes through the summaries drop-down up to seven times, about 30 clicks: on a busy machine
// that can take longer than the default timeout.
describe('igGridColumnFixing with igGridSummaries', { timeout: 30000 }, () => {
    it('shows the summaries chosen for fixed columns compactly, in as many rows in both parts as a column has summaries (compactRenderingMode true, no fixed headers)', async () => {
        const $grid = await grid({ fixedHeaders: false, summaries: { compactRenderingMode: true } });
        const split = { fixed: ['UnitsInStock', 'ProductID'], unfixed: columnKeysExcept('UnitsInStock', 'ProductID') };

        await fixColumn($grid, 'UnitsInStock');
        await fixColumn($grid, 'ProductID');

        expectSplitLayout($grid, split);
        expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });

        // Three summaries are left for each column.
        await chooseSummaries($grid, 'ProductID', { min: false, max: false });
        await chooseSummaries($grid, 'UnitsInStock', { max: false, avg: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 3, unfixed: 3 });

        await chooseSummaries($grid, 'ProductID', { min: false, max: true });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 4, unfixed: 4 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, MIN, SUM, '']);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MAX, SUM, AVG]);
        expectPartsAligned($grid);

        await chooseSummaries($grid, 'ProductID', { sum: false, max: false });
        await chooseSummaries($grid, 'UnitsInStock', { count: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 2, unfixed: 2 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([MIN, SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, AVG]);
        expectPartsAligned($grid);

        // OK without a change keeps the summaries.
        await chooseSummaries($grid, 'ProductID', { count: true });
        await chooseSummaries($grid, 'UnitsInStock', { max: true });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 3, unfixed: 3 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([MIN, MAX, SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, AVG, '']);
        expectSplitLayout($grid, split);
    });

    it('shows each summary in a row of its own in both parts (compactRenderingMode false)', async () => {
        const $grid = await grid({ summaries: { compactRenderingMode: false } });
        const split = { fixed: ['UnitsInStock', 'ProductID'], unfixed: columnKeysExcept('UnitsInStock', 'ProductID') };

        await fixColumn($grid, 'UnitsInStock');
        await fixColumn($grid, 'ProductID');

        expectSplitLayout($grid, split);
        expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });

        // No column shows Avg any more: its row goes.
        await chooseSummaries($grid, 'UnitsInStock', { max: false, min: false, avg: false });
        await chooseSummaries($grid, 'ProductID', { sum: false, avg: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 4, unfixed: 4 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, '', '', SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MIN, MAX, '']);
        expectPartsAligned($grid);

        await chooseSummaries($grid, 'ProductID', { max: false, min: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 2, unfixed: 2 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, '']);
        expectPartsAligned($grid);

        // The rows come back in their order.
        await chooseSummaries($grid, 'ProductID', { max: true, min: true, avg: true });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, '', '', SUM, '']);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MIN, MAX, '', AVG]);
        expectSplitLayout($grid, split);
    });

    it('switches between compact and one row per summary in both parts with what is chosen (compactRenderingMode "auto")', async () => {
        const $grid = await grid({ summaries: { compactRenderingMode: 'auto' } });
        const split = { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock') };

        // ProductID stays in the unfixed part.
        await fixColumn($grid, 'UnitsInStock');

        expectSplitLayout($grid, split);
        expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });

        // Columns with more than one summary: one row per summary.
        await chooseSummaries($grid, 'UnitsInStock', { max: false, min: false, avg: false });
        await chooseSummaries($grid, 'ProductID', { sum: false, avg: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 4, unfixed: 4 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, '', '', SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MIN, MAX, '']);
        expectPartsAligned($grid);

        await chooseSummaries($grid, 'ProductID', { max: false, min: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 2, unfixed: 2 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, '']);
        expectPartsAligned($grid);

        await chooseSummaries($grid, 'ProductID', { max: true, min: true, avg: true });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([COUNT, '', '', SUM, '']);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MIN, MAX, '', AVG]);
        expectPartsAligned($grid);

        // One summary per column at most: a single, compact row.
        await chooseSummaries($grid, 'UnitsInStock', { count: false });
        await chooseSummaries($grid, 'ProductID', { max: false, min: false, avg: false });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 1, unfixed: 1 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual([SUM]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT]);
        expectPartsAligned($grid);

        // Two summaries for the fixed column: one row per summary again.
        await chooseSummaries($grid, 'UnitsInStock', { sum: false, max: true, avg: true });

        expect(summaryRowCounts($grid)).toEqual({ fixed: 3, unfixed: 3 });
        expect(summaryTexts($grid, 'UnitsInStock')).toEqual(['', MAX, AVG]);
        expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, '', '']);
        expectSplitLayout($grid, split);
    });

    // Bug 225866: with fixed row virtualization and a column fixed from the start, the last column
    // had no summary cells.
    it('shows the summaries of every column in both parts with row virtualization and a column fixed from the start', async () => {
        const $grid = await grid({
            height: '600px',
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            avgRowHeight: 30,
            columnFixing: { columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
        });
        const expectEverySummary = () => {
            // A virtual grid narrows its last column for the vertical scrollbar.
            expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID'), widths: false });
            expect(summaryRowCounts($grid)).toEqual({ fixed: 5, unfixed: 5 });
            expect(summaryTexts($grid, 'ProductID')).toEqual([COUNT, MIN, MAX, SUM, AVG]);
            expect(summaryTexts($grid, 'Position')).toEqual([COUNT, '', '', '', '']);
        };

        expectEverySummary();

        // Binding the data again renders the summary rows again, now that the virtual grid has
        // counted the columns of its unfixed part (one fewer than the grid has).
        const rendered = waitForEvent($grid, 'iggriddatarendered');
        $grid.igGrid('dataBind');
        await rendered;

        expectEverySummary();
    });
});
