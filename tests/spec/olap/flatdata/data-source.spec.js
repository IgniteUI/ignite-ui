// igOlapFlatDataSource ($.ig.OlapFlatDataSource): initializing it, finding the elements of its
// metadata, and putting hierarchies and measures on its rows, columns, filters and measures.
import { describe, expect, it } from 'vitest';
import { people, testCube } from '../data.js';
import { axisTuples, flatDataSource, initialized, loadFlatDataSource, uniqueNames, updated } from '../olap.js';

const $ = await loadFlatDataSource();

/** A data source of the test cube over the two people, initialized. */
const testDataSource = () => flatDataSource({ dataSource: people(), metadata: testCube() });

describe('igOlapFlatDataSource: initialization and metadata', () => {
    it('is initialized once initialize() resolves, with the metadata tree of the cube', async () => {
        const dataSource = new $.ig.OlapFlatDataSource({ dataSource: people(), metadata: testCube() });
        expect(dataSource.isInitialized()).toBe(false);

        const tree = await initialized(dataSource);

        expect(dataSource.isInitialized()).toBe(true);
        expect(dataSource.metadataTree()).toBe(tree);
        expect(tree.caption()).toBe('CubeCaption');
        expect(tree.children().map((child) => child.caption())).toEqual(['Measures', 'Caption1', 'Caption2']);
    });

    it('finds a dimension by its unique name', async () => {
        const dataSource = await testDataSource();

        const dimension = dataSource.getDimension('[DName1]');

        expect([dimension.uniqueName(), dimension.name(), dimension.caption()]).toEqual(['[DName1]', 'DName1', 'Caption1']);
    });

    it('finds a hierarchy by its unique name, of the dimension that name gives', async () => {
        const dataSource = await testDataSource();

        const hierarchy = dataSource.getHierarchy('[DName1].[HName1]');
        // DName1 and DName2 both have a hierarchy named HName2.
        const other = dataSource.getHierarchy('[DName2].[HName2]');

        expect([hierarchy.uniqueName(), hierarchy.name(), hierarchy.caption(), hierarchy.dimensionUniqueName()])
            .toEqual(['[DName1].[HName1]', 'HName1', 'Caption1', '[DName1]']);
        expect([other.uniqueName(), other.caption(), other.dimensionUniqueName()]).toEqual(['[DName2].[HName2]', 'Caption3', '[DName2]']);
    });

    it('finds a level by its unique name', async () => {
        const dataSource = await testDataSource();

        const level = dataSource.getLevel('[DName1].[HName1].[LName1]');

        expect([level.uniqueName(), level.name(), level.caption(), level.hierarchyUniqueName()])
            .toEqual(['[DName1].[HName1].[LName1]', 'LName1', 'Caption1', '[DName1].[HName1]']);
    });

    it('finds a measure by its unique name', async () => {
        const dataSource = await testDataSource();

        const measure = dataSource.getMeasure('[Measures].[Name1]');

        expect([measure.uniqueName(), measure.name(), measure.caption()]).toEqual(['[Measures].[Name1]', 'Name1', 'Caption1']);
    });
});

describe('igOlapFlatDataSource: rows, columns, filters and measures', () => {
    it('adds, inserts and removes measures', async () => {
        const dataSource = await testDataSource();
        const measure1 = dataSource.getMeasure('[Measures].[Name1]');
        const measure2 = dataSource.getMeasure('[Measures].[Name2]');

        dataSource.addMeasureItem(measure2);
        expect(uniqueNames(dataSource.measures())).toEqual(['[Measures].[Name2]']);

        dataSource.insertMeasureItem(0, measure1);
        expect(uniqueNames(dataSource.measures())).toEqual(['[Measures].[Name1]', '[Measures].[Name2]']);

        dataSource.removeMeasureItem(measure1);
        dataSource.removeMeasureItem(measure2);
        expect(dataSource.measures()).toEqual([]);
    });

    it('puts the measures in a measure list on the columns once there are two of them', async () => {
        const dataSource = await testDataSource();

        dataSource.addMeasureItem(dataSource.getMeasure('[Measures].[Name2]'));
        expect(dataSource.getMeasureList()).toBeNull();
        expect(dataSource.columnAxis()).toEqual([]);

        dataSource.addMeasureItem(dataSource.getMeasure('[Measures].[Name1]'));
        const measureList = dataSource.getMeasureList();

        expect(measureList).toBeInstanceOf($.ig.MeasureList);
        expect(uniqueNames(measureList.measures())).toEqual(['[Measures].[Name2]', '[Measures].[Name1]']);
        expect(dataSource.columnAxis()).toHaveLength(1);
        expect(dataSource.columnAxis()[0]).toBe(measureList);
    });

    it.each([
        { area: 'columns', add: 'addColumnItem', insert: 'insertColumnItem', remove: 'removeColumnItem', items: 'columnAxis' },
        { area: 'rows', add: 'addRowItem', insert: 'insertRowItem', remove: 'removeRowItem', items: 'rowAxis' },
        { area: 'filters', add: 'addFilterItem', insert: 'insertFilterItem', remove: 'removeFilterItem', items: 'filters' },
    ])('adds, inserts and removes hierarchies on the $area', async ({ add, insert, remove, items }) => {
        const dataSource = await testDataSource();
        const hierarchy1 = dataSource.getHierarchy('[DName1].[HName1]');
        const hierarchy2 = dataSource.getHierarchy('[DName1].[HName2]');

        dataSource[add](hierarchy1);
        expect(uniqueNames(dataSource[items]())).toEqual(['[DName1].[HName1]']);

        dataSource[insert](0, hierarchy2);
        expect(uniqueNames(dataSource[items]())).toEqual(['[DName1].[HName2]', '[DName1].[HName1]']);

        dataSource[remove](hierarchy2);
        expect(uniqueNames(dataSource[items]())).toEqual(['[DName1].[HName1]']);

        dataSource[remove](hierarchy1);
        expect(dataSource[items]()).toEqual([]);
    });

    it('fails to update while a hierarchy is in two places, and updates once it is in one', async () => {
        const dataSource = await testDataSource();
        const hierarchy = dataSource.getHierarchy('[DName1].[HName1]');
        const inUse = /the \[DName1\]\.\[HName1\] hierarchy is used/;

        dataSource.addFilterItem(hierarchy);
        dataSource.addFilterItem(hierarchy);
        await expect(updated(dataSource), 'twice in the filters').rejects.toThrow(inUse);

        dataSource.removeFilterItem(hierarchy);
        dataSource.addColumnItem(hierarchy);
        await expect(updated(dataSource), 'in the filters and the columns').rejects.toThrow(inUse);

        dataSource.removeFilterItem(hierarchy);
        dataSource.addColumnItem(hierarchy);
        await expect(updated(dataSource), 'twice in the columns').rejects.toThrow(inUse);

        dataSource.removeColumnItem(hierarchy);
        dataSource.addRowItem(hierarchy);
        await expect(updated(dataSource), 'in the columns and the rows').rejects.toThrow(inUse);

        dataSource.removeColumnItem(hierarchy);
        const result = await updated(dataSource);
        expect(axisTuples(result, 0), 'only in the rows').toEqual([['[DName1].[HName1].[LName1].&[All Names]']]);
    });
});
