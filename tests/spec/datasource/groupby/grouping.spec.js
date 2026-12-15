// How $.ig.DataSource groups its records: by the sorting expressions marked `isGroupBy`, into a group
// record for each value followed by the records of that value or by its subgroups (see groupby.js),
// with the data sorted by the same expressions; and what it groups by: the value of a field's mapper,
// the time of a date, and, when sorting is remote, the records of a local array in their own order.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { BASIC, groupedBy, kinds, layout, productFields, products, productsDataSource } from './groupby.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** productsDataSource() grouped by the Id, descending, and bound. */
function groupedByIdDesc() {
    return productsDataSource({ grouped: groupedBy(['Id'], 'desc') }).dataBind();
}

describe('$.ig.DataSource group-by: grouping', () => {
    it('groups the records by a grouped expression when it is bound, one group per value, and sorts the data by it', () => {
        const dataSource = groupedByIdDesc();

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 3', 3, 'Id: 2', 2, 'Id: 1', 1, 'Id: 0', 0]);
        const { groups } = kinds(dataSource.groupByDataView());
        expect(groups.map((group) => [group.level, group.len, ids(group.recs, 'Id')])).toEqual([[0, 1, [3]], [0, 1, [2]], [0, 1, [1]], [0, 1, [0]]]);
        // A group's id is its field and the hash code of its value as text: that of "3" is its
        // character code, 51.
        expect(groups[0].id).toBe('Id:51');
        expect(ids(dataSource.data(), 'Id')).toEqual([3, 2, 1, 0]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([3, 2, 1, 0]);
        expect(dataSource.isGroupByApplied()).toBe(true);
    });

    it('ignores the grouped expressions of other layouts', () => {
        // A hierarchical grid's child layout names its own expressions; the data source of no layout
        // leaves them out, so it groups by the Id alone, although the other layout's comes first.
        const otherLayout = { fieldName: 'OtherID', isGroupBy: true, dir: 'desc', layout: 'SomeLayout' };
        const dataSource = productsDataSource({ grouped: [otherLayout, ...groupedBy(['Id'], 'desc')] });

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Id: 3', 3, 'Id: 2', 2, 'Id: 1', 1, 'Id: 0', 0]);
        expect(dataSource.groupByDataView()[0]).toMatchObject({ id: 'Id:51', level: 0, len: 1 });
        expect(ids(dataSource.data(), 'Id')).toEqual([3, 2, 1, 0]);
        expect(dataSource.isGroupByApplied()).toBe(true);
        expect(dataSource.isGroupByApplied([otherLayout])).toBe(false);
    });

    it('nests a group for each further grouped expression', () => {
        const dataSource = groupedByIdDesc();

        dataSource.sort(groupedBy(['Id', 'ProductName'], 'desc'));

        expect(layout(dataSource.groupByDataView())).toEqual([
            'Id: 3', 'ProductName: product name 3', 3,
            'Id: 2', 'ProductName: product name 2', 2,
            'Id: 1', 'ProductName: product name 1', 1,
            'Id: 0', 'ProductName: product name 0', 0,
        ]);
        expect(kinds(dataSource.groupByDataView()).groups.map((group) => group.level)).toEqual([0, 1, 0, 1, 0, 1, 0, 1]);
        expect(ids(dataSource.data(), 'Id')).toEqual([3, 2, 1, 0]);
    });

    it('groups by the grouped expressions only, and sorts the records of a group by the others', () => {
        const dataSource = groupedByIdDesc();

        // Every product has the Price 1: one group, in which the Id orders the records.
        dataSource.sort([...groupedBy(['Price']), { fieldName: 'Id', dir: 'asc' }]);

        expect(layout(dataSource.groupByDataView())).toEqual(['Price: 1', 0, 1, 2, 3]);
        expect(ids(dataSource.data(), 'Id')).toEqual([0, 1, 2, 3]);
        expect(ids(dataSource.dataView(), 'Id')).toEqual([0, 1, 2, 3]);
    });

    it('groups by the value the mapper of a field returns', () => {
        // The products of the Ids 0 to 3 are in the categories 0, 1, 2 and 0.
        const dataSource = productsDataSource({
            schema: {
                fields: [
                    ...productFields(BASIC).filter(({ name }) => name !== 'ProductDescription'),
                    { name: 'Category', type: 'object', mapper: (record) => record.Category.Name },
                ],
            },
            grouped: groupedBy(['Category'], 'desc'),
        });

        dataSource.dataBind();

        expect(layout(dataSource.groupByData())).toEqual(['Category: Category 2', 2, 'Category: Category 1', 1, 'Category: Category 0', 0, 3]);
        expect(dataSource.data().map((record) => record.Category.Name)).toEqual(['Category 2', 'Category 1', 'Category 0', 'Category 0']);
    });

    it('groups a date field by the time of each date', () => {
        // The product of the Id n has the Date n milliseconds after the epoch.
        const dataSource = productsDataSource({ sorting: { type: 'local', enabled: true }, grouped: groupedBy(['Date']) });

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Date: 0', 0, 'Date: 1', 1, 'Date: 2', 2, 'Date: 3', 3]);
        expect(kinds(dataSource.groupByData()).groups.map((group) => group.val)).toEqual([0, 1, 2, 3]);
        expect(dataSource.groupByData()).toHaveLength(8);
    });

    // Bug 224258: the child layouts of a hierarchical grid are bound to local arrays, and grouped
    // remotely. The old test read the group-by data of another data source.
    it('groups the records of a local array in their own order when sorting is remote', () => {
        let shown;
        const callback = vi.fn((success, error, dataSource) => {
            shown = layout(dataSource.groupByDataView());
        });
        const dataSource = new $.ig.DataSource({
            schema: { fields: productFields(BASIC).filter(({ name }) => name !== 'Date'), searchField: 'records' },
            filtering: { enabled: true, type: 'local' },
            paging: { enabled: true, type: 'local', pageSize: 5 },
            sorting: { enabled: true, type: 'remote', expressions: groupedBy(['Id'], 'desc'), defaultFields: groupedBy(['Id'], 'desc') },
            dataSource: products(10),
            responseDataKey: 'records',
            callback,
        });

        dataSource.dataBind();

        expect(callback).toHaveBeenCalledOnce();
        expect(callback.mock.calls[0][0]).toBe(true);
        // The first page of five: the products 0, 1 and 2 with their group records, not sorted.
        expect(shown).toEqual(['Id: 0', 0, 'Id: 1', 1, 'Id: 2']);
        expect(dataSource.groupByData()).toHaveLength(20);
    });

    // Bug 248224: the data source decided from the first group whether a field holds dates, so a
    // missing date after the first one threw, and one before it left the other values dates.
    it.each([
        { label: 'last', missing: 4 },
        { label: 'first', missing: 0 },
    ])('groups a date field by the time of each date when the $label record has none', ({ missing }) => {
        const days = [[2017, 12, 27], [2017, 12, 28], [2017, 1, 27], [2018, 12, 27]];
        const records = days.map(([year, month, day], index) => ({ Column1: `Test Data ${index}`, Column3: `${month}/${day}/${year}` }));
        records.splice(missing, 0, { Column1: 'Test Data without a date' });
        const dataSource = new $.ig.DataSource({
            schema: { fields: [{ name: 'Column1' }, { name: 'Column3', type: 'date' }] },
            sorting: { expressions: [] },
            dataSource: records,
        });
        dataSource.dataBind();

        dataSource.settings.sorting.expressions.push({ fieldName: 'Column3', dir: 'desc', isGroupBy: true });
        expect(() => dataSource.dataBind()).not.toThrow();

        // Sorting is remote by default: the records keep their order, each date in a group of its own,
        // and the record without a date (null, once the schema has typed it) in one of null.
        const times = days.map(([year, month, day]) => new Date(year, month - 1, day).getTime());
        times.splice(missing, 0, null);
        const { groups } = kinds(dataSource.groupByData());
        expect(groups.map((group) => group.val)).toEqual(times);
        expect(groups.map((group) => group.recs.map((record) => record.Column1))).toEqual(records.map((record) => [record.Column1]));
    });
});
