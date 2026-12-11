// igGridUpdating's editors: a typed date is the date the record gets when the edit ends, a null date
// stays null in the values of editRowEnding, the calendar of a date picker closes when Enter moves
// editing to the next record and shows over a jQuery UI dialog the grid is in; checkbox editors fit
// their cells and Enter moves them on; the true/false drop-down of a bool column works with the
// keyboard; igCombo editors set the objects a column with a mapper shows; an editor of the column
// settings still works after the columns are set again; and the percent editor of a column with spin
// buttons edits and spins its records, also one whose value is null.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, fixture, loadIgnite, press, recordEvents, track } from '#harness';
import { editorCheckbox, isEditorChecked } from '../checkboxes/checkboxes.js';
import { categoriesGrid, categorizedProducts, productColumns, products, productsGrid } from './data.js';
import {
    cell, chooseInCombo, comboItems, editingCells, editorInput, editorOf, editorValue, endEditWith, keyOf, replaceText, startEdit, updatingEvent,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating', 'igGridSelection', 'igCombo'] });

/** The keys of the columns whose cells are being edited, with the records they are in. */
const edited = ($grid) => editingCells($grid).map((_, td) => `${td.parentNode.getAttribute('data-id')} ${keyOf($grid, td)}`).get();

/** Three products and whether each is in stock, shown in a bool column. */
function stockedProducts() {
    return [
        { ID: 1, InStock: true, Name: 'Chai' },
        { ID: 2, InStock: true, Name: 'Chang' },
        { ID: 3, InStock: false, Name: 'Aniseed Syrup' },
    ];
}

/** A grid of `stockedProducts()` edited a cell at a time; `options` override the grid's. */
function stockGrid({ updating = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        autoCommit: true,
        primaryKey: 'ID',
        width: '600px',
        columns: [
            { headerText: 'ID', key: 'ID', dataType: 'number', width: '150px' },
            { headerText: 'In stock', key: 'InStock', dataType: 'bool', width: '150px' },
            { headerText: 'Name', key: 'Name', dataType: 'string', width: '250px' },
        ],
        dataSource: stockedProducts(),
        features: [{ name: 'Updating', editMode: 'cell', ...updating }],
        ...options,
    });
}

