// igTreeGrid's regional option: the tree grid formats the dates of every level with it, also of
// records set or added through igTreeGridUpdating, and follows a change of it.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite, track, uniqueId, waitForEvent } from '#harness';
import { employeeColumns, employees } from './data.js';
import { cellText, columnTexts, dateText } from './regional.js';

const $ = await loadIgnite({ modules: ['igTreeGridUpdating'], regional: ['i18n'] });

// Loading regional settings can make them the global ones; the specs expect en-US there.
$.ig.util.changeGlobalRegional('en-US');

/** An igTreeGrid of `employees()` in the fixture, resolved once it has rendered. */
async function createTreeGrid({ columns = {}, ...options } = {}) {
    const $grid = $('<table></table>').attr('id', uniqueId('treegrid')).appendTo(fixture());
    track($grid, 'igTreeGrid');
    const rendered = waitForEvent($grid, 'igtreegridrendered');
    $grid.igTreeGrid({
        dataSource: employees(),
        autoGenerateColumns: false,
        primaryKey: 'ID',
        foreignKey: 'PID',
        width: '600px',
        height: '400px',
        columns: employeeColumns(columns),
        ...options,
    });
    await rendered;
    return $grid;
}

describe('igTreeGrid regional option', () => {
    it('formats the dates of every level with it, and follows a change of it', async () => {
        const $grid = await createTreeGrid({ regional: 'de' });
        // `employees()` lists each manager before the reports, the order the tree shows them in.
        expect(columnTexts($grid, 'ID')).toEqual(employees().map(({ ID }) => String(ID)));

        expect(columnTexts($grid, 'Date')).toEqual(employees().map(({ Date: date }) => dateText('de', date)));

        $grid.igTreeGrid('option', 'regional', 'bg');

        expect(columnTexts($grid, 'Date')).toEqual(employees().map(({ Date: date }) => dateText('bg', date)));
    });

    it('formats dates set and records added through igTreeGridUpdating with it, also after a change of it', async () => {
        const $grid = await createTreeGrid({
            regional: 'de',
            autoCommit: true,
            columns: { Date: { format: 'dateLong' } },
            features: [{ name: 'Updating' }],
        });
        const set = new Date(1990, 5, 4);
        const added = new Date(1968, 8, 28);

        $grid.igTreeGridUpdating('setCellValue', 1, 'Date', set);
        $grid.igTreeGridUpdating('addChild', { ID: 123, PID: 1, Name: 'New report', Date: added }, 1);

        expect([cellText($grid, 1, 'Date'), cellText($grid, 123, 'Date')]).toEqual([dateText('de', set, 'dateLong'), dateText('de', added, 'dateLong')]);

        $grid.igTreeGrid('option', 'regional', 'bg');

        expect([cellText($grid, 1, 'Date'), cellText($grid, 123, 'Date')]).toEqual([dateText('bg', set, 'dateLong'), dateText('bg', added, 'dateLong')]);
    });
});
