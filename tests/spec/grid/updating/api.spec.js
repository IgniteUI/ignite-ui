// igGridUpdating's methods: startEdit and endEdit (in row and cell mode), setCellValue and updateRow
// (on the edited record, on another record, on read-only, primary key and unbound columns, with null,
// with row virtualization), editorForKey, and the errors for records that do not exist and for
// undefined values.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, rowTexts } from '#harness';
import { cellCheckboxes, isCellChecked } from '../checkboxes/checkboxes.js';
import { productColumns, products, productsGrid } from './data.js';
import { cell, editingCells, editorValue, keyOf, startEdit } from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

const NOT_FOUND = 'The specified record or property was not found. Verify the criteria for your search and adjust them if necessary.';

/** The texts of the cells of record `id`. */
const textsOf = ($grid, id) => rowTexts($grid.igGrid('rowById', id));

describe('igGridUpdating API', () => {
    it('starts editing a row with startEdit, which returns true, and ends it with endEdit', async () => {
        const $grid = await productsGrid({ columnSettings: [{ columnKey: 'Description', readOnly: true }] });

        expect($grid.igGridUpdating('startEdit', 2, 0)).toBe(true);

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editingCells($grid).map((_, td) => keyOf($grid, td)).get()).toEqual(['ID', 'Units', 'Date', 'Price']);
        expect(editorValue($grid, 'Units')).toBe(15);

        $grid.igGridUpdating('endEdit');

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(editingCells($grid)).toHaveLength(0);
    });

    it('starts editing a cell with startEdit in cell mode, which returns true, and ends it with endEdit', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });

        expect($grid.igGridUpdating('startEdit', 1, 0)).toBe(true);

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editingCells($grid).map((_, td) => keyOf($grid, td)).get()).toEqual(['ID']);
        expect(editingCells($grid).closest('tr').attr('data-id')).toBe('1');
        expect(editorValue($grid, 'ID')).toBe(1);

        $grid.igGridUpdating('endEdit');

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(editingCells($grid)).toHaveLength(0);
        expect($grid.find('.ui-igedit')).toHaveLength(0);
    });

    // Bug 212250: editorForKey did not return the element the editor widget is created on.
    it('returns the element of the editor widget of a column from editorForKey', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        await startEdit($grid, 1, 'Units');

        const $editor = $grid.igGridUpdating('editorForKey', 'Units');

        expect($editor.data('igNumericEditor')).toBeInstanceOf($.ui.igNumericEditor);
        expect($editor.closest('td')[0]).toBe(cell($grid, 1, 'Units')[0]);
        expect($editor.igNumericEditor('value')).toBe(100);
    });

    describe('setCellValue on a record that is edited', () => {
        // Only the editor of the edited record takes the value; another record gets it in its cell.
        it.each(['row', 'cell'])('sets the value in the editor for the edited record and in the cell for another record, in %s mode', async (editMode) => {
            const $grid = await productsGrid({ editMode });
            await startEdit($grid, 2, 'Units');

            $grid.igGridUpdating('setCellValue', 1, 'Units', 1024);

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editorValue($grid, 'Units')).toBe(15);
            expect(cell($grid, 1, 'Units').text()).toBe('1024');

            $grid.igGridUpdating('setCellValue', 2, 'Units', 1024);

            expect($grid.igGridUpdating('isEditing')).toBe(true);
            expect(editorValue($grid, 'Units')).toBe(1024);
        });
    });

    // Bug 220146: updateRow with values for read-only columns of the record being edited threw.
    it('updates read-only columns of the edited record with updateRow and setCellValue, and ends the edit', async () => {
        const $grid = await productsGrid({
            columnSettings: ['ID', 'Units', 'Description'].map((columnKey) => ({ columnKey, readOnly: true })),
        }, { autoCommit: true });
        const before = textsOf($grid, 1);
        await startEdit($grid, 1, 'Price');

        $grid.igGridUpdating('updateRow', 1, { Units: 1000, Description: '*NEW DESCRIPTION*' });

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(textsOf($grid, 1)).toEqual([before[0], '1000', '*NEW DESCRIPTION*', before[3], before[4]]);

        await startEdit($grid, 1, 'Price');
        $grid.igGridUpdating('setCellValue', 1, 'Description', '*EVEN NEWER DESCRIPTION*');

        expect($grid.igGridUpdating('isEditing')).toBe(false);
        expect(textsOf($grid, 1)).toEqual([before[0], '1000', '*EVEN NEWER DESCRIPTION*', before[3], before[4]]);
        expect($grid.igGrid('findRecordByKey', 1)).toMatchObject({ ID: 1, Units: 1000, Description: '*EVEN NEWER DESCRIPTION*', Price: 1000 });
    });

    // Bug 220145: setCellValue could not change the primary key.
    it('changes the primary key of a record with setCellValue', async () => {
        const $grid = await productsGrid({}, { autoCommit: true });
        const $cell = cell($grid, 1, 'ID');

        $grid.igGridUpdating('setCellValue', 1, 'ID', 1000);

        expect($cell.text()).toBe('1000');
        expect($grid.data('igGrid').dataSource.dataView()[0].ID).toBe(1000);
    });

    // Bug 238217: setCellValue did not set the value of an unbound column.
    it('sets the value of an unbound column with setCellValue', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ID',
            renderCheckboxes: true,
            width: '600px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number' },
                { headerText: 'Units', key: 'Units', dataType: 'number' },
                { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
                { headerText: 'Check', key: 'Check', dataType: 'bool', unbound: true },
            ],
            dataSource: [{ ID: 1, Units: 1, Discontinued: true }, { ID: 2, Units: 2, Discontinued: false }],
            features: [{ name: 'Updating' }],
        });
        expect(isCellChecked(cellCheckboxes(cell($grid, 1, 'Check'))[0])).toBe(false);

        $grid.igGridUpdating('setCellValue', 1, 'Check', true);

        expect($grid.data('igGrid').getCellValue(1, 'Check')).toBe(true);
        expect(isCellChecked(cellCheckboxes(cell($grid, 1, 'Check'))[0])).toBe(true);
        expect(isCellChecked(cellCheckboxes(cell($grid, 2, 'Check'))[0])).toBe(false);
    });

    // Bug 213285: updateRow did not update the record with row virtualization.
    it('updates the record and its cell with updateRow with continuous row virtualization', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            width: '600px',
            height: '400px',
            columns: productColumns(),
            dataSource: products(),
            features: [{ name: 'Updating' }],
        });

        $grid.igGridUpdating('updateRow', 1, { Description: 'tuna' });

        expect($grid.data('igGrid').getCellValue(1, 'Description')).toBe('tuna');
        expect(cell($grid, 1, 'Description').text()).toBe('tuna');
        expect($grid.igGrid('findRecordByKey', 1)).toMatchObject({ ID: 1, Units: 100, Description: 'tuna' });
    });

    // Bug 187148: what a formatter returns for null showed differently after updateRow and after
    // setCellValue.
    it('shows the null a formatter returns as "null" after updateRow and setCellValue', async () => {
        const columns = productColumns();
        columns[2].formatter = (value) => value;
        const $grid = await productsGrid({ editMode: 'cell' }, { columns });

        $grid.igGridUpdating('updateRow', 1, { Units: 13, Description: null, Price: 13 });
        $grid.igGridUpdating('setCellValue', 2, 'Description', null);

        expect(cell($grid, 1, 'Description').text()).toBe('null');
        expect(cell($grid, 2, 'Description').text()).toBe('null');
        expect($grid.data('igGrid').getCellValue(2, 'Description')).toBeNull();
        expect($grid.igGrid('getCellText', 2, 'Description')).toBe('null');
    });

    // Bug 228175: updateRow did not update cells whose aria-describedby had more ids than the column's.
    it('updates the cells of a record with updateRow when their aria-describedby lists more ids', async () => {
        const $grid = await productsGrid({}, { autoCommit: true });
        $grid.find('tbody > tr > td').each((_, td) => {
            td.setAttribute('aria-describedby', `${td.getAttribute('aria-describedby')} customDesc`);
        });
        const values = { ID: 100, Units: 200, Description: 'test 300' };

        $grid.igGridUpdating('updateRow', 1, values);

        for (const [key, value] of Object.entries(values)) {
            expect($grid.igGrid('getCellText', 100, key), key).toBe(String(value));
            expect(cell($grid, 100, key).text(), key).toBe(String(value));
        }
    });

    // Bug 188299: updateRow threw an unclear error for a record that does not exist.
    it('throws "record not found" from updateRow, deleteRow and setCellValue for a record that does not exist', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });

        expect(() => $grid.igGridUpdating('updateRow', 100, { Units: 13, Description: null })).toThrow(NOT_FOUND);
        expect(() => $grid.igGridUpdating('deleteRow', 100)).toThrow(NOT_FOUND);
        expect(() => $grid.igGridUpdating('setCellValue', 200, 'Description', null)).toThrow(NOT_FOUND);
        expect($grid.igGrid('pendingTransactions')).toEqual([]);
    });

    // Bug 202895: setCellValue with an undefined value deleted the record.
    it('throws from setCellValue with an undefined value and keeps the record', async () => {
        const $grid = await productsGrid({ editMode: 'cell' });
        const before = textsOf($grid, 5);

        expect(() => $grid.igGridUpdating('setCellValue', 5, 'Description', undefined)).toThrow('Undefined cannot be set as a cell value.');

        expect(textsOf($grid, 5)).toEqual(before);
        expect($grid.igGrid('pendingTransactions')).toEqual([]);
        expect($grid.igGrid('findRecordByKey', 5).Description).toBe('Trainers');
    });
});
