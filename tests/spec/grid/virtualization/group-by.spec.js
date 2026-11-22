// Continuous row virtualization in an igGrid grouped by igGridGroupBy: the grid renders the group
// rows and records around those in view while its scrollbar moves to the top, the middle and the
// end, straight or slowly. The specs of igGridGroupBy (groupby/with-virtualization.spec.js) check
// expanding, collapsing and other features with virtualization.
import { describe } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { contacts } from './data.js';
import { describeScrolling } from './virtualization.js';

await loadIgnite({ modules: ['igGridGroupBy'] });

/** What the rows of `records` grouped by Name show: each group row, then its records. */
function groupedRows(records) {
    const names = [...new Set(records.map(({ Name }) => Name))].sort();
    return names.flatMap((name) => {
        const group = records.filter(({ Name }) => Name === name);
        return [`Name: ${name.replace(/<br\/>/g, '')} (${group.length})`, ...group.map(({ ID }) => `record ${ID}`)];
    });
}

describe('igGrid grouped by igGridGroupBy with continuous row virtualization', () => {
    describeScrolling(async () => {
        const records = contacts(100);
        const $grid = await createGrid({
            virtualization: true,
            virtualizationMode: 'continuous',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'ID', width: '50%', dataType: 'string' },
                { headerText: 'Name', key: 'Name', width: '50%', dataType: 'string' },
            ],
            dataSource: records,
            width: '400px',
            height: '300px',
            features: [{ name: 'GroupBy', type: 'local', columnSettings: [{ columnKey: 'Name', isGroupBy: true }] }],
        });
        return { $grid, expected: groupedRows(records), step: 50 };
    });
});
