// Edits in a grid bound with Knockout reach the view model: a row edited, added or deleted by the
// user and the igGridUpdating methods (addRow, deleteRow, updateRow, setCellValue) change the
// records' observables and the observable array, and the rows stay bound to the records afterwards.
import { describe, expect, it } from 'vitest';
import { clickExactly, waitForEvent } from '#harness';
import { addRow, deleteRow, doneButton, replaceText, startEdit, updatingEvent } from '../../grid/updating/updating.js';
import { bindGrid, cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { bindPeopleGrid, expectRowsToShow } from './data.js';

const { ko } = await loadKnockoutGrid(['igGridUpdating']);

/** Expects the grid to render the records of `model.data` and its data source to hold them. */
function expectGridToMatch($grid, model) {
    expectRowsToShow($grid, model.data());
    expectDataSourceToMatch($grid, model.data);
}

/** The IDs of the records of `model.data`. */
const ids = (model) => model.data().map((record) => record.ID());

/** Whether every property of a record is an observable. */
const allObservable = (record) => Object.values(record).every((value) => ko.isObservable(value));

describe('igGrid bound with Knockout, when the grid edits the data', () => {
    describe('through the user interface', () => {
        it('writes the values of an edited row into the record\'s observables', async () => {
            const { model, $grid } = await bindPeopleGrid();
            const second = model.data()[1];

            await startEdit($grid, 2, 'Name');
            await replaceText($grid, 'Name', 'Edited name');
            await replaceText($grid, 'Age', '42');
            const ended = waitForEvent($grid, updatingEvent('editRowEnded'));
            await clickExactly(doneButton($grid));
            await ended;

            expect(second.Name()).toBe('Edited name');
            expect(second.Age()).toBe(42);
            expect(allObservable(second)).toBe(true);
            expectGridToMatch($grid, model);
        });

        it('adds a record added with the add-new row to the observable array, with observable properties bound to its cells', async () => {
            const { model, $grid } = await bindPeopleGrid();

            await addRow($grid, { ID: '6', Name: 'Six description', Age: '33', Title: 'Title 6' });

            expect(ids(model)).toEqual([1, 2, 3, 4, 5, 6]);
            const added = model.data()[5];
            expect(allObservable(added)).toBe(true);
            expect(ko.toJS(added)).toMatchObject({ ID: 6, Name: 'Six description', Age: 33, Title: 'Title 6' });
            expectDataSourceToMatch($grid, model.data);

            added.Age(20);

            expect(cellText($grid, 6, 'Age')).toBe('20');
            expectDataSourceToMatch($grid, model.data);
        });

        it('removes a record deleted with the delete button from the observable array', async () => {
            const { model, $grid } = await bindPeopleGrid();

            await deleteRow($grid, 2);

            expect(ids(model)).toEqual([1, 3, 4, 5]);
            expectGridToMatch($grid, model);
        });
    });

    describe('through igGridUpdating\'s methods', () => {
        it('adds a record added with addRow to the observable array, with observable properties bound to its cells', async () => {
            const { model, $grid } = await bindPeopleGrid();

            $grid.igGridUpdating('addRow', { ID: 6, Name: 'Six description', Age: 33, Title: 'Title 11', BirthDate: new Date(1985, 1, 8) });

            expect(ids(model)).toEqual([1, 2, 3, 4, 5, 6]);
            const added = model.data()[5];
            expect(allObservable(added)).toBe(true);
            expect(added.Name()).toBe('Six description');
            expectGridToMatch($grid, model);

            added.Age(20);

            expect(cellText($grid, 6, 'Age')).toBe('20');
            expectGridToMatch($grid, model);
        });

        it('removes a record deleted with deleteRow from the observable array and keeps the other rows bound', async () => {
            const { model, $grid } = await bindPeopleGrid();

            $grid.igGridUpdating('deleteRow', 2);

            expect(ids(model)).toEqual([1, 3, 4, 5]);
            expectGridToMatch($grid, model);

            model.data()[3].Age(23);

            expect(cellText($grid, 5, 'Age')).toBe('23');
            expectGridToMatch($grid, model);
        });

        it('writes the values of updateRow into the record\'s observables and keeps the rows bound', async () => {
            const { model, $grid } = await bindPeopleGrid();
            const [, second, third] = model.data();

            $grid.igGridUpdating('updateRow', 3, {
                ID: 3, Name: 'Three description', Age: 150, Title: 'Title 112', BirthDate: new Date(1985, 1, 8),
            });

            expect(ids(model)).toEqual([1, 2, 3, 4, 5]);
            expect(ko.toJS(third)).toMatchObject({ Age: 150, Title: 'Title 112', BirthDate: new Date(1985, 1, 8) });
            expect(allObservable(third)).toBe(true);
            expectGridToMatch($grid, model);

            second.Age(55);

            expect(cellText($grid, 2, 'Age')).toBe('55');
            expectGridToMatch($grid, model);
        });

        it('writes the value of setCellValue into the record\'s observable', async () => {
            const { model, $grid } = await bindPeopleGrid();
            const [, , third, , fifth] = model.data();

            $grid.igGridUpdating('setCellValue', 3, 'Name', 'Changed name');

            expect(third.Name()).toBe('Changed name');
            expect(cellText($grid, 3, 'Name')).toBe('Changed name');
            expectGridToMatch($grid, model);

            $grid.igGridUpdating('setCellValue', 5, 'Age', 40);

            expect(fifth.Age()).toBe(40);
            expect(cellText($grid, 5, 'Age')).toBe('40');
            expectGridToMatch($grid, model);
        });

        // Bug 224245: records with a read-only computed observable.
        it('updates a record whose properties include a read-only computed observable', async () => {
            const record = (id, name, birthYear) => {
                const birthDate = ko.observable(new Date(birthYear, 0, 1));
                return {
                    id: ko.observable(id),
                    name: ko.observable(name),
                    age: ko.computed(() => 2020 - birthDate().getFullYear()),
                    title: ko.observable(`Title ${id}`),
                    birthDate,
                };
            };
            const model = { data: ko.observableArray([record(1, 'One', 1983), record(2, 'Two', 1986), record(3, 'Three', 1987)]) };
            const $grid = await bindGrid(model, {
                primaryKey: 'id',
                autoCommit: true,
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'id', key: 'id', dataType: 'number' },
                    { headerText: 'name', key: 'name', dataType: 'string' },
                    { headerText: 'age', key: 'age', dataType: 'number' },
                    { headerText: 'title', key: 'title', dataType: 'string' },
                    { headerText: 'birthDate', key: 'birthDate', dataType: 'date' },
                ],
                features: [{ name: 'Updating' }],
                dataSource: model.data,
            });
            expect(cellText($grid, 1, 'age')).toBe('37');

            expect(() => $grid.igGridUpdating('updateRow', 1, { id: 100, name: 'CustomName', age: 222, title: 'Title' })).not.toThrow();

            const [first] = model.data();
            expect(first.id()).toBe(100);
            expect(first.name()).toBe('CustomName');
            expect(cellText($grid, 100, 'name')).toBe('CustomName');
            expect(cellText($grid, 100, 'age')).toBe('222');
        });
    });
});
