// igGridFiltering together with the multi-row layout, continuous virtualization, the feature chooser,
// column fixing, row selectors and multi-column headers, paging and sorting, column moving and
// updating.
import { describe, expect, it } from 'vitest';
import { clickExactly, dataRows, loadIgnite, type, waitForEvent } from '#harness';
import { filteringGrid, manyProductColumns, manyProducts } from './data.js';
import {
    applyFilterDialog, columnEditor, dialogButton, dialogRows, dialogShown, openFilterDialog, valueEditor,
} from './filter-dialog.js';
import { appliedExpressions, filterCell, filterEditorElement, filterRow } from './filter-row.js';

const $ = await loadIgnite({
    modules: [
        'igGridFiltering', 'igGridHiding', 'igGridColumnFixing', 'igGridRowSelectors', 'igGridSelection',
        'igGridMultiColumnHeaders', 'igGridPaging', 'igGridSorting', 'igGridColumnMoving', 'igGridUpdating', 'igCombo',
    ],
});

describe('igGridFiltering with the multi-row layout', () => {
    /**
     * Each record takes two rows:
     *   ProductID    | UnitPrice | DateAdded | InStock (two rows high)
     *   UnitsInStock | ProductDescription (two columns wide)
     */
    function mrlGrid(filtering) {
        return filteringGrid({
            primaryKey: 'ProductID',
            width: '800px',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number', rowIndex: 0, columnIndex: 0 },
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', rowIndex: 1, columnIndex: 0 },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', rowIndex: 1, columnIndex: 1, colSpan: 2 },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##', rowIndex: 0, columnIndex: 1 },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', rowIndex: 0, columnIndex: 2 },
                { headerText: 'In Stock', key: 'InStock', dataType: 'bool', rowIndex: 0, columnIndex: 3, rowSpan: 2 },
            ],
            filtering,
        });
    }

    it('throws for simple filtering', async () => {
        await expect(mrlGrid({ mode: 'simple' }))
            .rejects.toThrow("Multi-Row Layout requires a different type of filtering. Set filtering mode to 'advanced'");
    });

    it('puts an advanced filter button in every header cell and filters through the dialog', async () => {
        const $grid = await mrlGrid({ mode: 'advanced' });
        const $headers = $grid.igGrid('headersTable').children('thead');
        expect($headers.find('tr')).toHaveLength(2);
        const $cells = $headers.find('th');
        expect($cells).toHaveLength(6);
        $cells.each((_, th) => {
            expect($(th).find('.ui-iggrid-indicatorcontainer .ui-iggrid-filterbuttonadvanced'), th.id).toHaveLength(1);
        });

        await openFilterDialog($grid, 'ProductID');
        expect(dialogRows($grid)).toHaveLength(1);
        expect(columnEditor($grid).igTextEditor('value')).toBe('ID');
        await type(valueEditor($grid), '1');
        await applyFilterDialog($grid);

        // The one matching record, in two rows.
        expect(dataRows($grid).map((_, tr) => tr.getAttribute('data-id')).get()).toEqual(['1', '1']);
    });
});

// Bug 169582: with continuous virtualization, filtering scrolled the headers out of line with the rows.
describe('igGridFiltering with continuous virtualization', () => {
    it('keeps the headers and the rows scrolled together to the end after filtering', async () => {
        const $grid = await filteringGrid({
            height: '340px',
            width: '200px',
            virtualization: true,
            virtualizationMode: 'continuous',
            columns: manyProductColumns(),
            dataSource: manyProducts(),
        });
        expect($grid.igGridFiltering('option', 'mode')).toBe('advanced');
        const id = $grid.attr('id');
        const $headers = $(`#${id}_headers_v`);
        const $rows = $(`#${id}_displayContainer`);
        const $scrollbar = $(`#${id}_horizontalScrollContainer`);
        const end = $scrollbar[0].scrollWidth - $scrollbar[0].clientWidth;
        expect(end).toBeGreaterThan(0);
        $scrollbar.scrollLeft(end);
        await expect.poll(() => [$headers.scrollLeft(), $rows.scrollLeft()]).toEqual([end, end]);

        // The last column, so that its header stays in view at the end of the scroll.
        await openFilterDialog($grid, 'IsEven');
        await applyFilterDialog($grid);

        expect(appliedExpressions($grid).map(({ fieldName, cond }) => `${fieldName} ${cond}`)).toEqual(['IsEven true']);
        await expect.poll(() => [$headers.scrollLeft(), $rows.scrollLeft(), $scrollbar.scrollLeft()]).toEqual([end, end, end]);
    });
});

