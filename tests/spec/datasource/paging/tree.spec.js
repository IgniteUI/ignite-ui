// $.ig.TreeHierarchicalDataSource local paging in its default mode, rootLevelOnly: the pages hold root
// records, and the records under them, expanded or not, count neither as records nor as pages.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { employees } from '../data.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/**
 * A TreeHierarchicalDataSource of the 22 employees (data.js), four of them at the root, with two
 * levels expanded and local paging, three records to a page.
 */
function pagedEmployees() {
    const dataSource = new $.ig.TreeHierarchicalDataSource({
        dataSource: employees(),
        primaryKey: 'employeeId',
        paging: { enabled: true, type: 'local', pageSize: 3 },
        treeDS: { foreignKey: 'supervisorId', foreignKeyRootValue: -1, initialExpandDepth: 2, childDataKey: 'childData' },
        schema: {
            fields: [
                { name: 'employeeId', type: 'number' },
                { name: 'supervisorId', type: 'number' },
                { name: 'firstName', type: 'string' },
                { name: 'lastName', type: 'string' },
                { name: 'Category', type: 'object', mapper: (record) => record.Category.ID },
            ],
        },
    });
    dataSource.dataBind();
    return dataSource;
}

const firstNames = (dataSource) => dataSource.dataView().map((record) => record.firstName);

describe('$.ig.TreeHierarchicalDataSource local paging of the root records', () => {
    it('counts the root records and pages them, with the records under them', () => {
        const dataSource = pagedEmployees();

        expect(dataSource.totalLocalRecordsCount()).toBe(4);
        expect(dataSource.pageCount()).toBe(2);
        expect(firstNames(dataSource)).toEqual(['Andrew', 'Jonathan', 'Nancy']);
        expect(dataSource.dataView()[0].childData.map((record) => record.firstName)).toEqual(['Janet', 'Laura', 'Margaret', 'Michael']);

        dataSource.nextPage();

        expect(firstNames(dataSource)).toEqual(['Steven']);
    });

    // Bug 228594: after a record was updated, the pages were counted by the visible records of all
    // levels instead of by the root records, because committing a change recounted the records.
    // An update with paging no longer recounts them; committing an inserted child record still
    // does, so the second test is the one that sees the defect if it comes back.
    it('still counts only the root records after a record is updated', () => {
        const dataSource = pagedEmployees();

        dataSource.updateRow(4, { lastName: 'Leverling-Fuller' }, true);

        expect(dataSource.findRecordByKey(4).lastName).toBe('Leverling-Fuller');
        expect(dataSource.totalLocalRecordsCount()).toBe(4);
        expect(dataSource.pageCount()).toBe(2);
    });

    it('still counts only the root records after a child record is inserted', () => {
        const dataSource = pagedEmployees();
        const alice = { employeeId: 22, supervisorId: 1, firstName: 'Alice', lastName: 'Newman', Category: { ID: 0, Name: 'Name' } };

        dataSource.insertRow(22, alice, 0, true, 1);

        expect(dataSource.findRecordByKey(1).childData.map((record) => record.firstName)).toEqual(['Alice']);
        expect(dataSource.totalLocalRecordsCount()).toBe(4);
        expect(dataSource.pageCount()).toBe(2);
    });
});
