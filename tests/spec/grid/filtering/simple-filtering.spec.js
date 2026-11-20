// Filtering through the filter row: typing into the filter editors, choosing conditions, the summary
// of matching records in the footer, time columns, and a custom editor provider.
import { describe, expect, it } from 'vitest';
import { click, columnTexts, dataRows, loadIgnite, press, recordEvents, type, waitForEvent } from '#harness';
import { filteringGrid, productColumns, stock, stockColumns } from './data.js';
import {
    appliedExpressions, chooseCondition, clickCondition, conditionTexts, DROP_DOWN_ANIMATION, filterInput, filterSummary,
    openConditions, typeFilter,
} from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'] });

function grid({ filtering = {}, ...options } = {}) {
    return filteringGrid({
        filtering: { filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION, ...filtering },
        ...options,
    });
}

const conditionsOf = ($grid) => appliedExpressions($grid).map(({ fieldName, cond }) => ({ fieldName, cond }));

describe('igGridFiltering simple filtering', () => {
    it('filters by the value typed into a filter editor, with dataFiltering and dataFiltered', async () => {
        const $grid = await grid();
        const fired = recordEvents($grid, ['iggridfilteringdatafiltering', 'iggridfilteringdatafiltered']);

        await typeFilter($grid, 'ProductID', '1');

        expect(columnTexts($grid)).toEqual(['1']);
        expect(fired.map(({ type }) => type)).toEqual(['iggridfilteringdatafiltering', 'iggridfilteringdatafiltered']);
        const { ui } = fired[1];
        expect(ui.columnKey).toBe('ProductID');
        expect(ui.expressions).toHaveLength(1);
        expect(ui.expressions[0]).toMatchObject({ fieldName: 'ProductID', cond: 'equals', expr: 1 });
    });

    it("filters by the column's condition", async () => {
        const $grid = await grid({ filtering: { columnSettings: [{ columnKey: 'ProductDescription', condition: 'endsWith' }] } });

        await typeFilter($grid, 'ProductDescription', 'e');

        expect(columnTexts($grid, 2)).toEqual(['mobile phone', 'mouse']);
    });

    // Bug 248288: a space could not be typed into a filter editor when renderFilterButton was false.
    it('takes spaces in a filter editor when there are no filter buttons', async () => {
        const $grid = await grid({ filtering: { renderFilterButton: false } });

        await typeFilter($grid, 'ProductDescription', 'coffee c');

        expect(filterInput($grid, 'ProductDescription').val()).toBe('coffee c');
        expect(columnTexts($grid, 2)).toEqual(['coffee cup']);
    });

    // Bug 180207: the grid scrolled back to the left when a filter editor lost and regained the focus.
    it('keeps the horizontal scroll position when a filter editor loses and regains the focus', async () => {
        const $grid = await grid({ width: '700px', columns: productColumns().map((column) => ({ ...column, width: '200px' })) });
        const $scroll = $(`#${$grid.attr('id')}_scroll`);
        $scroll.scrollLeft(1000);
        const scrolled = $scroll.scrollLeft();
        expect(scrolled).toBeGreaterThan(0);

        await typeFilter($grid, 'ProductDescription', 'a');
        await press('{Tab}');
        await click(filterInput($grid, 'ProductDescription'));

        expect($scroll.scrollLeft()).toBe(scrolled);
    });

    // Bug 222724: a custom condition cleared through the API came back when another column was filtered.
    it('drops a custom condition cleared through the API when another column is filtered', async () => {
        const $grid = await grid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', width: '100px', dataType: 'number', hidden: true },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '200px' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', width: '150px', dataType: 'number' },
            ],
            primaryKey: 'ProductID',
            filtering: {
                columnSettings: [{
                    columnKey: 'UnitsInStock',
                    customConditions: {
                        Over100: { labelText: 'Over100', expressionText: 'Over100', requireExpr: false, filterFunc: (value) => value > 100 },
                    },
                }],
            },
        });

        await chooseCondition($grid, 'UnitsInStock', 'Over100');
        expect(conditionsOf($grid)).toEqual([{ fieldName: 'UnitsInStock', cond: 'UnitsInStock_Over100' }]);
        expect(columnTexts($grid, 1)).toEqual(['4356', '998']);

        $grid.igGridFiltering('filter', [], true);
        await type(filterInput($grid, 'ProductDescription'), 'Hamburger');
        await chooseCondition($grid, 'ProductDescription', 'Contains');

        expect(conditionsOf($grid)).toEqual([{ fieldName: 'ProductDescription', cond: 'contains' }]);
        expect(columnTexts($grid, 0)).toEqual(['Hamburger']);
    });
});

