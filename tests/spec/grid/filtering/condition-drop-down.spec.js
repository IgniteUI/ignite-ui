// The condition drop-down of simple filtering: the conditions it lists for each column (by data
// type, mapper, conditionList and custom conditions), its size, its events, the condition it
// highlights, and how it opens and closes with the mouse and the keyboard.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, delay, loadIgnite, press, recordEvents, waitForEvent } from '#harness';
import { categorized, filteringGrid, mappedColumns, productColumns, stock } from './data.js';
import {
    activeConditionItem, appliedExpressions, clickCondition, conditionDropDown, conditionDropDownShown, conditionItems,
    conditionTexts, DROP_DOWN_ANIMATION, filterButton, filterEditorElement, filterInput, openConditions,
} from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'] });

const NUMBER = ['Clear Filter', 'Equals', 'Does not equal', 'Greater than', 'Less than', 'Greater than or equal to', 'Less than or equal to'];
const STRING = ['Clear Filter', 'Starts with', 'Ends with', 'Contains', 'Does not contain', 'Equals', 'Does not equal'];
const DATE = ['Clear Filter', 'On', 'Not on', 'After', 'Before', 'Today', 'Yesterday', 'This month', 'Last month', 'Next month',
    'This year', 'Last year', 'Next year'];
const BOOL = ['Clear Filter', 'True', 'False'];

function grid({ filtering = {}, ...options } = {}) {
    return filteringGrid({
        filtering: { filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION, ...filtering },
        ...options,
    });
}

/** The products with a bool column. */
const inStockColumns = () => [...productColumns(), { headerText: 'In Stock', key: 'InStock', width: '100px', dataType: 'bool' }];

describe('igGridFiltering condition drop-down: conditions', () => {
    it('lists the conditions of each column type', async () => {
        const $grid = await grid({ columns: inStockColumns() });

        const lists = {};
        for (const key of ['ProductID', 'ProductDescription', 'DateAdded', 'InStock']) {
            await openConditions($grid, key);
            lists[key] = conditionTexts($grid);
        }

        expect(lists).toEqual({ ProductID: NUMBER, ProductDescription: STRING, DateAdded: DATE, InStock: BOOL });
    });

    it('lists the conditions without icons when filterDropDownItemIcons is false', async () => {
        const $grid = await grid({ filtering: { filterDropDownItemIcons: false } });

        await openConditions($grid, 'ProductDescription');

        expect(conditionTexts($grid)).toEqual(STRING);
        expect(conditionDropDown($grid).find('.ui-iggrid-filtericon')).toHaveLength(0);
    });

    // Bug 252558: the empty and null conditions had no labels.
    it('labels the Empty, Not empty, Null and Not null conditions', async () => {
        const $grid = await grid({ filtering: { showEmptyConditions: true, showNullConditions: true } });

        await openConditions($grid, 'UnitsInStock');

        expect(conditionTexts($grid)).toEqual([...NUMBER, 'Empty', 'Not empty', 'Null', 'Not null']);
    });

    // Task 192664: conditionList picks a column's conditions.
    it('lists only the conditions of conditionList, for a column the grid generated', async () => {
        const $grid = await grid({
            autoGenerateColumns: true,
            columns: [],
            dataSource: stock(),
            filtering: { columnSettings: [{ columnKey: 'ExpireDate', conditionList: ['on', 'notOn', 'today', 'after', 'nextYear', 'lastMonth'] }] },
        });

        await openConditions($grid, 'ExpireDate');

        expect(conditionTexts($grid)).toEqual(['Clear Filter', 'On', 'Not on', 'Today', 'After', 'Next year', 'Last month']);
    });

    // Bug 210596: an empty, null or undefined conditionList behaved differently.
    it.each([
        ['empty', []],
        ['null', null],
        ['undefined', undefined],
    ])('lists all the conditions of the type when conditionList is %s', async (_, conditionList) => {
        const $grid = await grid({ filtering: { columnSettings: [{ columnKey: 'UnitPrice', conditionList }] } });

        await openConditions($grid, 'UnitPrice');

        expect(conditionTexts($grid)).toEqual(STRING);
    });

    // Bug 210463: a custom condition that was the only one in conditionList threw.
    it('lists a custom condition that is the only one in conditionList', async () => {
        const $grid = await grid({
            columns: productColumns().map((column) => (column.key === 'ProductDescription' ? { ...column, dataType: 'object' } : column)),
            filtering: {
                columnSettings: [{
                    columnKey: 'ProductDescription',
                    conditionList: ['contain'],
                    condition: 'contain',
                    customConditions: {
                        contain: { labelText: 'contains', expressionText: 'contains', requireExpr: true, filterFunc: (value, expr) => value.indexOf(expr) !== -1 },
                    },
                }],
            },
        });

        await openConditions($grid, 'ProductDescription');

        expect(conditionTexts($grid)).toEqual(['Clear Filter', 'contains']);
    });

    // Bug 210595: an "object" column listed conditions that do not apply to it.
    it('lists no conditions for an object column and does not open', async () => {
        const $grid = await grid({
            columns: productColumns().map((column) => (column.key === 'ProductDescription' ? { ...column, dataType: 'object' } : column)),
        });

        await clickExactly(filterButton($grid, 'ProductDescription'));
        await delay(DROP_DOWN_ANIMATION * 2); // Long enough for the drop-down to open, if it did.

        expect(conditionItems($grid)).toHaveLength(0);
        expect(conditionDropDownShown($grid)).toBe(false);
    });

    it('lists the conditions of the type a column mapper returns', async () => {
        const $grid = await grid({ primaryKey: 'ID', columns: mappedColumns(), dataSource: categorized() });

        await openConditions($grid, 'Category');
        const category = conditionTexts($grid);
        await openConditions($grid, 'Description');

        expect(category).toEqual(DATE);
        expect(conditionTexts($grid)).toEqual(NUMBER);
    });

    // Bug 221423: with the records in an object (responseDataKey) and no dataSourceType, the mapped
    // column listed the wrong conditions.
    it('lists the conditions of the mapped type when the records are wrapped in an object', async () => {
        const $grid = await grid({
            primaryKey: 'ID',
            responseDataKey: 'Records',
            columns: mappedColumns(),
            dataSource: { Records: categorized() },
        });

        await openConditions($grid, 'Description');

        expect(conditionTexts($grid)).toEqual(NUMBER);
    });
});

