// igGridHiding column chooser: the dialog that lists the columns that can be hidden, with a
// Hide/Show link each, and applies the changes on Apply.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, createGrid, delay, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { productColumns, products } from './data.js';
import {
    closeColumnChooserWith, columnChooser, headerTexts, hiddenKeys, productsGrid, showColumnChooser, toggleTexts,
} from './hiding.js';

const $ = await loadIgnite({ modules: ['igGridHiding', 'igGridSummaries'] });

/** The Hide/Show texts of the product columns as the grid starts: Product Name hidden, Product ID not listed. */
const INITIAL_TOGGLES = {
    Name: 'Show', ProductNumber: 'Hide', Color: 'Hide', SafetyStockLevel: 'Hide',
    ReorderPoint: 'Hide', ListPrice: 'Hide', StandardCost: 'Hide',
};

const INITIAL_HEADERS = ['Product Number', 'Color', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost'];

describe('igGridHiding column chooser', () => {
    it('opens and closes with showColumnChooser and hideColumnChooser', async () => {
        const $grid = await productsGrid();
        const chooser = columnChooser($grid);
        expect(chooser.dialog()).toHaveLength(1);
        expect(chooser.dialog().is(':visible'), 'visible before it is opened').toBe(false);

        await showColumnChooser($grid);
        expect(chooser.dialog().is(':visible'), 'visible after showColumnChooser').toBe(true);

        const closed = waitForEvent($grid, 'iggridhidingcolumnchooserclosed');
        $grid.igGridHiding('hideColumnChooser');
        await closed;
        expect(chooser.dialog().is(':visible'), 'visible after hideColumnChooser').toBe(false);
    });

    it('lists the columns that can be hidden, with Show for the hidden ones and Hide for the others', async () => {
        const $grid = await productsGrid();

        await showColumnChooser($grid);

        // Product ID cannot be hidden or shown, so it is not listed.
        expect(toggleTexts($grid)).toEqual(INITIAL_TOGGLES);
    });

    it('hides and shows the columns toggled in it when Apply is clicked', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Summaries' }] });
        const chooser = columnChooser($grid);
        await showColumnChooser($grid);

        await click(chooser.item('Name'));
        await click(chooser.item('ProductNumber'));
        await click(chooser.item('Color'));
        expect(toggleTexts($grid)).toEqual({ ...INITIAL_TOGGLES, Name: 'Hide', ProductNumber: 'Show', Color: 'Show' });
        expect(headerTexts($grid), 'nothing changes before Apply').toEqual(INITIAL_HEADERS);
        await closeColumnChooserWith($grid, chooser.applyButton());

        expect(chooser.dialog().is(':visible'), 'dialog visible').toBe(false);
        await expect.poll(() => headerTexts($grid)).toEqual(['Product Name', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);
    });

    it('discards the toggled columns when Cancel is clicked', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Summaries' }] });
        const chooser = columnChooser($grid);
        const fired = recordEvents($grid, ['iggridhidingcolumnhiding', 'iggridhidingcolumnshowing']);
        await showColumnChooser($grid);
        await click(chooser.item('Name'));
        await click(chooser.item('ProductNumber'));

        await closeColumnChooserWith($grid, chooser.cancelButton());
        // Apply hides and shows the columns after a timeout; give a wrong one the time to run.
        await delay(50);

        expect(fired.map(({ type }) => type)).toEqual([]);
        expect(headerTexts($grid)).toEqual(INITIAL_HEADERS);
        expect(hiddenKeys($grid)).toEqual(['ProductID', 'Name']);
        await showColumnChooser($grid);
        expect(toggleTexts($grid), 'reopened').toEqual(INITIAL_TOGGLES);
    });

    it('offers Reset once a column is toggled and puts the toggles back when it is clicked', async () => {
        const $grid = await productsGrid({ features: [{ name: 'Summaries' }] });
        const chooser = columnChooser($grid);
        await showColumnChooser($grid);
        expect(chooser.resetButton(), 'Reset before a change').toHaveLength(0);

        await click(chooser.item('Name'));
        await click(chooser.item('ProductNumber'));
        expect(chooser.resetButton(), 'Reset after a change').toHaveLength(1);
        await click(chooser.resetButton());

        expect(toggleTexts($grid)).toEqual(INITIAL_TOGGLES);
        expect(chooser.resetButton(), 'Reset after it was clicked').toHaveLength(0);
    });

    // Bug 229027: clicking the Hide/Show link followed its href="#" and changed the URL of the page.
    it('does not change the URL when a Hide or Show link is clicked', async () => {
        const columns = productColumns().slice(0, 3);
        const $grid = await createGrid({
            columns, fixedHeaders: true, autoGenerateColumns: false, dataSource: products(), width: '400px', height: '400px',
            features: [{
                name: 'Hiding', dropDownAnimationDuration: 0, columnChooserAnimationDuration: 0,
                columnSettings: [{ columnKey: 'ProductID', hidden: true }, { columnKey: 'Name', hidden: true }],
            }],
        });
        const chooser = columnChooser($grid);
        const url = window.location.href;
        await showColumnChooser($grid);

        // The links have the same texts as the links of other columns, so only a test id finds them.
        await clickExactly(chooser.toggle('Name'));
        await clickExactly(chooser.toggle('ProductNumber'));

        expect(toggleTexts($grid)).toEqual({ ProductID: 'Show', Name: 'Hide', ProductNumber: 'Show' });
        expect(window.location.href).toBe(url);
    });

    // 16.2: the column chooser can be any widget derived from igGridModalDialog (dialogWidget).
    it('uses the dialog widget set in dialogWidget', async () => {
        const opened = [];
        $.widget('ui.hidingTestDialog', $.ui.igGridModalDialog, {
            openModalDialog() {
                opened.push(this.element.attr('id'));
                return this._super();
            },
        });
        const $grid = await createGrid({
            autoGenerateColumns: true, width: '600px', height: '200px', defaultColumnWidth: '100px',
            dataSource: products(),
            features: [{ name: 'Hiding', dialogWidget: 'hidingTestDialog' }],
        });
        const chooser = columnChooser($grid);

        await showColumnChooser($grid);

        expect(chooser.dialog().hidingTestDialog('instance')).toBeInstanceOf($.ui.hidingTestDialog);
        expect(opened).toEqual([chooser.dialog().attr('id')]);
        expect(chooser.dialog().is(':visible')).toBe(true);
    });
});
