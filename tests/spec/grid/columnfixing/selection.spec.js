// igGridColumnFixing with igGridSelection: a row selected with a click or the arrow keys shows as
// selected in both parts, a selected cell in the part of its column, and the arrow keys move the
// selection between the parts and wrap around at the ends of the grid, scrolling the rows of both
// parts to it. The selection stays when the columns are unfixed. With continuous virtualization the
// fixed rows stay in line with the others while the arrow keys scroll the grid.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, press } from '#harness';
import { expectPartsAligned, expectSplitLayout, fixColumn, fixedPart, unfixColumn } from './fixed-layout.js';
import { columnKeys, columnKeysExcept, columns, records } from './records.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridSelection'] });

const fixedColumns = ['UnitsInStock', 'ProductID'];

/**
 * The grid of the old page: 20 records in 300px, so the rows scroll, and 1240px of columns in 800px,
 * so the unfixed part scrolls horizontally. Units in Stock and then ProductID are fixed with their
 * pin buttons.
 */
async function gridWithTwoFixedColumns({ selection = {}, ...options } = {}) {
    const $grid = await createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        primaryKey: 'ProductID',
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing' }, { name: 'Selection', ...selection }],
        ...options,
    });
    await fixColumn($grid, 'UnitsInStock');
    await fixColumn($grid, 'ProductID');
    expectSplitLayout($grid, { fixed: fixedColumns, unfixed: columnKeysExcept(...fixedColumns) });
    return $grid;
}

/** The body rows of each part: the fixed part's (empty when nothing is fixed) and the unfixed part's. */
function bodyRows($grid) {
    return {
        fixed: fixedPart($grid).body.children('tbody').children('tr'),
        unfixed: $grid.children('tbody').children('tr'),
    };
}

/** The cell of a column in a body row, in whichever part the column is. */
function cellOf($grid, index, key) {
    const { fixed, unfixed } = bodyRows($grid);
    return fixed.eq(index).add(unfixed.eq(index)).children(`td[aria-describedby='${$grid.attr('id')}_${key}']`);
}

/**
 * The rendered records that show as selected or as the active row, by id: `record <id>: selected`
 * when the row has aria-selected and every cell the selected class in each part it has, with
 * `, active` when it is the active row (it has the focus) in each part. A row that shows it only in
 * part, or a fixed row of another record, is described as it is.
 */
function rowsShownSelected($grid) {
    const { fixed, unfixed } = bodyRows($grid);
    const state = (row) => {
        const $row = $(row);
        const $cells = $row.children('td');
        return {
            aria: $row.attr('aria-selected') === 'true',
            selectedCells: $cells.filter('.ui-iggrid-selectedcell.ui-state-active').length,
            cells: $cells.length,
            active: $row.hasClass('ui-iggrid-activerow') && $row.hasClass('ui-state-focus'),
        };
    };
    return unfixed.get().map((row, index) => {
        const id = row.getAttribute('data-id');
        const fixedRow = fixed[index];
        if (fixed.length && fixedRow?.getAttribute('data-id') !== id) {
            return `record ${id}: fixed row of record ${fixedRow?.getAttribute('data-id')}`;
        }
        const parts = fixed.length ? [state(row), state(fixedRow)] : [state(row)];
        const selected = parts.every(({ aria, selectedCells, cells }) => aria && selectedCells === cells);
        const notSelected = parts.every(({ aria, selectedCells }) => !aria && selectedCells === 0);
        const active = parts.every((part) => part.active);
        const inactive = parts.every((part) => !part.active);
        if (notSelected && inactive) {
            return null;
        }
        if ((selected || notSelected) && (active || inactive)) {
            return `record ${id}: ${selected ? 'selected' : 'not selected'}${active ? ', active' : ''}`;
        }
        return `record ${id}: ${parts.map(({ aria, selectedCells, cells, active: isActive }, part) => (
            `${part ? 'fixed' : 'unfixed'} part aria-selected=${aria} ${selectedCells}/${cells} cells selected${isActive ? ' active' : ''}`
        )).join(', ')}`;
    }).filter(Boolean);
}

/**
 * The cells that show as selected or as the active cell: `<row index> › <key>`, with `fixed` for a
 * cell of the fixed part and `active` for the active cell (it has the focus) in brackets. A cell
 * that shows its selection only in part is described as it is.
 */
