// igGridUpdating deleting records: with the delete button over a hovered record, with and without
// autoCommit, and its rowDeleting and rowDeleted events; with deleteRow, which raises no events;
// rolling deletions back; and deleting with continuous row virtualization, before the grid has
// scrolled and every record selected with the header checkbox.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, hoverExactly, loadIgnite, recordEvents, renderedRecordIds } from '#harness';
import { clickHeaderCheckbox } from '../rowselectors/row-selectors.js';
import { productsGrid } from './data.js';
import { deleteButton, deleteRow, updatingEvent } from './updating.js';

await loadIgnite({ modules: ['igGridUpdating', 'igGridSelection', 'igGridRowSelectors'] });

const EVENTS = [updatingEvent('rowDeleting'), updatingEvent('rowDeleted')];

/** The type and record id of each transaction, pending or all. */
const transactions = ($grid, which = 'pendingTransactions') => $grid.igGrid(which).map(({ type, rowId }) => [type, rowId]);

/** The IDs of the records in the data source. */
const recordIds = ($grid) => $grid.igGrid('option', 'dataSource').map(({ ID }) => ID);

/** Whether the row of record `id` has the style of a record deleted but not committed. */
const isDeleted = ($grid, id) => $grid.igGrid('rowById', id).hasClass('ui-iggrid-deletedrecord');

/** `count` employees with IDs from 1, for the grids with row virtualization. */
function employees(count) {
    return Array.from({ length: count }, (_, i) => ({
        EmployeeID: i + 1, FirstName: `Fname ${i}`, LastName: `LName ${i}`, Country: 'Italy', Age: 35, RegistererDate: null,
    }));
}

/** The columns of `employees()`, the ID hidden. */
function employeeColumns() {
    return [
        { headerText: 'Employee ID', key: 'EmployeeID', dataType: 'number', hidden: true },
        { headerText: 'First Name', key: 'FirstName', dataType: 'string' },
        { headerText: 'Last Name', key: 'LastName', dataType: 'string' },
        { headerText: 'Register Date', key: 'RegistererDate', dataType: 'date' },
        { headerText: 'Country', key: 'Country', dataType: 'string' },
        { headerText: 'Age', key: 'Age', dataType: 'number' },
    ];
}

/** A grid of `count` employees with continuous row virtualization, autoCommit and the `features` given. */
function virtualGrid(count, { features = [{ name: 'Updating' }], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: 'EmployeeID',
        rowVirtualization: true,
        virtualizationMode: 'continuous',
        columns: employeeColumns(),
        dataSource: employees(count),
        features,
        ...options,
    });
}

