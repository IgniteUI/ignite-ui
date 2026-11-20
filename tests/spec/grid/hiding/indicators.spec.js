// igGridHiding in the header: the hidden-column indicators next to hidden columns, the drop-down
// of hidden columns each of them opens, and the hiding icon («) of a column's header.
import { describe, expect, it } from 'vitest';
import { click, createGrid, loadIgnite, waitForEvent } from '#harness';
import { people, peopleColumns } from './data.js';
import {
    callHidingMethod, cellCount, closeColumnChooserWith, columnChooser, columnChooserOpened, dropDownItemTexts,
    expectHeaders, headerTexts, hideWithIcon, indicatorKeys, openDropDown, openIndicatorDropDown, productsGrid,
    showFromDropDown,
} from './hiding.js';

const $ = await loadIgnite({ modules: ['igGridHiding'] });

describe('igGridHiding hidden-column indicators', () => {
    it('leaves out the initially hidden columns and marks where the one that can be shown was', async () => {
        const $grid = await productsGrid();

        expect(headerTexts($grid)).toEqual(['Product Number', 'Color', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);
        // Product ID cannot be shown again, so only Product Name gets an indicator.
        expect(indicatorKeys($grid, 'left')).toEqual(['ProductNumber']);
        expect(indicatorKeys($grid, 'right')).toEqual([]);
    });

    it('lists the hidden columns that can be shown in the drop-down of an indicator', async () => {
        const $grid = await productsGrid();

        await openIndicatorDropDown($grid, 'ProductNumber');

        expect(dropDownItemTexts($grid)).toEqual(['Product Name']);
    });

    it('shows a column clicked in the drop-down', async () => {
        const $grid = await productsGrid();
        const cells = {};
        $grid.on('iggridhidingcolumnshowing', () => { cells.showing = cellCount($grid); });
        $grid.on('iggridhidingcolumnshown', (event, ui) => { cells.shown = cellCount($grid); cells.key = ui.columnKey; });
        await openIndicatorDropDown($grid, 'ProductNumber');

        await showFromDropDown($grid, 'Product Name');

        // columnShowing comes before the column's cells are back, columnShown after.
        expect(cells).toEqual({ showing: 6, shown: 7, key: 'Name' });
        expect(headerTexts($grid)).toEqual(['Product Name', 'Product Number', 'Color', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);
        expect(indicatorKeys($grid, 'left')).toEqual([]);
        await expect.poll(() => openDropDown($grid).length, { message: 'drop-down closed' }).toBe(0);
    });

    it('hides a column with the column chooser opened from the drop-down and marks it at the end', async () => {
        const $grid = await productsGrid();
        const chooser = columnChooser($grid);
        await openIndicatorDropDown($grid, 'ProductNumber');

        const opened = columnChooserOpened($grid);
        await click(openDropDown($grid).find('[data-button-show-column-chooser]'));
        await opened;
        await expect.poll(() => openDropDown($grid).length, { message: 'drop-down closed' }).toBe(0);
        await click(chooser.item('StandardCost'));
        const hidden = waitForEvent($grid, 'iggridhidingcolumnhidden');
        await closeColumnChooserWith($grid, chooser.applyButton());
        await hidden;

        expect(headerTexts($grid)).toEqual(['Product Number', 'Color', 'Safety Level', 'Reorder Point', 'List Price']);
        expect(indicatorKeys($grid, 'left')).toEqual(['ProductNumber']);
        // The last column hidden: the indicator is on the right edge of the new last column.
        expect(indicatorKeys($grid, 'right')).toEqual(['ListPrice']);
    });

    // Bug 225986: the drop-down showed the header text of a hidden column as text, markup and all.
    it('renders the header text of a hidden column as HTML in the drop-down', async () => {
        const columns = peopleColumns();
        columns[1].headerText = "<div class='headerCss'>Name <br> Name 2 <br></div>";
        const $grid = await createGrid({
            width: 500, height: 400, primaryKey: 'id', dataSource: people(), columns,
            features: [{ name: 'Hiding' }],
        });
        await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'Name');

        await openIndicatorDropDown($grid, 'Age');

        const $text = openDropDown($grid).find('li > span');
        expect($text).toHaveLength(1);
        expect($text.children().length).toBe(1);
        const div = $text.children()[0];
        expect(div.tagName).toBe('DIV');
        expect(div.className).toBe('headerCss');
        expect(div.innerHTML).toBe('Name <br> Name 2 <br>');
    });
});

describe('igGridHiding hiding icon', () => {
    it('hides the column whose icon is clicked and marks where it was', async () => {
        const $grid = await productsGrid();
        const cells = {};
        $grid.on('iggridhidingcolumnhiding', () => { cells.hiding = cellCount($grid); });
        $grid.on('iggridhidingcolumnhidden', (event, ui) => { cells.hidden = cellCount($grid); cells.key = ui.columnKey; });

        await hideWithIcon($grid, 'Color');

        // columnHiding comes before the column's cells are gone, columnHidden after.
        expect(cells).toEqual({ hiding: 6, hidden: 5, key: 'Color' });
        await expectHeaders($grid, ['Product Number', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);
        expect(indicatorKeys($grid, 'left')).toEqual(['ProductNumber', 'SafetyStockLevel']);
    });
});
