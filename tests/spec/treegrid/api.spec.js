// The igTreeGrid API: creating one (on a <table> or a <div>), dataBind, destroy, setting the
// columns, and renderNewChild.
import { describe, expect, it } from 'vitest';
import { loadIgnite, waitForEvent } from '#harness';
import { employeeColumns, employeeIdsInTreeOrder, employeeLevel, employees } from './data.js';
import {
    ariaOwnsOf, callRowMethod, dataCells, employeesTreeGrid, expander, expansionColumnCell, expectCollapsed, expectExpanded, levelOf,
    renderedIds, row, rows, shownIds, tableOf, treeGridOf,
} from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGrid'] });

/** The texts of the column headers, without the header of the expander column. */
function headerTexts($grid) {
    return $grid.igTreeGrid('container').find('thead tr[data-header-row] th:not([data-skip])').map((_, th) => th.textContent).get();
}

/** The header id each cell of a row names in `aria-describedby`, without the cell of the expander column. */
function describedBy($row) {
    return dataCells($row).map((_, td) => td.getAttribute('aria-describedby')).get();
}

describe('igTreeGrid creation', () => {
    it('renders a row for every record of flat data, in the order of the hierarchy and at its level', async () => {
        const $grid = await employeesTreeGrid();

        expect(treeGridOf($grid)).toBeInstanceOf($.ui.igTreeGrid);
        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        expect(rows($grid).map((_, tr) => levelOf($(tr))).get()).toEqual(employeeIdsInTreeOrder().map(employeeLevel));
        expect(shownIds($grid), 'every row expanded').toEqual(employeeIdsInTreeOrder());
    });

    // The old page re-created the grid on a <div> in its place, so later tests had to restore the <table>.
    it('renders into a table of its own when created on a <div>, which dataBind and toggleRow work on', async () => {
        const $div = await employeesTreeGrid({}, { tag: 'div' });
        const id = $div.attr('id');

        expect(treeGridOf($div)).toBeInstanceOf($.ui.igTreeGrid);
        expect(tableOf($div).attr('id')).toBe(`${id}_table`);
        expect($.contains($div[0], tableOf($div)[0])).toBe(true);

        $div.igTreeGrid('dataBind');

        expect(treeGridOf($div)).toBeInstanceOf($.ui.igTreeGrid);
        expect(renderedIds($div)).toEqual(employeeIdsInTreeOrder());

        const { expanded } = await callRowMethod($div, 'toggleRow', 0);

        expect(expanded).toBe(false);
        expectCollapsed(row($div, 0));
        expect(shownIds($div)).toEqual([0, 1, 2, 11, 12, 13, 3, 14, 15, 16, 17, 18, 19, 20, 21]);
        expect(ariaOwnsOf(row($div, 0))).toEqual([`${id}_table_4`, `${id}_table_5`, `${id}_table_6`, `${id}_table_7`]);
    });
});

describe('igTreeGrid dataBind and destroy', () => {
    it('renders the rows again from the same records on dataBind', async () => {
        const data = employees();
        const $grid = await employeesTreeGrid({ dataSource: data });
        const instance = treeGridOf($grid);
        const before = rows($grid).first()[0];

        $grid.igTreeGrid('dataBind');

        expect(treeGridOf($grid), 'same instance').toBe(instance);
        expect($grid.igTreeGrid('option', 'dataSource')).toBe(data);
        expect(before.isConnected, 'old row removed').toBe(false);
        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        expectExpanded(row($grid, 0));
    });

    it('removes its instance, its data and its event handlers from the element on destroy', async () => {
        const $grid = await employeesTreeGrid();
        const id = $grid.attr('id');

        $grid.igTreeGrid('destroy');

        expect($grid.data('igTreeGrid')).toBeUndefined();
        expect($grid.data()).toEqual({});
        expect(Object.keys($._data($grid[0], 'events') ?? {})).toEqual([]);
        expect($(`#${id}_container`)).toHaveLength(0);
    });
});

describe('igTreeGrid columns option', () => {
    it('renders the columns set with option("columns"), each cell under its header', async () => {
        const $grid = await employeesTreeGrid();
        const id = $grid.attr('id');
        const rendered = waitForEvent($grid, 'igtreegridrendered');

        $grid.igTreeGrid('option', 'columns', employeeColumns().slice(0, 3));
        await rendered;

        expect(headerTexts($grid)).toEqual(['Employee ID', 'First Name', 'Last Name']);
        expect(describedBy(row($grid, 0))).toEqual([`${id}_employeeID`, `${id}_firstName`, `${id}_lastName`]);
        expect(dataCells(row($grid, 0)).map((_, td) => td.textContent).get()).toEqual(['0', 'Andrew', 'Fuller']);
        expectExpanded(row($grid, 0));
    });

    it('keeps one expander column when the columns are set with renderExpansionIndicatorColumn', async () => {
        const $grid = await employeesTreeGrid({ renderExpansionIndicatorColumn: true });
        const id = $grid.attr('id');
        const rendered = waitForEvent($grid, 'igtreegridrendered');

        $grid.igTreeGrid('option', 'columns', employeeColumns().slice(0, 3));
        await rendered;

        expect($grid.igTreeGrid('container').find('thead tr[data-header-row] th[data-skip]')).toHaveLength(1);
        expect(headerTexts($grid)).toEqual(['Employee ID', 'First Name', 'Last Name']);
        expect(row($grid, 0).children('td[data-skip]')).toHaveLength(1);
        expect(describedBy(row($grid, 0))).toEqual([`${id}_employeeID`, `${id}_firstName`, `${id}_lastName`]);
        expect(expander(expansionColumnCell(row($grid, 0))), 'expander in the expander column').toHaveLength(1);
        expectExpanded(row($grid, 0));
    });
});

describe('igTreeGrid renderNewChild', () => {
    it('renders a row for a new child record after the rows under its parent, one level deeper', async () => {
        const $grid = await employeesTreeGrid();

        $grid.igTreeGrid('renderNewChild', { employeeID: 1000, firstName: 'Test', lastName: 'Child' }, 0);

        expect(renderedIds($grid)).toEqual([0, 4, 8, 9, 10, 5, 6, 7, 1000, 1, 2, 11, 12, 13, 3, 14, 15, 16, 17, 18, 19, 20, 21]);
        expect(levelOf(row($grid, 1000))).toBe(1);
        expect(dataCells(row($grid, 1000)).slice(0, 3).map((_, td) => td.textContent).get()).toEqual(['1000', 'Test', 'Child']);
    });

    it('throws for a parent that is not in the data, such as a row only rendered with renderNewChild', async () => {
        const $grid = await employeesTreeGrid();
        $grid.igTreeGrid('renderNewChild', { employeeID: 1000, firstName: 'Test', lastName: 'Child' }, 0);

        expect(() => $grid.igTreeGrid('renderNewChild', { employeeID: 1001, firstName: 'Test', lastName: 'Grandchild' }, 1000))
            .toThrow($.ig.locale.en.Grid.recordNotFound.replace('{id}', '1000'));
        expect(row($grid, 1001)).toHaveLength(0);
    });
});
