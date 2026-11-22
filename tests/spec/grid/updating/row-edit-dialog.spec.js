// igGridUpdating's dialog edit mode: the row edit dialog opens on a click with another dialog widget
// (dialogWidget), closes with endEdit and its close button, fits its editors by default, focuses the
// editor of the clicked column, enables Done after every change of a checkbox, and passes the click
// that closed it on in its events. It reuses its editors when it opens again, shows checkbox editors
// for bool columns, adds a record once a required combo has a value, and stays open when
// editRowEnding cancels.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, delay, loadIgnite, nextFrame, recordEvents, waitForEvent } from '#harness';
import { productsGrid } from './data.js';
import {
    addRowButton, chooseInCombo, closeRowEditDialog, editorOf, editorValue, isDisabled, openRowEditDialog, rowEditDialog, updatingEvent,
    waitForDialog,
} from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating', 'igGridSelection', 'igCombo'] });

/** Seven products for the combo editor of the Description column: Number is the value, Name the text. */
function productList() {
    return ['ASP.NET', 'jQuery', 'Windows Forms', 'Silverlight', 'WPF', 'iOS', 'Windows Phone']
        .map((platform, index) => ({ Name: `NA for ${platform}`, Number: `NA00${index + 1}` }));
}

/**
 * A grid without records whose primary key, a string, is hidden, edited in the row edit dialog; the
 * Description column is required and edited with an igCombo of `productList()`.
 */
function comboDialogGrid(updating = {}) {
    return createGrid({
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
            editMode: 'dialog',
            columnSettings: [{
                columnKey: 'Description',
                required: true,
                editorType: 'combo',
                editorOptions: { dataSource: productList(), textKey: 'Name', valueKey: 'Number' },
            }],
            ...updating,
        }],
    });
}

/** Clicks "Add new row" in dialog mode and resolves with the dialog's parts once it has faded in. */
async function openAddRowDialog($grid) {
    const opened = waitForDialog($grid, 'modalDialogOpened');
    await clickExactly(addRowButton($grid));
    await opened;
    return rowEditDialog($grid);
}

// A dialog widget of its own, as the documentation of dialogWidget shows.
$.widget('ui.CustomDialog', $.ui.igGridModalDialog, {});

