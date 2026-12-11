// The view model of the igGrid Knockout specs (the old page's people), the grid binding they start
// from, and the texts the grid shows for a person. Every function returns new objects: the grid and
// its Knockout data source write into the records and the column definitions.
import { expect } from 'vitest';
import { bindGrid, boundKeys, shownRecords } from '../knockout.js';

const ko = () => window.ko;

/** A line of a person (the `Lines` of the old page's records): a constructor with observables. */
function Line(ID, Test) {
    this.ID = ko().observable(ID);
    this.Test = ko().observable(Test);
}

/** A person whose properties are all observables, the way a view model holds its records. */
export function person(ID, Name, Age, Title, BirthDate, lines = []) {
    return {
        ID: ko().observable(ID),
        Name: ko().observable(Name),
        Age: ko().observable(Age),
        Title: ko().observable(Title),
        BirthDate: ko().observable(BirthDate),
        Lines: ko().observableArray(lines),
    };
}

/** A person to add to the view model: no lines. */
export function newPerson(ID, Age = 33) {
    return person(ID, `Person ${ID}`, Age, `Title ${ID}`, new Date(1985, 1, 8));
}

/**
 * The old page's view model: five people with observable properties in `data`, each with two lines,
 * and the person selected in a grid (`selectedItem`, the first one to start with) with the
 * `rowSelectionChanged` handler that selects it.
 */
export function peopleViewModel() {
    const lines = (title) => [new Line(1, title), new Line(2, title)];
    const model = {
        data: ko().observableArray([
            person(1, 'One description', 5, 'Title 1', new Date(1983, 6, 24), lines('Title 1')),
            person(2, 'Two description', 6, 'Title 2', new Date(1986, 2, 25), lines('Title 2')),
            person(3, 'Three description', 7, 'Title 3', new Date(1987, 1, 2), lines('Title 3')),
            person(4, 'Four description', 8, 'Title 4', new Date(1984, 9, 28), lines('Title 4')),
            person(5, 'Five description', 9, 'Title 5', new Date(1990, 1, 8), lines('Title 5')),
        ]),
    };
    model.selectedItem = ko().observable(model.data()[0]);
    model.selectItem = (event, ui) => {
        model.selectedItem(ko().utils.arrayFirst(model.data(), (item) => item.ID() === ui.row.id));
    };
    return model;
}

/** The columns of the people: Lines is hidden. */
export function peopleColumns() {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number' },
        { headerText: 'Name', key: 'Name', dataType: 'string' },
        { headerText: 'Age', key: 'Age', dataType: 'number' },
        { headerText: 'Title', key: 'Title', dataType: 'string' },
        { headerText: 'BirthDate', key: 'BirthDate', dataType: 'date', format: 'dd/MM/yyyy' },
        { headerText: 'Lines', key: 'Lines', dataType: 'object', hidden: true },
    ];
}

/** The old page's grid options, bound to `model.data`: igGridUpdating with autoCommit, and `options`. */
export function peopleBinding(model, options) {
    return {
        width: '500px',
        primaryKey: 'ID',
        autoCommit: true,
        autoGenerateColumns: false,
        columns: peopleColumns(),
        features: [{ name: 'Updating' }],
        dataSource: model.data,
        ...options,
    };
}

/** A new `peopleViewModel` and a grid bound to its people with `peopleBinding(model, options)`. */
export async function bindPeopleGrid(options) {
    const model = peopleViewModel();
    const $grid = await bindGrid(model, peopleBinding(model, options));
    return { model, $grid };
}

/** A date as `dd/MM/yyyy`, the format of the BirthDate column. */
export function ddMMyyyy(date) {
    const pad = (number) => String(number).padStart(2, '0');
    return `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
}

/** The text the grid shows for the property `key` of a record (a date in `dd/MM/yyyy`). */
export function textOf(record, key) {
    const value = ko().unwrap(record[key]);
    return value instanceof Date ? ddMMyyyy(value) : String(value);
}

/** The texts a record's cells in the columns `keys` should show, by column key. */
export function recordTexts(record, keys) {
    return Object.fromEntries(keys.map((key) => [key, textOf(record, key)]));
}

/**
 * Expects the grid to render the view model's `records`, in this order, with a cell for each column
 * in `keys` (by default the bound columns it shows) that shows the record's value, and no other cells.
 */
export function expectRowsToShow($grid, records, keys = boundKeys($grid)) {
    expect(shownRecords($grid)).toEqual(records.map((record) => recordTexts(record, keys)));
}

/** The IDs the grid shows, in order. */
export function shownIds($grid) {
    return shownRecords($grid).map((texts) => texts.ID);
}
