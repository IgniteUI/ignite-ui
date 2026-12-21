// igGridFiltering with the Japanese resources, on a page that sets `$.ig.util.language` to "ja":
// the tooltips of the filter buttons, the null texts of the filter editors and the label a bool
// condition shows in its editor.
import { describe, expect, it } from 'vitest';
import { dataRows, loadIgnite } from '#harness';
import { filteringGrid, japaneseColumns, japaneseRecords } from './data.js';
import { chooseCondition, DROP_DOWN_ANIMATION, filterButton, filterInput, typeFilter } from './filter-row.js';

const $ = await loadIgnite({ modules: ['igGridFiltering'], locale: 'ja' });
$.ig.util.language = 'ja';

/** "No filter applied". */
const NO_FILTER = '適用済みのフィルター: なし';
/** "Contains", the null text of a string column's editor. */
const CONTAINS = '～を含む';
const textKeys = ['colA', 'colB', 'colC'];

function japaneseGrid() {
    return filteringGrid({
        autoCommit: true,
        primaryKey: '_rowId',
        columns: japaneseColumns(),
        dataSource: japaneseRecords(),
        filtering: { filterDelay: 0, filterDropDownAnimationDuration: DROP_DOWN_ANIMATION },
    });
}

describe('igGridFiltering with the Japanese resources', () => {
    it('names the applied condition in the tooltip of the filter button', async () => {
        const $grid = await japaneseGrid();
        expect(filterButton($grid, 'colB').attr('title')).toBe(NO_FILTER);

        $grid.igGridFiltering('filter', [{ fieldName: 'colB', expr: 't', cond: 'contains', logic: 'OR' }]);

        expect(filterButton($grid, 'colB').attr('title')).toBe('適用済みのフィルター: ～を含む');
    });

    it('names a bool condition in the tooltip of the filter button of a bool column', async () => {
        const $grid = await japaneseGrid();

        $grid.igGridFiltering('filter', [{ fieldName: 'colD', cond: 'false' }]);

        expect(dataRows($grid)).toHaveLength(2);
        expect(filterButton($grid, 'colD').attr('title')).toBe('適用済みのフィルター: False');
    });

    it('shows the null texts in the filter editors again after a filter is cleared', async () => {
        const $grid = await japaneseGrid();
        const placeholders = () => textKeys.map((key) => filterInput($grid, key).attr('placeholder'));
        expect(placeholders()).toEqual([CONTAINS, CONTAINS, CONTAINS]);

        await typeFilter($grid, 'colB', 'z');
        expect(dataRows($grid)).toHaveLength(0);

        await chooseCondition($grid, 'colB', 'フィルターをクリア');

        expect(dataRows($grid)).toHaveLength(5);
        expect(textKeys.map((key) => filterInput($grid, key).val())).toEqual(['', '', '']);
        expect(placeholders()).toEqual([CONTAINS, CONTAINS, CONTAINS]);
        expect(filterButton($grid, 'colB').attr('title')).toBe(NO_FILTER);
    });

    // Bug 219704: the filter editor of a bool column did not show the localized label of the condition.
    // The Japanese resources keep "True" as trueLabel, so this tells the label from the value "true".
    it('shows the label of the bool condition in the filter editor of a bool column', async () => {
        const $grid = await japaneseGrid();

        $grid.igGridFiltering('filter', [{ fieldName: 'colD', cond: 'true' }]);

        expect(dataRows($grid)).toHaveLength(3);
        expect(filterInput($grid, 'colD').val()).toBe('True');
    });

    // IgniteUI/igniteui-jquery#131: the Japanese text spelled its placeholder ${columName}, so the label showed the placeholder
    // instead of the column's name.
    it('names the column in the aria-label of each filter editor', async () => {
        const $grid = await japaneseGrid();

        for (const [key, headerText] of [['colA', '列A'], ['colB', '列B'], ['colC', '列C']]) {
            const label = filterInput($grid, key).attr('aria-label');
            expect(label, key).toMatch(new RegExp(`^列 ${headerText} のフィルター エディター `));
            expect(label, key).not.toContain('${');
        }
    });
});
