// Continuous row virtualization in an igGrid with a multi-row layout, where each record renders as
// two `<tr>` (or eight): the grid renders the records around those in view while its scrollbar moves
// to the top, the middle and the end, straight or slowly.
import { describe } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { contacts } from './data.js';
import { describeScrolling } from './virtualization.js';

await loadIgnite({ modules: ['igGrid'] });

/** The two-row layout of the old page: ID, Unit Price, Date Added and In Stock over Units in Stock and Product Description. */
function productLayout() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', rowIndex: 0, columnIndex: 0 },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', rowIndex: 1, columnIndex: 0 },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', rowIndex: 1, columnIndex: 1, colSpan: 2 },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##', rowIndex: 0, columnIndex: 1 },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', rowIndex: 0, columnIndex: 2 },
        { headerText: 'In Stock', key: 'InStock', dataType: 'bool', rowIndex: 0, columnIndex: 3, rowSpan: 2 },
    ];
}

async function layoutGrid({ count, columns, height }) {
    const records = contacts(count);
    const $grid = await createGrid({
        virtualization: true,
        virtualizationMode: 'continuous',
        autoGenerateColumns: false,
        columns,
        dataSource: records,
        width: '500px',
        height,
    });
    return { $grid, expected: records.map(({ ProductID }) => `record ${ProductID}`), keyColumn: 'ProductID' };
}

describe('igGrid with a multi-row layout and continuous row virtualization', () => {
    describeScrolling(async () => ({ ...await layoutGrid({ count: 100, columns: productLayout(), height: '300px' }), step: 50 }));
});

describe('igGrid with a multi-row layout of eight rows and continuous row virtualization', () => {
    // A record is about 250px high: fewer records than the old page's 100 are enough, and the
    // scrollbar moves 100px at a time when it moves slowly.
    describeScrolling(async () => ({
        ...await layoutGrid({
            count: 30,
            columns: [
                ...productLayout(),
                ...[1, 2, 3, 4, 5, 6].map((field) => ({
                    headerText: `Field${field}`, key: `Field${field}`, dataType: 'string', rowIndex: field + 1, columnIndex: 0, colSpan: 4,
                })),
            ],
            height: '800px',
        }),
        step: 100,
    }));
});
