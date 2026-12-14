// $.ig.RemoteDataSource with remote filtering (the default type of filtering): the request carries
// the filtering expressions as OData's $filter, or with the URL key the data source is given, one
// parameter per field. The conditions on dates are in filtering-dates.spec.js.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound, values } from '../datasource.js';
import { remoteService, wcfProducts } from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A service at /api/products that sends wcfProducts(), whatever filter it is asked for. */
function productsService() {
    return remoteService('/api/products', () => HttpResponse.json({ d: wcfProducts() }));
}

/** A data source of productsService() with `filtering` and the products' ID, name and price. */
function filteredProducts(filtering) {
    return new $.ig.RemoteDataSource({
        responseDataType: 'json',
        dataSource: '/api/products',
        filtering,
        schema: { searchField: 'd', fields: [{ name: 'ProductID' }, { name: 'ProductName' }, { name: 'UnitPrice' }, { name: 'Discontinued' }] },
    });
}

/** Binds a data source of productsService() with `filtering`, and returns the query of its request. */
async function queryOf(filtering) {
    const requests = await productsService();
    const dataSource = filteredProducts(filtering);
    await dataBound(dataSource);
    expect(requests).toHaveLength(1);
    expect(values(dataSource, 'ProductID')).toEqual([1, 2, 3, 4, 5]);
    return requests[0].query;
}

describe('$.ig.RemoteDataSource remote filtering with OData', () => {
    // Text is compared in lower case unless caseSensitive is set, and a quote in it is doubled
    // (bug #168922). A number is compared as it is.
    it.each([
        { cond: 'startsWith', fieldName: 'ProductName', expr: 'Ch', filter: "startswith(tolower(ProductName),'ch') eq true" },
        { cond: 'endsWith', fieldName: 'ProductName', expr: 'Mix', filter: "endswith(tolower(ProductName),'mix') eq true" },
        { cond: 'contains', fieldName: 'ProductName', expr: 'Anton', filter: "indexof(tolower(ProductName),'anton') ge 0" },
        { cond: 'contains', fieldName: 'ProductName', expr: '', filter: "indexof(tolower(ProductName),'') ge 0" },
        { cond: 'doesNotContain', fieldName: 'ProductName', expr: 'Syrup', filter: "indexof(tolower(ProductName),'syrup') eq -1" },
        { cond: 'equals', fieldName: 'ProductName', expr: 'Chai', filter: "tolower(ProductName) eq 'chai'" },
        { cond: 'equals', fieldName: 'ProductName', expr: "Chef Anton's Gumbo Mix", filter: "tolower(ProductName) eq 'chef anton''s gumbo mix'" },
        { cond: 'equals', fieldName: 'UnitPrice', expr: 18, filter: 'UnitPrice eq 18' },
        { cond: 'doesNotEqual', fieldName: 'ProductName', expr: 'Chai', filter: "tolower(ProductName) ne 'chai'" },
        { cond: 'doesNotEqual', fieldName: 'UnitPrice', expr: 18, filter: 'UnitPrice ne 18' },
        { cond: 'greaterThan', fieldName: 'UnitPrice', expr: 19, filter: 'UnitPrice gt 19' },
        { cond: 'lessThan', fieldName: 'UnitPrice', expr: 19, filter: 'UnitPrice lt 19' },
        { cond: 'greaterThanOrEqualTo', fieldName: 'UnitPrice', expr: 19, filter: 'UnitPrice ge 19' },
        { cond: 'lessThanOrEqualTo', fieldName: 'UnitPrice', expr: 19, filter: 'UnitPrice le 19' },
        // A number given as text is compared unquoted too.
        { cond: 'greaterThan', fieldName: 'UnitPrice', expr: '5', filter: 'UnitPrice gt 5' },
        { cond: 'lessThan', fieldName: 'UnitPrice', expr: '2', filter: 'UnitPrice lt 2' },
        { cond: 'greaterThanOrEqualTo', fieldName: 'UnitPrice', expr: '4', filter: 'UnitPrice ge 4' },
        { cond: 'lessThanOrEqualTo', fieldName: 'UnitPrice', expr: '7', filter: 'UnitPrice le 7' },
        { cond: 'null', fieldName: 'ProductName', filter: 'ProductName eq null' },
        { cond: 'notNull', fieldName: 'ProductName', filter: 'ProductName ne null' },
        { cond: 'empty', fieldName: 'ProductName', filter: 'length(ProductName) eq 0' },
        { cond: 'notEmpty', fieldName: 'ProductName', filter: 'length(ProductName) gt 0' },
        { cond: 'true', fieldName: 'Discontinued', filter: 'Discontinued eq true' },
        { cond: 'false', fieldName: 'Discontinued', filter: 'Discontinued eq false' },
    ].map((row) => ({ ...row, what: row.expr === undefined ? row.cond : `${row.cond} ${JSON.stringify(row.expr)}` })))('encodes $what on $fieldName in the OData filter', async ({ cond, fieldName, expr, filter }) => {
        expect(await queryOf({ expressions: [{ fieldName, cond, expr }] })).toEqual({ $filter: filter });
    });

    it('compares text as it is with caseSensitive', async () => {
        const query = await queryOf({ caseSensitive: true, expressions: [{ fieldName: 'ProductName', cond: 'startsWith', expr: 'Ch' }] });

        expect(query).toEqual({ $filter: "startswith(ProductName,'Ch') eq true" });
    });

    // The old page's first set of conditions, in one request.
    it('joins the conditions with and when they name no logic, and sends no filterLogic', async () => {
        const query = await queryOf({
            expressions: [
                { fieldName: 'ProductName', cond: 'startsWith', expr: 'Ch' },
                { fieldName: 'ProductName', cond: 'doesNotContain', expr: 'Mix' },
                { fieldName: 'UnitPrice', cond: 'greaterThan', expr: 18 },
            ],
        });

        expect(query).toEqual({ $filter: "startswith(tolower(ProductName),'ch') eq true and indexof(tolower(ProductName),'mix') eq -1 and UnitPrice gt 18" });
    });

    // A condition is joined to the next one with its own logic.
    it('joins each condition to the next with its logic, and sends the logic of the first as filterLogic', async () => {
        const query = await queryOf({
            expressions: [
                { fieldName: 'ProductName', cond: 'null', logic: 'or' },
                { fieldName: 'ProductName', cond: 'empty', logic: 'and' },
                { fieldName: 'UnitPrice', cond: 'lessThan', expr: 10, logic: 'and' },
            ],
        });

        expect(query).toEqual({ $filter: 'ProductName eq null or length(ProductName) eq 0 and UnitPrice lt 10', filterLogic: 'or' });
    });

    it('asks for the conditions of exprString instead of the expressions', async () => {
        const query = await queryOf({
            exprString: 'ProductName LIKE Ch%',
            expressions: [{ fieldName: 'ProductName', cond: 'startsWith', expr: 'An' }],
        });

        expect(query).toEqual({ $filter: "startswith(tolower(ProductName),'ch') eq true" });
    });
});

