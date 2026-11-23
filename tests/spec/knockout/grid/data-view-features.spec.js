// A grid bound with Knockout, with the features that change which records it renders and in what
// order (igGridFiltering, igGridGroupBy, igGridPaging and igGridSorting): changes in the view model
// reach the rendered rows and the data source while the records are filtered, grouped, paged or
// sorted and after that changes again, and edits in the grid reach the right records.
import { describe, expect, it } from 'vitest';
import { click, waitForEvent } from '#harness';
import { chooseCondition, DROP_DOWN_ANIMATION, typeFilter } from '../../grid/filtering/filter-row.js';
import { pager } from '../../grid/paging/pager.js';
import { sortByHeader } from '../../grid/sorting/sorting.js';
import { cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { bindPeopleGrid, expectRowsToShow, newPerson, shownIds } from './data.js';

await loadKnockoutGrid(['igGridUpdating', 'igGridFiltering', 'igGridGroupBy', 'igGridPaging', 'igGridSorting']);

/** The records of `model.data` with these IDs, in this order. */
const records = (model, ...ids) => ids.map((id) => model.data().find((record) => record.ID() === id));

describe('igGrid bound with Knockout, with features that change the rendered records', () => {
    describe('filtering', () => {
        /** The filter row with "Greater than" as the condition of Age. */
        const filtering = () => ({
            name: 'Filtering',
            filterDropDownAnimationDuration: DROP_DOWN_ANIMATION,
            columnSettings: [{ columnKey: 'Age', condition: 'greaterThan' }],
        });

        /** A grid of the people filtered to those older than 6 (3, 4 and 5) in the filter row. */
        async function filteredGrid() {
            const bound = await bindPeopleGrid({ features: [filtering(), { name: 'Updating' }] });
            await typeFilter(bound.$grid, 'Age', '6');
            expectRowsToShow(bound.$grid, records(bound.model, 3, 4, 5));
            return bound;
        }

        /** Clears the filter of Age with "Clear Filter" in its condition drop-down. */
        async function clearFilter($grid) {
            const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
            await chooseCondition($grid, 'Age', 'Clear Filter');
            await filtered;
        }

        it('shows a change of a record that passes the filter at once, and of one filtered out once the filter is cleared', async () => {
            const { model, $grid } = await filteredGrid();
            const [first, , third] = model.data();

            third.Age(23);

            expect(cellText($grid, 3, 'Age')).toBe('23');
            expectRowsToShow($grid, records(model, 3, 4, 5));
            expectDataSourceToMatch($grid, model.data);

            first.Age(50);
            await clearFilter($grid);

            expect(cellText($grid, 1, 'Age')).toBe('50');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data);
        });

        // Bug 155897: a record removed while it is filtered out came back when the filter was cleared.
        it('does not show a record removed while it was filtered out once the filter is cleared', async () => {
            const { model, $grid } = await filteredGrid();

            model.data.shift();

            expectRowsToShow($grid, records(model, 3, 4, 5));
            expectDataSourceToMatch($grid, model.data);

            await clearFilter($grid);

            expect(shownIds($grid)).toEqual(['2', '3', '4', '5']);
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data);
        });

        it('writes a value set with setCellValue in a filtered grid into the right record\'s observable', async () => {
            const { model, $grid } = await filteredGrid();
            const [, , third, , fifth] = model.data();

            $grid.igGridUpdating('setCellValue', 3, 'Name', 'Changed name');

            expect(third.Name()).toBe('Changed name');
            expectRowsToShow($grid, records(model, 3, 4, 5));
            expectDataSourceToMatch($grid, model.data);

            $grid.igGridUpdating('setCellValue', 5, 'Age', 40);

            expect(fifth.Age()).toBe(40);
            expectRowsToShow($grid, records(model, 3, 4, 5));
            expectDataSourceToMatch($grid, model.data);
        });
    });

    describe('group by', () => {
        /** A grid of the people grouped by Age: each in a group of its own. */
        async function groupedGrid() {
            const bound = await bindPeopleGrid({ features: [{ name: 'GroupBy' }, { name: 'Updating' }] });
            bound.$grid.igGridGroupBy('groupByColumn', 'Age');
            expect(bound.$grid.children('tbody').children('tr[data-grouprow]')).toHaveLength(5);
            return bound;
        }

        it('shows a change of a record\'s observable in a grouped grid and after it is ungrouped', async () => {
            const { model, $grid } = await groupedGrid();
            const [, , third, fourth] = model.data();

            third.Age(23);

            expect(cellText($grid, 3, 'Age')).toBe('23');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            $grid.igGridGroupBy('ungroupAll');
            fourth.Age(55);

            expect(cellText($grid, 4, 'Age')).toBe('55');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });

        it('removes the row of a removed record and adds a bound row for an added one in a grouped grid', async () => {
            const { model, $grid } = await groupedGrid();

            model.data.shift();

            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            const added = newPerson(6);
            model.data.push(added);

            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            added.Age(55);

            expect(cellText($grid, 6, 'Age')).toBe('55');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });

        it('shows a change of the observable a grid is grouped by, also after it is ungrouped', async () => {
            const { model, $grid } = await groupedGrid();
            const fifth = model.data()[4];

            fifth.Age(55);

            expect(cellText($grid, 5, 'Age')).toBe('55');
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            $grid.igGridGroupBy('ungroupAll');
            fifth.Age(30);

            expect(cellText($grid, 5, 'Age')).toBe('30');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });
    });

    describe('paging', () => {
        /** A grid of the people, two per page, on its second page (3 and 4). */
        async function secondPage() {
            const bound = await bindPeopleGrid({ features: [{ name: 'Paging', pageSize: 2 }, { name: 'Updating' }] });
            await goToPage(bound.$grid, 2);
            expectRowsToShow(bound.$grid, records(bound.model, 3, 4));
            return bound;
        }

        /** Goes to a page with its link in the pager and resolves once the grid shows it. */
        async function goToPage($grid, number) {
            const changed = waitForEvent($grid, 'iggridpagingpageindexchanged');
            await click(pager($grid).page(number).find('a'));
            await changed;
        }

        it('shows a change of a record on the current page at once, and of one on another page when it is shown', async () => {
            const { model, $grid } = await secondPage();
            const [first, , third] = model.data();

            third.Age(23);

            expect(cellText($grid, 3, 'Age')).toBe('23');
            expectRowsToShow($grid, records(model, 3, 4));
            expectDataSourceToMatch($grid, model.data);

            first.Age(50);
            await goToPage($grid, 1);

            expect(cellText($grid, 1, 'Age')).toBe('50');
            expectRowsToShow($grid, records(model, 1, 2));
            expectDataSourceToMatch($grid, model.data);

            first.Age(12);

            expect(cellText($grid, 1, 'Age')).toBe('12');
            expectDataSourceToMatch($grid, model.data);
        });

        it('shows a pushed record on the last page, where it stays bound after the page changes', async () => {
            const { model, $grid } = await secondPage();
            const added = newPerson(6);

            model.data.push(added);

            expect($grid.igGridPaging('option', 'currentPageIndex')).toBe(2);
            expectRowsToShow($grid, records(model, 5, 6));
            expectDataSourceToMatch($grid, model.data);

            added.Age(50);

            expect(cellText($grid, 6, 'Age')).toBe('50');
            expectDataSourceToMatch($grid, model.data);

            await goToPage($grid, 1);
            await goToPage($grid, 3);

            expectRowsToShow($grid, records(model, 5, 6));
            model.data()[4].Age(30);

            expect(cellText($grid, 5, 'Age')).toBe('30');
            expectRowsToShow($grid, records(model, 5, 6));
            expectDataSourceToMatch($grid, model.data);
        });

        it('fills the current page from the next one when a record on it is removed, with the rows bound', async () => {
            const { model, $grid } = await secondPage();

            model.data.remove((record) => record.ID() === 3);

            expectRowsToShow($grid, records(model, 4, 5));
            expectDataSourceToMatch($grid, model.data);

            model.data()[2].Age(50);

            expect(cellText($grid, 4, 'Age')).toBe('50');

            model.data()[3].Age(30);

            expect(cellText($grid, 5, 'Age')).toBe('30');
            expectRowsToShow($grid, records(model, 4, 5));
            expectDataSourceToMatch($grid, model.data);
        });
    });

    describe('sorting', () => {
        /** A grid of the people sorted by Age, descending, with a click on its header. */
        async function sortedGrid(sorting = {}) {
            const bound = await bindPeopleGrid({
                features: [{ name: 'Sorting', persist: false, firstSortDirection: 'descending', ...sorting }, { name: 'Updating' }],
            });
            await sortByHeader(bound.$grid, 'Age');
            expectRowsToShow(bound.$grid, records(bound.model, 5, 4, 3, 2, 1));
            return bound;
        }

        it('shows a change of a record\'s observable in a sorted grid and after the sorting is cleared', async () => {
            const { model, $grid } = await sortedGrid({ mode: 'multi' });
            const [first, second] = model.data();

            second.Age(50);

            expect(cellText($grid, 2, 'Age')).toBe('50');
            expectRowsToShow($grid, records(model, 5, 4, 3, 2, 1));
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            // Binding the grid again clears the sorting, which is not persisted.
            $grid.igGrid('dataBind');

            expect(cellText($grid, 2, 'Age')).toBe('50');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            first.Age(30);

            expect(cellText($grid, 1, 'Age')).toBe('30');
            expectRowsToShow($grid, model.data());
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });

        it('adds a bound row at the end for a record pushed to a sorted grid', async () => {
            const { model, $grid } = await sortedGrid();
            const added = newPerson(6);

            model.data.push(added);

            expectRowsToShow($grid, records(model, 5, 4, 3, 2, 1, 6));
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            added.Age(50);

            expect(cellText($grid, 6, 'Age')).toBe('50');
            expectRowsToShow($grid, records(model, 5, 4, 3, 2, 1, 6));
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });

        it('removes the row of a record removed from a sorted grid and keeps the others bound', async () => {
            const { model, $grid } = await sortedGrid();

            model.data.remove((record) => record.ID() === 1);

            expectRowsToShow($grid, records(model, 5, 4, 3, 2));
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });

            model.data()[0].Age(50);

            expect(cellText($grid, 2, 'Age')).toBe('50');
            expectRowsToShow($grid, records(model, 5, 4, 3, 2));
            expectDataSourceToMatch($grid, model.data, { orderBy: 'ID' });
        });
    });
});
