// igGridGroupBy with igGridUpdating: editing, adding and deleting records of a grouped grid through
// igGridUpdating's user interface, with igGridPaging, continuous virtualization and group summaries.
import { describe, expect, it } from 'vitest';
import { clickExactly, hoverExactly, loadIgnite } from '#harness';
import { pager } from '../paging/pager.js';
import { stockColumns, stockGrid } from './data.js';
import { clickLabel } from './group-by-area.js';
import {
    bodyRows, cellOf, expansionState, groupRows, groupRowTexts, misaligned, recordRows, summaryRows, summaryTexts, toggleGroupRow,
} from './group-rows.js';
import { addRow, deleteButton, deleteRow, editCell } from '../updating/updating.js';

const $ = await loadIgnite({ modules: ['igGridGroupBy', 'igGridUpdating', 'igGridFiltering', 'igGridSorting', 'igGridPaging'] });

/** A grid of 20 stock products grouped by `UnitsInStock`, one group per product, with igGridUpdating. */
function groupedGrid({ features = [], ...options } = {}) {
    return stockGrid({
        count: 20,
        autoCommit: true,
        features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] }, { name: 'Updating' }, ...features],
        ...options,
    });
}

/** The header cells of the grid, the expander column's included. */
function headerCells($grid) {
    return $grid.igGrid('headersTable').find('thead > tr[data-header-row]').children();
}

