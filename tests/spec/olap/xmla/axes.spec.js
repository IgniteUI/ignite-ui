// igOlapXmlaDataSource ($.ig.OlapXmlaDataSource) against a fake XMLA server (xmla.js): putting
// hierarchies and measures on its columns, rows, filters and measures, placing its measure list, and
// expanding a member, with the statement it sends for each result.
import { describe, expect, it } from 'vitest';
import {
    axisCaptions, axisNames, axisTuples, initialized, loadXmlaDataSource, resultCells, uniqueNames, updated, xmlaDataSource,
} from '../olap.js';
import { CATALOG, CUBE, crossJoin, mdx, set, xmlaServer } from './xmla.js';

const $ = await loadXmlaDataSource();

const PRODUCTS = '[Product].[Product Categories]';
const ALL_PRODUCTS = `${PRODUCTS}.[All Products]`;
const CALENDAR_YEAR = '[Date].[Calendar Year]';
const ALL_PERIODS = `${CALENDAR_YEAR}.[All Periods]`;
const RESELLER_SALES = '[Measures].[Reseller Sales Amount]';
const INTERNET_SALES = '[Measures].[Internet Sales Amount]';
const SALES_QUOTA = '[Measures].[Sales Amount Quota]';
const CUSTOMER_COUNT = '[Measures].[Customer Count]';
const DISCOUNT = '[Measures].[Discount Amount]';

/** A data source of the Adventure Works cube, initialized. */
const adventureWorksDataSource = () => xmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE });

/** The items of an axis of the data source: the unique names of its hierarchies, `MeasureList` for its measure list. */
const axisItems = (items) => items.map((item) => (item instanceof $.ig.MeasureList ? 'MeasureList' : item.uniqueName()));

