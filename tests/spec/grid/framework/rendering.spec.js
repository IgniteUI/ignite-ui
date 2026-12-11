// igGrid rendering: columns (generated or defined), headers, column templates and mappers,
// alternate rows, and what destroy leaves behind.
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, fixture, loadIgnite, rowTexts } from '#harness';
import { products } from '../../../data/northwind.js';
import { parts, productsJsonp, productsService } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridPaging', 'igGridFiltering', 'igGridMultiColumnHeaders'] });

/** Northwind products with a nested category object, for the mapper tests. */
function categorizedProducts() {
    return [
        { ID: 0, Name: 'Bread', Description: 'Whole grain bread', Category: { ID: 0, Name: 'Food' } },
        { ID: 1, Name: 'Milk', Description: 'Low fat milk', Category: { ID: 1, Name: 'Beverages' } },
        { ID: 2, Name: 'Vint Soda', Description: 'Americana Variety - Mix of 6 flavors', Category: { ID: 1, Name: 'Beverages' } },
        { ID: 7, Name: 'DVD Player', Description: '1080P Upconversion DVD Player', Category: { ID: 2, Name: 'Electronics' } },
    ];
}

function mappedGrid() {
    return createGrid({
        columns: [
            { headerText: '', key: 'ID', dataType: 'number', width: '200px' },
            { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
            { headerText: 'Description', key: 'Description', dataType: 'string', width: '200px' },
            { headerText: 'Category', key: 'Category', dataType: 'object', width: '200px', mapper: (record) => record.Category.Name },
        ],
        autoGenerateColumns: false,
        dataSource: categorizedProducts(),
    });
}

describe('igGrid rendering', () => {
    describe('columns', () => {
        it('generates a column for every field of remote records with autoGenerateColumns', async () => {
            await productsService();

            const $grid = await createGrid({ autoGenerateColumns: true, fixedHeaders: false, dataSource: productsJsonp(), width: '700px' });

            expect(parts($grid).headerTexts()).toEqual(Object.keys(products()[0]));
            expect(dataRows($grid)).toHaveLength(25);
            expect(rowTexts(dataRows($grid).first()).slice(0, 2)).toEqual(['1', 'Chai']);
        });

        it('renders the defined columns with their widths in the header and data tables', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'Product Name', key: 'ProductName', width: '150px' },
                    { headerText: 'Unit Price', key: 'UnitPrice', width: '300px', dataType: 'number' },
                    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', width: '400px' },
                ],
                // Prices as text: the grid converts them to the column's data type.
                dataSource: products().map((product) => ({ ...product, UnitPrice: String(product.UnitPrice) })),
                height: '400px',
                width: '850px',
            });
            const colWidths = ($table) => $table.children('colgroup').children('col').map((_, col) => col.style.width).get();

            expect($grid.igGrid('option', 'columns')).toHaveLength(3);
            expect(parts($grid).headerTexts()).toEqual(['Product Name', 'Unit Price', 'Quantity Per Unit']);
            dataRows($grid).each((_, tr) => {
                expect($(tr).children()).toHaveLength(3);
            });
            expect(colWidths(parts($grid).headersTable())).toEqual(['150px', '300px', '400px']);
            expect(colWidths($grid)).toEqual(['150px', '300px', '400px']);
            expect($grid.data('igGrid').dataSource.dataView()[0].UnitPrice).toBe(18);
        });

        it('renders no header table with showHeader: false', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                showHeader: false,
                primaryKey: 'ID',
                columns: [
                    { headerText: 'Product ID', key: 'ID', width: '100px' },
                    { headerText: 'Product Name', key: 'ProductName', width: '100px' },
                ],
                dataSource: products(),
                height: '400px',
                width: '300px',
            });

            expect(parts($grid).headersTable()).toHaveLength(0);
            expect($grid.igGrid('container').find('thead th')).toHaveLength(0);
            expect(rowTexts(dataRows($grid).first())).toEqual(['1', 'Chai']);
        });

        it('renders the headers in the data table with fixedHeaders: false', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                fixedHeaders: false,
                defaultColumnWidth: '150px',
                columns: [
                    { headerText: 'Product ID', key: 'ID', dataType: 'number' },
                    { headerText: 'Product Name', key: 'ProductName' },
                ],
                dataSource: products(),
            });

            expect(parts($grid).headersTable()).toHaveLength(0);
            expect($grid.children('thead').children('tr[data-header-row]')).toHaveLength(1);
            expect($grid.igGrid('headersTable')[0]).toBe($grid[0]);
        });

        // Bug 231717: an empty number cell with a template and a format showed "&nbsp".
        it('renders an empty cell for a null number with a template and a format', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                width: '300px',
                columns: [{ key: 'ProductNumber', headerText: 'Product Number', dataType: 'number', width: '200px', format: '####.0', template: '${ProductNumber}' }],
                dataSource: [{ ProductID: 2, ProductNumber: null }],
                primaryKey: 'ProductID',
            });

            expect($grid.find('tbody>tr:first>td:first').html()).toBe('');
        });
    });

    describe('column templates', () => {
        it('applies cell, element and HTML templates to a grid bound to remote paged data', async () => {
            const requests = await productsService((records, total) => ({ d: { results: { Results: records, Count: total } } }));
            const $grid = await createGrid({
                autoGenerateColumns: false,
                columns: [
                    { headerText: 'Product Name', key: 'ProductName', width: '150px', template: "<td class='column-class'>${ProductName}</td>" },
                    { headerText: 'Image', key: 'ID', width: '300px', template: "<img width='110' height='150' alt='${ProductName}' src='data:,' />" },
                    { headerText: 'Quantity Per Unit', key: 'QuantityPerUnit', width: '400px', template: '<p>{{html QuantityPerUnit}}</p>' },
                ],
                dataSource: productsJsonp('d.results.Results'),
                responseTotalRecCountKey: 'd.results.Count',
                caption: 'Products',
                height: '400px',
                width: '850px',
                features: [{ name: 'Paging', pageSize: 10 }],
            });
            const $cells = dataRows($grid).first().children();

            expect(requests[0].searchParams.get('$top')).toBe('10');
            expect(dataRows($grid)).toHaveLength(10);
            expect($grid.igGrid('totalRecordsCount')).toBe(25);
            expect($cells.eq(0).hasClass('column-class')).toBe(true);
            expect($cells.eq(0).text()).toBe('Chai');
            expect($cells.eq(1).children().first().is('img[alt="Chai"]')).toBe(true);
            expect($cells.eq(2).children('p').text()).toBe('10 boxes x 20 bags');
        });

        it('does not encode the value of an {{html}} template', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                columns: [{ headerText: 'Quantity', key: 'Quantity', template: '<p>{{html Quantity}}</p>' }],
                dataSource: [{ Quantity: '<b>12</b> boxes' }],
            });

            expect(dataRows($grid).first().find('p > b').text()).toBe('12');
        });
    });

    describe('mapper', () => {
        it('renders what the mapper of a column returns', async () => {
            const $grid = await mappedGrid();

            expect(dataRows($grid).map((_, tr) => $(tr).children().eq(3).text()).get())
                .toEqual(categorizedProducts().map((record) => record.Category.Name));
        });

        it('getCellValue returns what the mapper returns', async () => {
            const $grid = await mappedGrid();

            expect($grid.igGrid('getCellValue', 0, 'Category')).toBe('Food');
            expect($grid.igGrid('getCellValue', 3, 'Category')).toBe('Electronics');
        });

        it('renders the template of a mapped column with the whole value', async () => {
            const $grid = await mappedGrid();
            const grid = $grid.data('igGrid');

            grid.options.columns[3].template = '${Category.ID} : ${Category.Name}';
            grid.dataBind();

            const cells = grid.allRows().find(`td[aria-describedby='${$grid.attr('id')}_Category']`);
            expect(cells.map((_, td) => $(td).text().trim()).get()).toEqual(['0 : Food', '1 : Beverages', '1 : Beverages', '2 : Electronics']);
        });
    });

    // Bug 210678: alternateRowStyles set at runtime was not applied.
    it('adds and removes the alternate row style when alternateRowStyles changes at runtime', async () => {
        const $grid = await createGrid({ dataSource: products().slice(0, 6), primaryKey: 'ID', autoGenerateColumns: true });
        const alternate = () => dataRows($grid).map((_, tr) => $(tr).hasClass('ui-iggrid-altrecord')).get();
        expect(alternate()).toEqual([false, true, false, true, false, true]);

        $grid.igGrid('option', 'alternateRowStyles', false);
        expect(alternate()).toEqual([false, false, false, false, false, false]);

        $grid.igGrid('option', 'alternateRowStyles', true);
        expect(alternate()).toEqual([false, true, false, true, false, true]);
    });

    // Bug 248337: with renderFilterButton: false the text in the filter editors was right-aligned.
    it('aligns the text of a filter editor to the left without a filter button', async () => {
        const $grid = await createGrid({
            height: '340px',
            width: '600px',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Product Name', key: 'Name', dataType: 'string' },
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
            ],
            features: [{ name: 'Filtering', renderFilterButton: false }],
            dataSource: [{ ProductID: 1, Name: 'Adjustable Race' }, { ProductID: 2, Name: 'Bearing Ball' }],
        });

        expect(parts($grid).headersTable().find('.ui-iggrid-filterrow').find('td:nth-child(1) span input').css('text-align')).toBe('left');
    });

    // Bug 159857: destroy did not remove the COLGROUP, TFOOT and THEAD and the attributes it had added.
    it('leaves the table as it was before the grid was created when it is destroyed', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            defaultColumnWidth: '150px',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', hidden: true },
                {
                    headerText: 'Person', key: 'Person', group: [
                        { headerText: 'Name', key: 'Name', dataType: 'string' },
                        { headerText: 'Age', key: 'Age', dataType: 'number' },
                    ],
                },
            ],
            features: [{ name: 'MultiColumnHeaders' }],
            dataSource: [{ ID: 1, Name: 'John Smith', Age: 45 }],
            primaryKey: 'ID',
            height: '400px',
            width: '500px',
        });

        $grid.igGrid('destroy');

        expect($grid.children()).toHaveLength(0);
        expect([...$grid[0].attributes].map(({ name }) => name)).toEqual(['id']);
        expect($grid.parent()[0]).toBe(fixture());
    });
});
