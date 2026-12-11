// Advanced filtering: the filter buttons in the column headers, the "Advanced Filter" dialog they open,
// the condition it starts with, the editors it uses, filtering through it, and its events.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { clickExactly, columnTexts, delay, loadIgnite, trigger, type, waitForEvent } from '#harness';
import { filteringGrid, manyProductColumns, manyProducts, productColumns, stock, stockColumns } from './data.js';
import {
    applyFilterDialog, cancelButton, closeButton, closeFilterDialogWith, columnEditor, conditionEditor, dialogButton, dialogRows,
    dialogShown, filterDialog, logicEditor, okButton, openFilterDialog, valueEditor,
} from './filter-dialog.js';
import { appliedExpressions } from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'] });

function advancedGrid({ filtering = {}, ...options } = {}) {
    return filteringGrid({ filtering: { mode: 'advanced', ...filtering }, ...options });
}

/** The products with their columns in another order: UnitPrice third, ProductDescription fourth. */
function reorderedColumns() {
    const byKey = Object.fromEntries(productColumns().map((column) => [column.key, { ...column, width: 200 }]));
    return ['ProductID', 'UnitsInStock', 'UnitPrice', 'ProductDescription', 'DateAdded'].map((key) => byKey[key]);
}

const invalidInitialCondition = (key) => `The initial condition set in the columnSettings for column '${key}' is not from the default(or custom conditions) `
    + 'or is not avaliable in the conditionList array set in columnSettins.Please apply a valid condition.';

/** A custom condition that needs no value: descriptions that end with "e". */
const endsWithE = () => ({ endsWithE: { labelText: 'endsWithE', requireExpr: false, filterFunc: (value) => value.endsWith('e') } });

describe('igGridFiltering advanced filter dialog', () => {
    it('opens from the filter button of a column header with a filter row for that column', async () => {
        const $grid = await advancedGrid();
        expect(dialogButton($grid, 'UnitsInStock').closest('th').attr('id')).toBe(`${$grid.attr('id')}_UnitsInStock`);
        expect(dialogShown($grid)).toBe(false);

        await openFilterDialog($grid, 'UnitsInStock');

        expect(dialogShown($grid)).toBe(true);
        expect(dialogRows($grid)).toHaveLength(1);
        expect(columnEditor($grid).igTextEditor('value')).toBe('Units in Stock');
        expect(conditionEditor($grid).igTextEditor('value')).toBe('Equals');
    });

    it('filters by the filter of its rows when Search is clicked', async () => {
        const $grid = await advancedGrid();
        await openFilterDialog($grid, 'ProductDescription');

        await type(valueEditor($grid), 'mo');
        await applyFilterDialog($grid);

        expect(dialogShown($grid)).toBe(false);
        expect(appliedExpressions($grid).map(({ fieldName, cond, expr }) => ({ fieldName, cond, expr })))
            .toEqual([{ fieldName: 'ProductDescription', cond: 'contains', expr: 'mo' }]);
        expect(columnTexts($grid, 2)).toEqual(['mobile phone', 'mouse']);
    });

    // Bug 263650: with two columns of the same header text, the dialog filtered the first of them.
    it('filters the column it was opened for when two columns have the same header text', async () => {
        const $grid = await advancedGrid({
            primaryKey: 'EmployeeID',
            width: '1000px',
            dataSource: [
                { EmployeeID: '56250fa57ab1535722e564a6', FirstName: 'Downs', LastName: 'Holcomb' },
                { EmployeeID: '56250fa5c0fd04f12555d44d', FirstName: 'Holcomb', LastName: 'Calderon' },
            ],
            columns: [
                { headerText: 'Employee ID', key: 'EmployeeID', dataType: 'string' },
                { headerText: 'Name', key: 'FirstName', dataType: 'string' },
                { headerText: 'Name', key: 'LastName', dataType: 'string' },
            ],
        });

        await openFilterDialog($grid, 'LastName');
        expect(columnEditor($grid).igTextEditor('getSelectedListItem').data('colKey')).toBe('LastName');
        await type(valueEditor($grid), 'Holcomb');
        await applyFilterDialog($grid);

        expect($grid.data('igGrid').dataSource.dataView()).toEqual([expect.objectContaining({ FirstName: 'Downs', LastName: 'Holcomb' })]);
    });

    // Bug 221217: settings for a column given by columnIndex only threw.
    it('leaves out the filter button of a column whose settings name it by columnIndex', async () => {
        const $grid = await advancedGrid({ filtering: { columnSettings: [{ columnIndex: 0, allowFiltering: false }] } });

        expect($(`#${$grid.attr('id')}_ProductID`).find('.ui-iggrid-filterbutton')).toHaveLength(0);
        expect($(`#${$grid.attr('id')}_UnitsInStock`).find('.ui-iggrid-filterbutton')).toHaveLength(1);
    });
});

