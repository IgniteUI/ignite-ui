// igGridGroupBy with igGridSelection: group rows and group summary rows can take the focus but are
// never selected (bug 233176), whether they are clicked, reached with the arrow keys or lie within a
// range selected with Shift+click, and the selection shows again on the records rendered after
// scrolling with continuous virtualization.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite, press } from '#harness';
import { stockGrid } from './data.js';
import { bodyRows, cellOf, groupRows, groupRowText, recordRows, summaryIconCell, summaryRows } from './group-rows.js';

const $ = await loadIgnite({ modules: ['igGridGroupBy', 'igGridSelection'] });

/**
 * A grid of `stockProducts(count)` grouped by `UnitsInStock` from the start, one group per record, with
 * igGridSelection. The groups are in text order: `Units In Stock 0`, `Units In Stock 1`,
 * `Units In Stock 10`, …
 */
function groupedGrid({ count = 20, groupBy = {}, selection = {}, ...options } = {}) {
    return stockGrid({
        count,
        features: [
            { name: 'GroupBy', columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }], ...groupBy },
            { name: 'Selection', ...selection },
        ],
        ...options,
    });
}

/**
 * Names a row of the grid body (`record 1`, `group row Units in Stock: Units In Stock 1 (1)`,
 * `summary row Units In Stock 0`) or a cell in it by its column (`record 1 › ProductID`), or as the
 * `text`, `expander` or summary `icon` cell.
 */
function nameOf(element) {
    const $element = $(element);
    const $row = $element.closest('tr');
    let row = `record ${$row.attr('data-id')}`;
    if ($row.attr('data-grouprow') === 'true') {
        row = `group row ${groupRowText($row)}`;
    } else if ($row.attr('data-summaryrow') === 'true') {
        row = `summary row ${summaryIconCell($row).attr('data-groupval')}`;
    }
    if ($element.is('tr')) {
        return row;
    }
    const gridId = $row.closest('table').attr('id');
    const key = ($element.attr('aria-describedby') || '').replace(`${gridId}_`, '');
    if (key) {
        return `${row} › ${key}`;
    }
    if ($element.is('[data-gbsummary]')) {
        return `${row} › text`;
    }
    return `${row} › ${$element.is('[gbexpandcell]') ? 'expander' : $element.is('[gbsummaryiconcell]') ? 'icon' : '?'}`;
}

/** The rows (row mode) or cells (cell mode) of the grid body that show as focused. */
function focused($grid) {
    return $grid.children('tbody').find('.ui-state-focus').map((_, element) => nameOf(element)).get();
}

/**
 * The rendered rows that show any row selection: `<name>: selected` when the row has aria-selected and
 * every cell but the group indent the selected class, else what is mixed.
 */
function rowsShownSelected($grid) {
    return bodyRows($grid).get().map((row) => {
        const $row = $(row);
        const aria = $row.attr('aria-selected') === 'true';
        const $cells = $row.children("td:not([data-skip='true'])");
        const selected = $cells.filter('.ui-iggrid-selectedcell').length;
        if (!aria && selected === 0) {
            return null;
        }
        if (aria && selected === $cells.length) {
            return `${nameOf(row)}: selected`;
        }
        return `${nameOf(row)}: aria-selected=${aria}, ${selected} of ${$cells.length} cells selected`;
    }).filter(Boolean);
}

/** The cells of the grid body that show as selected: `<name>`, with what is missing when only partly. */
function cellsShownSelected($grid) {
    return $grid.children('tbody').find("td.ui-iggrid-selectedcell, td[aria-selected='true']").map((_, cell) => {
        const $cell = $(cell);
        if (!$cell.hasClass('ui-iggrid-selectedcell')) {
            return `${nameOf(cell)} (no selected class)`;
        }
        return $cell.attr('aria-selected') === 'true' ? nameOf(cell) : `${nameOf(cell)} (no aria-selected)`;
    }).get();
}

/** What igGridSelection reports as selected: record ids in row mode, `<id> › <key>` in cell mode. */
function reportedSelection($grid) {
    const row = $grid.igGridSelection('option', 'mode') === 'row';
    const items = $grid.igGridSelection('option', 'multipleSelection')
        ? $grid.igGridSelection(row ? 'selectedRows' : 'selectedCells')
        : [$grid.igGridSelection(row ? 'selectedRow' : 'selectedCell')].filter(Boolean);
    return row ? items.map(({ id }) => id).sort((a, b) => a - b) : items.map(({ id, columnKey }) => `${id} › ${columnKey}`).sort();
}

/**
 * Clicks a cell below its text. A summary cell holds one `<div>` per summary, and clicking such a
 * `<div>` leaves the row inactive in row mode (igGridSelection activates only a clicked `<td>` or
 * `<tr>`), so the click lands on the cell itself.
 */
function clickBelowText(cell) {
    const $cell = $(cell);
    const box = $cell[0].getBoundingClientRect();
    const textBottom = Math.max(...$cell.children().map((_, child) => child.getBoundingClientRect().bottom).get());
    expect(box.bottom - textBottom).toBeGreaterThan(10);
    return clickExactly($cell, { position: { x: box.width / 2, y: box.height - 4 } });
}