describe('igOlapXmlaDataSource: rows, columns, measures and filters', () => {
    it('asks for a new result for each hierarchy and measure it is given, and reads its axes and cells', async () => {
        const columns = mdx({ columns: set(ALL_PRODUCTS) });
        const withMeasure = mdx({ columns: set(ALL_PRODUCTS), where: INTERNET_SALES });
        const withRows = mdx({ columns: set(ALL_PRODUCTS), rows: set(ALL_PERIODS), where: INTERNET_SALES });
        const fake = await xmlaServer({ execute: {
            [columns]: { columns: [[ALL_PRODUCTS]], cells: ['80450596.9823'] },
            [withMeasure]: { columns: [[ALL_PRODUCTS]], cells: ['29358677.2207'] },
            [withRows]: { columns: [[ALL_PRODUCTS]], rows: [[ALL_PERIODS]], cells: [['29358677.2207']] },
        } });
        const dataSource = await adventureWorksDataSource();

        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));
        let result = await updated(dataSource);
        expect(fake.statements()).toEqual([columns]);
        expect(axisNames(result)).toEqual(['Axis0', 'SlicerAxis']);
        expect(axisTuples(result, 0)).toEqual([[ALL_PRODUCTS]]);
        expect(axisCaptions(result, 0)).toEqual([['All Products']]);
        expect(resultCells(result), 'the default measure').toEqual([{ ordinal: 0, value: '80450596.9823' }]);

        dataSource.addMeasureItem(dataSource.getMeasure(INTERNET_SALES));
        result = await updated(dataSource);
        expect(fake.statements()).toEqual([columns, withMeasure]);
        expect(axisNames(result)).toEqual(['Axis0', 'SlicerAxis']);
        expect(axisTuples(result, 0)).toEqual([[ALL_PRODUCTS]]);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '29358677.2207' }]);

        dataSource.addRowItem(dataSource.getHierarchy(CALENDAR_YEAR));
        result = await updated(dataSource);
        expect(fake.statements()).toEqual([columns, withMeasure, withRows]);
        expect(axisNames(result)).toEqual(['Axis0', 'Axis1', 'SlicerAxis']);
        expect(axisTuples(result, 0)).toEqual([[ALL_PRODUCTS]]);
        expect(axisTuples(result, 1)).toEqual([[ALL_PERIODS]]);
        expect(axisCaptions(result, 1)).toEqual([['All Periods']]);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '29358677.2207' }]);
    });

    it('goes back to the default measure when its measure is removed', async () => {
        const defaultMeasure = mdx({ columns: set(ALL_PRODUCTS) });
        const quota = mdx({ columns: set(ALL_PRODUCTS), where: SALES_QUOTA });
        const fake = await xmlaServer({ execute: {
            [defaultMeasure]: { columns: [[ALL_PRODUCTS]], cells: ['80450596.9823'] },
            [quota]: { columns: [[ALL_PRODUCTS]], cells: ['114253550'] },
        } });
        const dataSource = await adventureWorksDataSource();
        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));
        await updated(dataSource);

        dataSource.addMeasureItem(dataSource.getMeasure(SALES_QUOTA));
        let result = await updated(dataSource);
        expect(uniqueNames(dataSource.measures())).toEqual([SALES_QUOTA]);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '114253550' }]);

        dataSource.removeMeasureItem(dataSource.getMeasure(SALES_QUOTA));
        result = await updated(dataSource);
        expect(dataSource.measures()).toEqual([]);
        expect(fake.statements()).toEqual([defaultMeasure, quota, defaultMeasure]);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '80450596.9823' }]);
    });

    it('removes columns, rows and measures', async () => {
        const columns = mdx({ columns: set(ALL_PRODUCTS) });
        const columnsAndRows = mdx({ columns: set(ALL_PRODUCTS), rows: set(ALL_PERIODS) });
        const withMeasure = mdx({ columns: set(ALL_PRODUCTS), rows: set(ALL_PERIODS), where: INTERNET_SALES });
        // With one axis left, its hierarchies go on the columns.
        const rowsOnly = mdx({ columns: set(ALL_PERIODS), where: INTERNET_SALES });
        const measureOnly = mdx({ where: INTERNET_SALES });
        const fake = await xmlaServer({ execute: {
            [columns]: { columns: [[ALL_PRODUCTS]], cells: ['80450596.9823'] },
            [columnsAndRows]: { columns: [[ALL_PRODUCTS]], rows: [[ALL_PERIODS]], cells: [['80450596.9823']] },
            [withMeasure]: { columns: [[ALL_PRODUCTS]], rows: [[ALL_PERIODS]], cells: [['29358677.2207']] },
            [rowsOnly]: { columns: [[ALL_PERIODS]], cells: ['29358677.2207'] },
            [measureOnly]: { cells: ['29358677.2207'] },
        } });
        const dataSource = await adventureWorksDataSource();
        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));
        await updated(dataSource);
        dataSource.addRowItem(dataSource.getHierarchy(CALENDAR_YEAR));
        await updated(dataSource);
        dataSource.addMeasureItem(dataSource.getMeasure(INTERNET_SALES));
        await updated(dataSource);
        expect(uniqueNames(dataSource.columnAxis())).toEqual([PRODUCTS]);
        expect(uniqueNames(dataSource.rowAxis())).toEqual([CALENDAR_YEAR]);
        expect(uniqueNames(dataSource.measures())).toEqual([INTERNET_SALES]);

        dataSource.removeColumnItem(dataSource.getHierarchy(PRODUCTS));
        let result = await updated(dataSource);
        expect(dataSource.columnAxis()).toEqual([]);
        expect(uniqueNames(dataSource.rowAxis())).toEqual([CALENDAR_YEAR]);
        expect(axisTuples(result, 0)).toEqual([[ALL_PERIODS]]);

        dataSource.removeRowItem(dataSource.getHierarchy(CALENDAR_YEAR));
        result = await updated(dataSource);
        expect(dataSource.rowAxis()).toEqual([]);
        expect(uniqueNames(dataSource.measures())).toEqual([INTERNET_SALES]);
        expect(axisNames(result)).toEqual(['SlicerAxis']);
        expect(resultCells(result)).toEqual([{ ordinal: 0, value: '29358677.2207' }]);

        dataSource.removeMeasureItem(dataSource.getMeasure(INTERNET_SALES));
        result = await updated(dataSource);
        expect(dataSource.measures()).toEqual([]);
        expect(result.isEmpty(), 'nothing to show').toBe(true);
        expect(fake.statements(), 'no statement for an empty result').toEqual([columns, columnsAndRows, withMeasure, rowsOnly, measureOnly]);
    });

    it('adds and removes a filter', async () => {
        const city = '[Geography].[City]';
        const columns = mdx({ columns: set(ALL_PRODUCTS) });
        const fake = await xmlaServer({ execute: { [columns]: { columns: [[ALL_PRODUCTS]], cells: ['80450596.9823'] } } });
        const dataSource = await adventureWorksDataSource();
        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));
        await updated(dataSource);

        dataSource.addFilterItem(dataSource.getHierarchy(city));
        await updated(dataSource);
        expect(uniqueNames(dataSource.filters())).toEqual([city]);
        expect(dataSource.filters()[0].name()).toBe('City');

        dataSource.removeFilterItem(dataSource.getHierarchy(city));
        await updated(dataSource);
        expect(dataSource.filters()).toEqual([]);
        // A filter with all its members selected does not restrict the result.
        expect(fake.statements()).toEqual([columns, columns, columns]);
    });
});