describe('igGridFiltering summary of matching records', () => {
    // Bug 221272: the summary did not update when a filter was cleared.
    it('counts the matching records as filters are applied and cleared', async () => {
        const columns = stockColumns().map((column) => (column.key === 'ID' ? { ...column, width: '100px' } : column));
        const $grid = await grid({ columns, dataSource: stock(), height: '340px', width: '450px' });

        await chooseCondition($grid, 'Available', 'True');
        expect(filterSummary($grid).text()).toBe('2 matching records');

        await type(filterInput($grid, 'ID'), '2');
        await chooseCondition($grid, 'ID', 'Equals');
        expect(filterSummary($grid).text()).toBe('1 matching records');

        await chooseCondition($grid, 'ID', 'Clear Filter');
        expect(filterSummary($grid).text()).toBe('2 matching records');
    });

    // Bug 162407: the footer stayed after the filter was cleared.
    it('shows the footer while a filter is applied', async () => {
        const $grid = await grid();
        const footer = () => $grid.igGrid('container').find('.ui-iggrid-footer');

        $grid.igGridFiltering('filter', [{ fieldName: 'UnitsInStock', expr: '20', cond: 'greaterThan' }]);
        expect(footer().is(':visible')).toBe(true);

        $grid.igGridFiltering('filter', []);
        expect(footer().is(':visible')).toBe(false);
    });
});

describe('igGridFiltering of a time column', () => {
    /** Products added at 12:00 AM, 12:01 AM, three at 1:05 AM and five at 12:07 PM. */
    const timeGrid = (options = {}) => grid({ columns: productColumns({ dateType: 'time', width: '200px' }), ...options });

    it('filters by a condition chosen in the drop-down and a time typed into the editor', async () => {
        const $grid = await timeGrid({ filtering: { showNullConditions: true, showEmptyConditions: true } });
        expect(dataRows($grid)).toHaveLength(10);

        await openConditions($grid, 'DateAdded');
        expect(conditionTexts($grid)).toEqual([
            'Clear Filter', 'At', 'Not at', 'Before', 'After', 'At or before', 'At or after', 'Empty', 'Not empty', 'Null', 'Not null',
        ]);
        await clickCondition($grid, 'Not at');
        // The time picker's mask is "hh:mm tt".
        await type(filterInput($grid, 'DateAdded'), '01:05 AM');
        const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
        await press('{Tab}');
        await filtered;

        expect(columnTexts($grid, 4)).toEqual(['12:00 AM', '12:01 AM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM', '12:07 PM']);

        await chooseCondition($grid, 'DateAdded', 'Clear Filter');

        expect(dataRows($grid)).toHaveLength(10);
    });

    it('filters through a custom editor provider', async () => {
        const $grid = await timeGrid({ filtering: { columnSettings: [{ columnKey: 'DateAdded', editorProvider: new (customEditorProvider())() }] } });
        const input = $grid.igGrid('container').find('input.custom-filter-editor');
        expect(input).toHaveLength(1);

        let filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
        await type(input, '12:00 AM{Enter}');
        await filtered;
        expect(columnTexts($grid, 4)).toEqual(['12:00 AM']);

        filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
        await type(input, '{Control>}a{/Control}12:07 PM{Enter}');
        await filtered;
        expect(columnTexts($grid, 4)).toEqual(Array(5).fill('12:07 PM'));
    });
});

/** An editor provider with a plain `<input>` that filters when Enter is pressed (the old page's). */
function customEditorProvider() {
    return $.ig.EditorProvider.extend({
        createEditor(callbacks, key, editorOptions, tabIndex, format, element) {
            element = element || $('<input class="custom-filter-editor" type="text"/>');
            this._super(callbacks, key, editorOptions, tabIndex, format, element);
            element.on('keydown', $.proxy(this.keyDown, this));
            this.editor = { element };
            return element;
        },
        keyDown(event) {
            const ui = { owner: this.editor.element };
            ui.owner.element = this.editor.element;
            this.callbacks.keyDown(event, ui, this.columnKey);
            if (event.keyCode === 13) {
                this.callbacks.valueChanged(event, ui, this.columnKey);
            }
        },
        setSize(width, height) {
            this.editor.element.css({ width: width - 2, height: height - 2, borderWidth: '1px' });
        },
        attachErrorEvents() {},
        getValue() {
            return this.editor.element.val();
        },
        setValue(value) {
            this.editor.element.val(value);
        },
        destroy() {
            this.editor.element.remove();
        },
    });
}
