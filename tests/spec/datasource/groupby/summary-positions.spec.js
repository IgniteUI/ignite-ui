// Where $.ig.DataSource puts the summary record of a group (groupby.summariesPosition): after what the
// group holds (bottom, the default), right after its group record (top) or both; and which summary
// records the group-by view shows as groups are collapsed and expanded.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { boundGrouped, groupedBy, groupId, kinds, layout, summarizedProducts, summaryValues } from './groupby.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

// The average and the sum of the Price, the count of the Promotion: the old page's short summaries.
const SUMMARIES = [{ field: 'Price', summaryFunctions: ['avg', 'sum'] }, { field: 'Promotion', summaryFunctions: ['count'] }];

/**
 * summarizedProducts() with SUMMARIES at `position`, and `options`. The position bottom is the
 * default, as on the old page: it is not set.
 */
function summarized(position, { groupby, ...options } = {}) {
    const summariesPosition = position === 'bottom' ? undefined : position;
    return summarizedProducts({ ...options, groupby: { summaries: SUMMARIES, summariesPosition, ...groupby } });
}

/** Each summary record of `records` with the group record of its id. */
function summariesWithGroups(records) {
    const { groups, summaries } = kinds(records);
    return summaries.map((summary) => [summary, groups.find((group) => group.id === summary.id)]);
}

// The products 0, 2 and 4 have no Promotion, 1 and 3 have one, and their names order them,
// descending, 4, 2, 0 and 3, 1. Each costs 1.

/** The second grouping of the old page: by the Promotion, then by the name, descending. */
const BY_PROMOTION_AND_NAME = [...groupedBy(['Promotion']), { fieldName: 'ProductName', isGroupBy: true }];

/** The layout() of BY_PROMOTION_AND_NAME, every group expanded, by the position of the summaries. */
const NESTED = {
    bottom: [
        'Promotion: false',
        'ProductName: product name 4', 4, 'summary: product name 4',
        'ProductName: product name 2', 2, 'summary: product name 2',
        'ProductName: product name 0', 0, 'summary: product name 0',
        'summary: false',
        'Promotion: true',
        'ProductName: product name 3', 3, 'summary: product name 3',
        'ProductName: product name 1', 1, 'summary: product name 1',
        'summary: true',
    ],
    top: [
        'Promotion: false', 'summary: false',
        'ProductName: product name 4', 'summary: product name 4', 4,
        'ProductName: product name 2', 'summary: product name 2', 2,
        'ProductName: product name 0', 'summary: product name 0', 0,
        'Promotion: true', 'summary: true',
        'ProductName: product name 3', 'summary: product name 3', 3,
        'ProductName: product name 1', 'summary: product name 1', 1,
    ],
    both: [
        'Promotion: false', 'summary: false',
        'ProductName: product name 4', 'summary: product name 4', 4, 'summary: product name 4',
        'ProductName: product name 2', 'summary: product name 2', 2, 'summary: product name 2',
        'ProductName: product name 0', 'summary: product name 0', 0, 'summary: product name 0',
        'summary: false',
        'Promotion: true', 'summary: true',
        'ProductName: product name 3', 'summary: product name 3', 3, 'summary: product name 3',
        'ProductName: product name 1', 'summary: product name 1', 1, 'summary: product name 1',
        'summary: true',
    ],
};

/** NESTED from the group with a Promotion on. */
const withPromotion = (position) => NESTED[position].slice(NESTED[position].indexOf('Promotion: true'));