describe('igOlapXmlaDataSource: the measure list', () => {
    it('puts two measures or more in a measure list on the columns, or on the rows', async () => {
        const columns = mdx({ columns: set(ALL_PRODUCTS), where: RESELLER_SALES });
        const measureListOnColumns = mdx({ columns: crossJoin(set(ALL_PRODUCTS), set(RESELLER_SALES, CUSTOMER_COUNT)) });
        const measureListOnRows = mdx({ columns: set(ALL_PRODUCTS), rows: set(RESELLER_SALES, CUSTOMER_COUNT, DISCOUNT) });
        const fake = await xmlaServer({ execute: {
            [columns]: { columns: [[ALL_PRODUCTS]], cells: ['80450596.9823'] },
            [measureListOnColumns]: { columns: [[ALL_PRODUCTS, RESELLER_SALES], [ALL_PRODUCTS, CUSTOMER_COUNT]], cells: ['80450596.9823', '18484'] },
            [measureListOnRows]: {
                columns: [[ALL_PRODUCTS]], rows: [[RESELLER_SALES], [CUSTOMER_COUNT], [DISCOUNT]], cells: [['80450596.9823'], ['18484'], ['527507.9262']],
            },
        } });
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE });
        dataSource.setMeasureListLocation('columns');
        await initialized(dataSource);
        expect(dataSource.measures()).toEqual([]);
        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));

        dataSource.addMeasureItem(dataSource.getMeasure(RESELLER_SALES));
        await updated(dataSource);
        expect(uniqueNames(dataSource.measures())).toEqual([RESELLER_SALES]);
        expect(axisItems(dataSource.columnAxis()), 'no measure list for one measure').toEqual([PRODUCTS]);

        dataSource.addMeasureItem(dataSource.getMeasure(CUSTOMER_COUNT));
        let result = await updated(dataSource);
        expect(uniqueNames(dataSource.measures())).toEqual([RESELLER_SALES, CUSTOMER_COUNT]);
        expect(axisItems(dataSource.columnAxis())).toEqual([PRODUCTS, 'MeasureList']);
        expect(dataSource.rowAxis()).toEqual([]);
        expect(axisTuples(result, 0)).toEqual([[ALL_PRODUCTS, RESELLER_SALES], [ALL_PRODUCTS, CUSTOMER_COUNT]]);

        dataSource.setMeasureListLocation('rows');
        dataSource.addMeasureItem(dataSource.getMeasure(DISCOUNT));
        result = await updated(dataSource);
        expect(uniqueNames(dataSource.measures())).toEqual([RESELLER_SALES, CUSTOMER_COUNT, DISCOUNT]);
        expect(axisItems(dataSource.columnAxis())).toEqual([PRODUCTS]);
        expect(axisItems(dataSource.rowAxis())).toEqual(['MeasureList']);
        expect(axisTuples(result, 1)).toEqual([[RESELLER_SALES], [CUSTOMER_COUNT], [DISCOUNT]]);
        expect(fake.statements()).toEqual([columns, measureListOnColumns, measureListOnRows]);
    });

    it('moves the measure list to the index it is set to', async () => {
        const measures = set(CUSTOMER_COUNT, SALES_QUOTA);
        const afterProducts = mdx({ columns: crossJoin(set(ALL_PRODUCTS), measures) });
        const beforeProducts = mdx({ columns: crossJoin(measures, set(ALL_PRODUCTS)) });
        const fake = await xmlaServer({ execute: {
            [afterProducts]: { columns: [[ALL_PRODUCTS, CUSTOMER_COUNT], [ALL_PRODUCTS, SALES_QUOTA]], cells: ['18484', '114253550'] },
            [beforeProducts]: { columns: [[CUSTOMER_COUNT, ALL_PRODUCTS], [SALES_QUOTA, ALL_PRODUCTS]], cells: ['18484', '114253550'] },
        } });
        const dataSource = await adventureWorksDataSource();
        dataSource.addColumnItem(dataSource.getHierarchy(PRODUCTS));
        dataSource.addMeasureItem(dataSource.getMeasure(CUSTOMER_COUNT));
        dataSource.addMeasureItem(dataSource.getMeasure(SALES_QUOTA));
        await updated(dataSource);
        expect(axisItems(dataSource.columnAxis()), 'after the hierarchies by default').toEqual([PRODUCTS, 'MeasureList']);

        dataSource.setMeasureListIndex(0);
        const result = await updated(dataSource);
        expect(axisItems(dataSource.columnAxis())).toEqual(['MeasureList', PRODUCTS]);
        expect(axisTuples(result, 0)).toEqual([[CUSTOMER_COUNT, ALL_PRODUCTS], [SALES_QUOTA, ALL_PRODUCTS]]);
        expect(fake.statements()).toEqual([afterProducts, beforeProducts]);
    });
});

