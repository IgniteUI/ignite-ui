// igGridUpdating's dialog edit mode: the row edit dialog opens on a click with another dialog widget
// (dialogWidget), closes with endEdit and its close button, fits its editors by default, focuses the
// editor of the clicked column, enables Done after every change of a checkbox, and passes the click
// that closed it on in its events.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, loadIgnite, nextFrame } from '#harness';
import { productsGrid } from './data.js';
import { closeRowEditDialog, editorValue, isDisabled, openRowEditDialog, waitForDialog } from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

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
});
