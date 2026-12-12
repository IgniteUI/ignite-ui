// igGrid gives its igDataSource a schema made from its columns, a schema given as options, so it reads
// each kind of source through the schema the data source makes for it (binding.spec.js).
import { describe, expect, it } from 'vitest';
import { createGrid, dataRows, loadIgnite, rowTexts, uniqueId, waitForEvent } from '#harness';
import { productTable } from '../data.js';
import { expectTypedProducts, productTableHtml } from './sources.js';

const $ = await loadIgnite({ modules: ['igGrid'] });

/** Columns for the six cells of the products table (../data.js): the units a number, the date a date, the flag a bool. */
function productColumns() {
    return [
        { key: 'col1', dataType: 'string' },
        { key: 'col2', dataType: 'number' },
        { key: 'col3', dataType: 'string' },
        { key: 'col4', dataType: 'string' },
        { key: 'col5', dataType: 'date' },
        { key: 'col6', dataType: 'bool' },
    ];
}

/** The id of the products table, in the page. */
function productTableId() {
    const table = productTable();
    table.id = uniqueId('table');
    return table.id;
}

/** The rows of the products table as records of the texts of their cells, `col1` to `col6`. */
function productRecords() {
    const table = productTable();
    table.remove();
    return [...table.tBodies[0].rows].map((row) => Object.fromEntries([...row.cells].map((cell, i) => [`col${i + 1}`, cell.textContent])));
}

/** The texts of the cells of every row the grid rendered. */
function renderedRows($grid) {
    return dataRows($grid).map((_, row) => [rowTexts(row)]).get();
}

/** The records of the igDataSource the grid is bound to. */
function boundRecords($grid) {
    return $grid.data('igGrid').dataSource.dataView();
}

/** Binds the grid again and resolves once it has rendered its rows. */
async function bindAgain($grid) {
    const rendered = waitForEvent($grid, 'iggriddatarendered');
    $grid.igGrid('dataBind');
    await rendered;
}

/** What a grid with productColumns() renders for the products table given as an element. */
async function rowsOfTableElement() {
    return renderedRows(await createGrid({ dataSource: productTable(), autoGenerateColumns: false, columns: productColumns() }));
}

// #2353: until it was fixed, an igGrid with columns threw "unknown data source type: htmlTableId"
// (htmlTableString, function) when it was created on such a source.
describe('igGrid with columns', () => {
    it.each([
        ['the id of a table', () => ({ dataSource: productTableId() })],
        ['a table as HTML text', () => ({ dataSource: productTableHtml() })],
        ['a function that returns records', () => ({ dataSource: () => productRecords() })],
        ['a function that returns JSON, with responseDataKey', () => ({ dataSource: () => ({ d: { results: productRecords() } }), responseDataKey: 'd.results' })],
        ['the id of a table, with dataSourceType htmlTableId', () => ({ dataSource: productTableId(), dataSourceType: 'htmlTableId' })],
        ['a table as HTML text, with dataSourceType htmlTableString', () => ({ dataSource: productTableHtml(), dataSourceType: 'htmlTableString' })],
        ['a function, with dataSourceType function', () => ({ dataSource: () => productRecords(), dataSourceType: 'function' })],
        ['an igDataSource of the id of a table', () => ({ dataSource: new $.ig.DataSource({ dataSource: productTableId() }) })],
        ['an igDataSource of a function', () => ({ dataSource: new $.ig.DataSource({ dataSource: () => productRecords() }) })],
    ])('renders the typed records of %s as of the table element, also when it binds again', async (_, source) => {
        const expected = await rowsOfTableElement();
        const $grid = await createGrid({ ...source(), autoGenerateColumns: false, columns: productColumns() });

        expectTypedProducts(boundRecords($grid));
        expect(renderedRows($grid)).toEqual(expected);

        await bindAgain($grid);

        expectTypedProducts(boundRecords($grid));
        expect(renderedRows($grid)).toEqual(expected);
    });
});

// #2353: until it was fixed, an igGrid that generated its columns from a table given by its id or as
// HTML text threw when it bound again, with a schema made from the columns it had generated.
describe('igGrid with columns generated from a table', () => {
    it.each([
        ['the id of a table', () => productTableId()],
        ['a table as HTML text', () => productTableHtml()],
    ])('renders the rows of %s again when it binds again', async (_, dataSource) => {
        const $grid = await createGrid({ dataSource: dataSource() });
        const rows = renderedRows($grid);
        expect(rows).toHaveLength(11);
        expect(rows[0]).toEqual(['1', '100', 'Laptop', '$ 1000', '7/23/2010', '1']);

        await bindAgain($grid);

        expect(renderedRows($grid)).toEqual(rows);
    });
});
