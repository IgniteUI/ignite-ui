// igTreeGrid column templates with headerCssClass and columnCssClass: the header of a templated column
// gets headerCssClass. Its cells get columnCssClass when the template renders the content of the cell,
// but not when it renders the whole `<td>`, whose classes the template sets. Both hold for the first
// column, whose cells also hold the expanders.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeeColumns, employeeIdsInTreeOrder, employees } from './data.js';
import { cell, employeesTreeGrid, row, rows, tableOf } from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGrid'] });

/** The templated columns: the first one, whose cells hold the expanders, and Last Name. */
const TEMPLATED = ['employeeID', 'lastName'];

/** The employee columns, with `template(key)`, headerCssClass and columnCssClass on Employee ID and Last Name. */
function templatedColumns(template) {
    return employeeColumns().map((column) => (TEMPLATED.includes(column.key)
        ? { ...column, template: template(column.key), headerCssClass: 'blue-text', columnCssClass: 'red-background' }
        : column));
}

/** The value of employee `id` in column `key`. */
const valueOf = (id, key) => String(employees().find(({ employeeID }) => employeeID === id)[key]);

/**
 * What the cells of column `key` show, row by row: whether they have the columnCssClass, where the
 * template's class `other-class` is (on the `<td>`, on a `<span>` in it, or nowhere) and their text.
 */
function templatedCells($grid, key) {
    return rows($grid).get().map((tr) => {
        const $td = cell($grid, $(tr), key);
        const other = $td.hasClass('other-class') ? 'td' : $td.children('span.other-class').length ? 'span' : null;
        return { columnCssClass: $td.hasClass('red-background'), other, text: $td.text() };
    });
}

describe('igTreeGrid column templates with headerCssClass and columnCssClass', () => {
    it.each([
        ['a template of the whole <td>', (key) => `<td class='other-class'>\${${key}}</td>`, false, 'td'],
        ['a template of the content of the cell', (key) => `<span class='other-class'>\${${key}}</span>`, true, 'span'],
        ['a template of a <td> without a class', (key) => `<td><span class='other-class'>\${${key}}</span></td>`, false, 'span'],
    ])('applies headerCssClass, and columnCssClass only where the template does not render the <td>, with %s', async (_, template, columnCssClass, other) => {
        const $grid = await employeesTreeGrid({ columns: templatedColumns(template) });
        const $headers = $grid.igTreeGrid('container').find('thead th[id]');

        expect($headers.get().map((th) => [th.id.slice($grid.attr('id').length + 1), $(th).hasClass('blue-text')]))
            .toEqual([['employeeID', true], ['firstName', false], ['lastName', true], ['reportsTo', false]]);
        for (const key of TEMPLATED) {
            expect(templatedCells($grid, key), key).toEqual(employeeIdsInTreeOrder().map((id) => ({ columnCssClass, other, text: valueOf(id, key) })));
        }
        expect(tableOf($grid).find('td.red-background').length, 'cells with columnCssClass').toBe(columnCssClass ? 2 * employees().length : 0);
        expect(row($grid, 0).find('span[data-expand-button]'), 'expander of the first row').toHaveLength(1);
    });
});
