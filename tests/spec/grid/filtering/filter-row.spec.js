// The filter row of simple filtering: its cells, editors and filter buttons, the placeholders that
// name each column's condition, the buttons' tooltips, the "Clear value" button, and the editors of
// conditions that need no value.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, dataRows, loadIgnite } from '#harness';
import { filteringGrid, manyProductColumns, manyProducts, productColumns } from './data.js';
import {
    chooseCondition, clearValueButton, DROP_DOWN_ANIMATION, filterButton, filterCell, filterEditor, filterEditorElement,
    filterInput, filterRow, openConditions,
} from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'] });

/** The grid most tests of the old page used: an "Ends with" description filter and no date filter. */
function productsGrid({ filtering = {}, ...options } = {}) {
    return filteringGrid({
        filtering: {
            filterDelay: 0,
            filterDropDownAnimationDuration: DROP_DOWN_ANIMATION,
            columnSettings: [
                { columnKey: 'ProductDescription', condition: 'endsWith' },
                { columnKey: 'DateAdded', allowFiltering: false },
            ],
            ...filtering,
        },
        ...options,
    });
}

const keys = ['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice', 'DateAdded'];

/** The horizontal centre of an element on the page. */
function centre(element) {
    const { left, right } = $(element)[0].getBoundingClientRect();
    return (left + right) / 2;
}

describe('igGridFiltering filter row', () => {
    it('is the last row of the header and has a cell per column', async () => {
        const $grid = await productsGrid();

        const $row = filterRow($grid);

        expect($row).toHaveLength(1);
        expect($row.is('tr')).toBe(true);
        expect($row.parent().is('thead')).toBe(true);
        expect($row.is(':last-child')).toBe(true);
        expect($row.children('td').map((_, td) => td.getAttribute('aria-describedby')).get())
            .toEqual(keys.map((key) => `${$grid.attr('id')}_${key}`));
    });

    it('gives the row, its cells and the editor inputs their classes', async () => {
        const $grid = await productsGrid();

        expect(filterRow($grid).hasClass('ui-widget')).toBe(true);
        expect(filterRow($grid).children().filter('.ui-iggrid-filtercell')).toHaveLength(5);
        const $cell = filterCell($grid, 'ProductID');
        expect($cell.children().last().hasClass('ui-igedit')).toBe(true);
        const $inputs = $cell.find('div.ui-igeditor-input-container input');
        expect($inputs).toHaveLength(2);
        expect($inputs.filter('[type="tel"]').hasClass('ui-igedit-placeholder')).toBe(true);
        expect($inputs.filter('[type="hidden"]').hasClass('ui-iggrid-filtereditor')).toBe(true);
    });

    it('makes each filter cell as wide as its header cell', async () => {
        const $grid = await productsGrid();

        for (const key of keys) {
            expect(filterCell($grid, key).outerWidth(), key).toBe($(`#${$grid.attr('id')}_${key}`).outerWidth());
        }
    });

    it('renders a filter button on the left of the text box of each filterable column', async () => {
        const $grid = await productsGrid();

        for (const key of keys.slice(0, 4)) {
            const $button = filterButton($grid, key);
            expect($button.is('a'), key).toBe(true);
            expect($button.closest('td')[0], key).toBe(filterCell($grid, key)[0]);
            expect($button.children().first().is('span.ui-iggrid-filterbutton'), key).toBe(true);
            expect(centre($button), key).toBeLessThan(centre(filterInput($grid, key)));
        }
    });

    it('renders no button and no editor for a column with allowFiltering false', async () => {
        const $grid = await productsGrid();

        expect(filterCell($grid, 'DateAdded')).toHaveLength(1);
        expect(filterButton($grid, 'DateAdded')).toHaveLength(0);
        expect(filterCell($grid, 'DateAdded').find('a, input, [data-filter-editor]')).toHaveLength(0);
    });

    it('puts the filter buttons on the right of the text boxes when filterButtonLocation is right', async () => {
        const $grid = await productsGrid({ filtering: { filterButtonLocation: 'right' } });

        for (const key of keys.slice(0, 4)) {
            expect(centre(filterButton($grid, key)), key).toBeGreaterThan(centre(filterInput($grid, key)));
        }
    });

    it('shows the condition of each column as the placeholder of its editor', async () => {
        const $grid = await productsGrid();

        expect(keys.slice(0, 4).map((key) => filterInput($grid, key).attr('placeholder')))
            .toEqual(['Equals...', 'Equals...', 'Ends with...', 'Contains...']);
    });

    it('renders an igDatePicker for a date column', async () => {
        const $grid = await productsGrid({ filtering: { columnSettings: [] } });

        expect(filterEditor($grid, 'DateAdded').widgetName).toBe('igDatePicker');
        expect(filterCell($grid, 'DateAdded').find('.ui-igedit-dropdown-button').attr('title')).toBe('Show calendar');
        expect(filterCell($grid, 'DateAdded').find('.ui-igedit-buttonimage')).toHaveLength(2);
    });

    it('renders an igTimePicker for a time column', async () => {
        const $grid = await productsGrid({ columns: productColumns({ dateType: 'time', width: '200px' }), filtering: { columnSettings: [] } });

        expect(filterEditor($grid, 'DateAdded').widgetName).toBe('igTimePicker');
        expect(filterInput($grid, 'DateAdded').attr('aria-label')).toBe('Filter Time Picker for column Date Added');
    });

    // Bug 162408: clicking the filter row fired the grid's cellClick.
    it('does not fire cellClick when the filter row is clicked', async () => {
        const clicks = [];
        const $grid = await productsGrid({ cellClick: (event, ui) => clicks.push(ui.rowIndex) });

        await clickExactly(dataRows($grid).first().children().first());
        await click(filterInput($grid, 'ProductID'));

        expect(clicks).toEqual([0]);
    });
});