describe('igGridFiltering condition drop-down: opening and closing', () => {
    it('takes its width and height from filterDropDownWidth and filterDropDownHeight', async () => {
        const $grid = await grid({ filtering: { filterDropDownWidth: 250, filterDropDownHeight: 300 } });

        await openConditions($grid, 'ProductID');

        expect(conditionDropDown($grid).find('ul').outerWidth()).toBe(250);
        expect(conditionDropDown($grid).height()).toBe(300);
    });

    it('opens when its filter button is clicked and closes when it is clicked again, with events', async () => {
        const $grid = await grid();
        const fired = recordEvents($grid, ['iggridfilteringdropdownopening', 'iggridfilteringdropdownopened',
            'iggridfilteringdropdownclosing', 'iggridfilteringdropdownclosed']);
        expect(conditionDropDownShown($grid)).toBe(false);

        await openConditions($grid, 'ProductID');
        expect(conditionDropDownShown($grid)).toBe(true);
        expect(conditionDropDown($grid).attr('aria-describedby')).toBe('ProductID');

        const closed = waitForEvent($grid, 'iggridfilteringdropdownclosed');
        await clickExactly(filterButton($grid, 'ProductID'));
        await closed;

        expect(conditionDropDownShown($grid)).toBe(false);
        expect(fired.map(({ type }) => type)).toEqual(['iggridfilteringdropdownopening', 'iggridfilteringdropdownopened',
            'iggridfilteringdropdownclosing', 'iggridfilteringdropdownclosed']);
    });

    // Bug 262977: with filters on two columns, the drop-down highlighted the other column's condition.
    it("highlights the column's condition when several columns are filtered", async () => {
        const $grid = await grid({
            filtering: {
                columnSettings: [
                    { columnKey: 'ProductDescription', defaultExpressions: [{ expr: 'S', cond: 'endsWith', logic: 'AND' }] },
                    { columnKey: 'UnitPrice', defaultExpressions: [{ expr: '1', cond: 'doesNotContain', logic: 'AND' }] },
                ],
            },
        });

        await openConditions($grid, 'ProductDescription');
        expect(activeConditionItem($grid).text().trim()).toBe('Ends with');

        await openConditions($grid, 'UnitPrice');
        expect(activeConditionItem($grid).text().trim()).toBe('Does not contain');
    });

    // Bug 190834: destroying the grid while the drop-down was opening threw from the animation's end.
    it('lets the grid be destroyed while the drop-down is opening', async () => {
        const duration = 500; // The default: long enough to destroy the grid while the drop-down opens.
        const $grid = await grid({ filtering: { filterDropDownAnimationDuration: duration } });
        const opened = recordEvents($grid, ['iggridfilteringdropdownopened']);
        const errors = [];
        const onError = (event) => errors.push(event.message);
        window.addEventListener('error', onError);
        try {
            await clickExactly(filterButton($grid, 'ProductID'));
            expect(conditionDropDownShown($grid)).toBe(true);
            expect(opened).toHaveLength(0);

            $grid.igGrid('destroy');
            await delay(duration * 2); // Past the end of the opening animation.
        } finally {
            window.removeEventListener('error', onError);
        }

        expect(errors).toEqual([]);
    });

    // Bug 246569: with advancedModeEditorsVisible, opening another column's drop-down did not switch to it.
    it("switches to another column's conditions when its button is clicked (advanced mode with editors)", async () => {
        const $grid = await grid({ filtering: { mode: 'advanced', advancedModeEditorsVisible: true } });

        await openConditions($grid, 'ProductID');
        expect(conditionDropDown($grid).attr('aria-describedby')).toBe('ProductID');

        await openConditions($grid, 'DateAdded');
        expect(conditionDropDownShown($grid)).toBe(true);
        expect(conditionDropDown($grid).attr('aria-describedby')).toBe('DateAdded');
        // The last item holds the button that opens the advanced filter dialog.
        expect(conditionTexts($grid)).toEqual([...DATE, '']);
        expect(conditionItems($grid).last().hasClass('ui-iggrid-filterddlistitemadvanced')).toBe(true);
    });
});

