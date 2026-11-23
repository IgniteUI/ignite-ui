// Continuous row virtualization in a flat igGrid: the grid renders the rows around those in view,
// rows of three heights, while its scrollbar moves to the top, the middle and the end, straight or
// slowly.
import { describe } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { contacts } from './data.js';
import { describeScrolling } from './virtualization.js';

await loadIgnite({ modules: ['igGrid'] });

describe('igGrid with continuous row virtualization', () => {
    describeScrolling(async () => {
        const records = contacts(100);
        const $grid = await createGrid({
            virtualization: true,
            virtualizationMode: 'continuous',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'ID', width: '50%', dataType: 'number' },
                { headerText: 'Name', key: 'Name', width: '50%', dataType: 'string' },
            ],
            dataSource: records,
            width: '500px',
            height: '300px',
        });
        return { $grid, expected: records.map(({ ID }) => `record ${ID}`), step: 50 };
    });
});