describe('igGridFiltering in the feature chooser', () => {
    const featureChooserButton = ($grid, key) => $(`#${$grid.attr('id')}_featureChooser_headerButton_${key}`);
    const featureChooserItem = ($grid, key, name) => $(`#${$grid.attr('id')}_featurechooser_dd_li_${key}_${name}`);

    async function openFeatureChooser($grid, key) {
        const shown = waitForEvent($grid.igGrid('container'), 'iggridfeaturechooserpopovershown');
        await clickExactly(featureChooserButton($grid, key));
        await shown;
    }

    // Bugs 169578 and 118136: toggleFilterRowByFeatureChooser did not update the feature chooser.
    it('says Show Filter in every column once toggleFilterRowByFeatureChooser has hidden the filter row', async () => {
        const $grid = await filteringGrid({ features: [{ name: 'Hiding' }] });
        const label = (key) => featureChooserItem($grid, key, 'Filtering').find('span.ui-iggrid-featurechooserddlistitemtext').text();

        await openFeatureChooser($grid, 'ProductID');
        expect(label('ProductID')).toBe('Hide Filter');

        $grid.igGridFiltering('toggleFilterRowByFeatureChooser');

        expect(filterRow($grid).is(':visible')).toBe(false);
        expect(label('ProductID')).toBe('Show Filter');
        await openFeatureChooser($grid, 'UnitsInStock');
        expect(label('UnitsInStock')).toBe('Show Filter');
    });

    // Bug 220967: with column fixing and a hidden first column, the dialog did not start with the
    // column it was opened for.
    it('opens the advanced dialog for a fixed column next to a hidden column', async () => {
        const $grid = await filteringGrid({
            width: '100%',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '100px', hidden: true },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '80px' },
                { headerText: 'Product Description', key: 'ProductDescription', width: '150px' },
                { headerText: 'Unit Price', key: 'UnitPrice', width: '100px' },
            ],
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'UnitsInStock', isFixed: true }] }],
            filtering: { mode: 'advanced', columnSettings: [{ columnKey: 'ProductID', allowFiltering: false }] },
        });

        await openFeatureChooser($grid, 'UnitsInStock');
        const opened = waitForEvent($grid, 'iggridfilteringfilterdialogopened');
        await clickExactly(featureChooserItem($grid, 'UnitsInStock', 'AdvancedFiltering'));
        await opened;

        expect(columnEditor($grid).igTextEditor('displayValue')).toBe('Units in Stock');
        expect(columnEditor($grid).igTextEditor('option', 'listItems')).not.toContain('Product ID');
    });
});

describe('igGridFiltering with column fixing', () => {
    // Bug 256877: a fixed column next to one without filtering threw.
    it('renders the filter row when a column is fixed and another does not allow filtering', async () => {
        const $grid = await filteringGrid({
            width: '500px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: 100 },
                { headerText: 'Product Date', key: 'Date', dataType: 'date', width: 100 },
                { headerText: 'Report Date', key: 'ReportDate', dataType: 'date', width: 100 },
            ],
            dataSource: [{ ProductID: 1, Date: '2012-04-23T18:25:43.511Z', ReportDate: '2012-04-23T18:25:43.511Z' }],
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'Date', isFixed: true }] }],
            filtering: { columnSettings: [{ columnKey: 'ProductID', allowFiltering: false }] },
        });

        expect(filterEditorElement($grid, 'Date')).toHaveLength(1);
        expect(filterEditorElement($grid, 'ReportDate')).toHaveLength(1);
        expect(filterCell($grid, 'ProductID').find('[data-filter-editor]')).toHaveLength(0);
    });
});

// 231378: the advanced filter buttons were missing with row selectors and multi-column headers.
describe('igGridFiltering with row selectors and multi-column headers', () => {
    it('puts an advanced filter button in the header of every data column', async () => {
        const data = Array.from({ length: 20 }, (_, i) => ({ id: i, col1: i, col2: new Date(Date.now() + i * 86400000), col3: `test${i}` }));
        const $grid = await filteringGrid({
            height: 500,
            primaryKey: 'id',
            dataSource: data,
            columns: [
                { key: 'id', headerText: 'id', dataType: 'number', width: '100px' },
                {
                    headerText: 'group1',
                    group: [
                        { headerText: 'col1', key: 'col1', dataType: 'number', width: '150px' },
                        { headerText: 'col2', key: 'col2', dataType: 'date', width: '100px' },
                    ],
                },
                { key: 'col3', headerText: 'col3', dataType: 'string', width: '200px' },
            ],
            features: [{ name: 'RowSelectors' }, { name: 'Selection' }, { name: 'MultiColumnHeaders' }],
            filtering: { mode: 'advanced' },
        });

        for (const key of ['id', 'col1', 'col2', 'col3']) {
            const $header = $(`#${$grid.attr('id')}_${key}`);
            expect($header.is('th'), key).toBe(true);
            expect($header.find('a span.ui-iggrid-filterbutton'), key).toHaveLength(1);
            expect(dialogButton($grid, key).is(':visible'), key).toBe(true);
        }
    });
});

