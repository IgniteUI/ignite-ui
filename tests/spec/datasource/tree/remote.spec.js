// $.ig.TreeHierarchicalDataSource bound to a service: the parameters it sends to describe the tree
// (keys, levels and expansion) with remote paging, sorting and filtering, the expansion states it
// keeps for the service (persistExpansionStates), what it reads from the response's metadata, and a
// schema set after binding.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { remoteService } from '../remote/remote.js';
import { employees, ids, nextBind, remoteEmployees, treeResponse } from './tree.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** What every request of remoteEmployees() says about the tree, with the expansion depth `depth`. */
const treeParams = (depth = '3') => ({
    pk: 'employeeID',
    fk: 'PID',
    fkRootValue: '-1',
    propertyDataLevel: 'dataLevel',
    propertyExpanded: 'expanded',
    childDataKey: 'childData',
    initialExpandDepth: depth,
});

describe('$.ig.TreeHierarchicalDataSource remote requests', () => {
    it('asks for a page of the records of every level with remote paging of all levels', async () => {
        const requests = await remoteService('/api/employees', () => treeResponse(employees().slice(0, 3), { totalRecCount: 22 }));
        const dataSource = remoteEmployees({
            paging: { enabled: true, type: 'remote', pageSize: 3 },
            treeDS: { paging: { mode: 'allLevels' } },
        });

        await dataBound(dataSource);

        expect(requests.map((request) => request.query)).toEqual([{
            $skip: '0', $top: '3', $inlinecount: 'allpages', 'paging.mode': 'allLevels', 'paging.contextRowMode': 'none', ...treeParams(),
        }]);
        expect(ids(dataSource.flatDataView())).toEqual([0, 1, 2]);
        expect(dataSource.pageCount()).toBe(8);
    });

    it('sends the levels to sort with remote sorting', async () => {
        const requests = await remoteService('/api/employees', () => treeResponse(employees()));

        await dataBound(remoteEmployees({ sorting: { enabled: true, type: 'remote', expressions: [{ fieldName: 'employeeID', dir: 'asc' }] } }));

        expect(requests.map((request) => request.query)).toEqual([{
            $orderby: 'employeeID asc', 'sorting.fromLevel': '0', 'sorting.toLevel': '-1', ...treeParams(),
        }]);
    });

    it('sends the levels to filter and how to show the matches with remote filtering', async () => {
        const requests = await remoteService('/api/employees', () => treeResponse(employees()));

        await dataBound(remoteEmployees({ filtering: { enabled: true, type: 'remote', expressions: [{ fieldName: 'firstName', expr: 'Laura', cond: 'equals' }] } }));

        expect(requests.map((request) => request.query)).toEqual([{
            $filter: "tolower(firstName) eq 'laura'",
            'filtering.fromLevel': '0',
            'filtering.toLevel': '-1',
            __matchFiltering: '__matchFiltering',
            'filtering.displayMode': 'showWithAncestors',
            ...treeParams(),
        }]);
    });

    it.each([
        { label: 'dataLevelKey and expandedKey', keys: { propertyDataLevel: null, propertyExpanded: null, dataLevelKey: 'level', expandedKey: 'open' }, params: { dataLevelKey: 'level', expandedKey: 'open' } },
        { label: 'the deprecated propertyDataLevel and propertyExpanded', keys: { propertyDataLevel: 'level', propertyExpanded: 'open' }, params: { propertyDataLevel: 'level', propertyExpanded: 'open' } },
    ])('sends the names of the level and expansion properties under the names of the options that set them, $label', async ({ keys, params }) => {
        const requests = await remoteService('/api/employees', () => treeResponse(employees()));

        await dataBound(remoteEmployees({ treeDS: keys }));

        const { propertyDataLevel, propertyExpanded, ...others } = treeParams();
        expect(requests.map((request) => request.query)).toEqual([{ ...others, ...params }]);
    });
});

