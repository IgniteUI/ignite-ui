// igGridHiding methods that hide and show columns, and igGrid's own hideColumn and showColumn.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, fixture, loadIgnite, track, uniqueId } from '#harness';
import { people, peopleColumns } from './data.js';
import {
    callHidingMethod, closeColumnChooserWith, columnChooser, expectHeaders, headerTexts, hiddenKeys, productsGrid,
    showColumnChooser,
} from './hiding.js';

const $ = await loadIgnite({ modules: ['igGridHiding'] });

const INITIAL_HEADERS = ['Product Number', 'Color', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost'];

const keysOf = (columns) => columns.map(({ key }) => key);

describe('igGridHiding API', () => {
    it.each(['igGridHiding', 'igGrid'])('hides and shows a column with %s hideColumn and showColumn', async (widget) => {
        const $grid = await productsGrid();

        const hidden = await callHidingMethod($grid, widget, 'hideColumn', 'Color');

        expect({ keys: keysOf(hidden.columns), isHidden: hidden.isHidden }).toEqual({ keys: ['Color'], isHidden: true });
        expect(headerTexts($grid)).toEqual(['Product Number', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);

        const shown = await callHidingMethod($grid, widget, 'showColumn', 'Color');

        expect({ keys: keysOf(shown.columns), isHidden: shown.isHidden }).toEqual({ keys: ['Color'], isHidden: false });
        expect(headerTexts($grid)).toEqual(INITIAL_HEADERS);
    });

    it('hides and shows a column without a callback', async () => {
        const $grid = await productsGrid();

        $grid.igGridHiding('hideColumn', 'Color');
        await expectHeaders($grid, ['Product Number', 'Safety Level', 'Reorder Point', 'List Price', 'Standard Cost']);

        $grid.igGridHiding('showColumn', 'Color');
        await expectHeaders($grid, INITIAL_HEADERS);
    });

    it('hides and shows several columns with hideMultiColumns and showMultiColumns', async () => {
        const $grid = await productsGrid();

        const hidden = await callHidingMethod($grid, 'igGridHiding', 'hideMultiColumns', ['Color', 'SafetyStockLevel']);

        expect({ keys: keysOf(hidden.columns), isHidden: hidden.isHidden })
            .toEqual({ keys: ['Color', 'SafetyStockLevel'], isHidden: true });
        expect(headerTexts($grid)).toEqual(['Product Number', 'Reorder Point', 'List Price', 'Standard Cost']);

        const shown = await callHidingMethod($grid, 'igGridHiding', 'showMultiColumns', ['Color', 'SafetyStockLevel']);

        expect({ keys: keysOf(shown.columns), isHidden: shown.isHidden })
            .toEqual({ keys: ['Color', 'SafetyStockLevel'], isHidden: false });
        expect(headerTexts($grid)).toEqual(INITIAL_HEADERS);
    });

    // Bug 184605: hiding every column in columnSettings threw a TypeError from deep inside the grid.
    it('refuses to start with every column hidden, with an error that says so', async () => {
        const options = {
            primaryKey: '_rowId',
            autoGenerateColumns: false,
            dataSource: ['A', 'B', 'C', 'D', 'E'].map((col1, _rowId) => ({ col1, col2: 'test', _rowId })),
            columns: [
                { headerText: '', key: '_rowId', dataType: 'number', hidden: true },
                { headerText: 'col1', key: 'col1', dataType: 'string' },
                { headerText: 'col2', key: 'col2', dataType: 'string' },
            ],
            features: [{
                name: 'Hiding',
                columnSettings: [
                    { columnKey: '_rowId', allowHiding: false },
                    { columnKey: 'col1', allowHiding: false, hidden: true },
                    { columnKey: 'col2', allowHiding: false, hidden: true },
                ],
            }],
        };

        await expect(createGrid(options)).rejects.toThrow('All columns cannot be hidden during initialization. At least one column should be configured as visible.');
    });

    // Bug 219911: hiding did not work on a grid created on an element that was not in the document yet.
    it('hides and shows columns of a grid created before its element was added to the document', async () => {
        const id = uniqueId('grid');
        const $wrapper = $(`<div><table id="${id}"></table></div>`);
        const $grid = track($wrapper.find('table'), 'igGrid');
        $grid.igGrid({
            width: 500, height: 400, primaryKey: 'id', dataSource: people(), columns: peopleColumns(),
            features: [{ name: 'Hiding' }],
        });
        $wrapper.appendTo(fixture());

        const hidden = await callHidingMethod($grid, 'igGridHiding', 'hideColumn', 'id');
        expect(hidden.columns.map(({ key }) => key)).toEqual(['id']);
        expect(hiddenKeys($grid), 'after hideColumn').toEqual(['id']);
        expect(headerTexts($grid), 'after hideColumn').toEqual(['Name', 'Age']);

        const chooser = columnChooser($grid);
        await showColumnChooser($grid);
        // Every Hide and Show link has one of two texts, so only a test id finds this one.
        await clickExactly(chooser.toggle('id'));
        await closeColumnChooserWith($grid, chooser.applyButton());

        await expect.poll(() => hiddenKeys($grid), { message: 'after the column chooser' }).toEqual([]);
        expect(headerTexts($grid), 'after the column chooser').toEqual(['id', 'Name', 'Age']);
    });
});
