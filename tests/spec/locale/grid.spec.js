// igGrid and its features in other languages, with the resources of seven languages loaded side by
// side: the texts a grid created with the `language` option shows, and the texts that change when the
// option changes at runtime. Every text is read from the loaded resources of that language, and
// checked where the user sees it: a button's text or title, a placeholder, a dialog's caption.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, hover, loadIgnite, waitForEvent } from '#harness';
import { fixColumn } from '../grid/columnfixing/fixed-layout.js';
import { DROP_DOWN_ANIMATION, conditionTexts, filterInput, openConditions } from '../grid/filtering/filter-row.js';
import { filterDialog, openFilterDialog } from '../grid/filtering/filter-dialog.js';
import { groupByArea } from '../grid/groupby/group-by-area.js';
import { openGroupByDialog } from '../grid/groupby/group-by-dialog.js';
import { columnChooser, columnChooserOpened, featureChooserItem, openFeatureChooser } from '../grid/hiding/hiding.js';
import { openMoveSubmenu } from '../grid/columnmoving/moving.js';
import { pager } from '../grid/paging/pager.js';
import { headerCell, openSortingDialog, sortByHeader } from '../grid/sorting/sorting.js';
import { dropDown, openDropDown, summaryTexts } from '../grid/summaries/summaries.js';
import { loadLanguages, PRODUCT_COUNT, productColumns, productsGrid, texts } from './locale.js';

const $ = await loadLanguages({
    modules: [
        'igGridFiltering', 'igGridGroupBy', 'igGridPaging', 'igGridSelection', 'igGridRowSelectors', 'igGridSorting',
        'igGridSummaries', 'igGridUpdating', 'igGridHiding', 'igGridColumnMoving', 'igGridColumnFixing',
        'igGridMultiColumnHeaders', 'igGridAppendRowsOnDemand',
    ],
});
// The moving dialog renders its Move up and Move down buttons with {{if}}, which takes the advanced
// templating engine; the combined files (infragistics.core.js) carry it.
await loadIgnite({ modules: ['infragistics.templating.advanced'] });

/** The languages every case runs in: Japanese ships with English (CLAUDE.md), Bulgarian is what the old page used most. */
const LANGUAGES = [
    { name: 'Japanese', language: 'ja' },
    { name: 'Bulgarian', language: 'bg' },
];

const id = ($grid) => $grid.attr('id');

