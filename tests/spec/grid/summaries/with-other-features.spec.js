// igGridSummaries with other grid features: Updating with row virtualization, Sorting (alone and
// with virtualization), and the feature chooser that Filtering and Hiding bring.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, fixture, loadIgnite, waitForEvent } from '#harness';
import { featureChooserItem, openFeatureChooser } from '../hiding/hiding.js';
import { PRODUCT_KEYS, productColumns, products } from './data.js';
import { chooseSummaries, dropDownButton, headerButton, summaryRows, summaryTexts } from './summaries.js';

const $ = await loadIgnite({ modules: ['igGridSummaries', 'igGridUpdating', 'igGridSorting', 'igGridFiltering', 'igGridHiding'] });

describe('igGridSummaries with other features', () => {
    // Bug 218810: with row virtualization, updating a row through the API recalculated the
    // summaries, rendered the rows again and ended the editing of another row.
    it('keeps a row in edit mode while the API updates another row and recalculates the summaries (Updating, row virtualization)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Name', key: 'Name', dataType: 'string' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number' },
            ],
            // 30 rows of about 33px: more than fit into 600px.
            dataSource: Array.from({ length: 30 }, (_, i) => ({ ProductID: i, Name: `Product ${i}`, UnitPrice: (i + 1) * 10 })),
            primaryKey: 'ProductID',
            width: '800px',
            height: '600px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            autoCommit: true,
            features: [{ name: 'Updating' }, { name: 'Summaries' }],
        });
        const editedRows = () => $grid.find('td.ui-iggrid-editingcell').map((_, td) => $(td).parent().attr('data-id')).get();

        await clickExactly($grid.find('> tbody > tr[data-id="0"] > td').first());

        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editedRows()).toEqual(['0', '0', '0']);
        expect(summaryTexts($grid, 'UnitPrice')[3]).toBe('Sum = 4650');

        $grid.igGridUpdating('updateRow', 1, { UnitPrice: 1000 });

        expect(summaryTexts($grid, 'UnitPrice')[3]).toBe('Sum = 5630');
        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(editedRows()).toEqual(['0', '0', '0']);
    });

    // Bug 251963: sorting a grid with summaries and virtualization scrolled it back to its left edge.
    it('keeps the horizontal scroll position when a column is sorted (Sorting, continuous virtualization)', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: [{ id: 1, Name: 'John Smith', Age: 45 }, { id: 2, Name: 'Mary Johnson', Age: 32 }, { id: 3, Name: 'Bob Ferguson', Age: 27 }],
            columns: [
                { headerText: 'id', key: 'id', dataType: 'number', width: 200 },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: 200 },
                { headerText: 'Age', key: 'Age', dataType: 'number', width: 200 },
            ],
            primaryKey: 'id',
            // Three columns of 200px in 500px.
            width: 500,
            height: 400,
            virtualization: true,
            virtualizationMode: 'continuous',
            features: [{ name: 'Summaries' }, { name: 'Sorting' }],
        });
        const id = $grid.attr('id');
        const $scrollbar = $(`#${id}_horizontalScrollContainer`);
        const lefts = ($cells) => $cells.map((_, cell) => Math.round(cell.getBoundingClientRect().left)).get();
        const expectScrolledBy100 = () => {
            const gridLeft = Math.round($grid.igGrid('container')[0].getBoundingClientRect().left);
            expect($scrollbar.scrollLeft()).toBe(100);
            const headers = lefts($grid.igGrid('headersTable').find('thead th'));
            expect(headers[0]).toBe(gridLeft - 100);
            expect(lefts($grid.children('tbody').children('tr').first().children('td'))).toEqual(headers);
            expect(lefts(summaryRows($grid).first().children('td'))).toEqual(headers);
        };

        // Where dragging the scrollbar's thumb would take it; the grid follows on the scroll event.
        $scrollbar.scrollLeft(100);
        await expect.poll(() => Math.round($grid.igGrid('headersTable')[0].getBoundingClientRect().left)).toBe(Math.round($grid.igGrid('container')[0].getBoundingClientRect().left) - 100);
        expectScrolledBy100();

        const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
        await clickExactly($(`#${id}_Age`));
        await sorted;

        expect($grid.children('tbody').children('tr').map((_, tr) => tr.getAttribute('data-id')).get()).toEqual(['3', '2', '1']);
        expectScrolledBy100();
    });

    // Bug 260155: with no summary chosen, sorting rendered the summaries again without their empty
    // row, and with it the drop-down buttons were gone.
    it('keeps one empty summary row with the drop-down buttons when a column is sorted and no summary is chosen (Sorting)', async () => {
        // A summaries drop-down opens upwards from its button: 250px down, it is in view.
        const parent = $('<div></div>').css('padding-top', '250px').appendTo(fixture());
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            height: '200px',
            defaultColumnWidth: '100px',
            dataSource: [
                { ProductID: 1, ProductGroup: '9001', Name: 'Adjustable Race' },
                { ProductID: 2, ProductGroup: '9001', Name: 'Bearing Ball' },
                { ProductID: 3, ProductGroup: '8010', Name: 'BB Ball Bearing' },
            ],
            features: [{ name: 'Sorting' }, { name: 'Summaries', dropDownDialogAnimationDuration: 100 }],
        }, { parent: parent[0] });

        await chooseSummaries($grid, 'ProductID', { count: false, min: false, max: false, sum: false, avg: false });
        await chooseSummaries($grid, 'ProductGroup', { count: false });
        await chooseSummaries($grid, 'Name', { count: false });

        expect(summaryRows($grid)).toHaveLength(1);

        const sorted = waitForEvent($grid, 'iggridsortingcolumnsorted');
        await clickExactly($(`#${$grid.attr('id')}_ProductID`));
        await sorted;

        expect(summaryRows($grid)).toHaveLength(1);
        for (const key of ['ProductID', 'ProductGroup', 'Name']) {
            expect(summaryTexts($grid, key), key).toEqual(['']);
            expect(dropDownButton($grid, key), key).toHaveLength(1);
        }
        expect(summaryRows($grid)[0]).toBeVisible();
    });

    // Bug 185576: with showSummariesButton: false, the feature chooser still offered to hide the
    // summaries.
    it.each([
        [true, ['Summaries', 'Filtering', 'Hiding', 'ColumnChooser']],
        [false, ['Filtering', 'Hiding', 'ColumnChooser']],
    ])('lists Summaries in the feature chooser only with showSummariesButton: %s (Filtering, Hiding)', async (showSummariesButton, items) => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: productColumns(),
            dataSource: products(),
            fixedFooters: false,
            features: [{ name: 'Summaries', showSummariesButton }, { name: 'Filtering' }, { name: 'Hiding' }],
        });

        // The feature chooser takes the place of the header buttons.
        for (const key of PRODUCT_KEYS) {
            expect(headerButton($grid, key), key).toHaveLength(0);
        }
        await openFeatureChooser($grid, 'Name');

        const listed = $(`#${$grid.attr('id')}_featurechooser_dd_list_Name`).children('li[id]')
            .map((_, li) => li.id.slice(li.id.lastIndexOf('_') + 1)).get();
        expect(listed).toEqual(items);
        expect(featureChooserItem($grid, 'Name', 'Summaries')).toHaveLength(showSummariesButton ? 1 : 0);
    });
});