describe('igGridGroupBy with igGridSelection', () => {
    describe('row selection', () => {
        it('does not select a clicked group row, and selects a clicked record (multipleSelection: false)', async () => {
            const $grid = await groupedGrid({ selection: { mode: 'row', multipleSelection: false } });
            expect(bodyRows($grid).slice(0, 4).map((_, row) => nameOf(row)).get()).toEqual([
                'group row Units in Stock: Units In Stock 0 (1)', 'record 0',
                'group row Units in Stock: Units In Stock 1 (1)', 'record 1',
            ]);

            await clickExactly(groupRows($grid).first().children('td[data-gbsummary]'));

            expect(rowsShownSelected($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await clickExactly(cellOf(recordRows($grid).first(), 'ProductDescription'));

            expect(rowsShownSelected($grid)).toEqual(['record 0: selected']);
            expect(reportedSelection($grid)).toEqual([0]);

            await clickExactly(cellOf(recordRows($grid).eq(1), 'ProductDescription'));

            expect(rowsShownSelected($grid)).toEqual(['record 1: selected']);
            expect(reportedSelection($grid)).toEqual([1]);
        });

        describe.each([
            ['', {}],
            [' with continuous virtualization', { rowVirtualization: true, virtualizationMode: 'continuous' }],
        ])('multipleSelection: true%s', (_, virtualization) => {
            function multipleGrid() {
                return groupedGrid({ count: 50, selection: { mode: 'row', multipleSelection: true }, ...virtualization });
            }

            it('selects the records before and after a group row with Shift+click, not the group row', async () => {
                const $grid = await multipleGrid();

                await clickExactly(cellOf(recordRows($grid).first(), 'ProductDescription'));
                await clickExactly(cellOf(recordRows($grid).eq(1), 'ProductDescription'), { modifiers: ['Shift'] });

                expect(bodyRows($grid).slice(1, 4).map((_, row) => nameOf(row)).get()).toEqual([
                    'record 0', 'group row Units in Stock: Units In Stock 1 (1)', 'record 1',
                ]);
                expect(rowsShownSelected($grid)).toEqual(['record 0: selected', 'record 1: selected']);
                expect(reportedSelection($grid)).toEqual([0, 1]);
            });
        });

        it('shows the selected records as selected when they are rendered again after scrolling (continuous virtualization)', async () => {
            const $grid = await groupedGrid({
                count: 50,
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                selection: { mode: 'row', multipleSelection: true },
            });
            await clickExactly(cellOf(recordRows($grid).first(), 'ProductDescription'));
            await clickExactly(cellOf(recordRows($grid).eq(1), 'ProductDescription'), { modifiers: ['Shift'] });
            const $scroll = $(`#${$grid.attr('id')}_scrollContainer`);

            // 50 groups in text order end with Units In Stock 9.
            $scroll.scrollTop(100000);
            await expect.poll(() => groupRowText(groupRows($grid).last())).toBe('Units in Stock: Units In Stock 9 (1)');
            expect(recordRows($grid).length).toBeGreaterThan(2);
            expect(rowsShownSelected($grid)).toEqual([]);

            $scroll.scrollTop(0);
            await expect.poll(() => groupRowText(groupRows($grid).first())).toBe('Units in Stock: Units In Stock 0 (1)');
            expect(bodyRows($grid).length).toBeGreaterThan(4);
            expect(rowsShownSelected($grid)).toEqual(['record 0: selected', 'record 1: selected']);
            expect(reportedSelection($grid)).toEqual([0, 1]);
        });
    });

    describe('group summary rows', () => {
        function summariesGrid(mode) {
            return groupedGrid({ groupBy: { groupSummaries: true }, selection: { mode } });
        }

        it('focuses a clicked summary row, and with Down the group row below, without selecting them, then selects the record (mode: row)', async () => {
            const $grid = await summariesGrid('row');
            const $summary = summaryRows($grid).first();
            expect(nameOf($summary)).toBe('summary row Units In Stock 0');

            await clickBelowText(cellOf($summary, 'UnitsInStock'));

            expect(focused($grid)).toEqual(['summary row Units In Stock 0']);
            expect(nameOf(document.activeElement)).toBe('summary row Units In Stock 0');
            expect(rowsShownSelected($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await press('{ArrowDown}');

            expect(focused($grid)).toEqual(['group row Units in Stock: Units In Stock 1 (1)']);
            expect(nameOf(document.activeElement)).toBe('group row Units in Stock: Units In Stock 1 (1)');
            expect(rowsShownSelected($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await press('{ArrowDown}');

            expect(focused($grid)).toEqual(['record 1']);
            expect(nameOf(document.activeElement)).toBe('record 1');
            expect(rowsShownSelected($grid)).toEqual(['record 1: selected']);
            expect(reportedSelection($grid)).toEqual([1]);
        });

        it('focuses a clicked summary cell, and with Down the group row below, without selecting them, then selects a cell of the record (mode: cell)', async () => {
            const $grid = await summariesGrid('cell');
            const $cell = cellOf(summaryRows($grid).first(), 'ProductID');

            await clickExactly($cell);

            expect(focused($grid)).toEqual(['summary row Units In Stock 0 › ProductID']);
            expect(nameOf(document.activeElement)).toBe('summary row Units In Stock 0 › ProductID');
            expect(cellsShownSelected($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await press('{ArrowDown}');

            expect(focused($grid)).toEqual(['group row Units in Stock: Units In Stock 1 (1) › text']);
            expect(nameOf(document.activeElement)).toBe('group row Units in Stock: Units In Stock 1 (1) › text');
            expect(cellsShownSelected($grid)).toEqual([]);
            expect(reportedSelection($grid)).toEqual([]);

            await press('{ArrowDown}');

            expect(focused($grid)).toEqual(['record 1 › ProductID']);
            expect(nameOf(document.activeElement)).toBe('record 1 › ProductID');
            expect(cellsShownSelected($grid)).toEqual(['record 1 › ProductID']);
            expect(reportedSelection($grid)).toEqual(['1 › ProductID']);
        });
    });
});
