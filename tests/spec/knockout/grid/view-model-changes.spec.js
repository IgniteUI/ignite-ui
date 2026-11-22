// Changes in the view model reach a grid bound with Knockout: records removed from and added to the
// observable array (pop, push, splice, a new array) leave and join the rendered rows and the grid's
// data source, and a change of a record's observable shows in its cell, also for records added after
// the grid was created.
import { describe, expect, it } from 'vitest';
import { cellText, expectDataSourceToMatch, loadKnockoutGrid } from '../knockout.js';
import { bindPeopleGrid, ddMMyyyy, expectRowsToShow, newPerson, person } from './data.js';

await loadKnockoutGrid(['igGridUpdating']);

/** Expects the grid to render the records of `model.data` and its data source to hold them. */
function expectGridToMatch($grid, model) {
    expectRowsToShow($grid, model.data());
    expectDataSourceToMatch($grid, model.data);
}

describe('igGrid bound with Knockout, when the view model changes', () => {
    it('removes the last row for each record popped from the observable array', async () => {
        const { model, $grid } = await bindPeopleGrid();

        model.data.pop();

        expect(model.data()).toHaveLength(4);
        expectGridToMatch($grid, model);

        model.data.pop();

        expect(model.data()).toHaveLength(3);
        expectGridToMatch($grid, model);
    });

    it('adds a row at the end for each record pushed to the observable array', async () => {
        const { model, $grid } = await bindPeopleGrid();

        model.data.push(newPerson(6));

        expect(model.data()).toHaveLength(6);
        expectGridToMatch($grid, model);

        model.data.push(newPerson(7, 10));

        expect(model.data()).toHaveLength(7);
        expectGridToMatch($grid, model);
    });

    it('removes the rows of the records spliced out of the observable array', async () => {
        const { model, $grid } = await bindPeopleGrid();

        model.data.splice(0, 2);

        expect(model.data().map((record) => record.ID())).toEqual([3, 4, 5]);
        expectGridToMatch($grid, model);

        model.data.splice(2, 1);

        expect(model.data().map((record) => record.ID())).toEqual([3, 4]);
        expectGridToMatch($grid, model);
    });

    it('shows the records of a new array the observable array is set to', async () => {
        const { model, $grid } = await bindPeopleGrid();
        const [, second] = model.data();

        model.data([second, newPerson(6), newPerson(7, 10)]);

        expectGridToMatch($grid, model);
        model.data()[1].Age(20);
        expect(cellText($grid, 6, 'Age')).toBe('20');
        expectGridToMatch($grid, model);
    });

    it('shows a new value of a record\'s observable in its cell, also for a record added later', async () => {
        const { model, $grid } = await bindPeopleGrid();
        const [first, second] = model.data();

        first.Age(23);

        expect(cellText($grid, 1, 'Age')).toBe('23');
        expectGridToMatch($grid, model);

        second.BirthDate(new Date(1986, 2, 26));

        expect(cellText($grid, 2, 'BirthDate')).toBe(ddMMyyyy(second.BirthDate()));
        expectGridToMatch($grid, model);

        const added = person(10, 'Ten description', 16, 'Title 11', new Date(1995, 7, 10));
        model.data.push(added);
        added.Age(20);

        expect(cellText($grid, 10, 'Age')).toBe('20');
        expectGridToMatch($grid, model);

        added.BirthDate(new Date(1990, 10, 13));

        expect(cellText($grid, 10, 'BirthDate')).toBe(ddMMyyyy(added.BirthDate()));
        expectGridToMatch($grid, model);
    });
});
