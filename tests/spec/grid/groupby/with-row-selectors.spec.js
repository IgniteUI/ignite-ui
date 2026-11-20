// igGridGroupBy with igGridRowSelectors and igGridSelection: the records selected with the header
// checkbox stay selected when a column is grouped, also with continuous virtualization, and the group
// summary rows get an empty cell under the row selectors, also with igGridColumnMoving and igGridHiding.
import { describe, expect, it } from 'vitest';
import { clickExactly, loadIgnite } from '#harness';
import { stockGrid } from './data.js';
import { bodyRows, groupRows, groupRowText, misaligned, recordRows, summaryRows } from './group-rows.js';

const $ = await loadIgnite({
    modules: ['igGridGroupBy', 'igGridSelection', 'igGridRowSelectors', 'igGridColumnMoving', 'igGridHiding'],
});

const SELECTION = { name: 'Selection', mode: 'row', multipleSelection: true };
const ROW_SELECTORS = { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false };

/** The checkbox in the row selector column's header, which selects and deselects every record. */
function headerCheckbox($grid) {
    return $grid.igGrid('headersTable').find("th.ui-iggrid-rowselector-header span[data-role='checkbox']");
}

/** `'on'` or `'off'` when `data-chk` and the icon of a row selector checkbox agree, else both. */
function checkState($checkbox) {
    const state = $checkbox.attr('data-chk');
    const $icon = $checkbox.children('span');
    const on = $icon.hasClass('ui-igcheckbox-normal-on');
    const icon = on === $icon.hasClass('ui-igcheckbox-normal-off') ? 'unclear' : on ? 'on' : 'off';
    return state === icon ? state : `data-chk=${state} icon=${icon}`;
}

/**
 * Whether a record row shows as selected: `aria-selected`, the selected class on each cell and its
 * row selector checkbox. Returns `'selected'`, `'not selected'`, or a description of the mismatch.
 */
function selectionState(row) {
    const $row = $(row);
    const aria = $row.attr('aria-selected') === 'true';
    const $cells = $row.children('td:not([data-skip])').not('.ui-iggrid-nongrouprowemptycell');
    const cells = $cells.filter('.ui-iggrid-selectedcell').length;
    const check = checkState($row.children('th.ui-iggrid-rowselector-class').find("span[name='chk']"));
    if (aria && cells === $cells.length && check === 'on') {
        return 'selected';
    }
    if (!aria && cells === 0 && check === 'off') {
        return 'not selected';
    }
    return `aria-selected=${aria} selected cells=${cells}/${$cells.length} checkbox=${check}`;
}

/** The ids of the selected records, from igGridSelection. */
function selectedIds($grid) {
    return $grid.igGridSelection('selectedRows').map(({ id }) => id).sort((a, b) => a - b);
}

function ids(count) {
    return Array.from({ length: count }, (_, id) => id);
}

/**
 * What each cell of a group summary row is for: `icon` (the summary icon at the start of the row),
 * `row selector` (the empty cell under the row selectors) or the key of its column.
 */
function summaryCellRoles(row) {
    const gridId = $(row).closest('table').attr('id');
    return $(row).children('td').map((_, cell) => {
        const $cell = $(cell);
        if ($cell.hasClass('ui-iggrid-summaryiconcolumn')) {
            return 'icon';
        }
        if ($cell.hasClass('ui-iggrid-summaryemptycellcolumn')) {
            return 'row selector';
        }
        return ($cell.attr('aria-describedby') || '?').replace(`${gridId}_`, '');
    }).get();
}

/** The cells of the header row: the group indent, the row selectors' header and the column headers. */
function headerCells($grid) {
    return $grid.igGrid('headersTable').find('thead > tr[data-header-row]').children(':visible');
}