describe('$.ig.RemoteDataSource remote filtering with filterExprUrlKey', () => {
    it('asks for the condition and the expression of each field in a parameter named after it', async () => {
        const query = await queryOf({
            filterExprUrlKey: 'filter',
            expressions: [
                { fieldName: 'ProductName', cond: 'StartsWith', expr: 'Ch' },
                { fieldName: 'UnitPrice', cond: 'GreaterThan', expr: 18 },
                { fieldName: 'Discontinued', cond: 'true' },
            ],
        });

        expect(query).toEqual({ 'filter(ProductName)': 'StartsWith(Ch)', 'filter(UnitPrice)': 'GreaterThan(18)', 'filter(Discontinued)': 'true()' });
    });

    // The old page used a field per condition, with the conditions of igGridFiltering's names.
    it.each([
        ['StartsWith', 'a'], ['EndsWith', 'b'], ['Contains', ''], ['DoesNotContain', 'c'], ['Equals', '1'], ['Equals', 1],
        ['DoesNotEqual', 'abc'], ['GreaterThan', '5'], ['LessThan', '2'], ['GreaterThanOrEqualTo', '4'], ['LessThanOrEqualTo', '7'],
    ])('asks for %s(%s) as it is', async (cond, expr) => {
        expect(await queryOf({ filterExprUrlKey: 'filter', expressions: [{ fieldName: 'ProductName', cond, expr }] }))
            .toEqual({ 'filter(ProductName)': `${cond}(${expr})` });
    });

    it('lists the conditions on one field in its parameter', async () => {
        const query = await queryOf({
            filterExprUrlKey: 'filter',
            expressions: [{ fieldName: 'UnitPrice', cond: 'greaterThan', expr: 10 }, { fieldName: 'UnitPrice', cond: 'lessThan', expr: 20 }],
        });

        expect(query).toEqual({ 'filter(UnitPrice)': 'greaterThan(10),lessThan(20)' });
    });

    // Issue #2048: the expression is encoded with encodeURIComponent (it was escape), and jQuery
    // encodes the parameter again, so the server reads the expression encoded once.
    it('encodes the expression with encodeURIComponent, so that the server reads a character outside ASCII encoded once', async () => {
        const query = await queryOf({ filterExprUrlKey: 'filter', expressions: [{ fieldName: 'ProductName', cond: 'Contains', expr: '３ & 4' }] });

        expect(query).toEqual({ 'filter(ProductName)': 'Contains(%EF%BC%93%20%26%204)' });
        expect(decodeURIComponent(query['filter(ProductName)'])).toBe('Contains(３ & 4)');
    });
});
