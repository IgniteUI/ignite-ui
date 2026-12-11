// igGridColumnFixing with igGridRowSelectors: the row selectors are a non-data column. With
// fixNondataColumns (the default) they are fixed from the start, on their own if need be, stay
// fixed when every column is unfixed and move with unfixNonDataColumns and fixNonDataColumns; with
// fixNondataColumns: false they are fixed with the first fixed column and unfixed with the last.
// A click on a row, a row's checkbox and the arrow keys select the row in both parts.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, press, waitForEvent } from '#harness';
import { expectDestroyed, expectSplitLayout, fixColumn, unfixColumn } from './fixed-layout.js';
import { columnKeys, columnKeysExcept, columns, records } from './records.js';
import { checkStates, clickCheckbox, headerCell, rowSelectorCells, selectionState } from '../rowselectors/row-selectors.js';
import { shownColumnKeys, shownHeaderTextsByRow } from '../multicolumnheaders/headers.js';

const $ = await loadIgnite({
    modules: ['igGridColumnFixing', 'igGridSelection', 'igGridRowSelectors', 'igGridMultiColumnHeaders'],
});

function grid({ columnFixing = {}, rowSelectors = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        primaryKey: 'ProductID',
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', ...columnFixing }, { name: 'Selection' }, { name: 'RowSelectors', ...rowSelectors }],
        ...options,
    });
}

/** The row at `index` in the fixed part (empty without one) and in the unfixed part. */
function rowParts($grid, index) {
    return {
        fixed: $grid.igGrid('fixedTable').children('tbody').children('tr').eq(index),
        unfixed: $grid.children('tbody').children('tr').eq(index),
    };
}

/**
 * The part whose rows show the row selectors, `'fixed'` or `'unfixed'`: every row of it starts with
 * its row selector cell, and the other part has none. Else a description of where they are.
 */
function rowSelectorsPart($grid) {
    const $cells = rowSelectorCells($grid);
    const [table, ...others] = new Set($cells.closest('table').get());
    const rows = $grid.data('igGrid').dataSource.dataView().length;
    if ($cells.length !== rows || others.length || $cells.not(':first-child').length) {
        return `${$cells.length} row selector cells for ${rows} rows, in ${others.length + 1} tables, ${$cells.not(':first-child').length} not first in their row`;
    }
    return table === $grid[0] ? 'unfixed' : table === $grid.igGrid('fixedTable')[0] ? 'fixed' : `in #${table.id}`;
}

/** The selection state (see `selectionState`) of every row, its fixed and unfixed part together. */
function selectionStates($grid) {
    return $grid.children('tbody').children('tr').get().map((_, index) => {
        const { fixed, unfixed } = rowParts($grid, index);
        return selectionState(fixed, unfixed);
    });
}

/**
 * Like `selectionStates`, from the cells alone (data cells and row selector cells) of a grid that
 * is not split: `'selected'`, `'not selected'`, or how many of a row's cells are selected.
 */
function cellSelectionStates($grid) {
    return $grid.children('tbody').children('tr').get().map((row) => {
        const $cells = $(row).children('td, th.ui-iggrid-rowselector-class');
        const selected = $cells.filter('.ui-iggrid-selectedcell').length;
        return selected === 0 ? 'not selected' : selected === $cells.length ? 'selected' : `${selected}/${$cells.length} cells selected`;
    });
}

/** The indexes of the rows that show as the active row, in each part. */
function activeRows($grid) {
    const active = ($rows) => $rows.get().flatMap((row, index) => ($(row).hasClass('ui-iggrid-activerow') ? [index] : []));
    return {
        fixed: active($grid.igGrid('fixedTable').children('tbody').children('tr')),
        unfixed: active($grid.children('tbody').children('tr')),
    };
}

/** The selection states of `count` rows when only the row at `index` is selected. */
function onlySelected(index, count = 20) {
    return Array.from({ length: count }, (_, i) => (i === index ? 'selected' : 'not selected'));
}

/** Clicks the first cell of a row in the unfixed part. */
function clickRow($grid, index) {
    // Cell texts are not unique ("QE1" is in "QE10"), so only a test id finds the cell.
    return clickExactly(rowParts($grid, index).unfixed.children('td').first());
}

