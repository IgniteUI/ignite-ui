// A grid bound with Knockout, with columns and layouts that change which cell shows which property:
// row selectors, moved, hidden and fixed columns, unbound columns, a multi-row layout and the
// vertical rendering of igGridResponsive. A change in the view model reaches the cell of its own
// column, also after the columns change, and the other cells keep their values.
import { describe, expect, it } from 'vitest';
import { dataRows } from '#harness';
import { fixColumn } from '../../grid/columnfixing/fixed-layout.js';
import { moveColumn } from '../../grid/columnmoving/moving.js';
import { hideWithIcon, openIndicatorDropDown, showFromDropDown } from '../../grid/hiding/hiding.js';
import { boundKeys, cellOf, cellText, expectDataSourceToMatch, loadKnockoutGrid, shownRecords } from '../knockout.js';
import { bindPeopleGrid, ddMMyyyy, expectRowsToShow, newPerson, peopleColumns, person, recordTexts, textOf } from './data.js';

await loadKnockoutGrid([
    'igGridUpdating', 'igGridRowSelectors', 'igGridSelection', 'igGridColumnMoving', 'igGridHiding', 'igGridColumnFixing', 'igGridResponsive',
]);

/** Expects the grid to render the records of `model.data` and its data source to hold them. */
function expectGridToMatch($grid, model) {
    expectRowsToShow($grid, model.data());
    expectDataSourceToMatch($grid, model.data);
}

