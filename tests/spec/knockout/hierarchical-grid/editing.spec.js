// Edits in the child grids of an igHierarchicalGrid bound with Knockout reach the nested records of
// the view model: a row edited in place or in the row edit dialog (also while a column is hidden),
// a record added with the "Add new row" row and a record deleted with the delete button change the
// nested records' observables and their observable arrays, and nothing else.
import { describe, expect, it } from 'vitest';
import { clickExactly, press, waitForEvent } from '#harness';
import { childGrid } from '../../grid/hierarchical/hierarchy.js';
import { addRow, deleteRow, doneButton, editCell, replaceText, startEdit, updatingEvent } from '../../grid/updating/updating.js';
import { expectRowsToShow } from '../grid/data.js';
import { boundKeys, cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import {
    acceptChildRowEditDialog, bindCustomerSales, customerSalesViewModel, expand, openChildRowEditDialog, salesPeopleOf, salesPersonIds,
} from './data.js';

const { ko } = await loadKnockoutGrid(['igHierarchicalGrid', 'igGridUpdating', 'igGridHiding'], { libraries: ['knockout.mapping'] });

/** The sales people of a customer as they start, as plain objects without their quota histories. */
function initialSalesPeople(customerId) {
    return salesPeople(customerSalesViewModel(), customerId);
}

/** The sales people of a customer in the view model, as plain objects without their quota histories. */
function salesPeople(model, customerId) {
    return ko.toJS(salesPeopleOf(model, customerId)).map(({ SalesPersonID, SalesQuota, Bonus }) => ({ SalesPersonID, SalesQuota, Bonus }));
}

/** A grid of the customers with customers 1 and 2 expanded, and the child grid of customer 1's sales people. */
async function expandedGrid(options) {
    const { model, $grid } = await bindCustomerSales(options);
    await expand($grid, $grid, 1);
    await expand($grid, $grid, 2);
    return { model, $grid, $people: childGrid($grid, 1, 'SalesPersons') };
}

/** Expects the child grid of customer 1's sales people to show and hold the records of the view model. */
function expectPeopleToMatch($people, model, keys) {
    expectRowsToShow($people, salesPeopleOf(model, 1)(), keys);
    expectDataSourceToMatch($people, salesPeopleOf(model, 1));
}

describe('igHierarchicalGrid bound with Knockout, when a child grid edits the data', () => {
    it('writes the values of a row edited in a child grid into the nested record\'s observables', async () => {
        const { model, $grid, $people } = await expandedGrid();

        await startEdit($people, 275, 'SalesQuota');
        await replaceText($people, 'SalesPersonID', '888');
        await replaceText($people, 'SalesQuota', '310000');
        const ended = waitForEvent($people, updatingEvent('editRowEnded'));
        await clickExactly(doneButton($people));
        await ended;

        const [, second, third] = initialSalesPeople(1);
        expect(salesPeople(model, 1)).toEqual([{ SalesPersonID: 888, SalesQuota: 310000, Bonus: 4100 }, second, third]);
        expectPeopleToMatch($people, model);
        expect(salesPeople(model, 2)).toEqual(initialSalesPeople(2));
        expectRowsToShow(childGrid($grid, 2, 'SalesPersons'), salesPeopleOf(model, 2)(), ['SalesPersonID', 'SalesQuota', 'Bonus']);
    });

    it('adds a record added in a child grid to the nested observable array, and writes an edit of its row into it', async () => {
        const { model, $people } = await expandedGrid();

        await addRow($people, { SalesPersonID: '281', SalesQuota: '190000', Bonus: '300' });

        expect(salesPersonIds(model, 1)).toEqual([275, 276, 277, 281]);
        const added = salesPeopleOf(model, 1)()[3];
        expect(ko.toJS(added)).toMatchObject({ SalesPersonID: 281, SalesQuota: 190000, Bonus: 300 });
        expect(ko.isObservable(added.SalesQuota)).toBe(true);
        expectPeopleToMatch($people, model);

        await editCell($people, 281, 'SalesQuota', '22222');

        expect(added.SalesQuota()).toBe(22222);
        expectPeopleToMatch($people, model);
        expect(salesPersonIds(model, 2)).toEqual([278, 279]);
    });

    it('removes a record deleted in a child grid from the nested observable array', async () => {
        const { model, $grid, $people } = await expandedGrid();

        await deleteRow($people, 276);

        expect(salesPersonIds(model, 1)).toEqual([275, 277]);
        expectPeopleToMatch($people, model);
        expect(salesPersonIds(model, 2)).toEqual([278, 279]);
        expectRowsToShow(childGrid($grid, 2, 'SalesPersons'), salesPeopleOf(model, 2)(), ['SalesPersonID', 'SalesQuota', 'Bonus']);
    });

    it('writes the values of the row edit dialog of a child grid into the nested record\'s observables', async () => {
        const { model, $grid, $people } = await expandedGrid({ salesPersons: { features: [{ name: 'Updating', editMode: 'dialog' }] } });

        const dialog = await openChildRowEditDialog($grid, $people, 276, 'SalesQuota');
        await clickExactly(dialog.editorInput('SalesQuota'));
        await press('{Control>}a{/Control}1234');
        await acceptChildRowEditDialog($grid, $people);

        const [first, second, third] = initialSalesPeople(1);
        expect(salesPeople(model, 1)).toEqual([first, { ...second, SalesQuota: 1234 }, third]);
        expect(cellText($people, 276, 'SalesQuota')).toBe('1234');
        expectPeopleToMatch($people, model);
    });

    it('writes the values of the row edit dialog into the right observables while a column of the child grid is hidden', async () => {
        const { model, $grid, $people } = await expandedGrid({
            salesPersons: { features: [{ name: 'Hiding' }, { name: 'Updating', editMode: 'dialog' }] },
        });
        // hideColumn is asynchronous: it calls back once the column is hidden.
        await new Promise((resolve) => {
            $people.igGridHiding('hideColumn', 'SalesQuota', resolve);
        });
        expect(boundKeys($people)).toEqual(['SalesPersonID', 'Bonus']);
        const [first, second, third] = initialSalesPeople(1);

        const dialog = await openChildRowEditDialog($grid, $people, 277, 'Bonus');
        await clickExactly(dialog.editorInput('Bonus'));
        await press('{Control>}a{/Control}12345');
        await acceptChildRowEditDialog($grid, $people);

        expect(salesPeople(model, 1)).toEqual([first, second, { ...third, Bonus: 12345 }]);
        expectPeopleToMatch($people, model);

        salesPeopleOf(model, 1)()[0].Bonus(4200);

        expect(cellText($people, 275, 'Bonus')).toBe('4200');
        expectPeopleToMatch($people, model);
    });
});