function cellsShownSelected($grid) {
    const { fixed, unfixed } = bodyRows($grid);
    const cellsOf = ($rows, part) => $rows.get().flatMap((row, index) => $(row).children('td').get().map((cell) => {
        const $cell = $(cell);
        const selectedClass = $cell.hasClass('ui-iggrid-selectedcell');
        const aria = $cell.attr('aria-selected') === 'true';
        const active = $cell.hasClass('ui-iggrid-activecell') && $cell.hasClass('ui-state-focus');
        if (!selectedClass && !aria && !active) {
            return null;
        }
        const selected = selectedClass && $cell.hasClass('ui-state-active') && aria;
        const notes = [
            part,
            active ? 'active' : null,
            selected ? null : `selected class=${selectedClass} ui-state-active=${$cell.hasClass('ui-state-active')} aria-selected=${aria}`,
        ].filter(Boolean);
        const key = $cell.attr('aria-describedby').replace(`${$grid.attr('id')}_`, '');
        return `${index} › ${key}${notes.length ? ` (${notes.join(', ')})` : ''}`;
    }).filter(Boolean));
    return [...cellsOf(fixed, 'fixed'), ...cellsOf(unfixed, null)];
}

/** The selected row as igGridSelection reports it. */
function selectedRow($grid) {
    const row = $grid.igGridSelection('selectedRow');
    return row && { index: row.index, id: row.id };
}

/** The selected cell as igGridSelection reports it. */
function selectedCell($grid) {
    const cell = $grid.igGridSelection('selectedCell');
    return cell && { rowIndex: cell.rowIndex, columnKey: cell.columnKey, id: cell.id };
}

/**
 * Whether a row or cell is in view: inside the box of the element that clips the rows of its part
 * (the parent of its table). Only the cells of the unfixed part are checked from left to right too:
 * only that part scrolls horizontally, and its rows are wider than the grid.
 */
function inView(element) {
    const $table = $(element).closest('table');
    const box = $table.parent()[0].getBoundingClientRect();
    const { top, bottom, left, right } = element.getBoundingClientRect();
    const vertically = top >= box.top - 1 && bottom <= box.bottom + 1;
    const horizontally = !$(element).is('td') || $table.attr('id').endsWith('_fixed') || (left >= box.left - 1 && right <= box.right + 1);
    return vertically && horizontally;
}

/** The rows' scroll position: `'top'`, `'bottom'` or how far down (px). */
function rowsScrolled($grid) {
    const rows = $grid.igGrid('scrollContainer')[0];
    const max = rows.scrollHeight - rows.clientHeight;
    expect(max, 'the rows scroll').toBeGreaterThan(100);
    return rows.scrollTop === 0 ? 'top' : Math.abs(rows.scrollTop - max) <= 1 ? 'bottom' : rows.scrollTop;
}

/**
 * How far (px) the unfixed part is scrolled horizontally: its scrollbar, its rows and its header
 * (with fixed headers), and how far the scrollbar goes.
 */
function scrolledLeft($grid) {
    const $scrollbar = $(`#${$grid.attr('id')}_hscroller`);
    return {
        end: $scrollbar[0].scrollWidth - $scrollbar[0].clientWidth,
        scrollbar: $scrollbar.scrollLeft(),
        rows: $grid.igGrid('scrollContainer').scrollLeft(),
        header: $grid.igGrid('headersTable').parent().scrollLeft(),
    };
}