describe('igGrid in other languages', () => {
    describe('igGridFiltering', () => {
        it.each(LANGUAGES)('shows the null texts of the filter editors and the conditions in the drop-down in $name after the language changes to it', async ({ language }) => {
            const $grid = await productsGrid({
                features: [{ name: 'Filtering', filterDropDownAnimationDuration: DROP_DOWN_ANIMATION }],
            });
            const keys = productColumns().map(({ key }) => key);
            const placeholders = () => keys.map((key) => filterInput($grid, key).attr('placeholder'));
            const nullTexts = (t) => [t('equalsNullText'), t('equalsNullText'), t('containsNullText'), t('equalsNullText'), t('onNullText')];
            expect(placeholders()).toEqual(nullTexts(texts('en', 'GridFiltering')));

            $grid.igGrid('option', 'language', language);

            const t = texts(language, 'GridFiltering');
            expect(placeholders()).toEqual(nullTexts(t));
            await openConditions($grid, 'UnitsInStock');
            expect(conditionTexts($grid).slice(0, 7)).toEqual([
                t('clearLabel'), t('equalsLabel'), t('doesNotEqualLabel'), t('greaterThanLabel'), t('lessThanLabel'),
                t('greaterThanOrEqualToLabel'), t('lessThanOrEqualToLabel'),
            ]);
        });

        it.each(LANGUAGES)('shows the advanced filter dialog in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'Filtering', mode: 'advanced' }] });
            const t = texts(language, 'GridFiltering');

            await openFilterDialog($grid, 'ProductID');

            const $dialog = filterDialog($grid);
            expect($dialog.find('span.ui-dialog-title').text()).toBe(t('filterDialogCaptionLabel'));
            expect($(`#${id($grid)}_container_dialog_caption_button_container a`).attr('title')).toBe(t('filterDialogCloseLabel'));
            expect($dialog.find('input[type=button]').val()).toBe(t('filterDialogAddLabel'));
            expect($(`#${id($grid)}_container_afd_clearall_lbl`).text()).toBe(t('filterDialogClearAllLabel'));
            expect($(`#${id($grid)}_container_dialog_footer_buttonok`).text()).toBe(t('filterDialogOkLabel'));
            expect($(`#${id($grid)}_container_dialog_footer_buttoncancel`).text()).toBe(t('filterDialogCancelLabel'));
        });
    });

    describe('igGridGroupBy', () => {
        it.each(LANGUAGES)('shows the group-by area and the grouping dialog in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'GroupBy', modalDialogAnimationDuration: 0 }] });
            const t = texts(language, 'GridGroupBy');
            const area = groupByArea($grid);
            expect(area.emptyText().text()).toBe(t('emptyGroupByAreaContent').replace('{0}', t('emptyGroupByAreaContentSelectColumns')));
            expect(area.dialogLink().attr('title')).toBe(t('emptyGroupByAreaContentSelectColumnsCaption'));

            const dialog = await openGroupByDialog($grid);
            await click(dialog.item('ProductID'));

            expect(dialog.groupedTexts()).toEqual(['ID']);
            expect(dialog.title()).toBe(t('modalDialogCaptionText'));
            expect(dialog.clearAllButton().text()).toBe(t('modalDialogClearAllButtonLabel'));
            const $ungroup = dialog.ungroupButton('ProductID');
            expect($ungroup.find('.ui-button-text').text()).toBe(t('modalDialogCaptionButtonUngroup'));
            expect($ungroup.attr('title')).toBe(t('modalDialogCaptionButtonUngroup'));
            expect($ungroup.attr('aria-label')).toBe(`${t('modalDialogCaptionButtonUngroup')} ID`);
            expect(dialog.sortButton('ProductID').attr('title')).toBe(t('modalDialogCaptionButtonAsc'));
            expect(dialog.applyButton().text()).toBe(t('modalDialogButtonApplyText'));
            expect(dialog.cancelButton().text()).toBe(t('modalDialogButtonCancelText'));
        });
    });

    describe('igGridPaging', () => {
        it.each(LANGUAGES)('shows the pager in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'Paging' }] });
            const t = texts(language, 'GridPaging');
            const parts = pager($grid);

            expect(['first', 'prev', 'next', 'last'].map((name) => parts.button(name).attr('title')))
                .toEqual([t('firstPageTooltip'), t('prevPageTooltip'), t('nextPageTooltip'), t('lastPageTooltip')]);
            expect($grid.igGrid('container').find('span.ui-iggrid-pagesizelabel').map((_, span) => span.textContent).get())
                .toEqual([t('pageSizeDropDownLabel'), t('pageSizeDropDownTrailingLabel')]);
            const pageSize = $grid.igGridPaging('option', 'pageSize');
            expect(parts.label().text()).toBe(t('pagerRecordsLabelTemplate')
                .replace('${startRecord}', 1).replace('${endRecord}', pageSize).replace('${recordCount}', PRODUCT_COUNT));
        });
    });

    describe('igGridRowSelectors', () => {
        it.each(LANGUAGES)('offers to select the records of every page in $name, in a grid with most features', async ({ language }) => {
            const $grid = await productsGrid({
                language,
                features: [
                    { name: 'Filtering', filterDropDownAnimationDuration: DROP_DOWN_ANIMATION },
                    { name: 'GroupBy', modalDialogAnimationDuration: 0 },
                    { name: 'Paging' },
                    { name: 'Selection', multipleSelection: true },
                    { name: 'RowSelectors', enableCheckBoxes: true },
                    { name: 'Sorting', mode: 'multi', modalDialogAnimationDuration: 0 },
                    { name: 'Summaries' },
                    { name: 'Updating' },
                ],
            });
            const t = texts(language, 'GridRowSelectors');
            const pageSize = $grid.igGridPaging('option', 'pageSize');

            await clickExactly($grid.igGrid('headersTable').find("th.ui-iggrid-rowselector-header span[data-role='checkbox']"));

            const $overlay = $(`#${id($grid)}_select_all_overlay`);
            const selectAll = t('selectAllText').replace('${totalRecordsCount}', PRODUCT_COUNT);
            expect($overlay.text()).toBe(`${t('selectedRecordsText').replace('${checked}', pageSize)} ${selectAll}`);
            expect($overlay.find('a[data-rs-select-all]').text()).toBe(selectAll);
        });

        // IgniteUI/igniteui-jquery#237: the Bulgarian deselectedRecordsText had the placeholder ${checked}, where
        // igGridRowSelectors puts the number of deselected records in ${unchecked}.
        it.each(LANGUAGES)('offers to deselect the records of every page in $name, with the number of records deselected', async ({ language }) => {
            const $grid = await productsGrid({
                language,
                features: [{ name: 'Paging' }, { name: 'Selection', multipleSelection: true }, { name: 'RowSelectors', enableCheckBoxes: true }],
            });
            const t = texts(language, 'GridRowSelectors');
            const pageSize = $grid.igGridPaging('option', 'pageSize');
            const headerCheckbox = () => $grid.igGrid('headersTable').find("th.ui-iggrid-rowselector-header span[data-role='checkbox']");

            await clickExactly(headerCheckbox());
            await clickExactly($(`#${id($grid)}_select_all_overlay`).find('a[data-rs-select-all]'));
            await clickExactly(headerCheckbox());

            const $overlay = $(`#${id($grid)}_deselect_all_overlay`);
            const deselectAll = t('deselectAllText').replace('${totalRecordsCount}', PRODUCT_COUNT);
            expect($overlay.text()).toBe(`${t('deselectedRecordsText').replace('${unchecked}', pageSize)} ${deselectAll}`);
            expect($overlay.text(), 'placeholders left in the text').not.toContain('${');
        });
    });

    describe('igGridSorting', () => {
        it.each(LANGUAGES)('shows the header titles and the multiple sorting dialog in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'Sorting', mode: 'multi', modalDialogAnimationDuration: 0 }] });
            const t = texts(language, 'GridSorting');
            expect(headerCell($grid, 'UnitsInStock').attr('title')).toBe(t('unsortedColumnTooltip'));

            const dialog = await openSortingDialog($grid);

            expect(dialog.root().find('span.ui-dialog-title').text()).toBe(t('modalDialogCaptionText'));
            expect(dialog.sortByLink('ProductID').text()).toBe(t('modalDialogSortByButtonText'));
            expect(dialog.applyButton().text()).toBe(t('modalDialogButtonApplyText'));
            expect(dialog.cancelButton().text()).toBe(t('modalDialogButtonCancelText'));

            await clickExactly(dialog.sortByLink('ProductID'));

            expect(dialog.sortedKeys()).toEqual(['ProductID']);
            expect(dialog.directionButton('ProductID').attr('title')).toBe(t('modalDialogCaptionButtonDesc'));
            expect(dialog.unsortButton('ProductID').attr('title')).toBe(t('modalDialogCaptionButtonUnsort'));
            expect(dialog.resetButton().text()).toBe(t('modalDialogResetButton'));
        });

        // Bug 242024: the titles of the column headers did not change with the language.
        it.each(['single', 'multi'])('names the sort direction in Japanese in the header titles after the language changes, in %s mode', async (mode) => {
            const $grid = await productsGrid({
                features: [{ name: 'Sorting', mode, columnSettings: [{ columnKey: 'UnitsInStock', currentSortDirection: 'descending' }] }],
            });
            const title = (key) => headerCell($grid, key).attr('title');
            const unsorted = (language) => texts(language, 'GridSorting')('unsortedColumnTooltip');
            const sorted = (language, direction) => {
                const t = texts(language, 'GridSorting');
                return t('sortedColumnTooltip').replace('${direction}', t(direction));
            };
            expect(title('ProductID')).toBe(unsorted('en'));
            expect(title('UnitsInStock')).toBe(sorted('en', 'descending'));

            $grid.igGrid('option', 'language', 'ja');

            expect(title('ProductID')).toBe(unsorted('ja'));
            expect(title('UnitsInStock')).toBe(sorted('ja', 'descending'));

            await sortByHeader($grid, 'UnitPrice');

            expect(title('ProductID')).toBe(unsorted('ja'));
            expect(title('UnitsInStock')).toBe(mode === 'multi' ? sorted('ja', 'descending') : unsorted('ja'));
            expect(title('UnitPrice')).toBe(sorted('ja', 'ascending'));
        });
    });

    describe('igGridSummaries', () => {
        it.each(LANGUAGES)('labels the summary rows and the summaries in the drop-down in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'Summaries' }] });
            const t = texts(language, 'GridSummaries');
            const labels = [
                t('defaultSummaryRowDisplayLabelCount'), t('defaultSummaryRowDisplayLabelMin'), t('defaultSummaryRowDisplayLabelMax'),
                t('defaultSummaryRowDisplayLabelSum'), t('defaultSummaryRowDisplayLabelAvg'),
            ];
            expect(summaryTexts($grid, 'ProductID').map((text) => text.split(' = ')[0])).toEqual(labels);

            await openDropDown($grid, 'ProductID');

            expect(dropDown($grid, 'ProductID').find('label').map((_, label) => label.textContent).get()).toEqual(labels);
        });
    });

    describe('igGridUpdating', () => {
        it.each(LANGUAGES)('shows the add row, the delete button and the Done and Cancel buttons in $name', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'Updating' }] });
            const t = texts(language, 'GridUpdating');
            const $addRow = $grid.igGrid('headersTable').find('tr[data-add-row]').children('td');
            expect($addRow.text()).toBe(t('addRowLabel'));
            expect($addRow.attr('title')).toBe(t('addRowTooltip'));
            const $firstRow = $grid.children('tbody').children('tr').first();

            await hover($firstRow.children('td').first());
            const $delete = $(`#${id($grid)}_updating_deletehover`);
            expect($delete.is(':visible')).toBe(true);
            expect($delete.attr('title')).toBe(t('deleteRowTooltip'));

            const started = waitForEvent($grid, 'iggridupdatingeditrowstarted');
            await clickExactly($firstRow.children(`td[aria-describedby='${id($grid)}_DateAdded']`));
            await started;

            const $done = $(`#${id($grid)}_updating_done`);
            const $cancel = $(`#${id($grid)}_updating_cancel`);
            expect([$done.text(), $done.attr('title')]).toEqual([t('doneLabel'), t('doneTooltip')]);
            expect([$cancel.text(), $cancel.attr('title')]).toEqual([t('cancelLabel'), t('cancelTooltip')]);
        });
    });

    describe('igGridHiding and igGridColumnMoving', () => {
        /** A grid whose columns have a feature chooser: igGridHiding and igGridColumnMoving both put items in it. */
        const hidingAndMovingGrid = (language) => productsGrid({ language, features: [{ name: 'Hiding' }, { name: 'ColumnMoving' }] });

        it.each(LANGUAGES)('shows Hide in the feature chooser and the column chooser in $name', async ({ language }) => {
            const $grid = await hidingAndMovingGrid(language);
            const t = texts(language, 'GridHiding');
            const chooser = columnChooser($grid);

            await openFeatureChooser($grid, 'ProductDescription');
            const item = (feature) => featureChooserItem($grid, 'ProductDescription', feature);
            expect([item('Hiding').text(), item('Hiding').attr('title')]).toEqual([t('columnHideText'), t('columnHideText')]);
            expect(item('ColumnChooser').text()).toBe(t('columnChooserDisplayText'));

            const opened = columnChooserOpened($grid);
            await click(item('ColumnChooser'));
            await opened;
            await click(chooser.toggle('ProductID'));

            expect(chooser.dialog().find('span.ui-dialog-title').text()).toBe(t('columnChooserCaptionLabel'));
            expect(chooser.toggle('ProductID').text()).toBe(t('columnChooserShowText'));
            expect(chooser.resetButton().text()).toBe(t('columnChooserResetButtonLabel'));
            expect(chooser.applyButton().text()).toBe(t('columnChooserButtonApplyText'));
            expect(chooser.cancelButton().text()).toBe(t('columnChooserButtonCancelText'));
        });

        // IgniteUI/igniteui-jquery#237: the Japanese resources had columnChooserShowText and columnChooserHideText swapped, so
        // the button that hides a column read 表示 (show) and the one that shows it 非表示 (hide).
        it('labels the column chooser button that hides a column 非表示 and the one that shows it 表示 in Japanese', async () => {
            const $grid = await hidingAndMovingGrid('ja');
            const chooser = columnChooser($grid);
            await openFeatureChooser($grid, 'ProductDescription');
            const opened = columnChooserOpened($grid);
            await click(featureChooserItem($grid, 'ProductDescription', 'ColumnChooser'));
            await opened;

            expect(chooser.toggle('ProductID').text(), 'the button of a shown column').toBe('非表示');
            await click(chooser.toggle('ProductID'));
            expect(chooser.toggle('ProductID').text(), 'the button of a column to be hidden').toBe('表示');
        });

        it.each(LANGUAGES)('shows Move To in the feature chooser and the moving dialog in $name', async ({ language }) => {
            const $grid = await hidingAndMovingGrid(language);
            const t = texts(language, 'ColumnMoving');

            await openFeatureChooser($grid, 'UnitPrice');
            const $moveTo = featureChooserItem($grid, 'UnitPrice', 'ColumnMovingDropDown');
            expect([$moveTo.text(), $moveTo.attr('title')]).toEqual([t('featureChooserSubmenuText'), t('featureChooserSubmenuText')]);

            await openMoveSubmenu($grid, 'UnitPrice');
            const opened = waitForEvent($grid, 'iggridcolumnmovingmovingdialogopened');
            await click(featureChooserItem($grid, 'UnitPrice', 'ColumnMovingDialog'));
            await opened;

            expect($(`#${id($grid)}_moving_movingDialog`).find('span.ui-dialog-title').text()).toBe(t('movingDialogCaptionText'));
            expect($(`#${id($grid)}_moving_movingDialog_closeButton`).attr('title')).toBe(t('movingDialogCloseButtonTitle'));
            expect($(`#${id($grid)}_moving_dialog_UnitPrice_up`).attr('title')).toBe(t('movingDialogCaptionButtonAsc'));
            expect($(`#${id($grid)}_moving_dialog_UnitPrice_down`).attr('title')).toBe(t('movingDialogCaptionButtonDesc'));
        });
    });

    describe('igGridColumnFixing', () => {
        it.each(LANGUAGES)('titles the pin button of a header in $name before and after the column is fixed', async ({ language }) => {
            const $grid = await productsGrid({ language, features: [{ name: 'ColumnFixing' }] });
            const t = texts(language, 'ColumnFixing');
            const pin = () => $(`#${id($grid)}_header_cell_fixing_ProductID`);
            expect(pin().attr('title')).toBe(t('headerFixButtonText'));

            await fixColumn($grid, 'ProductID');

            expect(pin().attr('title')).toBe(t('headerUnfixButtonText'));
        });
    });

    describe('igGridMultiColumnHeaders and igGridAppendRowsOnDemand', () => {
        it.each(LANGUAGES)('titles the expand button of a collapsed group and labels the Load more button in $name', async ({ language }) => {
            const [productId, units, ...grouped] = productColumns();
            const $grid = await productsGrid({
                height: '200px',
                language,
                columns: [productId, units, {
                    headerText: 'Product Data', key: 'ProductData', group: grouped,
                    groupOptions: { expanded: false, allowGroupCollapsing: true },
                }],
                features: [
                    { name: 'MultiColumnHeaders' },
                    { name: 'AppendRowsOnDemand', chunkSize: 10, loadTrigger: 'button' },
                ],
            });

            expect($(`#${id($grid)}_loadMoreButton`).val()).toBe(texts(language, 'GridAppendRowsOnDemand')('loadMoreDataButtonText'));
            expect($grid.igGrid('headersTable').find("[data-expanded-state='false']").attr('title'))
                .toBe(texts(language, 'igGridMultiColumnHeaders')('collapsedColumnIconTooltip'));
        });
    });
});
