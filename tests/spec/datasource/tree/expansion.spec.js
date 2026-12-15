// $.ig.TreeHierarchicalDataSource expanding and collapsing records: by their index in the flat view,
// by their key, toggled, and the properties that hold the level and the expansion.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bound, EMPLOYEES_SHOWN, employeeFields, employeesDataSource, ids, productsDataSource } from './tree.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.TreeHierarchicalDataSource expansion', () => {
    it.each([
        { index: 0, key: 0, shown: [0, 17, 19, 20] },
        { index: 4, key: 19, shown: [0, 15, 16, 17, 19] },
    ])('setExpandedStateByRowIndex($index, false) collapses the record at that index of the flat view, the one with the key $key', ({ index, key, shown }) => {
        const dataSource = bound(productsDataSource());

        dataSource.setExpandedStateByRowIndex(index, false);

        expect(dataSource.findRecordByKey(key).expanded).toBe(false);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual(shown);
    });

    it('setExpandedStateByPrimaryKey collapses and expands the record with that key', () => {
        const dataSource = bound(productsDataSource());
        expect(dataSource.findRecordByKey(19).expanded).toBe(true);

        dataSource.setExpandedStateByPrimaryKey(19, false);

        expect(dataSource.findRecordByKey(19).expanded).toBe(false);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 15, 16, 17, 19]);

        dataSource.setExpandedStateByPrimaryKey(19, true);

        expect(dataSource.findRecordByKey(19).expanded).toBe(true);
        expect(ids(dataSource.flatDataView(), 'ID')).toEqual([0, 15, 16, 17, 19, 20]);
    });

    it('getExpandStateById returns whether the record with that key is expanded, and nothing for a key that is not in the data', () => {
        const dataSource = bound(productsDataSource());

        expect(dataSource.getExpandStateById(19)).toBe(true);

        dataSource.setExpandedStateByPrimaryKey(19, false);

        expect(dataSource.getExpandStateById(19)).toBe(false);
        expect(dataSource.getExpandStateById(99)).toBeUndefined();
    });

    it('toggleRow collapses an expanded record and expands it again, with the records under it', () => {
        const dataSource = bound(employeesDataSource());
        expect(dataSource.findRecordByKey(0).expanded).toBe(true);

        dataSource.toggleRow(0);

        expect(dataSource.findRecordByKey(0).expanded).toBe(false);
        expect(dataSource.getFlatData()[0].expanded).toBe(false);
        expect(ids(dataSource.flatDataView())).toEqual(EMPLOYEES_SHOWN.filter((id) => ![4, 8, 9, 10, 5, 6, 7].includes(id)));

        dataSource.toggleRow(0);

        expect(dataSource.findRecordByKey(0).expanded).toBe(true);
        expect(ids(dataSource.flatDataView())).toEqual(EMPLOYEES_SHOWN);
    });

    it.each([
        { label: 'dataLevelKey and expandedKey', keys: { dataLevelKey: 'level', expandedKey: 'open' } },
        { label: 'the deprecated propertyDataLevel and propertyExpanded', keys: { propertyDataLevel: 'level', propertyExpanded: 'open' } },
    ])('keeps the level and the expansion in the properties named by $label', ({ keys }) => {
        const dataSource = bound(new $.ig.TreeHierarchicalDataSource({
            dataSource: [
                { employeeID: 0, PID: -1, firstName: 'Andrew' },
                { employeeID: 1, PID: 0, firstName: 'Janet' },
            ],
            primaryKey: 'employeeID',
            schema: { fields: employeeFields() },
            treeDS: { foreignKey: 'PID', foreignKeyRootValue: -1, childDataKey: 'childData', initialExpandDepth: 3, ...keys },
        }));
        const flat = () => dataSource.getFlatData().map((record) => [record.employeeID, record.level, record.open]);

        expect(flat()).toEqual([[0, 0, true], [1, 1, true]]);

        dataSource.toggleRow(0);

        expect(flat()).toEqual([[0, 0, false], [1, 1, true]]);
        expect(ids(dataSource.flatDataView())).toEqual([0]);
    });
});
