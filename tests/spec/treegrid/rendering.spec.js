// What igTreeGrid renders: the indentation of the levels, the expanders (in the first data cell or
// in a column of their own), column templates and mappers, custom rendering functions for the first
// data cell and the expander cell, and the grid's size, header and scrolling.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employeeColumns, employeeIdsInTreeOrder, employeeLevel, TASK_IDS_IN_TREE_ORDER } from './data.js';
import {
    cell, clickExpander, createTreeGrid, dataCells, employeesTreeGrid, expander, expanderContainer, expansionColumnCell, expectCollapsed,
    levelOf, renderedIds, row, rows, shownIds, tasksTreeGrid,
} from './treegrid.js';

const $ = await loadIgnite({ modules: ['igTreeGrid'] });

/** The employees with child records, in the order of the rows. */
const PARENTS = [0, 4, 2, 3, 15, 18, 20];

/** The employees without child records, in the order of the rows. */
const LEAVES = employeeIdsInTreeOrder().filter((id) => !PARENTS.includes(id));

/** The employee columns, with `template` on the first one. */
function columnsWithTemplate(template) {
    const columns = employeeColumns();
    columns[0].template = template;
    return columns;
}

/**
 * A renderFirstDataCellFunction: the first data cell with an expander of its own, `-` or `+` in
 * spans with test classes. Called with the grid as `this`.
 */
function renderFirstDataCell(markup, rowData) {
    const cells = markup.substring(markup.indexOf('<td'));
    const end = cells.indexOf('>', 2);
    let indicator = `<span data-expandcell-indicator="1" class="indicatorClass" style="padding-left:${20 * rowData.dataBoundDepth}px;">`;
    if (rowData.hasExpandCell) {
        indicator += rowData.expand
            ? '<span data-expand-button class="collapseButtonClass">-</span>'
            : '<span data-expand-button class="expandButtonClass">+</span>';
    }
    indicator += '</span>';
    return `${cells.substring(0, end)} class="${this.css.expandColumn}" data-expand-cell="1">${indicator}${cells.substring(end + 1)}`;
}

/** A renderExpansionCellFunction: the cell of the expander column, with test classes. */
function renderExpansionCell(rowData) {
    if (!rowData.hasExpandCell) {
        return '<td class="LeafClass" data-skip="true"></td>';
    }
    const button = rowData.expand ? 'collapseButtonClass' : 'expandButtonClass';
    return `<td class="MyClass" data-expand-cell="1" data-skip="true"><span data-expandcell-indicator="1"><span data-expand-button class="${button}"></span></span></td>`;
}

/**
 * Passes `render` to the grid as given, or as the name of a global function, which the grid looks up
 * when it is created. Returns the option value and a function that removes the global.
 */
function asOption(render, byName) {
    if (!byName) {
        return [render, () => {}];
    }
    const name = `treeGridSpec_${render.name}`;
    window[name] = render;
    return [name, () => delete window[name]];
}

describe('igTreeGrid indentation', () => {
    it('indents the expander container of each row by its level times indentation', async () => {
        const $grid = await employeesTreeGrid({ indentation: 50 });

        expect(rows($grid).map((_, tr) => expanderContainer($(tr)).css('padding-left')).get())
            .toEqual(employeeIdsInTreeOrder().map((id) => `${employeeLevel(id) * 50}px`));
    });

    // Work item 185115. The old test looked for a class that no longer exists, so it checked nothing
    // but the number of rows.
    it('indents the expander by a percentage of the width of its cell with indentation in percent', async () => {
        const $grid = await employeesTreeGrid({ indentation: '20%', renderExpansionIndicatorColumn: true });

        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
        const percentages = PARENTS.map((id) => {
            const $container = expanderContainer(row($grid, id));
            return Math.round(100 * parseFloat($container.css('padding-left')) / $container.closest('td').width());
        });
        expect(percentages).toEqual(PARENTS.map((id) => employeeLevel(id) * 20));
    });
});