describe('igGridGroupBy with igGridRowSelectors', () => {
    describe('selecting every record with the header checkbox', () => {
        it('keeps the records, not the group rows, selected when a column is grouped', async () => {
            const $grid = await stockGrid({ count: 20, features: [{ name: 'GroupBy' }, SELECTION, ROW_SELECTORS] });
            await clickExactly(headerCheckbox($grid));
            expect(selectedIds($grid)).toEqual(ids(20));

            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            expect(groupRows($grid)).toHaveLength(20);
            expect(groupRows($grid).filter("[aria-selected='true']")).toHaveLength(0);
            expect(recordRows($grid).map((_, row) => selectionState(row)).get()).toEqual(Array(20).fill('selected'));
            expect(selectedIds($grid)).toEqual(ids(20));
            expect(checkState(headerCheckbox($grid))).toBe('on');
        });

        describe('with continuous virtualization', () => {
            async function virtualGrid() {
                const $grid = await stockGrid({
                    rowVirtualization: true,
                    virtualizationMode: 'continuous',
                    features: [{ name: 'GroupBy' }, SELECTION, ROW_SELECTORS],
                });
                await clickExactly(headerCheckbox($grid));
                $grid.igGridGroupBy('groupByColumn', 'ProductID');
                return $grid;
            }

            /** The state of every rendered row: `group row` (or `selected group row`), or `selectionState`. */
            function renderedStates($grid) {
                return bodyRows($grid).map((_, row) => ($(row).attr('data-grouprow') === 'true'
                    ? ($(row).attr('aria-selected') === 'true' ? 'selected group row' : 'group row')
                    : selectionState(row))).get();
            }

            /**
             * What `renderedStates` should be for rows that start with a group row: 100 groups of one
             * record each, so group rows and records take turns.
             */
            function alternating(states, record) {
                return states.map((_, i) => (i % 2 ? record : 'group row'));
            }

            it('keeps the records, not the group rows, selected when a column is grouped', async () => {
                const $grid = await virtualGrid();

                const states = renderedStates($grid);
                expect(states.length).toBeGreaterThan(4);
                expect(states.length).toBeLessThan(200);
                expect(states).toEqual(alternating(states, 'selected'));
                expect(groupRowText(groupRows($grid).first())).toBe('ID: 0 (1)');
                expect(selectedIds($grid)).toEqual(ids(100));
                expect(checkState(headerCheckbox($grid))).toBe('on');
            });

            it('shows the records rendered on scrolling as selected, and deselects every record with the header checkbox', async () => {
                const $grid = await virtualGrid();
                const $scroll = $(`#${$grid.attr('id')}_scrollContainer`);

                $scroll.scrollTop(100000);
                await expect.poll(() => groupRowText(groupRows($grid).last())).toBe('ID: 99 (1)');
                let states = renderedStates($grid);
                expect(states.at(-1)).toBe('selected');
                expect(states.filter((state) => state !== 'group row' && state !== 'selected')).toEqual([]);
                expect(checkState(headerCheckbox($grid))).toBe('on');

                $scroll.scrollTop(0);
                await expect.poll(() => groupRowText(groupRows($grid).first())).toBe('ID: 0 (1)');
                states = renderedStates($grid);
                expect(states).toEqual(alternating(states, 'selected'));
                expect(checkState(headerCheckbox($grid))).toBe('on');

                await clickExactly(headerCheckbox($grid));

                expect(selectedIds($grid)).toEqual([]);
                states = renderedStates($grid);
                expect(states.length).toBeGreaterThan(4);
                expect(states).toEqual(alternating(states, 'not selected'));
                expect(checkState(headerCheckbox($grid))).toBe('off');
            });
        });
    });

    describe('group summary rows', () => {
        function summariesGrid(...features) {
            return stockGrid({
                count: 20,
                features: [
                    { name: 'GroupBy', groupSummaries: true, columnSettings: [{ columnKey: 'UnitsInStock', isGroupBy: true }] },
                    SELECTION,
                    ROW_SELECTORS,
                    ...features,
                ],
            });
        }

        it('render an empty cell under the row selectors, after the summary icon', async () => {
            const $grid = await summariesGrid();

            const $row = summaryRows($grid).first();
            expect(summaryCellRoles($row)).toEqual([
                'icon', 'row selector', 'ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'DateAdded', 'InStock',
            ]);
            expect(misaligned($row.children('td'), headerCells($grid))).toEqual([]);
        });

        it.each([false, true])('move the summary cell with its column, after the empty cell (igGridColumnMoving, inDom: %s)', async (inDom) => {
            const $grid = await summariesGrid({ name: 'ColumnMoving' });

            await new Promise((resolve) => {
                $grid.igGridColumnMoving('moveColumn', 0, 1, true, inDom, resolve);
            });

            const $row = summaryRows($grid).first();
            expect(summaryCellRoles($row)).toEqual([
                'icon', 'row selector', 'UnitsInStock', 'ProductID', 'ProductDescription', 'UnitPrice', 'DateAdded', 'InStock',
            ]);
            expect(misaligned($row.children('td'), headerCells($grid))).toEqual([]);
        });

        it('leave out the cell of a hidden column, not the empty cell (igGridHiding)', async () => {
            const $grid = await summariesGrid({ name: 'Hiding', columnSettings: [{ columnKey: 'ProductID', hidden: true }] });

            const $row = summaryRows($grid).first();
            expect(summaryCellRoles($row)).toEqual([
                'icon', 'row selector', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'DateAdded', 'InStock',
            ]);
            expect(misaligned($row.children('td'), headerCells($grid))).toEqual([]);
        });
    });
});
