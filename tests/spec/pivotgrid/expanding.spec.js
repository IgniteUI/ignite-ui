// Expanding and collapsing the members in the rows and columns of an igPivotGrid with their buttons.
//
// "Expand rows", "Expand columns" and the two about compact headers (which were commented out) are scenarios
// of the old browser tests (SpecFlow, pivotGrid-basic.feature). "Expand rows" checked only the first row,
// which expanding does not change.
import { describe, expect, it } from 'vitest';
import { delay, loadIgnite, waitForEvent } from '#harness';
import { collectionBindingBlockedByXplatformDefect, FLAT_DATA_SOURCE } from '../olap/olap.js';
import { clickExpand, collapse, COLLAPSED, expand, memberHeaders, pivotPage, pivotTable } from './pivot.js';

await loadIgnite({ modules: ['igPivotGrid', 'igPivotDataSelector', ...FLAT_DATA_SOURCE] });

const SELLERS = ['Stanley Brooker', 'Elisa Longbottom', 'Lydia Burson', 'David Haley', 'John Smith', 'Larry Lieb', 'Walter Pang'];

describe.skipIf(collectionBindingBlockedByXplatformDefect())('igPivotGrid expanding members', () => {
    it('shows the years under All Periods when it is expanded', async () => {
        const { $grid } = await pivotPage();

        await expand($grid, 'All Periods');

        expect(pivotTable($grid)).toEqual({
            columns: ['All Sellers'],
            rows: [['All Periods', '2127'], ['2012', '815'], ['2013', '788'], ['2011', '524']],
        });
    });

    it('shows the sellers before All Sellers when it is expanded', async () => {
        const { $grid } = await pivotPage();

        await expand($grid, 'All Sellers');

        expect(pivotTable($grid)).toEqual({
            columns: [...SELLERS, 'All Sellers'],
            rows: [['All Periods', '282', '296', '68', '293', '240', '456', '492', '2127']],
        });
    });

    it('shows the units of each seller in each year when both are expanded', async () => {
        const { $grid } = await pivotPage();

        await expand($grid, 'All Periods');
        await expand($grid, 'All Sellers');

        expect(pivotTable($grid)).toEqual({
            columns: [...SELLERS, 'All Sellers'],
            rows: [
                ['All Periods', '282', '296', '68', '293', '240', '456', '492', '2127'],
                ['2012', '282', '', '', '293', '240', '', '', '815'],
                ['2013', '', '296', '', '', '', '', '492', '788'],
                ['2011', '', '', '68', '', '', '456', '', '524'],
            ],
        });
    });

    it.each(['All Periods', 'All Sellers'])('hides the members under %s when it is collapsed again', async (caption) => {
        const { $grid } = await pivotPage();
        await expand($grid, caption);

        await collapse($grid, caption);

        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    it('tells which member was expanded', async () => {
        const { $grid } = await pivotPage();
        const expanded = waitForEvent($grid, 'igpivotgridtuplememberexpanded');

        await expand($grid, 'All Periods');

        // Axis0 are the columns and Axis1 the rows.
        const { ui } = await expanded;
        expect(ui).toMatchObject({ axisName: 'Axis1', tupleIndex: 0, memberIndex: 0 });
    });

    it('does not expand when tupleMemberExpanding is canceled', async () => {
        const { $grid } = await pivotPage();
        const expanding = [];
        $grid.on('igpivotgridtuplememberexpanding', (event, ui) => {
            expanding.push(ui.axisName);
            return false;
        });

        await clickExpand($grid, 'All Sellers');
        // The grid expands on a timer of 0 ms after the click.
        await delay(50);

        expect(expanding).toEqual(['Axis0']);
        expect(pivotTable($grid)).toEqual(COLLAPSED);
    });

    // An expanded member has a second header over (or beside) its own total, which compact headers leave out.
    it.each([
        { option: 'compactColumnHeaders', value: true, caption: 'All Sellers', headers: 1 },
        { option: 'compactColumnHeaders', value: false, caption: 'All Sellers', headers: 2 },
        { option: 'compactRowHeaders', value: true, caption: 'All Periods', headers: 1 },
        { option: 'compactRowHeaders', value: false, caption: 'All Periods', headers: 2 },
    ])('shows $headers header(s) of an expanded $caption with $option $value', async ({ option, value, caption, headers }) => {
        const { $grid } = await pivotPage({ [option]: value });

        await expand($grid, caption);

        expect(memberHeaders($grid, caption)).toHaveLength(headers);
    });
});