describe('igGridGroupBy with igGridUpdating', () => {
    it('keeps an edited record in its group until the groups are sorted again', async () => {
        const $grid = await groupedGrid({ features: [{ name: 'Filtering', mode: 'simple' }, { name: 'Sorting' }] });

        await editCell($grid, 0, 'UnitsInStock', 'UnitsInStock 10000');

        expect($grid.igGrid('findRecordByKey', 0).UnitsInStock).toBe('UnitsInStock 10000');
        expect(groupRowTexts($grid)[0]).toBe('Units in Stock: Units In Stock 0 (1)');
        expect(bodyRows($grid).eq(1).attr('data-id')).toBe('0');
        expect(cellOf(bodyRows($grid).eq(1), 'UnitsInStock').text()).toBe('UnitsInStock 10000');

        // Descending. "UnitsInStock 10000" comes first ("I" sorts after a space), "Units In Stock 1" last.
        await clickLabel($grid, 'UnitsInStock');

        const texts = groupRowTexts($grid);
        expect(texts).toHaveLength(20);
        expect(texts).not.toContain('Units in Stock: Units In Stock 0 (1)');
        expect(texts[0]).toBe('Units in Stock: UnitsInStock 10000 (1)');
        expect(cellOf(bodyRows($grid).eq(1), 'UnitsInStock').text()).toBe('UnitsInStock 10000');
        expect(texts.at(-1)).toBe('Units in Stock: Units In Stock 1 (1)');
        expect(cellOf(bodyRows($grid).last(), 'UnitsInStock').text()).toBe('Units In Stock 1');
    });

    // Bug 231300: with paging, a record added to a grouped grid was rendered without the indentation
    // cell. igGridPaging renders an added record in two ways, depending on the page that shows.
    describe('igGridPaging', () => {
        function expectIndented($grid, $row) {
            expect($row).toHaveLength(1);
            expect($row.children().first().is("td.ui-iggrid-nongrouprowemptycell[data-skip='true']")).toBe(true);
            expect(misaligned($row.children(), headerCells($grid))).toEqual([]);
        }

        it('indents a record added on the last page', async () => {
            // 20 groups of one record: 40 rows, one page.
            const $grid = await groupedGrid({ features: [{ name: 'Paging', pageSize: 50 }] });

            await addRow($grid, { ProductID: '1000' });

            expect($grid.igGridPaging('option', 'currentPageIndex')).toBe(0);
            expect(bodyRows($grid)).toHaveLength(41);
            expectIndented($grid, $grid.igGrid('rowById', 1000));
        });

        it('indents a record added on an earlier page, on the last page it then shows', async () => {
            // 40 rows, two pages of 25 (the default).
            const $grid = await groupedGrid({ features: [{ name: 'Paging' }] });
            expect(pager($grid).pages()).toHaveLength(2);

            await addRow($grid, { ProductID: '1000' });

            expect($grid.igGridPaging('option', 'currentPageIndex')).toBe(1);
            expectIndented($grid, $grid.igGrid('rowById', 1000));
        });
    });

    // Bug 223661: with autoCommit: false, a record could not be deleted once the grid was grouped.
    it('deletes a record of a grouped grid when the pending deletion is committed (autoCommit: false)', async () => {
        const $grid = await stockGrid({ count: 20, autoCommit: false, features: [{ name: 'GroupBy' }, { name: 'Updating' }] });
        $grid.igGridGroupBy('groupByColumn', 'ProductID');

        await deleteRow($grid, 1);

        expect($grid.igGrid('rowById', 1).hasClass('ui-iggrid-deletedrecord')).toBe(true);

        $grid.igGrid('commit');

        expect($grid.igGrid('rowById', 1)).toHaveLength(0);
        expect(groupRowTexts($grid)).toHaveLength(19);
        expect(groupRowTexts($grid)).not.toContain('ID: 1 (1)');
        expect(recordRows($grid)).toHaveLength(19);
    });

    // Bug 235417: deleting a record of a group left the records after it with the wrong alternating style.
    it('alternates the record styles again after a record of a group is deleted', async () => {
        const $grid = await stockGrid({
            count: 20,
            autoCommit: true,
            features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'InStock', isGroupBy: true }] }, { name: 'Updating' }],
        });
        const styles = () => recordRows($grid).get().map((row) => {
            const alt = ['ui-ig-altrecord', 'ui-iggrid-altrecord'].filter((name) => row.classList.contains(name));
            return alt.length === 2 ? 'alt' : alt.length === 0 ? 'plain' : `only ${alt}`;
        });
        const alternating = (count) => Array.from({ length: count }, (_, i) => (i % 2 ? 'alt' : 'plain'));
        expect(groupRows($grid)).toHaveLength(1);
        expect(styles()).toEqual(alternating(20));

        await deleteRow($grid, 0);

        expect($grid.igGrid('rowById', 0)).toHaveLength(0);
        expect(styles()).toEqual(alternating(19));
    });

    describe('continuous virtualization', () => {
        function virtualGrid() {
            return groupedGrid({
                virtualization: true,
                virtualizationMode: 'continuous',
                features: [{ name: 'Filtering', mode: 'simple' }, { name: 'Sorting' }],
            });
        }

        // Bug 229411: the scrollbar kept its size when records were deleted or added.
        it('resizes the scrollbar when a record is deleted or added', async () => {
            const $grid = await virtualGrid();
            const scrollHeight = () => $(`#${$grid.attr('id')}_scrollContainer`).children().first().height();
            const initial = scrollHeight();

            await deleteRow($grid, 1);

            const afterDelete = scrollHeight();
            expect(afterDelete).toBeLessThan(initial);

            await addRow($grid, { UnitsInStock: '10000' });

            expect(scrollHeight()).toBeGreaterThan(afterDelete);
        });

        // Bug 229464: a record added while every group was collapsed had no indentation cell.
        it('indents a record added while every group is collapsed', async () => {
            const $grid = await virtualGrid();
            $grid.igGridGroupBy('ungroupByColumn', 'UnitsInStock').igGridGroupBy('groupByColumn', 'InStock');
            // InStock has no values: one group for all.
            expect(groupRows($grid)).toHaveLength(1);
            await toggleGroupRow(groupRows($grid).first());
            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(recordRows($grid)).toHaveLength(0);

            const { values } = await addRow($grid, { UnitsInStock: '10000' });

            const $row = $grid.igGrid('rowById', values.ProductID);
            expect($row).toHaveLength(1);
            expect(cellOf($row, 'UnitsInStock').text()).toBe('10000');
            expect($row.children()).toHaveLength(headerCells($grid).length);
            expect($row.children().first().is("td.ui-iggrid-nongrouprowemptycell[data-skip='true']")).toBe(true);
            expect(misaligned($row.children(), headerCells($grid))).toEqual([]);
        });
    });

    describe('group summaries', () => {
        /** `count` stock products, one group per product, with a summary row under each group. */
        function summariesGrid(count) {
            return stockGrid({
                count,
                autoCommit: true,
                features: [
                    { name: 'GroupBy', groupSummaries: true, columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] },
                    { name: 'Updating' },
                ],
            });
        }

        /** The summaries of a number column in a group of one record with the value `value`. */
        function ofOne(value) {
            return ['Count = 1', `Min = ${value}`, `Max = ${value}`, `Sum = ${value}`, `Avg = ${value}`];
        }

        it('shows no delete button over a summary row and does not edit it when clicked', async () => {
            const $grid = await summariesGrid(1);
            const $summaryCell = cellOf(summaryRows($grid).first(), 'ProductID');
            expect($summaryCell).toHaveLength(1);
            // The button shows over a record…
            await hoverExactly(cellOf($grid.igGrid('rowById', 0), 'ProductDescription'));
            expect(deleteButton($grid).is(':visible')).toBe(true);

            // …and not over a summary row.
            await hoverExactly($summaryCell);
            expect(deleteButton($grid).is(':visible')).toBe(false);

            const errors = [];
            const onError = (event) => errors.push(event.message);
            window.addEventListener('error', onError);
            try {
                await clickExactly($summaryCell);
            } finally {
                window.removeEventListener('error', onError);
            }
            expect(errors).toEqual([]);
            expect($grid.igGridUpdating('isEditing')).toBe(false);
        });

        // The group summaries are calculated when the grid renders its data, not when a record changes.
        it('keeps the summaries until the grid is bound again, then summarizes the changed records', async () => {
            const $grid = await summariesGrid(2);
            const summaries = () => summaryRows($grid).get().map((row) => stockColumns().map(({ key }) => summaryTexts(row, key)));
            const before = summaries();
            expect(before).toHaveLength(2);
            expect(before.map(([productId]) => productId)).toEqual([ofOne(0), ofOne(1)]);

            await deleteRow($grid, 1);
            expect(summaries()).toEqual(before);

            await editCell($grid, 0, 'UnitPrice', '0');
            expect(summaries()).toEqual(before);

            await addRow($grid, { ProductID: '100', UnitPrice: '100' });
            expect(summaries()).toEqual(before);

            $grid.igGrid('dataBind');

            // The added record has no UnitsInStock, so its group comes first.
            expect(summaryRows($grid).get().map((row) => [summaryTexts(row, 'ProductID'), summaryTexts(row, 'UnitPrice')]))
                .toEqual([[ofOne(100), ofOne(100)], [ofOne(0), ofOne(0)]]);
        });
    });
});