describe('igGridFiltering filter button tooltip', () => {
    it('says that no filter is applied before the grid is filtered', async () => {
        const $grid = await productsGrid();

        expect(keys.slice(0, 4).map((key) => filterButton($grid, key).attr('title'))).toEqual(Array(4).fill('No filter applied'));
    });

    // Bug 190769: the tooltip named the chosen condition although nothing was filtered yet.
    it('names the condition only once a filter is applied, and not after it is cleared', async () => {
        const $grid = await productsGrid();

        await chooseCondition($grid, 'ProductID', 'Does not equal');
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('No filter applied');

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: '1', cond: 'doesNotEqual', logic: 'AND' }]);
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('Does not equal filter applied');

        await chooseCondition($grid, 'ProductID', 'Clear Filter');
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('No filter applied');
    });

    // Bug 263285: opening the drop-down reset the tooltip to "No filter applied".
    it('keeps naming the applied filter when the drop-down opens', async () => {
        const $grid = await productsGrid();

        $grid.igGridFiltering('filter', [{ fieldName: 'ProductID', expr: '1', cond: 'equals', logic: 'AND' }]);
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('Equals filter applied');

        await openConditions($grid, 'ProductID');
        expect(filterButton($grid, 'ProductID').attr('title')).toBe('Equals filter applied');
    });
});

describe('igGridFiltering "Clear value" button', () => {
    /** Products filtered to descriptions that start with "B". */
    const startsWithB = () => productsGrid({
        filtering: { columnSettings: [{ columnKey: 'ProductDescription', defaultExpressions: [{ expr: 'B', cond: 'startsWith' }] }] },
    });

    // GitHub issue 1424: a "Clear value" button in the filter editors.
    it('clears the filter editor when it is clicked', async () => {
        const $grid = await startsWithB();
        expect(filterEditor($grid, 'ProductDescription').value()).toBe('B');
        expect(clearValueButton($grid, 'ProductDescription').is(':visible')).toBe(true);

        await click(clearValueButton($grid, 'ProductDescription'));

        expect(filterEditor($grid, 'ProductDescription').value()).toBe(null);
    });

    // Bug 251181: the button showed in editors of conditions that need no value.
    it('is hidden in the editors of conditions that need no value', async () => {
        const $grid = await filteringGrid({
            columns: manyProductColumns(),
            dataSource: manyProducts(),
            renderCheckboxes: true,
            filtering: {
                columnSettings: [
                    { columnKey: 'UnitPrice', customConditions: { Over100: over100() }, defaultExpressions: [{ cond: 'Over100' }] },
                    { columnKey: 'IsEven', defaultExpressions: [{ cond: 'true' }] },
                    { columnKey: 'ProductDescription', defaultExpressions: [{ expr: 'B', cond: 'startsWith' }] },
                ],
            },
        });

        expect(clearValueButton($grid, 'ProductDescription').is(':visible')).toBe(true);
        expect(clearValueButton($grid, 'UnitPrice')).toHaveLength(1);
        expect(clearValueButton($grid, 'UnitPrice').is(':visible')).toBe(false);
        expect(clearValueButton($grid, 'IsEven')).toHaveLength(1);
        expect(clearValueButton($grid, 'IsEven').is(':visible')).toBe(false);
    });
});