describe('igGridUpdating row edit dialog', () => {
    // 16.2 feature: a dialog widget of one's own.
    it('opens a dialog of the widget dialogWidget names on a click', async () => {
        const $grid = await productsGrid({ editMode: 'dialog', dialogWidget: 'CustomDialog' });

        const dialog = await openRowEditDialog($grid, 1, 'Units');

        expect(dialog.container().data('CustomDialog')).toBeInstanceOf($.ui.CustomDialog);
        expect(dialog.container()[0]).toBeVisible();
        expect($grid.igGridUpdating('isEditing')).toBe(true);
    });

    // Bug 224178: a dialog of another widget did not close through endEdit or its close button.
    it('closes a dialog of the widget dialogWidget names with endEdit and with its close button', async () => {
        const $grid = await productsGrid({ editMode: 'dialog', dialogWidget: 'CustomDialog' });
        const dialog = await openRowEditDialog($grid, 1, 'Units');
        const closed = waitForDialog($grid, 'modalDialogClosed');

        $grid.igGridUpdating('endEdit');

        await closed;
        expect(dialog.container()[0]).not.toBeVisible();
        expect($grid.igGridUpdating('isEditing')).toBe(false);

        await openRowEditDialog($grid, 1, 'Units');
        expect(dialog.container()[0]).toBeVisible();

        await closeRowEditDialog($grid, 'close');

        expect(dialog.container()[0]).not.toBeVisible();
        expect($grid.igGridUpdating('isEditing')).toBe(false);
    });

    // Bug 224179: by default the dialog was too narrow for its editors (200px each).
    it('is wide enough by default for the column names and the editors', async () => {
        const $grid = await productsGrid({ editMode: 'dialog' });

        const dialog = await openRowEditDialog($grid, 1, 'Units');

        const content = dialog.content()[0];
        const right = content.getBoundingClientRect().left + content.clientLeft + content.clientWidth;
        const editors = dialog.content().find('.ui-igedit').get();
        expect(editors).toHaveLength(5);
        for (const editor of editors) {
            expect(editor.getBoundingClientRect().right).toBeLessThanOrEqual(right);
        }
    });

    // Bug 224210: the dialog took the focus from the editor of the clicked column once it had opened.
    it('focuses the editor of the clicked column and keeps the focus there once the dialog has opened', async () => {
        const $grid = await productsGrid({ editMode: 'dialog' });

        const dialog = await openRowEditDialog($grid, 2, 'Description');

        expect(document.activeElement).toBe(dialog.editorInput('Description')[0]);
        // igGridUpdating focuses an editor again after 5ms.
        await nextFrame();
        expect(document.activeElement).toBe(dialog.editorInput('Description')[0]);
    });

    // Bug 221934: a change in the dialog did not enable Done after the dialog had been opened a second time.
    it('enables Done when a checkbox is clicked, also when the dialog opens again', async () => {
        const $grid = await createGrid({
            dataSource: [{ ID: 1, Checked: true }, { ID: 2, Checked: false }],
            renderCheckboxes: true,
            autoGenerateColumns: false,
            primaryKey: 'ID',
            columns: [
                { key: 'ID', headerText: 'ID', dataType: 'number', width: '120px' },
                { key: 'Checked', headerText: 'Checked', dataType: 'bool', width: '130px' },
            ],
            features: [{ name: 'Updating', editMode: 'dialog' }],
        });
        const checkbox = (dialog) => dialog.editorInput('Checked').closest('.ui-checkbox-container');
        let dialog = await openRowEditDialog($grid, 1, 'Checked');
        expect(isDisabled(dialog.okButton())).toBe(true);

        await clickExactly(checkbox(dialog));

        expect(editorValue($grid, 'Checked')).toBe(false);
        expect(isDisabled(dialog.okButton())).toBe(false);

        await closeRowEditDialog($grid, 'ok');
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ rowId: 1, row: { Checked: false } }]);
        dialog = await openRowEditDialog($grid, 1, 'Checked');
        expect(isDisabled(dialog.okButton())).toBe(true);

        await clickExactly(checkbox(dialog));

        expect(editorValue($grid, 'Checked')).toBe(true);
        expect(isDisabled(dialog.okButton())).toBe(false);
    });

    // Bug 236877: the events of the dialog lost the event that closed it.
    it('passes the click on Cancel on as the original event of rowEditDialogBeforeClose and rowEditDialogAfterClose', async () => {
        const $grid = await productsGrid({ editMode: 'dialog' });
        const chains = [];
        $grid.on('iggridupdatingroweditdialogbeforeclose iggridupdatingroweditdialogafterclose', (event) => {
            chains.push([event.type, event.originalEvent?.type, event.originalEvent?.originalEvent?.type]);
        });
        await openRowEditDialog($grid, 1, 'Units');

        await closeRowEditDialog($grid, 'cancel');

        expect(chains).toEqual([
            ['iggridupdatingroweditdialogbeforeclose', 'iggridmodaldialogmodaldialogclosing', 'click'],
            ['iggridupdatingroweditdialogafterclose', 'iggridmodaldialogmodaldialogclosed', 'click'],
        ]);
    });

    // Bug 212570: the dialog did not reuse its editors when it opened again, and threw.
    it('reuses its editors when it opens again, with igGridSelection', async () => {
        const $grid = await productsGrid({ editMode: 'dialog' }, { features: [{ name: 'Selection', mode: 'cell', multipleSelection: false }] });
        await openRowEditDialog($grid, 1, 'Units');
        const editor = editorOf($grid, 'ID')[0];
        const instance = editorOf($grid, 'ID').data('igNumericEditor');
        expect(instance).toBeInstanceOf($.ui.igNumericEditor);
        expect(editorValue($grid, 'ID')).toBe(1);
        await closeRowEditDialog($grid, 'cancel');

        const dialog = await openRowEditDialog($grid, 2, 'Units');

        expect(editorOf($grid, 'ID')[0]).toBe(editor);
        expect(editorOf($grid, 'ID').data('igNumericEditor')).toBe(instance);
        expect(editorValue($grid, 'ID')).toBe(2);
        expect(dialog.editorInput('ID').val()).toBe('2');
        expect(dialog.content().find('input[data-editor-for-id]')).toHaveLength(1);
    });

    // Bug 209571: a bool column had no checkbox editor in the dialog when the grid rendered checkboxes.
    it('shows a checkbox editor with the value of the record for a bool column when the grid renders checkboxes', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            primaryKey: 'ID',
            renderCheckboxes: true,
            width: '600px',
            height: '400px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number' },
                { headerText: 'Units', key: 'Units', dataType: 'number' },
                { headerText: 'Discontinued', key: 'Discontinued', dataType: 'bool' },
            ],
            dataSource: [{ ID: 1, Units: 100, Discontinued: false }, { ID: 2, Units: 15, Discontinued: true }],
            features: [{ name: 'Updating', editMode: 'dialog' }],
        });

        const dialog = await openRowEditDialog($grid, 2, 'Units');

        const $checkbox = dialog.editorInput('Discontinued').closest('.ui-checkbox-container');
        expect($checkbox).toHaveLength(1);
        expect($checkbox[0]).toBeVisible();
        expect($checkbox.attr('aria-checked')).toBe('true');
        expect(editorOf($grid, 'Discontinued').data('igCheckboxEditor')).toBeInstanceOf($.ui.igCheckboxEditor);
        expect(editorValue($grid, 'Discontinued')).toBe(true);
    });

    // Bug 186490: a record could not be added through the dialog with a required combo editor.
    it('adds a record from "Add new row" once an item is chosen in the combo of a required column', async () => {
        const $grid = await comboDialogGrid();
        const dialog = await openAddRowDialog($grid);
        expect(isDisabled(dialog.okButton())).toBe(true);

        await chooseInCombo($grid, 'Description', ['NA for ASP.NET']);

        expect(editorValue($grid, 'Description')).toBe('NA001');
        expect(isDisabled(dialog.okButton())).toBe(false);

        const added = waitForEvent($grid, updatingEvent('rowAdded'));
        await closeRowEditDialog($grid, 'ok');
        const { ui } = await added;

        expect(ui.values).toMatchObject({ ID: '1', Description: 'NA001' });
        expect(dataRows($grid)).toHaveLength(1);
        expect($grid.igGrid('allRows')).toHaveLength(1);
        expect($grid.igGrid('pendingTransactions')).toMatchObject([{ type: 'newrow', rowId: '1', row: { Description: 'NA001' } }]);
    });

    // Bug 187701: the dialog closed although an editRowEnding handler had cancelled the end of the edit.
    it.each([
        ['OK', 'okButton'],
        ['Cancel', 'cancelButton'],
    ])('stays open and adds nothing when an editRowEnding handler cancels, on %s', async (_, button) => {
        const $grid = await comboDialogGrid({ editRowEnding: () => false });
        const fired = recordEvents($grid, ['editRowEnding', 'editRowEnded', 'rowAdded'].map(updatingEvent));
        const dialog = await openAddRowDialog($grid);
        await chooseInCombo($grid, 'Description', ['NA for jQuery']);

        await clickExactly(dialog[button]());
        // The dialog would fade out in 200ms (rowEditDialogOptions.animationDuration).
        await delay(400);

        expect(fired.map(({ type }) => type)).toEqual([updatingEvent('editRowEnding')]);
        expect(dialog.container()[0]).toBeVisible();
        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editorValue($grid, 'Description')).toBe('NA002');
        expect($grid.igGrid('allRows')).toHaveLength(0);
        expect($grid.igGrid('pendingTransactions')).toEqual([]);
    });
});
