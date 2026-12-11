// The child grids of an igHierarchicalGrid bound with Knockout, with the features that change which
// records they render and in what order (igGridSorting, igGridPaging, igGridGroupBy and
// igGridFiltering): a row edited in a sorted, paged, grouped or filtered child grid writes into the
// nested record it shows, not into the record at its position in the view model. And igGridTooltips
// shows a child grid's cell with the value of the record's observable.
import { describe, expect, it } from 'vitest';
import { click, waitForEvent } from '#harness';
import { clickLabel } from '../../grid/groupby/group-by-area.js';
import { childGrid } from '../../grid/hierarchical/hierarchy.js';
import { pager } from '../../grid/paging/pager.js';
import { sortByHeader } from '../../grid/sorting/sorting.js';
import { cellOf as tooltipCellOf, hoverCell, tooltipOf } from '../../grid/tooltips/tooltips.js';
import { editCell } from '../../grid/updating/updating.js';
import { expectRowsToShow } from '../grid/data.js';
import { cellOf, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { bindCustomerSales, customerSalesViewModel, expand, salesPeopleOf, salesPersonOf } from './data.js';

const { ko } = await loadKnockoutGrid(
    ['igHierarchicalGrid', 'igGridUpdating', 'igGridSorting', 'igGridPaging', 'igGridGroupBy', 'igGridFiltering', 'igGridTooltips'],
    { libraries: ['knockout.mapping'] },
);

/** The SalesPersons layout with `feature` and igGridUpdating in row mode. */
const salesPersonsWith = (feature) => ({ salesPersons: { features: [feature, { name: 'Updating', editMode: 'row' }] } });

/** A grid of the customers with customer 1 expanded, and the child grid of its sales people. */
async function expandedGrid(options) {
    const { model, $grid } = await bindCustomerSales(options);
    await expand($grid, $grid, 1);
    return { model, $grid, $people: childGrid($grid, 1, 'SalesPersons') };
}

/** The sales people of customer 1 with these IDs, in this order. */
const people = (model, ...ids) => ids.map((id) => salesPersonOf(model, 1, id));

/**
 * Expects the sales quotas of customer 1's sales people to be the ones they start with, except for
 * `changed` (by SalesPersonID).
 */
function expectQuotas(model, changed) {
    const initial = Object.fromEntries(ko.toJS(salesPeopleOf(customerSalesViewModel(), 1)).map((person) => [person.SalesPersonID, person.SalesQuota]));
    const quotas = Object.fromEntries(salesPeopleOf(model, 1)().map((person) => [person.SalesPersonID(), person.SalesQuota()]));
    expect(quotas).toEqual({ ...initial, ...changed });
}

describe('igHierarchicalGrid bound with Knockout, with features of the child grids', () => {
    it('writes an edit in a sorted child grid into the record of the edited row', async () => {
        const { model, $people } = await expandedGrid(salesPersonsWith({ name: 'Sorting' }));

        await sortByHeader($people, 'SalesQuota');
        expectRowsToShow($people, people(model, 276, 277, 275));

        await editCell($people, 276, 'SalesQuota', '1');

        expectQuotas(model, { 276: 1 });
        expectRowsToShow($people, people(model, 276, 277, 275));
        expectDataSourceToMatch($people, salesPeopleOf(model, 1), { orderBy: 'SalesPersonID' });
    });

    it('writes an edit on a later page of a paged child grid into the record of the edited row', async () => {
        const { model, $people } = await expandedGrid(salesPersonsWith({ name: 'Paging', pageSize: 1 }));

        const paged = waitForEvent($people, 'iggridpagingpageindexchanged');
        await click(pager($people).page(3));
        await paged;
        expectRowsToShow($people, people(model, 277));

        await editCell($people, 277, 'SalesQuota', '123');

        expectQuotas(model, { 277: 123 });
        expectRowsToShow($people, people(model, 277));
        expectDataSourceToMatch($people, salesPeopleOf(model, 1));
    });

    it('writes an edit in a grouped child grid into the record of the edited row', async () => {
        const { model, $grid } = await bindCustomerSales({
            ...salesPersonsWith({ name: 'GroupBy' }),
            features: [{ name: 'GroupBy' }, { name: 'Updating', editMode: 'row' }],
        });
        // Grouping a child layout renders the root grid again, with its rows collapsed.
        $grid.igGridGroupBy('groupByColumn', 'Bonus', 'SalesPersons');
        // A click on the label of the grouped column in the group-by area groups it descending.
        await clickLabel($grid, 'Bonus', 'SalesPersons');
        await expand($grid, $grid, 1);
        const $people = childGrid($grid, 1, 'SalesPersons');
        expect($people.children('tbody').children('tr[data-grouprow]')).toHaveLength(3);
        expectRowsToShow($people, people(model, 275, 277, 276));

        await editCell($people, 277, 'SalesQuota', '21');

        expectQuotas(model, { 277: 21 });
        expectRowsToShow($people, people(model, 275, 277, 276));
        expectDataSourceToMatch($people, salesPeopleOf(model, 1), { orderBy: 'SalesPersonID' });
    });

    it('writes an edit in a filtered child grid into the record of the edited row', async () => {
        const { model, $people } = await expandedGrid(salesPersonsWith({ name: 'Filtering' }));

        $people.igGridFiltering('filter', [{ fieldName: 'SalesQuota', cond: 'lessThan', expr: 280000 }]);
        expectRowsToShow($people, people(model, 276, 277));

        await editCell($people, 277, 'SalesQuota', '233');

        expectQuotas(model, { 277: 233 });
        expectRowsToShow($people, people(model, 276, 277));
        expectDataSourceToMatch($people, salesPeopleOf(model, 1));
    });

    it('shows the value of a nested record\'s observable in the tooltip of its cell in a child grid', async () => {
        const { model, $grid, $people } = await expandedGrid({
            ...salesPersonsWith({ name: 'Tooltips', visibility: 'always', showDelay: 20, hideDelay: 20 }),
            features: [{ name: 'Tooltips', visibility: 'always', showDelay: 20, hideDelay: 20 }, { name: 'Updating', editMode: 'row' }],
        });

        salesPersonOf(model, 1, 276).SalesQuota(123456);

        expect(cellOf($people, 276, 'SalesQuota').text()).toBe('123456');
        const shown = await hoverCell($grid, tooltipCellOf($people, 1, 'SalesQuota'));
        expect(shown.owner.grid.element[0], 'grid of the tooltip').toBe($people[0]);
        expect(shown.tooltip).toBe('123456');
        expect(tooltipOf($grid).tooltip().is(':visible'), 'tooltip visible').toBe(true);
        expect(tooltipOf($grid).content().text()).toBe('123456');
    });
});