/** A custom condition that needs no value: "Over 100". */
function over100() {
    return {
        labelText: 'Over 100',
        expressionText: 'Over 100',
        requireExpr: false,
        filterFunc: (value) => value > 100,
    };
}

describe('igGridFiltering editors of conditions that need no value', () => {
    /** Products with the given default conditions, none of which needs a value. */
    function defaultConditionsGrid(columnSettings) {
        return filteringGrid({
            columns: manyProductColumns(),
            dataSource: manyProducts(),
            renderCheckboxes: true,
            filtering: { filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION, columnSettings },
        });
    }

    // Bug 211185: such editors were editable at first; V.K. 258043: a custom condition's label did
    // not show in its editor.
    it('are read-only and show the default condition', async () => {
        const $grid = await defaultConditionsGrid([
            { columnKey: 'UnitPrice', customConditions: { Over100: over100() }, defaultExpressions: [{ cond: 'Over100' }] },
            { columnKey: 'IsEven', defaultExpressions: [{ cond: 'true' }] },
            { columnKey: 'DateAdded', defaultExpressions: [{ cond: 'today' }] },
        ]);

        expect(filterInput($grid, 'UnitPrice').prop('readOnly')).toBe(true);
        expect(filterEditor($grid, 'UnitPrice').options.readOnly).toBe(true);
        expect(filterEditor($grid, 'UnitPrice').value()).toBe('Over 100');

        expect(filterInput($grid, 'DateAdded').prop('readOnly')).toBe(true);
        expect(filterEditor($grid, 'DateAdded').value().toDateString()).toBe(new Date().toDateString());

        expect(filterInput($grid, 'IsEven').prop('readOnly')).toBe(true);
        expect(filterEditorElement($grid, 'IsEven').data('provider').getValue()).toBe('True');
    });

    // V.K. 258069: clearing the filter of a bool column left "True" in its editor.
    it('show the bool condition of a bool column only while it is applied', async () => {
        const $grid = await defaultConditionsGrid([]);
        const editor = () => filterEditor($grid, 'IsEven');
        expect(editor().options.value).toBe(null);
        expect(editor().options.readOnly).toBe(true);

        $grid.igGridFiltering('filter', [{ fieldName: 'IsEven', cond: 'true' }]);
        expect(editor().options.value).toBe('True');

        $grid.igGridFiltering('filter', []);
        expect(editor().options.value).toBe(null);
        expect(editor().options.readOnly).toBe(true);
    });

    // Bug 251844: the editor stayed read-only after the custom condition was cleared.
    it('become editable again when their condition is cleared', async () => {
        const $grid = await defaultConditionsGrid([
            { columnKey: 'UnitPrice', customConditions: { Over100: over100() }, defaultExpressions: [{ cond: 'Over100' }] },
        ]);
        expect(filterEditor($grid, 'UnitPrice').options.readOnly).toBe(true);

        await chooseCondition($grid, 'UnitPrice', 'Clear Filter');

        expect(filterEditor($grid, 'UnitPrice').options.readOnly).toBe(false);
        expect(filterEditor($grid, 'UnitPrice').options.placeHolder).toBe('Contains...');
    });
});