// Bug 259776: the pager's records label disappeared when a column was sorted.
describe('igGridFiltering with paging and sorting', () => {
    it('keeps the records label of the pager as the grid is filtered and sorted', async () => {
        const $grid = await filteringGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Product Name', key: 'Name', dataType: 'string' },
            ],
            dataSource: [{ ProductID: 1, Name: 'Name 1' }, { ProductID: 2, Name: 'Name 2' }],
            features: [{ name: 'Paging' }, { name: 'Sorting' }],
        });
        const label = () => $(`#${$grid.attr('id')}_pager`).find('.ui-iggrid-pagerrecordslabel');
        const expectLabel = (text) => {
            expect(label()).toHaveLength(1);
            expect(label().is(':visible')).toBe(true);
            expect(label().text()).toBe(text);
        };
        expectLabel('1 - 2 of 2 records');

        // While a filter is applied, the label shows the filter's summary.
        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: '2', cond: 'equals', logic: 'OR' }]);
        expectLabel('1 matching records');

        $grid.igGridSorting('sortColumn', 'ProductID');
        expectLabel('1 matching records');

        $grid.igGridFiltering('filter', []);
        expectLabel('1 - 2 of 2 records');

        $grid.igGridSorting('sortColumn', 'ProductID');
        expectLabel('1 - 2 of 2 records');
    });
});

// Bug 259529: moving a column or changing the language threw when a column had filtering disabled.
describe('igGridFiltering with column moving', () => {
    it('moves a column and changes the language when a column does not allow filtering', async () => {
        const $grid = await filteringGrid({
            primaryKey: 'ProductID',
            width: '1000px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '33%' },
                { headerText: 'Product Name', key: 'ProductName', dataType: 'string', width: '33%' },
                { headerText: 'Category', key: 'CategoryName', dataType: 'string', width: '34%' },
            ],
            dataSource: [{ ProductID: 1, ProductName: 'Chai', CategoryName: 'Beverages' }],
            features: [{ name: 'ColumnMoving' }],
            filtering: { mode: 'simple', columnSettings: [{ columnKey: 'ProductName', allowFiltering: false }] },
        });

        await new Promise((resolve) => {
            $grid.igGridColumnMoving('moveColumn', 'ProductID', 'ProductName', true, true, resolve);
        });
        $grid.igGridFiltering('option', 'language', 'ja');

        expect($grid.igGrid('option', 'columns').map((column) => column.key)).toEqual(['ProductName', 'ProductID', 'CategoryName']);
        expect(filterCell($grid, 'ProductName').find('[data-filter-editor]')).toHaveLength(0);
        expect(filterEditorElement($grid, 'ProductID')).toHaveLength(1);
    });
});

// Bug 190869: filtering an unbound column with a combo editor loaded forever.
describe('igGridFiltering with updating', () => {
    it('filters an unbound column that igGridUpdating edits with a combo', async () => {
        const categories = [{ ID: 0, Name: 'Food' }, { ID: 1, Name: 'Beverages' }, { ID: 2, Name: 'Electronics' }];
        const $grid = await filteringGrid({
            primaryKey: 'ID',
            autoCommit: true,
            width: '100%',
            height: '360px',
            dataSource: [
                { ID: 0, Name: 'Bread', Description: 'Whole grain bread', DiscontinuedDate: null },
                { ID: 1, Name: 'Milk', Description: 'Low fat milk', DiscontinuedDate: null },
                { ID: 2, Name: 'Vint Soda', Description: 'Americana Variety - Mix of 6 flavors', DiscontinuedDate: null },
            ],
            columns: [
                { headerText: '', key: 'ID', dataType: 'number', width: '8%' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '24%' },
                { headerText: 'Description', key: 'Description', dataType: 'string', width: '34%' },
                { headerText: 'Category', key: 'CategoryID1', unbound: true, dataType: 'string', width: '34%', formula: (data) => categories[data.ID].Name },
                { headerText: 'DiscontinuedDate', key: 'DiscontinuedDate', dataType: 'date', width: '34%' },
            ],
            features: [{
                name: 'Updating',
                columnSettings: [{
                    columnKey: 'CategoryID1',
                    editorType: 'combo',
                    required: true,
                    editorOptions: { mode: 'dropdown', dataSource: categories, textKey: 'Name', valueKey: 'ID' },
                }],
            }],
            filtering: { mode: 'advanced' },
        });

        for (const [cond, expr] of [['startsWith', 'e'], ['endsWith', 's'], ['contains', 'l']]) {
            $grid.igGridFiltering('filter', [{ fieldName: 'ID', expr: 0, cond: 'greaterThan' }, { fieldName: 'CategoryID1', expr, cond }]);
            expect(appliedExpressions($grid), cond).toHaveLength(2);
        }
        expect(dialogShown($grid)).toBe(false);
    });
});
