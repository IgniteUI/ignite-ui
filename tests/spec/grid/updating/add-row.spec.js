// igGridUpdating's "Add new row": the row of editors a click on it shows, adding the record typed
// there (with Enter, with Done, and with startAddRowEdit and endEdit), addRow (a null a formatter
// shows, a record without a primary key), a combo editor on a column with a mapper, read-only columns
// changed at runtime, hidden columns (also a hidden primary key, with the added record edited
// afterwards), and where an added record shows with paging and filtering.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, press, recordEvents, renderedRecordIds, rowTexts, waitForEvent } from '#harness';
import { callHidingMethod } from '../hiding/hiding.js';
import { pager } from '../paging/pager.js';
import { categoriesGrid, categorizedProducts, productColumns, productsGrid, stockItems } from './data.js';
import {
    addRow, addRowButton, cancelButton, cell, chooseInCombo, comboItems, doneButton, editingCells, editorValue, keyOf, newRowCell,
    newRowEditor, startEdit, updatingEvent,
} from './updating.js';

await loadIgnite({ modules: ['igGridUpdating', 'igGridPaging', 'igGridFiltering', 'igGridHiding', 'igCombo'] });

/**
 * The column settings of the old page's first grid: spin buttons on ID and Price, Description
 * read-only, and a default value (the old page put it on ID, whose editor starts with the key
 * igGridUpdating generates instead).
 */
function columnSettings() {
    return [
        { columnKey: 'ID', editorType: 'numeric', editorOptions: { buttonType: 'spin', maxValue: 99 } },
        { columnKey: 'Units', defaultValue: 12 },
        { columnKey: 'Description', readOnly: true },
        { columnKey: 'Date', editorType: 'datepicker' },
        { columnKey: 'Price', editorType: 'currency', editorOptions: { buttonType: 'spin' } },
    ];
}

/** The keys of the columns whose cells are being edited, in order. */
const editedKeys = ($grid) => editingCells($grid).map((_, td) => keyOf($grid, td)).get();

/** The keys of the cells of the row for adding records, in order. */
const newRowKeys = ($grid) => newRowCell($grid, 'ID').parent().children('td').map((_, td) => keyOf($grid, td)).get();

/** The spin buttons (up and down) of the editor in a cell. */
const spinButtons = ($cell) => $cell.find('.ui-igedit-spinupperimage, .ui-igedit-spinlowerimage');

/** The type and record of each pending transaction. */
const pending = ($grid) => $grid.igGrid('pendingTransactions').map(({ type, rowId, row }) => ({ type, rowId, row }));