describe('igGridUpdating deleting records', () => {
    describe('with the delete button', () => {
        it('removes the record and its row with autoCommit', async () => {
            const $grid = await productsGrid({}, { autoCommit: true });

            await deleteRow($grid, 2);

            expect(renderedRecordIds($grid)).toEqual(['1', '3', '4', '5']);
            expect(recordIds($grid)).toEqual([1, 3, 4, 5]);
            expect(transactions($grid)).toEqual([]);
            expect(transactions($grid, 'allTransactions')).toEqual([['deleterow', 2]]);
        });

        it('marks the record deleted without autoCommit and removes it on commit', async () => {
            const $grid = await productsGrid();

            await deleteRow($grid, 2);

            expect(isDeleted($grid, 2)).toBe(true);
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
            expect(recordIds($grid)).toEqual([1, 2, 3, 4, 5]);
            expect(transactions($grid)).toEqual([['deleterow', 2]]);

            $grid.igGrid('commit');

            expect(renderedRecordIds($grid)).toEqual(['1', '3', '4', '5']);
            expect(recordIds($grid)).toEqual([1, 3, 4, 5]);
            expect(transactions($grid)).toEqual([]);
        });

        it('fires rowDeleting and rowDeleted with the record\'s id and row', async () => {
            const $grid = await productsGrid({}, { autoCommit: true });
            const row = $grid.igGrid('rowById', 2)[0];
            const fired = recordEvents($grid, EVENTS);

            await deleteRow($grid, 2);

            expect(fired.map(({ type, ui }) => [type, ui.rowID, ui.element[0] === row])).toEqual([
                [updatingEvent('rowDeleting'), 2, true],
                [updatingEvent('rowDeleted'), 2, true],
            ]);
        });

        it('keeps the record when a rowDeleting handler cancels the deletion', async () => {
            const $grid = await productsGrid({ rowDeleting: () => false }, { autoCommit: true });
            const fired = recordEvents($grid, EVENTS);
            await hoverExactly($grid.igGrid('rowById', 2).children('td').first());

            await clickExactly(deleteButton($grid));

            expect(fired.map(({ type }) => type)).toEqual([updatingEvent('rowDeleting')]);
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
            expect(recordIds($grid)).toEqual([1, 2, 3, 4, 5]);
            expect(transactions($grid, 'allTransactions')).toEqual([]);
        });
    });

    it('deletes a record with deleteRow without firing rowDeleting and rowDeleted', async () => {
        const $grid = await productsGrid({}, { autoCommit: true });
        const fired = recordEvents($grid, EVENTS);

        $grid.igGridUpdating('deleteRow', 2);

        expect(renderedRecordIds($grid)).toEqual(['1', '3', '4', '5']);
        expect(recordIds($grid)).toEqual([1, 3, 4, 5]);
        expect(fired.map(({ type }) => type)).toEqual([]);
    });

    it('unmarks a record deleted with deleteRow when its deletion is rolled back, and keeps the other deletion', async () => {
        const $grid = await productsGrid();
        $grid.igGridUpdating('deleteRow', 2);
        $grid.igGridUpdating('deleteRow', 3);
        expect(transactions($grid)).toEqual([['deleterow', 2], ['deleterow', 3]]);
        expect([isDeleted($grid, 2), isDeleted($grid, 3)]).toEqual([true, true]);

        $grid.igGrid('rollback', 2, true);

        expect(transactions($grid)).toEqual([['deleterow', 3]]);
        expect([isDeleted($grid, 2), isDeleted($grid, 3)]).toEqual([false, true]);

        $grid.igGrid('rollback', 3, true);

        expect(transactions($grid)).toEqual([]);
        expect([isDeleted($grid, 2), isDeleted($grid, 3)]).toEqual([false, false]);
        expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5']);
        expect(recordIds($grid)).toEqual([1, 2, 3, 4, 5]);
    });

    describe('with continuous row virtualization', () => {
        // Bug 213654: deleting a record before the grid had scrolled rendered every record.
        it('renders only the rows around the view after deleteRow before the grid has scrolled', async () => {
            const $grid = await virtualGrid(1000, { width: '1000px', height: '1000px' });
            // About four times the rows in view (33 or so, depending on the font) are rendered.
            const before = dataRows($grid).length;
            expect(before).toBeLessThan(250);

            $grid.igGridUpdating('deleteRow', 1);

            // One more record can move into the rendered rows; every record (999) did with the bug.
            expect(dataRows($grid).length).toBeLessThan(before * 2);
            expect(renderedRecordIds($grid)[0]).toBe('2');
            expect($grid.igGrid('option', 'dataSource')).toHaveLength(999);
        });

        // Bug 215703: not every record could be deleted with continuous virtualization.
        it('deletes every record selected with the header checkbox with deleteRow', async () => {
            const $grid = await virtualGrid(100, {
                width: '100%',
                height: '400px',
                features: [
                    {
                        name: 'Updating',
                        enableAddRow: false,
                        editMode: null,
                        columnSettings: [{ columnKey: 'EmployeeID', editorOptions: { type: 'numeric', disabled: true } }],
                    },
                    { name: 'RowSelectors', enableCheckBoxes: true, enableRowNumbering: false },
                    { name: 'Selection', mode: 'row', multipleSelection: true, activation: false },
                ],
            });
            await clickHeaderCheckbox($grid);
            const selected = $grid.igGridSelection('selectedRows');
            expect(selected).toHaveLength(100);

            for (const { id } of selected) {
                $grid.igGridUpdating('deleteRow', id);
            }

            expect($grid.igGrid('allRows')).toHaveLength(0);
            expect($grid.data('igGrid').dataSource.data()).toHaveLength(0);
            expect($grid.igGrid('allTransactions')).toHaveLength(100);
        });
    });
});