// Bug 237638: without filter buttons, the editors of conditions that need no value open the drop-down.
describe('igGridFiltering condition drop-down without filter buttons', () => {
    function noButtonsGrid() {
        const data = Array.from({ length: 20 }, (_, i) => ({ id: i, col1: i, col2: new Date(), col3: i % 2 === 0 }));
        return grid({
            primaryKey: 'id',
            dataSource: data,
            columns: [
                { key: 'id', headerText: 'id', dataType: 'number', width: '100px' },
                { key: 'col1', headerText: 'col1', dataType: 'number', width: '150px' },
                { key: 'col2', headerText: 'col2', dataType: 'date', width: '150px' },
                { key: 'col3', headerText: 'col3', dataType: 'bool', width: '200px' },
            ],
            filtering: {
                renderFilterButton: false,
                columnSettings: [
                    { columnKey: 'col2', condition: 'today', defaultExpressions: [{ cond: 'today' }] },
                    {
                        columnKey: 'col1',
                        condition: 'Over10',
                        defaultExpressions: [{ cond: 'Over10' }],
                        customConditions: {
                            Over10: { labelText: 'Over10', expressionText: 'Over10', requireExpr: false, filterFunc: (value) => value >= 10 },
                            Below10: { labelText: 'Below10', expressionText: 'Below10', requireExpr: false, filterFunc: (value) => value <= 10 },
                        },
                    },
                ],
            },
        });
    }

    async function openFromEditor($grid, key) {
        const opened = waitForEvent($grid, 'iggridfilteringdropdownopened');
        await click(filterInput($grid, key));
        await opened;
    }

    it('opens from a read-only editor and applies the condition chosen there', async () => {
        const $grid = await noButtonsGrid();
        expect(filterButton($grid, 'col1')).toHaveLength(0);

        await openFromEditor($grid, 'col1');
        expect(conditionTexts($grid)).toEqual([...NUMBER, 'Over10', 'Below10']);
        await clickCondition($grid, 'Below10');

        expect(conditionDropDownShown($grid)).toBe(false);
        expect(appliedExpressions($grid).find((e) => e.fieldName === 'col1').cond).toBe('col1_Below10');

        await openFromEditor($grid, 'col3');
        await clickCondition($grid, 'False');

        expect(conditionDropDownShown($grid)).toBe(false);
        expect(appliedExpressions($grid).find((e) => e.fieldName === 'col3').cond).toBe('false');
    });

    it('closes when the read-only editor is clicked again', async () => {
        const $grid = await noButtonsGrid();

        await openFromEditor($grid, 'col2');
        expect(conditionDropDownShown($grid)).toBe(true);

        const closed = waitForEvent($grid, 'iggridfilteringdropdownclosed');
        await click(filterInput($grid, 'col2'));
        await closed;

        expect(conditionDropDownShown($grid)).toBe(false);
    });
});

