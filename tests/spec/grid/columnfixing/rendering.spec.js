// igGridColumnFixing rendering: the heights of the two parts, the headers (showHeader), the caption
// and the classes of the fixed rows.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import {
    expectPartsAligned, expectPartsSameHeight, expectSplitLayout, fixColumn, fixedPart, unfixedPart,
} from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSummaries', 'igGridHiding'] });

/** ProductID fixed from the start. */
const productIdFixed = { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] };

function grid(options = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [productIdFixed],
        ...options,
    });
}

describe('igGridColumnFixing rendering', () => {
    describe('heights of the parts', () => {
        it('makes the fixed part as tall as the header, rows and horizontal scrollbar of the unfixed part', async () => {
            const $grid = await grid({ height: '900px', fixedHeaders: true, accessibilityRendering: true });

            expectPartsSameHeight($grid);
            expectPartsAligned($grid);
        });

        // Bug 194635: with Summaries, the fixed and unfixed parts were not as tall as each other.
        it('makes the fixed part as tall as the unfixed part with summaries in a grid without a height', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'ProductID',
                dataSource: records(),
                columns: columns().slice(0, 6),
                defaultColumnWidth: 200,
                width: '1000px',
                features: [{ name: 'Summaries' }, { name: 'ColumnFixing' }, { name: 'Hiding' }],
            });

            await fixColumn($grid, 'ProductID');

            expectPartsSameHeight($grid);
            expectPartsAligned($grid);
            const summaryRows = (part) => part.footer.children('tfoot').children('tr').map((_, row) => Math.round(row.getBoundingClientRect().height)).get();
            expect(summaryRows(fixedPart($grid))).toEqual(summaryRows(unfixedPart($grid)));
            expect(summaryRows(fixedPart($grid)).length).toBeGreaterThan(0);
        });
    });

    describe('showHeader', () => {
        /** Whether the header rows of both parts are shown, as `[fixed, unfixed]`. */
        const headersShown = ($grid) => [fixedPart($grid), unfixedPart($grid)]
            .map((part) => part.header.children('thead').children('tr').is(':visible'));

        it.each([['with fixed headers', true], ['without fixed headers', false]])('hides and shows the headers of both parts, %s', async (_, fixedHeaders) => {
            const $grid = await grid({ fixedHeaders });
            expect(headersShown($grid)).toEqual([true, true]);

            $grid.igGrid('option', 'showHeader', false);
            expect(headersShown($grid)).toEqual([false, false]);

            $grid.igGrid('option', 'showHeader', true);
            expect(headersShown($grid)).toEqual([true, true]);
            expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID') });
        });
    });

    describe('caption', () => {
        const captionHtml = '<div class="caption">Products</div>';

        it.each([['with fixed headers', true], ['without fixed headers', false]])('shows the caption once, above both parts and as wide as the grid, %s', async (_, fixedHeaders) => {
            const $grid = await createGrid({
                caption: captionHtml,
                fixedHeaders,
                columns: [
                    { headerText: 'Customer ID', key: 'ID', dataType: 'string', width: 246 },
                    { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', width: 114 },
                ],
                autoGenerateColumns: false,
                dataSource: [{ ID: 'ALFKI', CompanyName: 'Alfreds Futterkiste' }],
                width: '360px',
                height: '400px',
                features: [{ name: 'ColumnFixing', fixingDirection: 'left' }],
            });
            const id = $grid.attr('id');
            const $container = $grid.igGrid('container');
            const expectCaption = (when) => {
                expect($container.children().first().attr('id'), `${when}: first in the grid`).toBe(`${id}_caption`);
                expect($(`#${id}_caption`).html(), when).toBe(captionHtml);
                expect($('.caption'), `${when}: captions`).toHaveLength(1);
                expect(Math.floor($(`#${id}_caption`).outerWidth()), `${when}: caption width`).toBe(360);
                expect(Math.floor($container.outerWidth()), `${when}: grid width`).toBe(360);
                expect(Math.floor($container.outerHeight()), `${when}: grid height`).toBe(400);
            };
            expectCaption('nothing fixed');

            await fixColumn($grid, 'ID');

            expectCaption('ID fixed');
            const captionBottom = $(`#${id}_caption`)[0].getBoundingClientRect().bottom;
            expect($grid.igGrid('fixedContainer')[0].getBoundingClientRect().top).toBeGreaterThanOrEqual(captionBottom - 1);
        });
    });

    // Work item 257826.
    it('gives the rows of the fixed part the record classes of the unfixed rows', async () => {
        const $grid = await grid();
        const recordClasses = $.ui.igGrid.prototype.css.recordClass.split(' ');

        for (const part of [fixedPart($grid), unfixedPart($grid)]) {
            const classes = part.body.children('tbody').attr('class').split(' ');
            expect(classes).toEqual(expect.arrayContaining(recordClasses));
        }
        expect(recordClasses).toContain('ui-iggrid-record');
    });
});
