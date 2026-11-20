// How igHierarchicalGrid renders: the expander column in front of the data columns, parent rows
// with their expanders and tooltips, and the options that change them.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { categories } from './data.js';
import { customersGrid } from './grids.js';
import { clickExpander, createHierarchicalGrid, expandButton, expanderCell, parentRow } from './hierarchy.js';

await loadIgnite({ modules: ['igHierarchicalGrid'] });

describe('igHierarchicalGrid rendering', () => {
    it('is an igHierarchicalGrid with an igGrid on the same element as its root grid', async () => {
        const $grid = await customersGrid();

        expect($grid.data('igHierarchicalGrid')).toBeDefined();
        expect($grid.data('igGrid')).toBeDefined();
        expect($grid.hasClass('ui-iggrid-root')).toBe(true);
    });

    it('puts a column for the expanders in front of the data columns', async () => {
        const $grid = await customersGrid();

        // CustomerID, TerritoryID, AccountNumber, ModifiedDate and GeneratedSales, after the expanders.
        const $cols = $grid.children('colgroup').children('col');
        expect($cols).toHaveLength(6);
        expect($cols.first().attr('data-skip')).toBe('true');
        expect($cols.first().attr('data-expander')).toBe('true');
    });

    it('renders a header cell with a triangle icon over the expander column', async () => {
        const $grid = await customersGrid();

        const $headers = $grid.data('igGrid').headersTable().children('thead').children('tr').first().children();
        expect($headers).toHaveLength(6);
        const $expandHeader = $headers.first();
        expect($expandHeader.hasClass('ui-iggrid-expandheadercell')).toBe(true);
        expect($expandHeader.attr('data-skip')).toBe('true');
        const $icon = $expandHeader.find('span');
        expect($icon).toHaveLength(1);
        expect($icon.hasClass('ui-icon')).toBe(true);
        expect($icon.hasClass('ui-icon-triangle-1-se')).toBe(true);
    });

    it('renders a collapsed parent row with its keys and an expander cell', async () => {
        const $grid = await customersGrid();

        const $row = parentRow($grid, 1);
        expect($row).toHaveLength(1);
        expect($row.attr('aria-expanded')).toBe('false');
        // The root grid has no foreign key; the row carries its primary key there too.
        expect($row.attr('data-id-fk')).toBe('1');
        expect($row.children('td')).toHaveLength(6);
        const $cell = $row.children('td').first();
        expect($cell.hasClass('ui-iggrid-expandcolumn')).toBe(true);
        expect($cell.attr('data-parent')).toBe('true');
    });

    it('renders a plus expander with the expand tooltip on a collapsed row', async () => {
        const $grid = await customersGrid();

        const $button = expanderCell(parentRow($grid, 1)).children('span').children('span');
        expect($button).toHaveLength(1);
        expect($button.hasClass('ui-iggrid-expandbutton')).toBe(true);
        expect($button.hasClass('ui-icon')).toBe(true);
        expect($button.hasClass('ui-icon-plus')).toBe(true);
        expect($button.attr('title')).toBe('Expand Row');
    });

    it('turns the expander into a minus with the collapse tooltip when the row is expanded', async () => {
        const $grid = await customersGrid();
        const $row = parentRow($grid, 1);

        await clickExpander($grid, $row);

        expect($row.attr('aria-expanded')).toBe('true');
        const $button = expandButton($row);
        expect($button.attr('title')).toBe('Collapse Row');
        expect($button.hasClass('ui-iggrid-expandbuttonexpanded')).toBe(true);
        expect($button.hasClass('ui-icon-minus')).toBe(true);
        expect($button.hasClass('ui-icon-plus')).toBe(false);
        expect(expanderCell($row).hasClass('ui-iggrid-expandcolumn-expanded')).toBe(true);
    });

    it('makes the expander column as wide as expandColWidth', async () => {
        const $grid = await customersGrid({ expandColWidth: 50 });

        expect(Math.ceil(expanderCell(parentRow($grid, 1)).outerWidth(true))).toBe(50);
    });

    it('uses the expand and collapse tooltips of its locale option', async () => {
        const $grid = await customersGrid({
            expandCollapseAnimations: false,
            locale: { expandTooltip: 'expand me', collapseTooltip: 'collapse me' },
        });
        const $button = () => expandButton(parentRow($grid, 1));
        expect($button().attr('title')).toBe('expand me');

        await clickExpander($grid, parentRow($grid, 1));
        expect($button().attr('title')).toBe('collapse me');

        await clickExpander($grid, parentRow($grid, 1));
        expect($button().attr('title')).toBe('expand me');
    });

    it('expands every root row when it renders with initialExpandDepth 0, and no deeper', async () => {
        const $grid = await customersGrid({ expandCollapseAnimations: false, initialExpandDepth: 0 });

        // The rows are expanded on a timer after the first render.
        await expect.poll(() => $grid.find('.ui-iggrid-childarea').length, { timeout: 5000 }).toBe(25);
        expect($grid.children('tbody').children('tr[data-id][aria-expanded="true"]')).toHaveLength(25);
        expect($grid.find('table[data-childgrid] > tbody > tr[aria-expanded="true"]')).toHaveLength(0);
    });

    // Bug 223827: a column with both a template and a columnCssClass lost one of them.
    it('applies the columnCssClass of a column that has a template too', async () => {
        const $grid = await createHierarchicalGrid({
            dataSource: {
                Records: [{
                    ProjectId: 1, Name: 'WPF Development', StartDate: new Date(1304197200000), EndDate: new Date(1310677200000), IsPostponed: false,
                    Developers: { Records: [{ DeveloperId: 1, ProjectId: 1, Name: 'Monica Galler', Position: 'Lead', Salary: 0 }] },
                }],
            },
            dataSourceType: 'json',
            autoGenerateColumns: false,
            autoGenerateLayouts: false,
            localSchemaTransform: true,
            responseDataKey: 'Records',
            primaryKey: 'ProjectId',
            columns: [
                {
                    headerText: 'Project Id', key: 'ProjectId', dataType: 'number', width: '200px',
                    template: '<span style="color: green">${Name}</span>', columnCssClass: 'customClass',
                },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
                { headerText: 'Include', key: 'IsPostponed', dataType: 'bool', width: '200px' },
                { headerText: 'Start Date', key: 'StartDate', dataType: 'date', width: '200px' },
                { headerText: 'End Date', key: 'EndDate', dataType: 'date', width: '200px' },
            ],
            columnLayouts: [{
                key: 'Developers',
                primaryKey: 'DeveloperId',
                foreignKey: 'ProjectId',
                localSchemaTransform: true,
                autoGenerateColumns: false,
                responseDataKey: 'Records',
                columns: [
                    { headerText: 'Developer Id', key: 'DeveloperId', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                ],
            }],
        });

        const $cell = $grid.igGrid('cellById', 1, 'ProjectId');
        expect($cell.hasClass('customClass')).toBe(true);
        expect($cell.children('span').text()).toBe('WPF Development');
    });

    // Bug 223793: setting the columns rendered a second header cell for the expanders.
    it('keeps one expander header cell and aligned cells after the columns are set', async () => {
        const $grid = await createHierarchicalGrid({
            width: '200px',
            dataSource: categories(),
            autoGenerateColumns: false,
            columns: [{ key: 'Name', headerText: 'Name', dataType: 'string' }],
            autoGenerateLayouts: true,
        });

        $grid.igHierarchicalGrid('option', 'columns', [{ key: 'Name', headerText: 'Category', dataType: 'string' }]);

        // Setting the columns renders the grid again.
        const $headerRow = $grid.igGrid('container').find('thead tr[data-header-row]');
        expect($headerRow.children("th:not([data-skip='true'])").text()).toBe('Category');
        expect($headerRow.children('.ui-iggrid-expandheadercell')).toHaveLength(1);
        expect($grid.find('tbody tr:first td:not(.ui-iggrid-expandcolumn)').attr('aria-describedby')).toBe(`${$grid.attr('id')}_Name`);
    });
});
