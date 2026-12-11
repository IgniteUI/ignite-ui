// igGridHiding in the feature chooser: with another feature in a column's header, Hide and Column
// Chooser are items of the feature chooser (the gear) instead of the hiding icon.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, loadIgnite, track, uniqueId, waitForEvent } from '#harness';
import { people, peopleColumns } from './data.js';
import {
    columnChooser, columnChooserOpened, expectHeaders, featureChooserItem, headerCell, openFeatureChooser, productsGrid,
} from './hiding.js';

const $ = await loadIgnite({ modules: ['igGridHiding', 'igGridSummaries', 'igGridFiltering'] });

describe('igGridHiding in the feature chooser', () => {
    const summariesGrid = () => productsGrid({ features: [{ name: 'Summaries' }] });

    it('hides the column when Hide is clicked', async () => {
        const $grid = await summariesGrid();
        await openFeatureChooser($grid, 'ProductNumber');

        const hidden = waitForEvent($grid, 'iggridhidingcolumnhidden');
        // Every column's feature chooser has a Hide item, so only a test id finds this one.
        await clickExactly(featureChooserItem($grid, 'ProductNumber', 'Hiding'));
        await hidden;

        await expectHeaders($grid, ['Color', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);
    });

    it('opens the column chooser when Column Chooser is clicked', async () => {
        const $grid = await summariesGrid();
        await openFeatureChooser($grid, 'Color');

        const opened = columnChooserOpened($grid);
        await clickExactly(featureChooserItem($grid, 'Color', 'ColumnChooser'));
        await opened;

        expect(columnChooser($grid).dialog().is(':visible')).toBe(true);
    });

    // Bug 219912: the feature chooser did not work on a grid created on an element that was not in
    // the document yet.
    it('works on a grid created before its element was added to the document', async () => {
        const id = uniqueId('grid');
        const $wrapper = $(`<div><table id="${id}"></table></div>`);
        const $grid = track($wrapper.find('table'), 'igGrid');
        $grid.igGrid({
            width: 500, height: 400, primaryKey: 'id', dataSource: people(), columns: peopleColumns(),
            features: [{ name: 'Hiding' }, { name: 'Filtering', mode: 'advanced' }],
        });
        $wrapper.appendTo(fixture());

        const $gear = headerCell($grid, 'id').find(`#${id}_featureChooser_headerButton_id`);
        expect($gear).toHaveLength(1);
        expect($gear[0]).toBeVisible();
        await openFeatureChooser($grid, 'id');
        expect($(`#${id}_featureChooser_dd_id_popover`).is(':visible')).toBe(true);
    });
});
