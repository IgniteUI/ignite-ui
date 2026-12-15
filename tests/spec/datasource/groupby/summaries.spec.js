// The summaries of the groups of $.ig.DataSource (groupby.summaries): the values of the default
// summary functions and of custom ones, with typed fields, untyped ones and no schema; the
// properties that mark group and summary records; and the summaries when the records are sorted.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { ids } from '../tree/tree.js';
import { boundGrouped, groupedBy, ID_TYPED, kinds, layout, productFields, summarizedProducts, summaryValues, UNTYPED } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const FIELDS = [
    { label: 'typed fields', schema: { fields: productFields() } },
    { label: 'untyped fields', schema: { fields: productFields(ID_TYPED) } },
    { label: 'no schema', schema: undefined },
];

// The bottom is the default position of the summary records, which the old page did not set.
const summariesAt = (position) => (position === 'bottom' ? undefined : position);
const POSITIONS = [{ position: 'bottom' }, { position: 'top' }];

describe('$.ig.DataSource group-by summaries', () => {
    // The products 0, 2 and 4 have no Promotion, 1 and 3 have one. Each costs 1, and the Date of the
    // product n is n milliseconds after the epoch: the earliest and the latest are those numbers.
    it.each(FIELDS.flatMap((fields) => POSITIONS.map((position) => ({ ...fields, ...position }))))(
        'calculates each default summary of each group with $label, with the summaries at the $position',
        ({ schema, position }) => {
            const dataSource = summarizedProducts({ schema, groupby: { summariesPosition: summariesAt(position) } }).dataBind();

            dataSource.sort(groupedBy(['Promotion']), 'asc');

            expect(summaryValues(dataSource.groupByDataView())).toEqual([
                { Price: [3, 1, 1, 3, 1], ProductName: [3], Promotion: [3], Date: [3, 0, 4] },
                { Price: [2, 1, 1, 2, 1], ProductName: [2], Promotion: [2], Date: [2, 1, 3] },
            ]);
        },
    );

    it.each(POSITIONS)('calculates custom summaries with the functions it is given, with the summaries at the $position', ({ position }) => {
        const trueCount = (values) => values.filter((value) => value).length;
        const falseCount = (values) => values.filter((value) => !value).length;
        const dataSource = summarizedProducts({
            schema: { fields: productFields(ID_TYPED) },
            groupby: { summariesPosition: summariesAt(position), summaries: [{ field: 'Promotion', summaryFunctions: ['count', trueCount, falseCount] }] },
        }).dataBind();

        // Every product costs 1: one group of the five, two of them with a Promotion.
        dataSource.sort(groupedBy(['Price']), 'asc');

        expect(summaryValues(dataSource.groupByDataView())).toEqual([{ Promotion: [5, 2, 3] }]);
    });

    it.each([
        { position: 'bottom', grouped: ['ProductName: product name 0', 0, 'summary: product name 0', 'ProductName: product name 1', 1, 'summary: product name 1'] },
        { position: 'top', grouped: ['ProductName: product name 0', 'summary: product name 0', 0, 'ProductName: product name 1', 'summary: product name 1', 1] },
    ])('marks the group and summary records with groupRecordKey and groupSummaryRecordKey, with the summaries at the $position', ({ position, grouped }) => {
        const keys = { groupKey: '__grRecordProperty', summaryKey: '__grRecordSummariesProperty' };
        const dataSource = summarizedProducts({
            schema: { fields: productFields(UNTYPED) },
            groupby: { summariesPosition: summariesAt(position), groupRecordKey: keys.groupKey, groupSummaryRecordKey: keys.summaryKey },
        }).dataBind();

        // One group for each name.
        dataSource.sort(groupedBy(['ProductName']), 'asc');

        const view = dataSource.groupByDataView();
        expect(layout(view, keys).slice(0, 6)).toEqual(grouped);
        expect(view).toHaveLength(15);
        expect(Object.values(kinds(view, keys)).map((records) => records.length)).toEqual([5, 5, 5]);
        expect(view.filter((record) => '__gbRecord' in record || '__gbSummaryRecord' in record)).toEqual([]);

        dataSource.toggleGroupByRecord(view[0].id, true);

        const collapsed = dataSource.groupByDataView();
        expect(layout(collapsed, keys).slice(0, 4)).toEqual(['ProductName: product name 0', ...grouped.slice(3, 6)]);
        expect(collapsed).toHaveLength(13);
        expect(Object.values(kinds(collapsed, keys)).map((records) => records.length)).toEqual([5, 4, 4]);
    });

    it('keeps the summary records in their place when the records of the groups are sorted', () => {
        const dataSource = summarizedProducts({ sorting: boundGrouped(groupedBy(['Promotion'])) }).dataBind();

        dataSource.sort([...groupedBy(['Promotion']), { fieldName: 'Id', dir: 'desc' }]);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 4, 2, 0, 'summary: false', 'Promotion: true', 3, 1, 'summary: true']);
        expect(kinds(dataSource.groupByDataView()).groups.map((group) => ids(group.recs, 'Id'))).toEqual([[4, 2, 0], [3, 1]]);

        dataSource.sort([...groupedBy(['Promotion']), { fieldName: 'Id', dir: 'asc' }]);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 'summary: true']);
        expect(kinds(dataSource.groupByDataView()).groups.map((group) => ids(group.recs, 'Id'))).toEqual([[0, 2, 4], [1, 3]]);
    });
});