// Bug 260010: the dialog did not start with the condition set in columnSettings.
describe('igGridFiltering advanced filter dialog: initial condition', () => {
    it('starts with the condition set for the column', async () => {
        const $grid = await advancedGrid({ columns: reorderedColumns(), filtering: { columnSettings: [{ columnKey: 'UnitPrice', condition: 'contains' }] } });

        await openFilterDialog($grid, 'UnitPrice');

        expect(conditionEditor($grid).igTextEditor('value')).toBe('Contains');
    });

    it('starts with a custom condition set for the column', async () => {
        const $grid = await advancedGrid({
            columns: reorderedColumns(),
            filtering: { columnSettings: [{ columnKey: 'ProductDescription', condition: 'endsWithE', customConditions: endsWithE() }] },
        });

        await openFilterDialog($grid, 'ProductDescription');

        expect(conditionEditor($grid).igTextEditor('value')).toBe('endsWithE');
    });

    it('starts with the condition set for the column when it is in its conditionList', async () => {
        const $grid = await advancedGrid({
            columns: reorderedColumns(),
            filtering: { columnSettings: [{ columnKey: 'ProductDescription', condition: 'startsWith', conditionList: ['equals', 'startsWith', 'contains'] }] },
        });

        await openFilterDialog($grid, 'ProductDescription');

        expect(conditionEditor($grid).igTextEditor('value')).toBe('Starts with');
        expect(conditionEditor($grid).igTextEditor('option', 'listItems')).toEqual(['Equals', 'Starts with', 'Contains']);
    });

    // The dialog opens in the button's click handler, and the error is thrown there. A real click
    // would report it as an uncaught error; a synthetic click lets the test catch it and check it.
    const openThrows = ($grid, key) => () => trigger(dialogButton($grid, key), 'click');

    it('throws when the condition set for the column does not exist', async () => {
        const $grid = await advancedGrid({ columns: reorderedColumns(), filtering: { columnSettings: [{ columnKey: 'UnitPrice', condition: 'containssss' }] } });

        expect(openThrows($grid, 'UnitPrice')).toThrow(invalidInitialCondition('UnitPrice'));
    });

    it('throws when the custom condition set for the column is not in its conditionList', async () => {
        const $grid = await advancedGrid({
            columns: reorderedColumns(),
            filtering: {
                columnSettings: [{
                    columnKey: 'ProductDescription',
                    condition: 'endsWithE',
                    conditionList: ['equals', 'startsWith', 'contains'],
                    customConditions: endsWithE(),
                }],
            },
        });

        expect(openThrows($grid, 'ProductDescription')).toThrow(invalidInitialCondition('ProductDescription'));
    });

    it('throws when the condition set for the column is not in its conditionList', async () => {
        const $grid = await advancedGrid({
            columns: reorderedColumns(),
            filtering: { columnSettings: [{ columnKey: 'ProductDescription', condition: 'startsWith', conditionList: ['equals', 'contains'] }] },
        });

        expect(openThrows($grid, 'ProductDescription')).toThrow(invalidInitialCondition('ProductDescription'));
    });
});

// Task 192664: conditionList picks the conditions the dialog offers for a column.
describe('igGridFiltering advanced filter dialog: conditions', () => {
    function conditionListGrid() {
        return advancedGrid({
            columns: stockColumns(),
            dataSource: stock(),
            height: '340px',
            width: '450px',
            filtering: {
                showEmptyConditions: true,
                showNullConditions: true,
                columnSettings: [
                    { columnKey: 'Name', conditionList: ['equals', 'startsWith', 'empty', 'contains'] },
                    { columnKey: 'Quantity', conditionList: ['greaterThan', 'lessThanOrEqualTo', 'doesNotEqual', 'notEmpty'] },
                ],
            },
        });
    }

    it('offers the conditionList of a string column', async () => {
        const $grid = await conditionListGrid();

        await openFilterDialog($grid, 'Name');

        expect(conditionEditor($grid).igTextEditor('option', 'listItems')).toEqual(['Equals', 'Starts with', 'Empty', 'Contains']);
    });

    it('offers the conditionList of a number column', async () => {
        const $grid = await conditionListGrid();

        await openFilterDialog($grid, 'Quantity');

        expect(conditionEditor($grid).igTextEditor('option', 'listItems')).toEqual(['Greater than', 'Less than or equal to', 'Does not equal', 'Not empty']);
    });
});