describe('igGridColumnFixing with igGridRowSelectors', () => {
    describe('with fixNondataColumns (the default) and without fixed headers', () => {
        const fixedColumns = ['UnitsInStock', 'ProductID'];

        /** The grid without fixed headers, with Units in Stock and ProductID fixed with their pin buttons. */
        async function twoColumnsFixed() {
            const $grid = await grid({ fixedHeaders: false });
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            return $grid;
        }

        it('fixes the row selectors from the start on their own, and keeps them in front of the columns fixed later', async () => {
            const $grid = await grid({ fixedHeaders: false });

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys(), nonData: 'fixed' });
            expect(rowSelectorsPart($grid)).toBe('fixed');

            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');

            expectSplitLayout($grid, { fixed: fixedColumns, unfixed: columnKeysExcept(...fixedColumns), nonData: 'fixed' });
            expect(rowSelectorsPart($grid)).toBe('fixed');
        });

        it('selects a row in both parts with a click and moves the selection with the arrow keys, wrapping around at the top', async () => {
            const $grid = await twoColumnsFixed();

            await clickRow($grid, 1);
            expect(selectionStates($grid)).toEqual(onlySelected(1));
            expect(activeRows($grid)).toEqual({ fixed: [1], unfixed: [1] });

            await clickRow($grid, 5);
            expect(selectionStates($grid)).toEqual(onlySelected(5));
            expect(activeRows($grid)).toEqual({ fixed: [5], unfixed: [5] });

            await press('{ArrowUp}');
            expect(selectionStates($grid)).toEqual(onlySelected(4));
            expect(activeRows($grid)).toEqual({ fixed: [4], unfixed: [4] });

            await clickRow($grid, 0);
            expect(selectionStates($grid)).toEqual(onlySelected(0));
            // wrapAround (on by default) moves up from the first row to the last.
            await press('{ArrowUp}');
            expect(selectionStates($grid)).toEqual(onlySelected(19));
            expect(activeRows($grid)).toEqual({ fixed: [19], unfixed: [19] });
        });

        it('keeps the row selectors fixed when every fixed column is unfixed, where a click still selects the row in both parts', async () => {
            const $grid = await twoColumnsFixed();

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys(), nonData: 'fixed' });
            expect(rowSelectorsPart($grid)).toBe('fixed');

            await clickRow($grid, 3);
            expect(selectionStates($grid)).toEqual(onlySelected(3));
        });

        it.each([
            ['unfixNonDataColumns', 'fixNonDataColumns'],
            // The deprecated names, kept for backward compatibility.
            ['unfixDataSkippedColumns', 'fixDataSkippedColumns'],
        ])('moves the row selectors into the unfixed part with %s, which removes the fixed part, and back with %s', async (unfix, fix) => {
            const $grid = await grid({ fixedHeaders: false });

            $grid.igGridColumnFixing(unfix);

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys(), nonData: 'unfixed' });
            expect(rowSelectorsPart($grid)).toBe('unfixed');

            $grid.igGridColumnFixing(fix);

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys(), nonData: 'fixed' });
            expect(rowSelectorsPart($grid)).toBe('fixed');
        });
    });

    describe('with fixNondataColumns: false', () => {
        const options = { virtualization: false, columnFixing: { fixNondataColumns: false } };

        it('keeps the row selectors in the unfixed part until a column is fixed, and moves them back when it is unfixed', async () => {
            const $grid = await grid(options);
            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys(), nonData: 'unfixed' });
            expect(rowSelectorsPart($grid)).toBe('unfixed');

            await fixColumn($grid, 'UnitsInStock');

            expectSplitLayout($grid, { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock'), nonData: 'fixed' });
            expect(rowSelectorsPart($grid)).toBe('fixed');

            await unfixColumn($grid, 'UnitsInStock');

            // An unfixed column becomes the first unfixed column.
            expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', ...columnKeysExcept('UnitsInStock')], nonData: 'unfixed' });
            expect(rowSelectorsPart($grid)).toBe('unfixed');
        });

        it('selects a row in both parts with a click and moves the selection with the arrow keys, and selects rows after the column is unfixed', async () => {
            const $grid = await grid(options);
            await fixColumn($grid, 'UnitsInStock');

            await clickRow($grid, 1);
            expect(selectionStates($grid)).toEqual(onlySelected(1));
            expect(activeRows($grid)).toEqual({ fixed: [1], unfixed: [1] });

            await press('{ArrowDown}');
            expect(selectionStates($grid)).toEqual(onlySelected(2));
            expect(activeRows($grid)).toEqual({ fixed: [2], unfixed: [2] });

            await unfixColumn($grid, 'UnitsInStock');
            await clickRow($grid, 5);

            // Without aria-selected: once the grid is no longer split, selecting a row leaves it as it
            // was (on every jQuery line, also without row selectors).
            expect(cellSelectionStates($grid)).toEqual(onlySelected(5));
            expect($grid.igGridSelection('selectedRow').index).toBe(5);
            expect(activeRows($grid)).toEqual({ fixed: [], unfixed: [5] });
        });

        // Work items 159748 and 214304.
        it('selects a row in both parts with its checkbox in the fixed part after dataBind', async () => {
            const $grid = await grid({ ...options, rowSelectors: { enableCheckBoxes: true } });
            await fixColumn($grid, 'UnitsInStock');
            const split = { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock'), nonData: 'fixed' };
            expectSplitLayout($grid, split);

            const rendered = waitForEvent($grid, 'iggriddatarendered');
            $grid.igGrid('dataBind');
            await rendered;

            expectSplitLayout($grid, split);
            expect(rowSelectorsPart($grid)).toBe('fixed');
            expect(checkStates($grid)).toEqual(Array(20).fill('off'));

            await clickCheckbox(rowParts($grid, 1).fixed);

            // selectionState checks the checkbox too.
            expect(selectionStates($grid)).toEqual(onlySelected(1));
            expect(activeRows($grid).unfixed).toEqual([1]);
        });
    });

    // Work items 200699 and 214344.
    it('renders one row selector header, in the fixed part, with a fixed multi-column header and hidden columns', async () => {
        const group = (headerText, index, hiddenKeys) => ({
            headerText,
            group: ['dmp', 'hdmp', 'img', 'el'].map((name) => ({
                headerText: name.toUpperCase(), key: `${name}${index}`, dataType: 'number', width: '70px', hidden: hiddenKeys.includes(name),
            })),
        });
        const $grid = await createGrid({
            columns: [
                {
                    headerText: '',
                    key: 'FixedCols',
                    group: [
                        { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '150px' },
                        { headerText: 'Name', key: 'Name', dataType: 'string', width: '250px' },
                    ],
                },
                {
                    headerText: 'Company Information',
                    group: [
                        { headerText: 'Category', key: 'Category', dataType: 'string', width: '150px' },
                        { headerText: 'ProductNumber', key: 'ProductNumber', dataType: 'string', width: '150px' },
                    ],
                },
                group('Grp 0', 0, ['hdmp']),
                group('Grp 1', 1, ['hdmp']),
                group('Grp 2', 2, ['hdmp', 'el']),
            ],
            dataSource: [],
            height: '500px',
            width: '700px',
            features: [
                { name: 'Selection', mode: 'row', multipleSelection: true },
                { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
                { name: 'MultiColumnHeaders' },
                { name: 'ColumnFixing', fixingDirection: 'left', showFixButtons: false, columnSettings: [{ columnKey: 'FixedCols', isFixed: true }] },
            ],
        });
        const groupKeys = (index) => ['dmp', 'hdmp', 'img', 'el'].map((name) => `${name}${index}`);

        expectSplitLayout($grid, {
            fixed: ['ProductID', 'Name'],
            unfixed: ['Category', 'ProductNumber', ...groupKeys(0), ...groupKeys(1), ...groupKeys(2)],
            nonData: 'fixed',
            headers: false,
        });
        expect(headerCell($grid)).toHaveLength(1);
        expect(headerCell($grid).closest('table')[0]).toBe($grid.igGrid('fixedHeadersTable')[0]);
        expect(headerCell($grid)[0].rowSpan, 'header rows the row selector header spans').toBe(2);
        expect(shownHeaderTextsByRow($grid)).toEqual([
            ['Company Information', 'Grp 0', 'Grp 1', 'Grp 2'],
            ['Category', 'ProductNumber', 'DMP', 'IMG', 'EL', 'DMP', 'IMG', 'EL', 'DMP', 'IMG'],
        ]);
        expect(shownColumnKeys($grid)).toEqual(['ProductID', 'Name', 'Category', 'ProductNumber', 'dmp0', 'img0', 'el0', 'dmp1', 'img1', 'el1', 'dmp2', 'img2']);
    });

    // Bug 248073: with only the row selectors left fixed while the grid unfixed its columns,
    // destroying a grid with a width in percent threw.
    it('destroys a grid with continuous virtualization, a width in percent, a fixed column and row selectors', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: columns(),
            dataSource: records(),
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            width: '100%',
            height: '500px',
            features: [
                { name: 'RowSelectors' },
                { name: 'ColumnFixing', columnSettings: [{ columnIndex: 0, isFixed: true }] },
                { name: 'Selection' },
            ],
        });
        expectSplitLayout($grid, { fixed: ['ProductID'], unfixed: columnKeysExcept('ProductID'), nonData: 'fixed', widths: false });

        expectDestroyed($grid);
    });
});