describe('igGridUpdating adding records', () => {
    describe('the "Add new row" row', () => {
        it('shows editors for the editable columns in its place on a click, with spin buttons where configured, and Done and Cancel', async () => {
            const $grid = await productsGrid({ columnSettings: columnSettings() });
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(addRowButton($grid)).toHaveLength(1);
            expect(addRowButton($grid)[0]).toBeVisible();
            expect(cancelButton($grid)).toHaveLength(0);
            const fired = recordEvents($grid, [updatingEvent('editRowStarting'), updatingEvent('editRowStarted')]);

            await clickExactly(addRowButton($grid));

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(fired.map(({ type, ui }) => [type, ui.rowID, ui.rowAdding])).toEqual([
                [updatingEvent('editRowStarting'), null, true],
                [updatingEvent('editRowStarted'), null, true],
            ]);
            expect(addRowButton($grid)[0]).not.toBeVisible();
            expect(newRowKeys($grid)).toEqual(['ID', 'Units', 'Description', 'Date', 'Price']);
            // Description is read-only.
            expect(editedKeys($grid)).toEqual(['ID', 'Units', 'Date', 'Price']);
            expect(newRowCell($grid, 'Description').find('.ui-igedit')).toHaveLength(0);
            for (const key of ['ID', 'Units', 'Date', 'Price']) {
                const $editor = newRowCell($grid, key).children('.ui-igedit.ui-iggrid-editor');
                expect($editor, key).toHaveLength(1);
                expect($editor[0], key).toBeVisible();
                expect($editor[0].getBoundingClientRect().width, key).toBeGreaterThan(10);
            }
            expect(spinButtons(newRowCell($grid, 'ID'))).toHaveLength(2);
            expect(spinButtons(newRowCell($grid, 'ID'))[0]).toBeVisible();
            expect(spinButtons(newRowCell($grid, 'Price'))).toHaveLength(2);
            expect(spinButtons(newRowCell($grid, 'Units'))).toHaveLength(0);
            // The primary key starts with the key igGridUpdating generates from the number of
            // records, Units with its defaultValue, and the editor of the first column has the focus.
            expect(editorValue($grid, 'ID')).toBe(6);
            expect(editorValue($grid, 'Units')).toBe(12);
            expect(editorValue($grid, 'Price')).toBeNull();
            expect(document.activeElement).toBe(newRowEditor($grid, 'ID')[0]);
            expect(doneButton($grid)[0]).toBeVisible();
            expect(cancelButton($grid)[0]).toBeVisible();
        });

        it('adds the record typed into the editors on Enter, with rowAdding and rowAdded, and shows "Add new row" again', async () => {
            const $grid = await productsGrid({ columnSettings: columnSettings() });
            const fired = recordEvents($grid, ['editRowEnding', 'rowAdding', 'rowAdded', 'editRowEnded'].map(updatingEvent));

            await addRow($grid, { Units: '7', Price: '25' });

            const record = { ID: 6, Units: 7, Date: null, Price: 25 };
            expect(fired.map(({ type }) => type)).toEqual(['editRowEnding', 'rowAdding', 'rowAdded', 'editRowEnded'].map(updatingEvent));
            expect(fired[0].ui).toMatchObject({ rowID: null, rowAdding: true, update: true, values: record });
            expect(fired[1].ui.values).toEqual(record);
            expect(fired[2].ui.values).toEqual(record);
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);
            expect(addRowButton($grid)[0]).toBeVisible();
            expect(newRowCell($grid, 'ID')[0]).not.toBeVisible();
            expect(doneButton($grid)[0]).not.toBeVisible();
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
            expect(rowTexts($grid.igGrid('rowById', 6))).toEqual(['6', '7', '', '', '25']);
            expect(pending($grid)).toEqual([{ type: 'newrow', rowId: 6, row: record }]);
        });

        it('starts adding a record with startAddRowEdit, which returns true, and adds it with endEdit(true)', async () => {
            const $grid = await productsGrid({ columnSettings: columnSettings() });

            expect($grid.igGridUpdating('startAddRowEdit')).toBe(true);

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editedKeys($grid)).toEqual(['ID', 'Units', 'Date', 'Price']);
            expect(addRowButton($grid)[0]).not.toBeVisible();
            expect(cancelButton($grid)[0]).toBeVisible();

            $grid.igGridUpdating('endEdit', true);

            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(editingCells($grid)).toHaveLength(0);
            expect(addRowButton($grid)[0]).toBeVisible();
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
            expect(pending($grid)).toEqual([{ type: 'newrow', rowId: 6, row: { ID: 6, Units: 12, Date: null, Price: null } }]);
        });

        // Bug 226001: read-only settings changed at runtime did not reach the row for adding records.
        it('makes a column editable in the row for adding records when columnSettings set at runtime turn readOnly off', async () => {
            const $grid = await productsGrid({ columnSettings: [{ columnKey: 'ID', readOnly: true }, { columnKey: 'Units', readOnly: true }] });
            await clickExactly(addRowButton($grid));
            expect(editedKeys($grid)).toEqual(['Description', 'Date', 'Price']);
            expect(newRowCell($grid, 'ID').attr('aria-readonly')).toBe('true');
            expect(newRowCell($grid, 'Units').attr('aria-readonly')).toBe('true');

            $grid.igGridUpdating('option', 'columnSettings', [{ columnKey: 'ID', readOnly: true }]);

            // New column settings end the edit.
            expect($grid.igGridUpdating('isEditing')).toBe(false);
            expect(newRowCell($grid, 'ID').attr('aria-readonly')).toBe('true');
            expect(newRowCell($grid, 'Units').attr('aria-readonly')).toBe('false');

            await clickExactly(addRowButton($grid));

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editedKeys($grid)).toEqual(['Units', 'Description', 'Date', 'Price']);
            expect(document.activeElement).toBe(newRowEditor($grid, 'Units')[0]);

            const added = waitForEvent($grid, updatingEvent('rowAdded'));
            await press('42');
            await press('{Enter}');
            const { ui } = await added;

            expect(ui.values).toMatchObject({ ID: 6, Units: 42 });
            expect(rowTexts($grid.igGrid('rowById', 6)).slice(0, 2)).toEqual(['6', '42']);
        });

        // Bug 212626: after two columns were hidden and one of them shown again, a click on "Add new
        // row" threw.
        it('adds a record after two columns were hidden and one of them shown again', async () => {
            const $grid = await productsGrid({}, {
                autoCommit: true,
                height: '500px',
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                avgRowHeight: 60,
                features: [{ name: 'Hiding' }],
            });
            await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'ID');
            await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'Units');
            await callHidingMethod($grid, 'igGridHiding', 'showColumn', 'ID');

            await clickExactly(addRowButton($grid));

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(newRowKeys($grid)).toEqual(['ID', 'Description', 'Date', 'Price']);
            expect(editedKeys($grid)).toEqual(['ID', 'Description', 'Date', 'Price']);

            const added = waitForEvent($grid, updatingEvent('rowAdded'));
            await clickExactly(newRowEditor($grid, 'Description'));
            await press('Added');
            await press('{Enter}');
            const { ui } = await added;

            expect(ui.values).toMatchObject({ ID: 6, Description: 'Added' });
            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6']);
            expect(rowTexts($grid.igGrid('rowById', 6)).slice(0, 2)).toEqual(['6', 'Added']);
        });

        // Bug 178106: a record added to a grid whose primary key, a string, was hidden could not be
        // edited.
        it('edits a record added to a grid whose primary key column is hidden, with the values the record got', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                primaryKey: 'ID',
                width: '480px',
                height: '300px',
                columns: [
                    { headerText: 'ID', key: 'ID', width: '80px', dataType: 'string', hidden: true },
                    { headerText: 'Units', key: 'Units', width: '80px', dataType: 'number' },
                    { headerText: 'Description', key: 'Description', width: '150px', dataType: 'string' },
                ],
                dataSource: [],
                features: [{
                    name: 'Updating',
                    columnSettings: [{ columnKey: 'Units', defaultValue: 123 }, { columnKey: 'Description', defaultValue: '123' }],
                }],
            });

            const added = await addRow($grid, {});

            expect(added.values).toEqual({ ID: '1', Units: 123, Description: '123' });

            await startEdit($grid, '1', 'Units');

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editingCells($grid).closest('tr').attr('data-id')).toBe('1');
            expect(editedKeys($grid)).toEqual(['Units', 'Description']);
            expect(editorValue($grid, 'Units')).toBe(123);
            expect(editorValue($grid, 'Description')).toBe('123');
        });
    });

    describe('addRow', () => {
        // Bug 187148: what a formatter returns for null showed differently in a record added with
        // addRow.
        it('shows the null a formatter returns as "null" in a record added with addRow', async () => {
            const columns = productColumns();
            columns[2].formatter = (value) => value;
            const $grid = await productsGrid({ editMode: 'cell' }, { columns });

            $grid.igGridUpdating('addRow', { ID: 13, Units: 13, Description: null, Price: 13 });

            expect(cell($grid, 13, 'Description').text()).toBe('null');
            expect($grid.data('igGrid').getCellValue(13, 'Description')).toBeNull();
            expect($grid.igGrid('getCellText', 13, 'Description')).toBe('null');
        });

        // Bug 222954: addRow without a value for the primary key.
        it('gives a record without a primary key the key it generates from the number of records', async () => {
            const $grid = await productsGrid({ editMode: 'cell' });

            $grid.igGridUpdating('addRow', { Units: 1001, Description: 'Custom', Price: 13 });
            $grid.igGridUpdating('addRow', { Units: 1002, Description: 'Custom 2', Price: 14 });

            expect(renderedRecordIds($grid)).toEqual(['1', '2', '3', '4', '5', '6', '7']);
            expect(cell($grid, 6, 'ID').text()).toBe('6');
            expect(cell($grid, 7, 'ID').text()).toBe('7');
            expect(pending($grid)).toEqual([
                { type: 'newrow', rowId: 6, row: { ID: 6, Units: 1001, Description: 'Custom', Price: 13 } },
                { type: 'newrow', rowId: 7, row: { ID: 7, Units: 1002, Description: 'Custom 2', Price: 14 } },
            ]);
        });

        // Bug 186504: with paging, a record added while a filter was applied did not show, whether it
        // matched the filter or not.
        it.each([
            ['does not match the filter', false],
            ['matches the filter', true],
        ])('shows a record that %s on the last page of a filtered grid with paging', async (_, inStock) => {
            const $grid = await createGrid({
                primaryKey: 'ID',
                width: '600px',
                autoGenerateColumns: false,
                autoCommit: true,
                dataSource: stockItems(),
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                    { headerText: 'In stock', key: 'InStock', dataType: 'bool', format: 'checkbox' },
                ],
                features: [
                    { name: 'Updating', editMode: 'cell', enableDeleteRow: false, showDoneCancelButtons: false },
                    { name: 'Filtering' },
                    { name: 'Paging', pageSize: 5 },
                ],
            });
            $grid.igGridFiltering('filter', [{ fieldName: 'InStock', cond: 'true', logic: 'AND' }]);
            expect(renderedRecordIds($grid)).toEqual(['0', '2', '4', '6', '8']);

            $grid.igGridUpdating('addRow', { ID: 100, Name: 'Added', InStock: inStock });

            expect($grid.igGridPaging('option', 'currentPageIndex')).toBe(1);
            expect(renderedRecordIds($grid)).toEqual(['10', '12', '14', '16', '100']);
            expect(cell($grid, 100, 'Name').text()).toBe('Added');
            expect(pager($grid).label().text()).toBe('6 - 10 of 10 records');
        });
    });

    describe('a column with a mapper and a combo editor', () => {
        it('adds the object chosen in the combo and shows the text the mapper returns for it', async () => {
            const $grid = await categoriesGrid((record) => record.Category.Name, { mode: 'dropdown' }, { updating: { editMode: 'cell' } });
            expect(cell($grid, 4, 'Category').text()).toBe('Electronics');
            await clickExactly(addRowButton($grid));

            await chooseInCombo($grid, 'Category', ['Electronics']);

            expect(comboItems($grid, 'Category').map((_, li) => li.textContent.trim()).get()).toEqual(['Food', 'Beverages', 'Electronics']);
            expect(editorValue($grid, 'Category')).toBe(2);

            const added = waitForEvent($grid, updatingEvent('rowAdded'));
            await clickExactly(doneButton($grid));
            await added;

            expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'newrow', rowId: 5, row: { ID: 5, Category: { ID: 2, Name: 'Electronics' } } }]);
            expect(cell($grid, 5, 'Category').text()).toBe('Electronics');

            $grid.igGrid('commit');

            expect(cell($grid, 5, 'Category').text()).toBe('Electronics');
            expect($grid.data('igGrid').dataSource.findRecordByKey(5).Category).toEqual({ ID: 2, Name: 'Electronics' });
        });

        it('adds the objects chosen in a combo with multiple selection and shows the text the mapper returns for them', async () => {
            const data = categorizedProducts().map((record) => ({ ...record, Category: [record.Category] }));
            data[0].Category.push({ ID: 2, Name: 'Electronics' });
            const $grid = await categoriesGrid((record) => record.Category.map(({ Name }) => Name).join(', '), { multiSelection: { enabled: true } }, { data });
            expect(cell($grid, 1, 'Category').text()).toBe('Food, Electronics');
            await clickExactly(addRowButton($grid));

            await chooseInCombo($grid, 'Category', ['Beverages', 'Electronics']);

            expect(editorValue($grid, 'Category')).toEqual([1, 2]);

            const added = waitForEvent($grid, updatingEvent('rowAdded'));
            await clickExactly(doneButton($grid));
            await added;

            const chosen = [{ ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }];
            expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'newrow', rowId: 5, row: { ID: 5, Category: chosen } }]);
            expect($grid.igGrid('allTransactions')[0].row.Category).toEqual(chosen);
            expect(cell($grid, 5, 'Category').text()).toBe('Beverages, Electronics');

            $grid.igGrid('commit');

            expect(cell($grid, 5, 'Category').text()).toBe('Beverages, Electronics');
            expect($grid.data('igGrid').dataSource.findRecordByKey(5).Category).toEqual(chosen);
        });
    });
});