describe('igTreeGrid expanders', () => {
    it('renders no expanders with showExpansionIndicator false', async () => {
        const $grid = await tasksTreeGrid({ showExpansionIndicator: false });

        expect(renderedIds($grid)).toEqual(TASK_IDS_IN_TREE_ORDER);
        expect(expander(rows($grid))).toHaveLength(0);
    });

    it('renders the expanders in a column of their own with renderExpansionIndicatorColumn, where they toggle the rows', async () => {
        const $grid = await employeesTreeGrid({ renderExpansionIndicatorColumn: true });
        const $headers = $grid.igTreeGrid('container').find('thead tr[data-header-row] th');

        expect($headers.first().is('[data-skip]')).toBe(true);
        expect($headers.length).toBe(employeeColumns().length + 1);
        for (const id of PARENTS) {
            expect(row($grid, id).children('td').length, `cells of row ${id}`).toBe(employeeColumns().length + 1);
            expect(expander(expansionColumnCell(row($grid, id))), `expander of row ${id}`).toHaveLength(1);
            expect(expansionColumnCell(row($grid, id)).text(), `text of the expander cell of row ${id}`).toBe('');
        }
        for (const id of LEAVES) {
            expect(expansionColumnCell(row($grid, id)).html(), `expander cell of row ${id}`).toBe('');
        }
        expect(expander(dataCells(rows($grid))), 'expanders in data cells').toHaveLength(0);

        await clickExpander($grid, row($grid, 4));

        expectCollapsed(row($grid, 4));
        expect(shownIds($grid)).toEqual(employeeIdsInTreeOrder().filter((id) => ![8, 9, 10].includes(id)));
    });

    it('renders an empty expander column with showExpansionIndicator false and renderExpansionIndicatorColumn', async () => {
        const $grid = await employeesTreeGrid({ showExpansionIndicator: false, renderExpansionIndicatorColumn: true });

        expect(row($grid, 0).children('td').length).toBe(employeeColumns().length + 1);
        expect(expansionColumnCell(row($grid, 0)).text()).toBe('');
        expect(expander(rows($grid))).toHaveLength(0);
    });
});

describe('igTreeGrid column templates', () => {
    it('renders a template of the first column after the expander in the first cell', async () => {
        const $grid = await employeesTreeGrid({ columns: columnsWithTemplate('<b>${employeeID}</b>') });

        for (const [id, level] of [[0, 0], [21, 4]]) {
            const $cell = dataCells(row($grid, id)).first();
            expect($cell.children().map((_, child) => child.tagName).get(), `children of the first cell of row ${id}`).toEqual(['SPAN', 'B']);
            expect(expanderContainer(row($grid, id)).css('padding-left')).toBe(`${level * 30}px`);
            expect($cell.children('b').text()).toBe(String(id));
        }
        expect(expander(dataCells(row($grid, 0)).first())).toHaveLength(1);
    });

    // The old test misspelled renderExpansionIndicatorColumn (renderExandCell), so it rendered no
    // expander column.
    it('renders a template of the first column in the first data cell with renderExpansionIndicatorColumn', async () => {
        const $grid = await employeesTreeGrid({ columns: columnsWithTemplate('<b>${employeeID}</b>'), renderExpansionIndicatorColumn: true });

        for (const id of [0, 21]) {
            const $cell = dataCells(row($grid, id)).first();
            expect($cell.children('b').text(), `first data cell of row ${id}`).toBe(String(id));
            expect(expander($cell)).toHaveLength(0);
        }
        expect(expander(expansionColumnCell(row($grid, 0)))).toHaveLength(1);
    });
});

describe('igTreeGrid column mapper', () => {
    it('renders the values the mapper of a column returns', async () => {
        const data = [
            { employeeId: 0, supervisorId: -1, firstName: 'Andrew', Category: { ID: 0, Name: 'Sales' } },
            { employeeId: 1, supervisorId: -1, firstName: 'Jonathan', Category: { ID: 1, Name: 'Support' } },
            { employeeId: 2, supervisorId: -1, firstName: 'Nancy', Category: { ID: 2, Name: 'Marketing' } },
            { employeeId: 3, supervisorId: 0, firstName: 'Janet', Category: { ID: 1, Name: 'Support' } },
            { employeeId: 4, supervisorId: 0, firstName: 'Laura', Category: { ID: 2, Name: 'Marketing' } },
        ];
        const $grid = await createTreeGrid({
            dataSource: data,
            primaryKey: 'employeeId',
            foreignKey: 'supervisorId',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'employeeId', width: '150px', dataType: 'number' },
                { headerText: 'First', key: 'firstName', width: '150px', dataType: 'string' },
                { headerText: 'Category', key: 'Category', width: '150px', dataType: 'object', mapper: (record) => record.Category.Name },
            ],
        });

        expect(rows($grid).map((_, tr) => [[levelOf($(tr)), cell($grid, $(tr), 'Category').text()]]).get()).toEqual([
            [0, 'Sales'], [1, 'Support'], [1, 'Marketing'], [0, 'Support'], [0, 'Marketing'],
        ]);
    });
});