describe('igGrid bound with Knockout, with columns and layouts', () => {
    it('updates the cells next to the row selectors', async () => {
        const { model, $grid } = await bindPeopleGrid({ features: [{ name: 'RowSelectors' }, { name: 'Selection' }, { name: 'Updating' }] });
        const [first, second] = model.data();
        const rowSelectorTexts = () => dataRows($grid).children('th').map((_, th) => th.textContent).get();

        first.Age(23);
        second.BirthDate(new Date(1986, 2, 26));

        expect(cellText($grid, 1, 'Age')).toBe('23');
        expect(cellText($grid, 2, 'BirthDate')).toBe(ddMMyyyy(second.BirthDate()));
        expect(rowSelectorTexts()).toEqual(['1', '2', '3', '4', '5']);
        expectGridToMatch($grid, model);

        const added = person(10, 'Ten description', 16, 'Title 11', new Date(1995, 7, 10));
        model.data.push(added);
        added.Age(20);
        added.BirthDate(new Date(1990, 10, 13));

        expect(cellText($grid, 10, 'Age')).toBe('20');
        expect(cellText($grid, 10, 'BirthDate')).toBe(ddMMyyyy(added.BirthDate()));
        expect(rowSelectorTexts()).toEqual(['1', '2', '3', '4', '5', '6']);
        expectGridToMatch($grid, model);
    });

    it('updates the cell of a column after it is moved, in the DOM and by rendering the grid again', async () => {
        const { model, $grid } = await bindPeopleGrid({ features: [{ name: 'ColumnMoving' }, { name: 'Updating' }] });
        const fifth = model.data()[4];
        const order = () => $grid.igGrid('option', 'columns').filter((column) => !column.hidden).map(({ key }) => key);
        // The columns of the cells of a record's row, in the order they are in the row.
        const rowOrder = (id) => $grid.igGrid('rowById', id).children('td[aria-describedby]')
            .map((_, td) => td.getAttribute('aria-describedby').slice($grid.attr('id').length + 1)).get();

        await moveColumn($grid, 'Age', 'BirthDate', true, true);
        fifth.Age(55);

        expect(order()).toEqual(['ID', 'Name', 'Title', 'BirthDate', 'Age']);
        expect(rowOrder(5)).toEqual(order());
        expect(cellText($grid, 5, 'Age')).toBe('55');
        expectGridToMatch($grid, model);

        await moveColumn($grid, 'Age', 'BirthDate', false, true);
        fifth.Age(30);

        expect(order()).toEqual(['ID', 'Name', 'Title', 'Age', 'BirthDate']);
        expect(rowOrder(5)).toEqual(order());
        expect(cellText($grid, 5, 'Age')).toBe('30');
        expectGridToMatch($grid, model);

        await moveColumn($grid, 'Age', 'Title', false, false);
        fifth.Age(10);

        expect(order()).toEqual(['ID', 'Name', 'Age', 'Title', 'BirthDate']);
        expect(rowOrder(5)).toEqual(order());
        expect(cellText($grid, 5, 'Age')).toBe('10');
        expectGridToMatch($grid, model);
    });

    describe('hiding', () => {
        const hidingGrid = () => bindPeopleGrid({ features: [{ name: 'Hiding' }, { name: 'Updating' }] });

        /** Shows Name again from the drop-down of the hidden-column indicator next to it. */
        async function showName($grid) {
            await openIndicatorDropDown($grid, 'Age', 'left');
            await showFromDropDown($grid, 'Name');
        }

        it('updates the cells of the rows after a column is hidden, and the cells of a column shown again', async () => {
            const { model, $grid } = await hidingGrid();
            const fifth = model.data()[4];

            await hideWithIcon($grid, 'Name');
            fifth.Age(55);

            expect(cellOf($grid, 5, 'Name')).toHaveLength(0);
            expect(cellText($grid, 5, 'Age')).toBe('55');
            expectGridToMatch($grid, model);

            await showName($grid);
            fifth.Name('Modified Name');

            expect(cellText($grid, 5, 'Name')).toBe('Modified Name');
            expectGridToMatch($grid, model);
        });

        it('updates the cells of a record added before a column is hidden and shown again', async () => {
            const { model, $grid } = await hidingGrid();
            const added = newPerson(6);
            model.data.push(added);

            await hideWithIcon($grid, 'Name');
            added.Age(55);

            expect(cellText($grid, 6, 'Age')).toBe('55');
            expectGridToMatch($grid, model);

            await showName($grid);
            added.Name('Modified Name');

            expect(cellText($grid, 6, 'Name')).toBe('Modified Name');
            expectGridToMatch($grid, model);
        });

        it('shows the value an observable got while its column was hidden once the column is shown', async () => {
            const { model, $grid } = await hidingGrid();
            const fifth = model.data()[4];

            await hideWithIcon($grid, 'Name');
            fifth.Name('Modified Name');
            await showName($grid);

            expect(cellText($grid, 5, 'Name')).toBe('Modified Name');
            expectGridToMatch($grid, model);
        });
    });

    describe('column fixing', () => {
        /** Expects Name's cells in the fixed part of the grid, the other columns' cells in the unfixed part. */
        function expectNameFixed($grid) {
            const $cells = $grid.igGrid('fixedBodyContainer').find('tbody > tr[data-id] > td[aria-describedby]');
            expect($cells.map((_, td) => td.getAttribute('aria-describedby')).get()).toEqual(Array(5).fill(`${$grid.attr('id')}_Name`));
        }

        it('updates the cells of a column fixed from the start and of the unfixed columns', async () => {
            const { model, $grid } = await bindPeopleGrid({
                defaultColumnWidth: '150px',
                features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'Name', isFixed: true }] }, { name: 'Updating' }],
            });
            const [first, second] = model.data();

            first.Name('Changed');
            second.Age(99);

            expectNameFixed($grid);
            expect(cellText($grid, 1, 'Name')).toBe('Changed');
            expect(cellText($grid, 2, 'Age')).toBe('99');
            expectGridToMatch($grid, model);
        });

        it('updates the cells of a column fixed by the user and of the unfixed columns', async () => {
            const { model, $grid } = await bindPeopleGrid({
                defaultColumnWidth: '150px',
                features: [{ name: 'ColumnFixing' }, { name: 'Updating' }],
            });
            const [first, second] = model.data();

            await fixColumn($grid, 'Name');
            first.Name('Changed');
            second.Age(99);

            expectNameFixed($grid);
            expect(cellText($grid, 1, 'Name')).toBe('Changed');
            expect(cellText($grid, 2, 'Age')).toBe('99');
            expectGridToMatch($grid, model);
        });
    });

    // Bug 173168: cell binding with an unbound column.
    it('updates the bound cells of a grid with an unbound column and leaves the unbound cells alone', async () => {
        const columns = [
            { headerText: 'Unbound', key: 'Unbound', unbound: true, dataType: 'string', unboundValues: ['a', 'b'] },
            ...peopleColumns().filter(({ key }) => key !== 'Lines'),
        ];
        const { model, $grid } = await bindPeopleGrid({ columns });
        // The unbound column shows its values in the first two rows; the other columns, the records.
        const expected = () => model.data().map((record, index) => ({
            Unbound: ['a', 'b'][index] ?? '',
            ...recordTexts(record, boundKeys($grid)),
        }));
        expect(shownRecords($grid)).toEqual(expected());

        model.data()[1].Age(23);

        expect(cellText($grid, 2, 'Age')).toBe('23');
        expect(shownRecords($grid)).toEqual(expected());
    });

    // Bug 267599: multi-row layouts.
    it('updates a record in a multi-row layout with updateRow and shows later changes of its observables', async () => {
        const { model, $grid } = await bindPeopleGrid({
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', rowIndex: 0, columnIndex: 0, colSpan: 2 },
                { headerText: 'Name', key: 'Name', dataType: 'string', rowIndex: 1, columnIndex: 0 },
                { headerText: 'Age', key: 'Age', dataType: 'number', rowIndex: 1, columnIndex: 1 },
                { headerText: 'Title', key: 'Title', dataType: 'string', rowIndex: 2, columnIndex: 0, colSpan: 2 },
            ],
        });
        const [first] = model.data();
        expect($grid.igGrid('container').find("tbody > tr[data-id='1']")).toHaveLength(3);
        expectRowsToShow($grid, model.data());

        expect(() => $grid.igGridUpdating('updateRow', 1, { ID: 100, Name: 'CustomName', Age: 222, Title: 'Title' })).not.toThrow();

        expect(first.ID()).toBe(100);
        expect(first.Name()).toBe('CustomName');
        expect($grid.igGrid('container').find("tbody > tr[data-id='100']")).toHaveLength(3);
        expect(cellText($grid, 100, 'Name')).toBe('CustomName');
        expect(cellText($grid, 100, 'Age')).toBe('222');
        expectRowsToShow($grid, model.data());

        first.Age(23);

        expect(cellText($grid, 100, 'Age')).toBe('23');
        expectRowsToShow($grid, model.data());
    });

    it('updates the values of the vertical rendering of igGridResponsive and adds the rows of a pushed record', async () => {
        const { model, $grid } = await bindPeopleGrid({
            width: '100%',
            features: [
                {
                    name: 'Responsive',
                    enableVerticalRendering: true,
                    windowWidthToRenderVertically: '20000px',
                    propertiesColumnWidth: '50%',
                    valuesColumnWidth: '50%',
                },
                { name: 'Updating' },
            ],
        });
        const keys = ['ID', 'Name', 'Age', 'Title', 'BirthDate'];
        // A row per record and column: the column's header text, then the record's value.
        const verticalRows = () => dataRows($grid).map((_, tr) => [[...tr.children].map((td) => td.textContent.trim())]).get();
        const expected = () => model.data().flatMap((record) => keys.map((key) => [key, textOf(record, key)]));
        expect($grid.hasClass('ui-iggrid-responsive-vertical')).toBe(true);
        expect(verticalRows()).toEqual(expected());

        model.data()[1].Age(23);

        expect(cellText($grid, 2, 'Age')).toBe('23');
        expect(verticalRows()).toEqual(expected());

        model.data.push(newPerson(6));

        expect(verticalRows()).toHaveLength(30);
        expect(verticalRows()).toEqual(expected());
    });
});