describe('igGridColumnFixing with igGridSelection', () => {
    describe('row selection, without fixed headers', () => {
        const options = { fixedHeaders: false };

        it('selects a row in both parts with a click on a fixed cell, and moves the selection with Up and Down, wrapping around and scrolling both parts to it', async () => {
            const $grid = await gridWithTwoFixedColumns(options);

            await clickExactly(cellOf($grid, 0, 'ProductID'));

            expect(rowsShownSelected($grid)).toEqual(['record 0: selected, active']);
            expect(selectedRow($grid)).toEqual({ index: 0, id: 0 });

            // wrapAround (on by default) moves up from the first row to the last.
            await press('{ArrowUp}');

            expect(rowsShownSelected($grid)).toEqual(['record 19: selected, active']);
            expect(selectedRow($grid)).toEqual({ index: 19, id: 19 });
            expect(rowsScrolled($grid)).toBe('bottom');
            expectPartsAligned($grid);
            expect(inView(bodyRows($grid).fixed[19]), 'fixed part of row 19 in view').toBe(true);
            expect(inView(bodyRows($grid).unfixed[19]), 'unfixed part of row 19 in view').toBe(true);

            await press('{ArrowDown}');

            expect(rowsShownSelected($grid)).toEqual(['record 0: selected, active']);
            expect(selectedRow($grid)).toEqual({ index: 0, id: 0 });
            expect(rowsScrolled($grid)).toBe('top');
            expectPartsAligned($grid);
        });

        it('keeps the row selected when the columns are unfixed, and moves the selection with Up and Down there', async () => {
            const $grid = await gridWithTwoFixedColumns(options);
            await clickExactly(cellOf($grid, 0, 'ProductID'));

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            // Each unfixed column becomes the first unfixed column: the columns are back in their order.
            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys() });
            // The row lost the focus to the pin buttons, so it is no longer the active row. A click gives
            // it the focus again, for the arrow keys.
            expect(rowsShownSelected($grid)).toEqual(['record 0: selected']);
            expect(selectedRow($grid)).toEqual({ index: 0, id: 0 });

            await clickExactly(cellOf($grid, 0, 'ProductID'));
            expect(rowsShownSelected($grid)).toEqual(['record 0: selected, active']);

            await press('{ArrowUp}');

            expect(rowsShownSelected($grid)).toEqual(['record 19: selected, active']);
            expect(selectedRow($grid)).toEqual({ index: 19, id: 19 });
            expect(rowsScrolled($grid)).toBe('bottom');

            await press('{ArrowDown}');

            expect(rowsShownSelected($grid)).toEqual(['record 0: selected, active']);
            expect(selectedRow($grid)).toEqual({ index: 0, id: 0 });
            expect(rowsScrolled($grid)).toBe('top');
        });
    });

    describe('cell selection', () => {
        const options = { selection: { mode: 'cell' } };

        it('selects a fixed cell with a click and moves the selected cell with the arrow keys between the parts, wrapping around at the ends of the grid', async () => {
            const $grid = await gridWithTwoFixedColumns(options);

            await clickExactly(cellOf($grid, 0, 'ProductID'));

            expect(cellsShownSelected($grid)).toEqual(['0 › ProductID (fixed, active)']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 0, columnKey: 'ProductID', id: 0 });

            await press('{ArrowUp}');

            expect(cellsShownSelected($grid)).toEqual(['19 › ProductID (fixed, active)']);
            expect(rowsScrolled($grid)).toBe('bottom');
            expectPartsAligned($grid);
            expect(inView(cellOf($grid, 19, 'ProductID')[0]), 'cell in view').toBe(true);

            // Right from the last fixed column goes to the first unfixed one.
            await press('{ArrowRight}');

            expect(cellsShownSelected($grid)).toEqual(['19 › ProductDescription (active)']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 19, columnKey: 'ProductDescription', id: 19 });

            await press('{ArrowDown}');

            expect(cellsShownSelected($grid)).toEqual(['0 › ProductDescription (active)']);
            expect(rowsScrolled($grid)).toBe('top');
            expectPartsAligned($grid);

            // Left from the first unfixed column goes to the last fixed one.
            await press('{ArrowLeft}');

            expect(cellsShownSelected($grid)).toEqual(['0 › ProductID (fixed, active)']);

            await press('{ArrowLeft}');

            expect(cellsShownSelected($grid)).toEqual(['0 › UnitsInStock (fixed, active)']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 0, columnKey: 'UnitsInStock', id: 0 });

            // Left from the first cell of the grid goes to the last cell, in the unfixed part.
            await press('{ArrowLeft}');

            expect(cellsShownSelected($grid)).toEqual(['19 › Position (active)']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 19, columnKey: 'Position', id: 19 });
            expect(rowsScrolled($grid)).toBe('bottom');
            expectPartsAligned($grid);
            expect(inView(cellOf($grid, 19, 'Position')[0]), 'cell in view').toBe(true);
            // The scrollbar and the header follow the rows to the last column.
            const { end, ...scrolled } = scrolledLeft($grid);
            expect(end).toBeGreaterThan(100);
            expect(scrolled).toEqual({ scrollbar: end, rows: end, header: end });
        });

        it('keeps the cell selected when the columns are unfixed, and moves the selection from the last cell to the first with Right there', async () => {
            const $grid = await gridWithTwoFixedColumns(options);
            await clickExactly(cellOf($grid, 0, 'UnitsInStock'));
            await press('{ArrowLeft}');
            expect(cellsShownSelected($grid)).toEqual(['19 › Position (active)']);

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            expectSplitLayout($grid, { fixed: [], unfixed: columnKeys() });
            // The cell lost the focus to the pin buttons, so it is no longer the active cell. A click gives
            // it the focus again, for the arrow keys.
            expect(cellsShownSelected($grid)).toEqual(['19 › Position']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 19, columnKey: 'Position', id: 19 });

            await clickExactly(cellOf($grid, 19, 'Position'));
            expect(cellsShownSelected($grid)).toEqual(['19 › Position (active)']);

            await press('{ArrowRight}');

            expect(cellsShownSelected($grid)).toEqual(['0 › ProductID (active)']);
            expect(selectedCell($grid)).toEqual({ rowIndex: 0, columnKey: 'ProductID', id: 0 });
            expect(rowsScrolled($grid)).toBe('top');
            expect(inView(cellOf($grid, 0, 'ProductID')[0]), 'cell in view').toBe(true);
            expect(scrolledLeft($grid)).toMatchObject({ scrollbar: 0, rows: 0, header: 0 });
        });
    });

    // Bug 223908: the rows of the two parts are to stay in line when igGridSelection scrolls the
    // grid down for the arrow keys.
    it('keeps the fixed rows in line with the others while the arrow keys scroll a grid with continuous virtualization', async () => {
        // Every last name but the first takes two lines: the fixed rows have to follow the heights
        // of the unfixed ones.
        const employees = Array.from({ length: 999 }, (_, i) => ({
            employeeID: i + 1,
            firstName: i ? `Andrew${i + 1}` : 'Andrew',
            lastName: i ? `Fuller${i + 1}Fuller 1 Fuller 2 Fuller 3` : 'Fuller',
            reportsTo: i ? 1 : null,
        }));
        const $grid = await createGrid({
            width: '700px',
            height: '400px',
            dataSource: employees,
            autoGenerateColumns: false,
            primaryKey: 'employeeID',
            columns: [
                { headerText: 'Employee ID', key: 'employeeID', width: '200px', dataType: 'number' },
                { headerText: 'First Name', key: 'firstName', width: '200px', dataType: 'string' },
                { headerText: 'Last Name', key: 'lastName', width: '200px', dataType: 'string' },
                { headerText: 'Reports To', key: 'reportsTo', width: '400px', dataType: 'number' },
            ],
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            features: [
                { name: 'Selection', mode: 'row', multipleSelection: true },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'firstName', isFixed: true }] },
            ],
        });
        expectSplitLayout($grid, { fixed: ['firstName'], unfixed: ['employeeID', 'lastName', 'reportsTo'], widths: false });
        expect(bodyRows($grid).unfixed.length, 'rendered rows').toBeLessThan(50);

        await clickExactly(bodyRows($grid).unfixed.eq(1).children('td').first());
        expect(rowsShownSelected($grid)).toEqual(['record 2: selected, active']);

        // Far beyond the rows rendered at first, so the grid renders other records on the way.
        for (let i = 0; i < 100; i += 1) {
            await press('{ArrowDown}');
        }

        expect($grid.igGridSelection('selectedRows').map(({ index, id }) => ({ index, id }))).toEqual([{ index: 101, id: 102 }]);
        expect(rowsShownSelected($grid)).toEqual(['record 102: selected, active']);
        expectPartsAligned($grid);
        const { fixed, unfixed } = bodyRows($grid);
        const index = unfixed.index(unfixed.filter("[data-id='102']"));
        expect(inView(fixed[index]), 'fixed part of the row in view').toBe(true);
        expect(inView(unfixed[index]), 'unfixed part of the row in view').toBe(true);
    });
});