describe('$.ig.DataSource group-by summary positions', () => {
    it.each([
        { position: 'bottom', grouped: ['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 'summary: true'] },
        { position: 'top', grouped: ['Promotion: false', 'summary: false', 0, 2, 4, 'Promotion: true', 'summary: true', 1, 3] },
    ])('puts a summary record at the $position of each expanded group, and hides it with the records of the group', ({ position, grouped }) => {
        const dataSource = summarized(position, { sorting: boundGrouped(groupedBy(['Promotion'])) });

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(grouped);
        expect(kinds(dataSource.groupByDataView()).summaries.map((summary) => summary.groupValue)).toEqual([false, true]);
        expect(summaryValues(dataSource.groupByDataView())).toEqual([{ Price: [1, 3], Promotion: [3] }, { Price: [1, 2], Promotion: [2] }]);

        dataSource.sort(BY_PROMOTION_AND_NAME, 'desc');

        expect(layout(dataSource.groupByDataView())).toEqual(NESTED[position]);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', false), true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', ...withPromotion(position)]);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', true), true);

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 'Promotion: true']);
    });

    // In each table row the summaries of the last view: the value of their group, their position and
    // their values.
    it.each([
        {
            position: 'bottom',
            where: 'at the bottom',
            firstExpanded: ['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true'],
            nested: ['Promotion: false', 'ProductName: product name 4', 'ProductName: product name 2', 'ProductName: product name 0', 'summary: false', 'Promotion: true'],
            innerExpanded: [
                'Promotion: false', 'ProductName: product name 4', 'ProductName: product name 2',
                'ProductName: product name 0', 0, 'summary: product name 0',
                'summary: false', 'Promotion: true',
            ],
            innerSummaries: [
                ['product name 0', 'bottom', { Price: [1, 1], Promotion: [1] }],
                [false, 'bottom', { Price: [1, 3], Promotion: [3] }],
            ],
        },
        {
            position: 'top',
            where: 'at the top',
            firstExpanded: ['Promotion: false', 'summary: false', 0, 2, 4, 'Promotion: true'],
            nested: ['Promotion: false', 'summary: false', 'ProductName: product name 4', 'ProductName: product name 2', 'ProductName: product name 0', 'Promotion: true'],
            innerExpanded: [
                'Promotion: false', 'summary: false', 'ProductName: product name 4', 'ProductName: product name 2',
                'ProductName: product name 0', 'summary: product name 0', 0,
                'Promotion: true',
            ],
            innerSummaries: [
                [false, 'top', { Price: [1, 3], Promotion: [3] }],
                ['product name 0', 'top', { Price: [1, 1], Promotion: [1] }],
            ],
        },
        {
            position: 'both',
            where: 'at the top and at the bottom',
            firstExpanded: ['Promotion: false', 'summary: false', 0, 2, 4, 'summary: false', 'Promotion: true'],
            nested: [
                'Promotion: false', 'summary: false',
                'ProductName: product name 4', 'ProductName: product name 2', 'ProductName: product name 0',
                'summary: false', 'Promotion: true',
            ],
            innerExpanded: [
                'Promotion: false', 'summary: false', 'ProductName: product name 4', 'ProductName: product name 2',
                'ProductName: product name 0', 'summary: product name 0', 0, 'summary: product name 0',
                'summary: false', 'Promotion: true',
            ],
            innerSummaries: [
                [false, 'top', { Price: [1, 3], Promotion: [3] }],
                ['product name 0', 'top', { Price: [1, 1], Promotion: [1] }],
                ['product name 0', 'bottom', { Price: [1, 1], Promotion: [1] }],
                [false, 'bottom', { Price: [1, 3], Promotion: [3] }],
            ],
        },
    ])('shows the summary records ($where) of the expanded groups only, when the groups start collapsed', ({ position, firstExpanded, nested, innerExpanded, innerSummaries }) => {
        const dataSource = summarized(position, { sorting: boundGrouped(groupedBy(['Promotion'])), groupby: { defaultCollapseState: true } });
        const summaries = () => summariesWithGroups(dataSource.groupByDataView()).map(([summary, group]) => [group.val, summary.position, summary.summaries]);

        dataSource.dataBind();

        expect(layout(dataSource.groupByDataView())).toEqual(['Promotion: false', 'Promotion: true']);

        dataSource.toggleGroupByRecord(groupId(dataSource, 'Promotion', false), false);

        expect(layout(dataSource.groupByDataView())).toEqual(firstExpanded);
        expect(summaries()).toEqual(innerSummaries.filter(([value]) => value === false));

        // The group of no Promotion stays expanded, its new subgroups start collapsed.
        dataSource.sort(BY_PROMOTION_AND_NAME, 'desc');

        expect(layout(dataSource.groupByDataView())).toEqual(nested);
        expect(summaries()).toEqual(innerSummaries.filter(([value]) => value === false));

        dataSource.toggleGroupByRecord(groupId(dataSource, 'ProductName', 'product name 0'), false);

        expect(layout(dataSource.groupByDataView())).toEqual(innerExpanded);
        expect(summaries()).toEqual(innerSummaries);
    });

    it.each([
        {
            position: 'bottom',
            where: 'at the bottom',
            grouped: ['Promotion: false', 0, 2, 4, 'summary: false', 'Promotion: true', 1, 3, 'summary: true'],
            innerCollapsed: [
                'Promotion: false',
                'ProductName: product name 4', 4, 'summary: product name 4',
                'ProductName: product name 2', 2, 'summary: product name 2',
                'ProductName: product name 0',
                'summary: false',
            ],
            summaryAfter: 2,
        },
        {
            position: 'top',
            where: 'at the top',
            grouped: ['Promotion: false', 'summary: false', 0, 2, 4, 'Promotion: true', 'summary: true', 1, 3],
            innerCollapsed: [
                'Promotion: false', 'summary: false',
                'ProductName: product name 4', 'summary: product name 4', 4,
                'ProductName: product name 2', 'summary: product name 2', 2,
                'ProductName: product name 0',
            ],
            summaryAfter: 1,
        },
        {
            position: 'both',
            where: 'at the top and at the bottom',
            grouped: ['Promotion: false', 'summary: false', 0, 2, 4, 'summary: false', 'Promotion: true', 'summary: true', 1, 3, 'summary: true'],
            innerCollapsed: [
                'Promotion: false', 'summary: false',
                'ProductName: product name 4', 'summary: product name 4', 4, 'summary: product name 4',
                'ProductName: product name 2', 'summary: product name 2', 2, 'summary: product name 2',
                'ProductName: product name 0',
                'summary: false',
            ],
            summaryAfter: 1,
        },
    ])('gives a summary record ($where) the id, the value and the next level of its group, and hides only those of a collapsed group', ({ position, grouped, innerCollapsed, summaryAfter }) => {
        const dataSource = summarized(position).dataBind();

        dataSource.sort(groupedBy(['Promotion']), 'asc');

        expect(layout(dataSource.groupByDataView())).toEqual(grouped);
        for (const [summary, group] of summariesWithGroups(dataSource.groupByDataView())) {
            expect(summary.groupValue).toBe(group.val);
            expect(summary.level).toBe(group.level + 1);
        }

        dataSource.sort(BY_PROMOTION_AND_NAME, 'desc');

        expect(layout(dataSource.groupByDataView())).toEqual(NESTED[position]);
        for (const [summary, group] of summariesWithGroups(dataSource.groupByDataView())) {
            expect(summary.groupValue).toBe(group.val);
            expect(summary.level).toBe(group.level + 1);
        }
        const innerGroupId = groupId(dataSource, 'ProductName', 'product name 0');

        dataSource.toggleGroupByRecord(innerGroupId, true);

        expect(layout(dataSource.groupByDataView())).toEqual([...innerCollapsed, ...withPromotion(position)]);

        dataSource.toggleGroupByRecord(innerGroupId, false);

        expect(layout(dataSource.groupByDataView())).toEqual(NESTED[position]);
        // The group's own summary follows it (at the bottom, after its one record).
        const view = dataSource.groupByDataView();
        const innerGroup = view.findIndex((record) => record.__gbRecord && record.id === innerGroupId);
        expect(view[innerGroup + summaryAfter]).toMatchObject({ __gbSummaryRecord: true, id: innerGroupId, groupValue: 'product name 0' });
    });
});
