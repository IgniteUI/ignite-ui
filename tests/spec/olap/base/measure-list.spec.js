// The measure list of an OLAP data source: where it is put among the hierarchies of its axis (its
// index and location), and how it keeps its place when hierarchies and measures are added and
// removed (bugs 128348 and 129570). igOlapFlatDataSource and igOlapXmlaDataSource (against the fake
// XMLA server of xmla/xmla.js) share this code; each case runs for both, on a data source
// initialized with a hierarchy on the rows, one on the columns and two measures, which make a
// measure list on the columns.
import { describe, expect, it } from 'vitest';
import { people, testCube } from '../data.js';
import { axisTuples, flatDataSource, loadFlatDataSource, loadXmlaDataSource, uniqueNames, xmlaDataSource } from '../olap.js';
import { CATALOG, CUBE, crossJoin, mdx, set, xmlaServer } from '../xmla/xmla.js';

await loadFlatDataSource();
const $ = await loadXmlaDataSource();

const CALENDAR = '[Date].[Calendar]';
const PRODUCTS = '[Product].[Product Categories]';
const ORDER_COUNT = '[Measures].[Internet Order Count]';
const ORDER_QUANTITY = '[Measures].[Internet Order Quantity]';

/** The statement of the XMLA data source's initialization, and its result. */
const XMLA_STATEMENT = mdx({
    columns: crossJoin(set(`${PRODUCTS}.[All Products]`), set(ORDER_COUNT, ORDER_QUANTITY)),
    rows: set(`${CALENDAR}.[All Periods]`),
});
const XMLA_RESULT = {
    columns: [[`${PRODUCTS}.[All Products]`, ORDER_COUNT], [`${PRODUCTS}.[All Products]`, ORDER_QUANTITY]],
    rows: [[`${CALENDAR}.[All Periods]`]],
    cells: [['27659', '60398']],
};

const DATA_SOURCES = [
    {
        name: 'igOlapFlatDataSource',
        rowHierarchy: '[DName1].[HName1]',
        columnHierarchy: '[DName2].[HName2]',
        measures: ['[Measures].[Name1]', '[Measures].[Name2]'],
        create: () => flatDataSource({
            dataSource: people(), metadata: testCube(),
            rows: '[DName1].[HName1]', columns: '[DName2].[HName2]', measures: '[Measures].[Name1],[Measures].[Name2]',
        }),
    },
    {
        name: 'igOlapXmlaDataSource',
        rowHierarchy: CALENDAR,
        columnHierarchy: PRODUCTS,
        measures: [ORDER_COUNT, ORDER_QUANTITY],
        create: async () => {
            await xmlaServer({ execute: { [XMLA_STATEMENT]: XMLA_RESULT } });
            return xmlaDataSource({
                serverUrl: '/xmla', catalog: CATALOG, cube: CUBE, measureGroup: 'Internet Sales',
                rows: CALENDAR, columns: PRODUCTS, measures: `${ORDER_COUNT},${ORDER_QUANTITY}`,
            });
        },
    },
];

/** The items of an axis of a data source: the unique names of its hierarchies, `MeasureList` for its measure list. */
const axisItems = (items) => items.map((item) => (item instanceof $.ig.MeasureList ? 'MeasureList' : item.uniqueName()));

/**
 * The index the data source keeps for its measure list, where it puts the list when it makes it
 * again; the data source the options wrap (`dataSource()`) has it.
 */
const measureListIndex = (dataSource) => dataSource.dataSource().measureListIndex();