describe('igGridFiltering advanced filter dialog: value editors', () => {
    // Bugs 259816 and 259311: the value of a date column had no date editor.
    it('edits the value of a date column with an igDatePicker', async () => {
        const $grid = await advancedGrid();

        await openFilterDialog($grid, 'DateAdded');

        expect(valueEditor($grid).data('igDatePicker')).toBeDefined();
        expect(dialogRows($grid).find('.ui-igedit-dropdown-button').last().attr('title')).toBe('Show calendar');
    });

    // Bug 187899: the date editor did not use the column's format.
    it("edits dates in the column's format", async () => {
        const $grid = await advancedGrid({ columns: productColumns({ format: 'yyyy/MM/dd' }) });

        await openFilterDialog($grid, 'DateAdded');

        expect(valueEditor($grid).igDatePicker('option', 'dateInputFormat')).toBe('yyyy/MM/dd');
    });

    // Bug 210323: a condition that needs no value (true, false) filtered by null.
    it('needs no value for a bool condition and filters by it', async () => {
        const $grid = await advancedGrid({ columns: manyProductColumns(), dataSource: manyProducts(), height: '340px' });

        await openFilterDialog($grid, 'IsEven');
        const editor = valueEditor($grid).data('igTextEditor');
        expect(conditionEditor($grid).igTextEditor('value')).toBe('True');
        expect(editor.value()).toBeTruthy();
        expect(editor.options.disabled || editor.options.readOnly).toBe(true);

        await applyFilterDialog($grid);

        expect([true, 'True']).toContain(appliedExpressions($grid).at(-1).expr);
        expect($grid.data('igGrid').dataSource.dataView().map((record) => record.IsEven)).toEqual(Array(50).fill(true));
    });
});

describe('igGridFiltering advanced filter dialog: layout', () => {
    // Bug 178259: with filterDialogHeight, the content pushed the Search and Cancel buttons out.
    it('keeps its buttons inside when filterDialogHeight is set', async () => {
        const $grid = await advancedGrid({ height: '340px', filtering: { filterDialogHeight: 300 } });

        await openFilterDialog($grid, 'UnitPrice');

        const dialog = filterDialog($grid)[0].getBoundingClientRect();
        expect(dialog.height).toBeCloseTo(300, -1);
        for (const button of [okButton($grid), cancelButton($grid)]) {
            const box = button[0].getBoundingClientRect();
            expect(box.height).toBeGreaterThan(0);
            expect(box.bottom).toBeLessThanOrEqual(dialog.bottom);
        }
    });

    // Bug 215249: filterDialogColumnDropDownDefaultWidth sets the width of the column editor.
    it('makes the column editor as wide as filterDialogColumnDropDownDefaultWidth', async () => {
        const $grid = await advancedGrid({ filtering: { filterDialogColumnDropDownDefaultWidth: 150 } });

        await openFilterDialog($grid, 'ProductDescription');

        const $editorBox = columnEditor($grid).closest('.ui-igedit');
        expect($editorBox.outerWidth()).toBe(150);
        expect(columnEditor($grid).outerWidth()).toBe($editorBox.width() - $editorBox.find('div[role="button"]').outerWidth());
    });
});

describe('igGridFiltering advanced filter dialog: closing', () => {
    // Bug 244549: Cancel did not revert the ALL / ANY choice.
    it('reverts a change to ALL or ANY when Cancel is clicked', async () => {
        const $grid = await advancedGrid({ columns: manyProductColumns().slice(0, 5), dataSource: manyProducts(), height: '340px' });
        await openFilterDialog($grid, 'ProductDescription');
        await type(valueEditor($grid), 'Test');
        await applyFilterDialog($grid);

        await openFilterDialog($grid, 'ProductDescription');
        expect(logicEditor($grid).val()).toBe('ALL');
        await clickExactly(logicEditor($grid).closest('.ui-igedit').find('.ui-igedit-dropdown-button'));
        await clickExactly(logicEditor($grid).igTextEditor('dropDownContainer').children().filter((_, item) => item.textContent.trim() === 'ANY'));
        expect(logicEditor($grid).val()).toBe('ANY');
        await closeFilterDialogWith($grid, cancelButton($grid));

        await openFilterDialog($grid, 'ProductDescription');

        expect(logicEditor($grid).val()).toBe('ALL');
    });

    // Bug 217507: filterDialogClosed fired before the dialog was hidden.
    it('is shown on filterDialogOpened and hidden on filterDialogClosed', async () => {
        const $grid = await advancedGrid();
        const shownOnOpened = waitForEvent($grid, 'iggridfilteringfilterdialogopened').then(() => filterDialog($grid).css('display'));
        const shownOnClosed = waitForEvent($grid, 'iggridfilteringfilterdialogclosed').then(() => filterDialog($grid).css('display'));

        await clickExactly(dialogButton($grid, 'ProductID'));
        expect(await shownOnOpened).toBe('block');
        await clickExactly(closeButton($grid));

        expect(await shownOnClosed).toBe('none');
    });

    // Bug 214264: filterDialogOpening could not be canceled.
    it('stays closed when filterDialogOpening is canceled', async () => {
        const $grid = await advancedGrid();
        $grid.on('iggridfilteringfilterdialogopening', () => false);

        await clickExactly(dialogButton($grid, 'UnitsInStock'));
        await delay(400); // Longer than the dialog's 200ms fade-in.

        expect(filterDialog($grid)[0].style.display).toBe('none');
    });

    // Bug 214264: filterDialogClosing could not be canceled.
    it('stays open when filterDialogClosing is canceled', async () => {
        const $grid = await advancedGrid();
        $grid.on('iggridfilteringfilterdialogclosing', () => false);
        await openFilterDialog($grid, 'UnitsInStock');

        await clickExactly(closeButton($grid));
        await delay(400); // Longer than the dialog's 200ms fade-out.

        expect(filterDialog($grid).css('display')).toBe('block');
    });

    // Bug 266349: the close button's href added "#" to the page's URL.
    it('leaves the URL alone when the close button is clicked', async () => {
        const $grid = await advancedGrid({ filtering: { filterDialogContainment: 'window' } });
        const url = document.URL;
        await openFilterDialog($grid, 'ProductID');

        await closeFilterDialogWith($grid, closeButton($grid));

        expect(document.URL).toBe(url);
    });
});