describe('$.ig.TreeHierarchicalDataSource persistExpansionStates', () => {
    /**
     * The employees, the way a service that keeps no state answers: it expands the records the
     * request lists as expanded (`listExpansionStates[<key>]=true`).
     */
    const expandingService = () => remoteService('/api/employees', (request) => {
        const params = new URL(request.url).searchParams;
        return treeResponse(employees().map((record) => {
            const state = params.get(`listExpansionStates[${record.employeeID}]`);
            return state === null ? record : { ...record, expanded: state === 'true' };
        }));
    });

    it('binds again when a record is toggled, and sends the states that differ from the initial ones', async () => {
        const requests = await expandingService();
        const dataSource = remoteEmployees({ treeDS: { persistExpansionStates: true, initialExpandDepth: 0 } });
        await dataBound(dataSource);
        expect(dataSource.findRecordByKey(0).expanded).toBe(false);

        let rebound = nextBind(dataSource);
        dataSource.toggleRow(0);
        await rebound;

        expect(requests.map((request) => request.query)).toEqual([
            treeParams('0'),
            { pk: 'employeeID', 'listExpansionStates[0]': 'true', ...treeParams('0') },
        ]);
        expect(dataSource.findRecordByKey(0).expanded).toBe(true);
        expect(ids(dataSource.flatDataView())).toEqual([0, 4, 5, 6, 7, 1, 2, 3]);

        rebound = nextBind(dataSource);
        dataSource.toggleRow(0);
        await rebound;

        // Collapsed again, the record has its initial state, which the service is not told.
        expect(requests[2].query).toEqual(treeParams('0'));
        expect(ids(dataSource.flatDataView())).toEqual([0, 1, 2, 3]);
    });
});

describe('$.ig.TreeHierarchicalDataSource metadata', () => {
    it('getParentRowsForRow returns the ancestors the service sent in the metadata', async () => {
        await remoteService('/api/employees', () => treeResponse(
            [{ employeeID: 4, PID: 0, firstName: 'Janet', lastName: 'Leverling', reportsTo: '0' }],
            { Metadata: { ancestors: [{ employeeID: 0, PID: -1, firstName: 'Andrew', lastName: 'Fuller', reportsTo: '-', dataLevel: 0 }] } },
        ));
        const dataSource = remoteEmployees();
        await dataBound(dataSource);

        const parents = dataSource.getParentRowsForRow({ employeeID: 4, PID: 0, firstName: 'Janet' });

        expect(parents.map(({ row, level }) => [row.employeeID, row.firstName, level])).toEqual([[0, 'Andrew', 0]]);
    });

    it('getFilteringMatchRecordsCount() returns the count of matches the service sent in the metadata', async () => {
        await remoteService('/api/employees', () => treeResponse(employees().slice(0, 6), { totalRecCount: 6, Metadata: { 'filtering.countRecords': 1 } }));
        const dataSource = remoteEmployees({ filtering: { type: 'remote', expressions: [{ fieldName: 'firstName', expr: 'Laura', cond: 'equals' }] } });

        await dataBound(dataSource);

        expect(dataSource.getFilteringMatchRecordsCount()).toBe(1);
    });

    it('getFilteringMatchRecordsCount() returns the total number of records without that count', async () => {
        await remoteService('/api/employees', () => treeResponse(employees().slice(0, 6), { totalRecCount: 6 }));
        const dataSource = remoteEmployees({ filtering: { type: 'remote', expressions: [{ fieldName: 'firstName', expr: 'Laura', cond: 'equals' }] } });

        await dataBound(dataSource);

        expect(dataSource.getFilteringMatchRecordsCount()).toBe(6);
    });
});

describe('$.ig.TreeHierarchicalDataSource schema set after binding', () => {
    // As igGrid does when it generates the schema from its columns: sets the schema, then
    // _initSchema() and _applySchema().
    it('types the records of the response by the new schema, and gives them their levels and expansion', async () => {
        await remoteService('/api/categories', () => treeResponse(
            [{ ID: 0, Name: 'Food', Price: '100', Category: [{ ID: 1, Name: 'Bread', Price: '101' }] }],
            { totalRecCount: 2 },
        ));
        const dataSource = new $.ig.TreeHierarchicalDataSource({
            dataSource: '/api/categories',
            primaryKey: 'ID',
            localSchemaTransform: false,
            responseDataKey: 'data.results',
            schema: { searchField: 'data.results', fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }] },
            treeDS: { childDataKey: 'Category', propertyDataLevel: 'dataLevel', propertyExpanded: 'expanded', initialExpandDepth: 0 },
        });
        await dataBound(dataSource);
        expect(dataSource.data()[0].Price).toBe('100');

        dataSource.settings.schema = new $.ig.DataSchema('json', {
            searchField: 'data.results',
            fields: [{ name: 'ID', type: 'number' }, { name: 'Name', type: 'string' }, { name: 'Price', type: 'number' }],
        });
        dataSource._initSchema();
        dataSource._applySchema(true);

        expect(dataSource.data()).toEqual([{
            ID: 0, Name: 'Food', Price: 100, expanded: false, dataLevel: 0,
            Category: [{ ID: 1, Name: 'Bread', Price: 101, expanded: false, dataLevel: 1 }],
        }]);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0]);
    });
});