describe.each(DATA_SOURCES)('$name: the measure list', ({ rowHierarchy, columnHierarchy, measures, create }) => {
    const ML = 'MeasureList';

    // Bug 129570
    it('is put after the hierarchies of the columns at first', async () => {
        const dataSource = await create();

        expect(axisItems(dataSource.columnAxis())).toEqual([columnHierarchy, ML]);
        expect(measureListIndex(dataSource)).toBe(1);
        expect(axisItems(dataSource.rowAxis())).toEqual([rowHierarchy]);
        expect(uniqueNames(dataSource.getMeasureList().measures())).toEqual(measures);
        expect(dataSource.getMeasureListLocation()).toBe('columns');
        expect(axisTuples(dataSource.result(), 0).map((tuple) => tuple.at(-1)), 'a measure in each tuple').toEqual(measures);
    });

    it('moves to the index it is set to', async () => {
        const dataSource = await create();

        dataSource.setMeasureListIndex(0);

        expect(axisItems(dataSource.columnAxis())).toEqual([ML, columnHierarchy]);
        expect(measureListIndex(dataSource)).toBe(0);
    });

    // Bug 128348
    it('moves back when a hierarchy before it is removed', async () => {
        const dataSource = await create();

        dataSource.removeColumnItem(dataSource.getHierarchy(columnHierarchy));

        expect(axisItems(dataSource.columnAxis())).toEqual([ML]);
        expect(measureListIndex(dataSource)).toBe(0);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });

    // Bug 128348
    it('moves on when a hierarchy is inserted before it', async () => {
        const dataSource = await create();
        dataSource.setMeasureListIndex(0);

        dataSource.insertColumnItem(0, dataSource.getHierarchy(rowHierarchy));

        expect(axisItems(dataSource.columnAxis())).toEqual([rowHierarchy, ML, columnHierarchy]);
        expect(measureListIndex(dataSource)).toBe(1);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });

    // Bug 128348
    it('keeps its place when a hierarchy before it is removed and inserted again', async () => {
        const dataSource = await create();
        const hierarchy = dataSource.getHierarchy(columnHierarchy);

        dataSource.removeColumnItem(hierarchy);
        dataSource.insertColumnItem(0, hierarchy);

        expect(axisItems(dataSource.columnAxis())).toEqual([columnHierarchy, ML]);
        expect(measureListIndex(dataSource)).toBe(1);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });

    // Bug 128348
    it('moves to the rows with the location and index it is set to', async () => {
        const dataSource = await create();
        const hierarchy = dataSource.getHierarchy(columnHierarchy);

        dataSource.setMeasureListLocation('rows');
        dataSource.setMeasureListIndex(1);
        dataSource.removeColumnItem(hierarchy);
        dataSource.insertRowItem(0, hierarchy);

        expect(dataSource.getMeasureListLocation()).toBe('rows');
        expect(dataSource.columnAxis()).toEqual([]);
        expect(axisItems(dataSource.rowAxis())).toEqual([columnHierarchy, rowHierarchy, ML]);
        expect(measureListIndex(dataSource)).toBe(2);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });

    // Bug 129570
    it('keeps its index when a hierarchy is moved from the rows to after it on the columns', async () => {
        const dataSource = await create();
        const hierarchy = dataSource.getHierarchy(rowHierarchy);

        dataSource.removeRowItem(hierarchy);
        dataSource.insertColumnItem(2, hierarchy);

        expect(axisItems(dataSource.columnAxis())).toEqual([columnHierarchy, ML, rowHierarchy]);
        expect(measureListIndex(dataSource)).toBe(1);
    });

    // Bug 129570
    it('comes back at its index when its measures are removed and inserted again', async () => {
        const dataSource = await create();
        const [first, second] = measures.map((measure) => dataSource.getMeasure(measure));
        dataSource.setMeasureListIndex(0);

        dataSource.removeMeasureItem(first);
        dataSource.removeMeasureItem(second);
        expect(axisItems(dataSource.columnAxis()), 'no measure list without measures').toEqual([columnHierarchy]);
        dataSource.insertMeasureItem(0, first);
        dataSource.insertMeasureItem(1, second);

        expect(axisItems(dataSource.columnAxis())).toEqual([ML, columnHierarchy]);
        expect(measureListIndex(dataSource)).toBe(0);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });

    // Bug 129570
    it('comes back at its index when it is removed and its measures are inserted again', async () => {
        const dataSource = await create();
        const [first, second] = measures.map((measure) => dataSource.getMeasure(measure));
        dataSource.setMeasureListIndex(0);

        dataSource.removeColumnItem(dataSource.getMeasureList());
        expect(dataSource.measures(), 'removing the measure list removes its measures').toEqual([]);
        expect(axisItems(dataSource.columnAxis())).toEqual([columnHierarchy]);
        dataSource.insertMeasureItem(0, first);
        dataSource.insertMeasureItem(1, second);

        expect(axisItems(dataSource.columnAxis())).toEqual([ML, columnHierarchy]);
        expect(measureListIndex(dataSource)).toBe(0);
        expect(uniqueNames(dataSource.measures())).toEqual(measures);
    });
});
