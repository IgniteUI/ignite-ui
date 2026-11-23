// The axes an OLAP data source is given in its options (`rows`, `columns`, `measures`), when a
// hierarchy or a measure is given twice (bug 125805): igOlapFlatDataSource and igOlapXmlaDataSource
// (against the fake XMLA server of xmla/xmla.js) share the code that puts them on the axes. It adds
// an element to an axis once; the same hierarchy on the rows and the columns fails the
// initialization, which the flat data source checks itself and the XMLA one leaves to its server.
import { describe, expect, it } from 'vitest';
import { people, testCube } from '../data.js';
import { axisTuples, initialized, loadFlatDataSource, loadXmlaDataSource, resultCells, uniqueNames } from '../olap.js';
import { CATALOG, CUBE, mdx, set, soapFault, xmlaServer, xmlResponse } from '../xmla/xmla.js';

await loadFlatDataSource();
const $ = await loadXmlaDataSource();

describe('igOlapFlatDataSource: a hierarchy or measure given twice', () => {
    /** A flat data source of the test cube over the two people with the axes of `options`. */
    const flatDataSource = (options) => new $.ig.OlapFlatDataSource({ dataSource: people(), metadata: testCube(), ...options });

    // Bug 125805
    it('puts a hierarchy given twice for the rows on them once', async () => {
        const dataSource = flatDataSource({ rows: '[DName1].[HName1],[DName1].[HName1]' });

        await initialized(dataSource);

        expect(uniqueNames(dataSource.rowAxis())).toEqual(['[DName1].[HName1]']);
        expect(axisTuples(dataSource.result(), 0)).toEqual([['[DName1].[HName1].[LName1].&[All Names]']]);
    });

    // Bug 125805
    it('fails to initialize with a hierarchy on the rows and the columns', async () => {
        const dataSource = flatDataSource({ rows: '[DName1].[HName1]', columns: '[DName1].[HName1]' });

        await expect(initialized(dataSource)).rejects.toThrow('the [DName1].[HName1] hierarchy is used in rows and in columns');

        expect(dataSource.isInitialized()).toBe(false);
    });

    // Bug 125805
    it('uses a measure given twice once', async () => {
        const dataSource = flatDataSource({ rows: '[DName1].[HName1]', measures: '[Measures].[Name1],[Measures].[Name1]' });

        await initialized(dataSource);

        expect(uniqueNames(dataSource.measures())).toEqual(['[Measures].[Name1]']);
        expect(dataSource.columnAxis(), 'no measure list for one measure').toEqual([]);
    });
});

describe('igOlapXmlaDataSource: a hierarchy or measure given twice', () => {
    const CALENDAR = '[Date].[Calendar]';
    const ALL_PERIODS = `${CALENDAR}.[All Periods]`;
    const ORDER_COUNT = '[Measures].[Internet Order Count]';

    /** A data source of the Internet Sales measure group of Adventure Works with the axes of `options`. */
    const xmlaDataSource = (options) => new $.ig.OlapXmlaDataSource({
        serverUrl: '/xmla', catalog: CATALOG, cube: CUBE, measureGroup: 'Internet Sales', ...options,
    });

    // Bug 125805
    it('puts a hierarchy given twice for the rows on them once', async () => {
        // With only the rows, the data source puts them on the first axis.
        const statement = mdx({ columns: set(ALL_PERIODS) });
        const server = await xmlaServer({ execute: { [statement]: { columns: [[ALL_PERIODS]], cells: ['60398'] } } });
        const dataSource = xmlaDataSource({ rows: `${CALENDAR},${CALENDAR}` });

        await initialized(dataSource);

        expect(uniqueNames(dataSource.rowAxis())).toEqual([CALENDAR]);
        expect(server.statements()).toEqual([statement]);
        expect(axisTuples(dataSource.result(), 0)).toEqual([[ALL_PERIODS]]);
    });

    // Bug 125805
    it('fails to initialize when the server refuses a hierarchy on the rows and the columns', async () => {
        const statement = mdx({ columns: set(ALL_PERIODS), rows: set(ALL_PERIODS) });
        // What Analysis Services answers for such a statement.
        const refused = 'Query (5, 1) The Calendar hierarchy already appears in the Axis0 axis.';
        const server = await xmlaServer({ answer: (request) => (request.statement === statement ? xmlResponse(soapFault(refused)) : null) });
        const dataSource = xmlaDataSource({ rows: CALENDAR, columns: CALENDAR });

        await expect(initialized(dataSource)).rejects.toThrow(refused);

        expect(server.statements()).toEqual([statement]);
        expect(dataSource.isInitialized()).toBe(false);
    });

    // Bug 125805
    it('uses a measure given twice once', async () => {
        const statement = mdx({ where: ORDER_COUNT });
        const server = await xmlaServer({ execute: { [statement]: { cells: ['27659'] } } });
        const dataSource = xmlaDataSource({ measures: `${ORDER_COUNT},${ORDER_COUNT}` });

        await initialized(dataSource);

        expect(uniqueNames(dataSource.measures())).toEqual([ORDER_COUNT]);
        expect(server.statements()).toEqual([statement]);
        expect(resultCells(dataSource.result())).toEqual([{ ordinal: 0, value: '27659' }]);
    });
});