describe('igOlapXmlaDataSource: expanding members', () => {
    it('asks for the children of the member it expands and shows them after it', async () => {
        const promotions = '[Promotion].[Promotion Category]';
        const allPromotions = `${promotions}.[All Promotions]`;
        const children = ['Customer', 'No Discount', 'Reseller'].map((name) => `${promotions}.[Promotion Category].&[${name}]`);
        const columns = mdx({ columns: set(allPromotions) });
        const expansion = mdx({ columns: `AddCalculatedMembers({${allPromotions}.Children})` });
        const fake = await xmlaServer({ execute: {
            [columns]: { columns: [[allPromotions]], cells: ['80450596.9823'] },
            [expansion]: { columns: children.map((child) => [child]), cells: ['6309.9', '79983215.8302', '461071.2521'] },
        } });
        const dataSource = await adventureWorksDataSource();
        dataSource.addColumnItem(dataSource.getHierarchy(promotions));
        let result = await updated(dataSource);
        expect(axisNames(result)).toEqual(['Axis0', 'SlicerAxis']);
        expect(dataSource.measures()).toEqual([]);

        dataSource.expandTupleMember('Axis0', 0, 0);
        result = await updated(dataSource);
        expect(fake.discovers().slice(9)).toEqual([
            `MDSCHEMA_MEMBERS CATALOG_NAME=${CATALOG} CUBE_NAME=${CUBE} LEVEL_UNIQUE_NAME=${promotions}.[Promotion Category]`,
        ]);
        expect(fake.statements()).toEqual([columns, expansion]);
        expect(axisTuples(result, 0)).toEqual([[allPromotions], ...children.map((child) => [child])]);
        expect(resultCells(result).map(({ value }) => value)).toEqual(['80450596.9823', '6309.9', '79983215.8302', '461071.2521']);
    });
});