// Bug 217009: ARIA support and keyboard navigation of simple filtering.
describe('igGridFiltering condition drop-down keyboard navigation', () => {
    function keyboardGrid() {
        return grid({
            primaryKey: 'ProductID',
            width: '800px',
            height: '300px',
            columns: [
                { headerText: 'ID', key: 'ProductID', dataType: 'number' },
                { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number' },
                { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string' },
                { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', format: '#.##' },
                { headerText: 'Date Added', key: 'DateAdded', dataType: 'date' },
                { headerText: 'In Stock', key: 'InStock', dataType: 'bool' },
            ],
            filtering: { columnSettings: [{ columnKey: 'ProductDescription', condition: 'startsWith' }] },
        });
    }

    /** The highlighted item, which also has the focus. */
    function focusedItem($grid) {
        const $active = activeConditionItem($grid);
        expect($active[0]).toBe(document.activeElement);
        return $active.text().trim();
    }

    it('moves through the conditions with the arrow keys, wrapping around, and picks one with Enter', async () => {
        const $grid = await keyboardGrid();

        await openConditions($grid, 'ProductID');
        expect(focusedItem($grid)).toBe('Equals');

        await press('{ArrowDown}');
        expect(focusedItem($grid)).toBe('Does not equal');
        await press('{ArrowUp}');
        await press('{ArrowUp}');
        expect(focusedItem($grid)).toBe('Clear Filter');
        await press('{ArrowUp}');
        expect(focusedItem($grid)).toBe('Less than or equal to');

        const closed = waitForEvent($grid, 'iggridfilteringdropdownclosed');
        await press('{Enter}');
        await closed;

        expect(conditionDropDownShown($grid)).toBe(false);
        expect(filterInput($grid, 'ProductID')[0]).toBe(document.activeElement);
        expect(filterInput($grid, 'ProductID').attr('placeholder')).toBe('Less than or equal to...');
    });

    it('filters with a condition that needs no value when it is picked with Enter', async () => {
        const $grid = await keyboardGrid();

        await openConditions($grid, 'InStock');
        expect(activeConditionItem($grid)).toHaveLength(0);
        await press('{ArrowDown}');
        await press('{ArrowDown}');
        await press('{ArrowDown}');
        expect(focusedItem($grid)).toBe('False');

        const filtered = waitForEvent($grid, 'iggridfilteringdatafiltered');
        await press('{Enter}');
        await filtered;

        expect(filterEditorElement($grid, 'InStock').find('input[type="hidden"]').val()).toBe('False');
        expect(appliedExpressions($grid).map(({ fieldName, cond }) => ({ fieldName, cond }))).toEqual([{ fieldName: 'InStock', cond: 'false' }]);
        await expect.poll(() => conditionDropDownShown($grid)).toBe(false);
    });

    it("moves the focus to the column's editor with Tab", async () => {
        const $grid = await keyboardGrid();

        await openConditions($grid, 'ProductDescription');
        await press('{ArrowDown}');
        expect(focusedItem($grid)).toBe('Ends with');
        await press('{Tab}');

        expect(filterInput($grid, 'ProductDescription')[0]).toBe(document.activeElement);
    });

    it('moves the focus to the header row with Shift+Tab from the first column', async () => {
        const $grid = await keyboardGrid();

        await openConditions($grid, 'ProductID');
        await press('{Shift>}{Tab}{/Shift}');

        expect(document.activeElement).toBe($(`#${$grid.attr('id')}_InStock`)[0]);
    });
});