describe('igGridUpdating editors', () => {
    // Bug 213180: the date changed when the edit ended.
    it('gives the record the date typed in a date editor when Enter ends the edit', async () => {
        const $grid = await productsGrid({}, { autoCommit: true });
        await startEdit($grid, 1, 'Date');

        await replaceText($grid, 'Date', '03112000');
        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 1, update: true });
        const value = $grid.data('igGrid').getCellValue(1, 'Date');
        expect(value).toBeInstanceOf(Date);
        expect(value.toDateString()).toBe(new Date(2000, 2, 11).toDateString());
        expect(cell($grid, 1, 'Date').text()).toBe('3/11/2000');
    });

    // Bug 212377: the date editor gave an empty string for a null date when the edit ended.
    it.each([
        ['endEdit is called', ($grid) => {
            $grid.igGridUpdating('startEdit', 4, 'Units');
            $grid.igGridUpdating('endEdit', true, true);
        }],
        ['Enter is pressed', async ($grid) => {
            await startEdit($grid, 4, 'Units');
            await press('{Enter}');
        }],
    ])('keeps a null date null in the values of editRowEnding when %s', async (_, edit) => {
        const $grid = await productsGrid({}, { autoCommit: true });
        const fired = recordEvents($grid, [updatingEvent('editRowEnding')]);

        await edit($grid);

        expect(fired.map(({ ui }) => [ui.rowID, ui.values.Date])).toEqual([[4, null]]);
        expect($grid.igGrid('findRecordByKey', 4).Date).toBeNull();
        expect(cell($grid, 4, 'Date').text().trim()).toBe('');
    });

    // Bug 220506: the calendar of a date picker stayed open when editing moved to another cell.
    it('closes the calendar of a date picker when Enter moves editing to the next record', async () => {
        const $grid = await productsGrid({
            editMode: 'cell',
            enableAddRow: false,
            enableDeleteRow: false,
            columnSettings: [{ columnKey: 'Date', editorType: 'datepicker' }],
        }, { autoCommit: true });
        await startEdit($grid, 1, 'Date');
        const $editor = editorOf($grid, 'Date');
        const calendar = () => $('#ui-datepicker-div');

        await clickExactly(cell($grid, 1, 'Date').find('.ui-igedit-dropdown-button'));

        await expect.poll(() => $editor.igDatePicker('dropDownVisible')).toBe(true);
        expect(calendar()[0]).toBeVisible();

        await endEditWith($grid, '{Enter}');

        expect(editingCells($grid).closest('tr').attr('data-id')).toBe('2');
        expect(keyOf($grid, editingCells($grid)[0])).toBe('Date');
        await expect.poll(() => $editor.igDatePicker('dropDownVisible')).toBe(false);
        await expect.poll(() => calendar().is(':visible')).toBe(false);
    });

    // Bug 242189: the calendar of a date picker opened under the jQuery UI dialog the grid was in.
    it('shows the calendar of a date picker over the jQuery UI dialog the grid is in', async () => {
        // Tracked before the grid, so that the grid is destroyed first.
        const $dialog = track($('<div></div>').appendTo(fixture()), 'dialog');
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            width: '600px',
            height: '400px',
            columns: productColumns(),
            dataSource: products(),
            features: [{ name: 'Updating', columnSettings: [{ columnKey: 'Date', editorType: 'datepicker' }] }],
        }, { parent: $dialog[0] });
        $dialog.dialog({ width: 650 });
        await startEdit($grid, 1, 'Date');
        const $editor = editorOf($grid, 'Date');

        await clickExactly(cell($grid, 1, 'Date').find('.ui-igedit-dropdown-button'));

        await expect.poll(() => $editor.igDatePicker('dropDownVisible')).toBe(true);
        const $calendar = $editor.igDatePicker('getCalendar');
        expect($calendar[0]).toBeVisible();
        expect($.ig.getZIndex($calendar)).toBeGreaterThan($.ig.getZIndex($dialog));
        // Where the calendar covers the dialog, the calendar is on top.
        const box = $calendar[0].getBoundingClientRect();
        const dialogBox = $dialog.closest('.ui-dialog')[0].getBoundingClientRect();
        const x = box.left + 20;
        const y = Math.min(box.top + 20, dialogBox.bottom - 5);
        expect(y).toBeGreaterThan(box.top);
        expect($calendar[0].contains(document.elementFromPoint(x, y))).toBe(true);

        // The calendar is shared by every date picker on the page: close it for the next tests.
        await press('{Escape}');
        await expect.poll(() => $calendar.is(':visible')).toBe(false);
    });

    describe('checkbox', () => {
        // Bug 184732: a click on the checkbox editor of a column with the "checkbox" format made it
        // wider than its cell.
        it('keeps the checkbox editor inside its cell when it is clicked, with igGridSelection', async () => {
            const $grid = await stockGrid({
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                    { headerText: 'In stock', key: 'InStock', dataType: 'bool', format: 'checkbox' },
                ],
                features: [
                    { name: 'Updating', editMode: 'cell', enableAddRow: false, enableDeleteRow: false },
                    { name: 'Selection', mode: 'cell', multipleSelection: false },
                ],
            });
            await startEdit($grid, 1, 'InStock');
            expect(edited($grid)).toEqual(['1 InStock']);
            const $cell = cell($grid, 1, 'InStock');
            const $editor = $cell.children('.ui-igedit');
            expect(isEditorChecked($cell)).toBe(true);

            await clickExactly(editorCheckbox($cell));
            expect(isEditorChecked($cell)).toBe(false);
            await clickExactly(editorCheckbox($cell));
            expect(isEditorChecked($cell)).toBe(true);

            const box = $editor[0].getBoundingClientRect();
            const cellBox = $cell[0].getBoundingClientRect();
            expect(box.left).toBeGreaterThanOrEqual(cellBox.left - 1);
            expect(box.right).toBeLessThanOrEqual(cellBox.right + 1);
            expect($cell[0].scrollWidth).toBeLessThanOrEqual($cell[0].clientWidth);
            expect($grid.igGridUpdating('isEditing')).toBe(true);
        });

        // Bug 265389: Enter in a checkbox editor threw.
        it('ends the edit of a checkbox cell on Enter and edits the cell of the next record', async () => {
            const $grid = await stockGrid({ renderCheckboxes: true, width: '400px' });
            await startEdit($grid, 1, 'InStock');
            expect(edited($grid)).toEqual(['1 InStock']);

            const ui = await endEditWith($grid, '{Enter}');

            expect(ui).toMatchObject({ rowID: 1, columnKey: 'InStock', update: false });
            expect(edited($grid)).toEqual(['2 InStock']);
            expect(editorOf($grid, 'InStock').closest('tr').attr('data-id')).toBe('2');
        });
    });

    // Bug 251924: in the true/false drop-down of a bool column, Enter neither closed the drop-down nor
    // set the item chosen with the arrow keys.
    it('sets the item chosen with the arrow keys in the drop-down of a bool column on Enter, and ends the edit on a second Enter', async () => {
        const $grid = await stockGrid({ updating: { columnSettings: [{ columnKey: 'InStock', editorOptions: { dropDownAnimationDuration: -1 } }] } });
        await startEdit($grid, 1, 'InStock');
        const $editor = editorOf($grid, 'InStock');
        expect(editorInput($grid, 'InStock').val()).toBe('true');

        await clickExactly(cell($grid, 1, 'InStock').find('.ui-igedit-dropdown-button'));
        await expect.poll(() => $editor.igTextEditor('dropDownVisible')).toBe(true);
        await press('{ArrowDown}');
        await press('{Enter}');

        await expect.poll(() => $editor.igTextEditor('dropDownVisible')).toBe(false);
        expect(edited($grid)).toEqual(['1 InStock']);
        expect(editorInput($grid, 'InStock').val()).toBe('false');

        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 1, columnKey: 'InStock', value: false, update: true });
        expect($grid.igGrid('findRecordByKey', 1).InStock).toBe(false);
        expect(cell($grid, 1, 'InStock').text()).toBe('false');
    });

    describe('combo on a column with a mapper', () => {
        it('sets the object chosen in the combo and shows the text the mapper returns for it', async () => {
            const $grid = await categoriesGrid((record) => record.Category.Name, { mode: 'dropdown' }, { updating: { editMode: 'cell' } });
            expect(cell($grid, 1, 'Category').text()).toBe('Food');
            await startEdit($grid, 1, 'Category');
            expect(editorValue($grid, 'Category')).toBe(0);

            await chooseInCombo($grid, 'Category', ['Electronics']);

            expect(comboItems($grid, 'Category').map((_, li) => li.textContent.trim()).get()).toEqual(['Food', 'Beverages', 'Electronics']);
            expect(editorValue($grid, 'Category')).toBe(2);

            const ui = await endEditWith($grid, '{Enter}');

            expect(ui).toMatchObject({ rowID: 1, columnKey: 'Category', update: true });
            expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'cell', rowId: 1, col: 'Category', value: { ID: 2, Name: 'Electronics' } }]);
            expect(cell($grid, 1, 'Category').text()).toBe('Electronics');

            $grid.igGrid('commit');

            expect(cell($grid, 1, 'Category').text()).toBe('Electronics');
            expect($grid.data('igGrid').dataSource.findRecordByKey(1).Category).toEqual({ ID: 2, Name: 'Electronics' });
        });

        it('sets the objects chosen in a combo with multiple selection and shows the text the mapper returns for them', async () => {
            const data = categorizedProducts().map((record) => ({ ...record, Category: [record.Category] }));
            data[0].Category.push({ ID: 2, Name: 'Electronics' });
            const $grid = await categoriesGrid((record) => record.Category.map(({ Name }) => Name).join(', '), { multiSelection: { enabled: true } }, {
                updating: { editMode: 'cell' },
                data,
            });
            expect(cell($grid, 1, 'Category').text()).toBe('Food, Electronics');
            await startEdit($grid, 2, 'Category');
            expect(editorValue($grid, 'Category')).toEqual([1]);

            await chooseInCombo($grid, 'Category', ['Electronics']);

            expect(editorValue($grid, 'Category')).toEqual([1, 2]);

            await endEditWith($grid, '{Enter}');

            const chosen = [{ ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }];
            expect($grid.igGrid('allTransactions')).toMatchObject([{ type: 'cell', rowId: 2, col: 'Category' }]);
            expect($grid.igGrid('allTransactions')[0].value).toEqual(chosen);
            expect(cell($grid, 2, 'Category').text()).toBe('Beverages, Electronics');

            $grid.igGrid('commit');

            expect(cell($grid, 2, 'Category').text()).toBe('Beverages, Electronics');
            expect($grid.data('igGrid').dataSource.findRecordByKey(2).Category).toEqual(chosen);
        });
    });

    // Bug 246635: after the columns were set again, the editor of a column created from the same
    // column settings threw on the first key.
    it('edits a cell with the editor of its column settings after the columns are set again', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            width: '600px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', hidden: true },
                { headerText: 'Column 1', key: 'Column1', dataType: 'string', width: '250px' },
            ],
            dataSource: [{ ID: 1, Column1: 'Z', Column2: 'A' }, { ID: 2, Column1: 'X', Column2: 'B' }, { ID: 3, Column1: 'A', Column2: 'C' }],
            features: [{
                name: 'Updating',
                editMode: 'cell',
                enableAddRow: false,
                enableDeleteRow: false,
                columnSettings: [{
                    columnKey: 'Column1',
                    editorType: 'text',
                    editorOptions: { textAlign: 'right', validatorOptions: { required: true } },
                }],
            }],
        });
        await startEdit($grid, 1, 'Column1');
        await endEditWith($grid, '{Escape}');

        $grid.igGrid('option', 'columns', [...$grid.igGrid('option', 'columns'), { headerText: 'Column 2', key: 'Column2', dataType: 'string', width: '250px' }]);

        expect($grid.igGrid('headersTable').find('th:visible').map((_, th) => th.textContent).get()).toEqual(['Column 1', 'Column 2']);

        await startEdit($grid, 1, 'Column1');
        await press('{Control>}a{/Control}Y');

        expect(editorInput($grid, 'Column1').val()).toBe('Y');
        expect(editorInput($grid, 'Column1').css('text-align')).toBe('right');

        const ui = await endEditWith($grid, '{Enter}');

        expect(ui).toMatchObject({ rowID: 1, columnKey: 'Column1', value: 'Y', update: true });
        expect(cell($grid, 1, 'Column1').text()).toBe('Y');
        expect(cell($grid, 1, 'Column2').text()).toBe('A');
    });

    // #2465: until it was fixed, the percent editor of a column with spin buttons threw a TypeError as
    // editing started, for every record: igGridUpdating creates it with allowNullValue and the value null
    // first. No editor appeared, and in cell mode editing did not start.
    it.each([
        // record, its value, after the arrow key
        [1, null, 0.01],
        [2, 0.5, 0.51],
    ])('edits record %d, whose value is %j, in a percent column with spin buttons, and spins it with the arrow key', async (id, value, spun) => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            width: '500px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: '200px' },
                { headerText: 'Rate', key: 'Rate', dataType: 'number', width: '300px' },
            ],
            dataSource: [{ ID: 1, Rate: null }, { ID: 2, Rate: 0.5 }],
            features: [{
                name: 'Updating',
                editMode: 'cell',
                columnSettings: [{ columnKey: 'Rate', editorType: 'percent', editorOptions: { buttonType: 'spin' } }],
            }],
        });

        await startEdit($grid, id, 'Rate');
        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editorValue($grid, 'Rate')).toBe(value);

        await press('{ArrowUp}');
        expect(editorValue($grid, 'Rate')).toBe(spun);

        const ui = await endEditWith($grid, '{Enter}');
        expect(ui).toMatchObject({ rowID: id, columnKey: 'Rate', value: spun, update: true });
        expect($grid.data('igGrid').getCellValue(id, 'Rate')).toBe(spun);
    });
});