describe('igGridFiltering advanced filter dialog: column editor', () => {
    function windowContainedGrid() {
        return advancedGrid({
            width: '500px',
            height: '500px',
            primaryKey: 'ProductID',
            filtering: { filterDialogContainment: 'window' },
        });
    }

    // Bug 221301: the warning for a value that is not in the list showed outside the dialog.
    it('warns inside the dialog about a column that is not in the list', async () => {
        const $grid = await windowContainedGrid();
        await openFilterDialog($grid, 'ProductID');

        columnEditor($grid).igTextEditor('value', '123');

        const notifiers = filterDialog($grid).find('.ui-ignotify');
        expect(notifiers).toHaveLength(2);
        await expect.poll(() => notifiers.filter(':visible').text()).toBe('Pick a value from the drop-down list');
    });

    // Bug 221303: the column editor's list stayed open while the dialog was dragged.
    it('closes the column list when the dialog is dragged', async () => {
        const $grid = await windowContainedGrid();
        await openFilterDialog($grid, 'ProductID');
        columnEditor($grid).igTextEditor('showDropDown');
        await expect.poll(() => columnEditor($grid).igTextEditor('dropDownVisible')).toBe(true);

        const title = filterDialog($grid).find('.ui-dialog-titlebar')[0];
        const box = title.getBoundingClientRect();
        // The dialog follows the pointer, so the drop point is on the dialog, not on the title the
        // drop is aimed at: `force` skips Playwright's check of what is under the pointer there.
        await userEvent.dragAndDrop(title, title, {
            sourcePosition: { x: 20, y: box.height / 2 },
            targetPosition: { x: 80, y: box.height / 2 + 30 },
            force: true,
        });

        await expect.poll(() => columnEditor($grid).igTextEditor('dropDownVisible')).toBe(false);
    });
});

describe('igGridFiltering advanced filter dialog: options', () => {
    // Pluggable dialog widget (16.2).
    it('uses the widget named by dialogWidget', async () => {
        $.widget('ui.CustomFilterDialog', $.ui.igGridModalDialog, {});
        const $grid = await advancedGrid({ width: '600px', height: '200px', filtering: { dialogWidget: 'CustomFilterDialog' } });

        await openFilterDialog($grid, 'ProductDescription');

        expect(filterDialog($grid).data('CustomFilterDialog')).toBeDefined();
        expect(dialogShown($grid)).toBe(true);
    });

    // Bug 227087: the dialog threw when it opened with filterDialogContainment "window".
    it('opens with filterDialogContainment "window"', async () => {
        const $grid = await advancedGrid({ width: '800px', height: '300px', filtering: { filterDialogContainment: 'window' } });

        await openFilterDialog($grid, 'UnitsInStock');

        expect(dialogShown($grid)).toBe(true);
        expect(filterDialog($grid).draggable('option', 'containment')).toBe('document');
    });

    // Bug 244160: the dialog threw when it opened in a grid with a hidden date column.
    it('opens in a grid with a hidden date column', async () => {
        const $grid = await advancedGrid({
            width: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Date', key: 'Date', dataType: 'date' },
                { headerText: 'Report Date', key: 'ReportDate', dataType: 'date', hidden: true },
            ],
            dataSource: [{ ProductID: 1, Date: '2012-04-23T18:25:43.511Z', ReportDate: '2012-04-23T18:25:43.511Z' }],
        });

        await openFilterDialog($grid, 'ProductID');

        expect(dialogShown($grid)).toBe(true);
        expect(columnEditor($grid).igTextEditor('value')).toBe('Product ID');
    });
});