describe('igTreeGrid custom rendering functions', () => {
    it.each([['a function', false], ['the name of a global function', true]])(
        'renders the first data cell of each row with renderFirstDataCellFunction given as %s', async (_, byName) => {
            const [option, remove] = asOption(renderFirstDataCell, byName);
            let $grid;
            try {
                $grid = await employeesTreeGrid({ renderFirstDataCellFunction: option });
            } finally {
                remove();
            }

            expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
            for (const id of employeeIdsInTreeOrder()) {
                const $cell = dataCells(row($grid, id)).first();
                expect($cell.children('span.indicatorClass[data-expandcell-indicator]'), `indicator of row ${id}`).toHaveLength(1);
                expect($cell.find('span.collapseButtonClass').length, `expander of row ${id}`).toBe(PARENTS.includes(id) ? 1 : 0);
            }
            expect(rows($grid).find('.ui-igtreegrid-expansion-indicator'), "the grid's own expanders").toHaveLength(0);
        });

    it('passes the collapsed state of the rows to renderFirstDataCellFunction with initialExpandDepth 0', async () => {
        const $grid = await employeesTreeGrid({ renderFirstDataCellFunction: renderFirstDataCell, initialExpandDepth: 0 });

        expect(rows($grid).get().map((tr) => $(tr).find('span[data-expand-button]').attr('class') ?? null))
            .toEqual(['expandButtonClass', null, 'expandButtonClass', 'expandButtonClass']);
    });

    it.each([['a function', false], ['the name of a global function', true]])(
        'renders the cells of the expander column with renderExpansionCellFunction given as %s', async (_, byName) => {
            const [option, remove] = asOption(renderExpansionCell, byName);
            let $grid;
            try {
                $grid = await employeesTreeGrid({ renderExpansionIndicatorColumn: true, renderExpansionCellFunction: option });
            } finally {
                remove();
            }

            expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
            for (const id of PARENTS) {
                expect(row($grid, id).children('td').first().is('.MyClass'), `expander cell of row ${id}`).toBe(true);
                expect(row($grid, id).children('td').first().find('span.collapseButtonClass')).toHaveLength(1);
            }
            for (const id of LEAVES) {
                expect(row($grid, id).children('td').first().is('.LeafClass'), `expander cell of row ${id}`).toBe(true);
            }
        });
});

describe('igTreeGrid size, header and scrolling', () => {
    it('renders no header with showHeader false', async () => {
        const $grid = await employeesTreeGrid({ showHeader: false });
        const $container = $grid.igTreeGrid('container');

        expect($container.find('thead')).toHaveLength(0);
        expect($container.find('tr[data-header-row]')).toHaveLength(0);
        expect($container.find('th')).toHaveLength(0);
        expect(renderedIds($grid)).toEqual(employeeIdsInTreeOrder());
    });

    it('takes the width and height set, and scrolls the rows that do not fit both ways', async () => {
        const $grid = await employeesTreeGrid({ width: 300, height: 500 });
        const $container = $grid.igTreeGrid('container');
        const scrolled = $grid.igTreeGrid('scrollContainer')[0];

        expect($container.outerWidth()).toBe(300);
        expect($container.outerHeight()).toBe(500);
        expect(scrolled.scrollWidth, 'columns wider than the grid').toBeGreaterThan(scrolled.clientWidth);
        expect(scrolled.scrollHeight, 'rows higher than the grid').toBeGreaterThan(scrolled.clientHeight);
        expect($(`#${$grid.attr('id')}_hscroller`).is(':visible'), 'horizontal scrollbar').toBe(true);
        expect($grid.igTreeGrid('hasVerticalScrollbar'), 'vertical scrollbar').toBe(true);
    });

    // Bug 244154.
    it('scrolls its rows with igScroll', async () => {
        const $grid = await tasksTreeGrid({ height: '400px', width: '700px' });

        expect($(`#${$grid.attr('id')}_scroll`).data('igScroll')).toBeInstanceOf($.ui.igScroll);
    });
});
