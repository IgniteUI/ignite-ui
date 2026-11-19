// igGridGroupBy group-by area: where and how it renders, the labels of the grouped columns, grouping by
// dragging a column header onto it, and changing the grouping order by dragging labels.
import { describe, expect, it } from 'vitest';
import { createGrid, hover, loadIgnite, recordEvents } from '#harness';
import { partsGrid, stockGrid } from './data.js';
import { dragHeaderToGroupByArea, dragLabelOnto, groupByArea, header } from './group-by-area.js';
import { bodyRows, groupRows, groupRowTexts } from './group-rows.js';

await loadIgnite({ modules: ['igGridGroupBy'] });

const EMPTY_TEXT = 'Drag a column here or select columns to Group By';

/** The summed heights of the visible parts of a grid's container: the grid's outer height. */
function containerHeight($grid) {
    return $grid.igGrid('container').children(':visible').get().reduce((sum, child) => sum + child.offsetHeight, 0);
}

/** Three people, grouped by Name and by active. */
function peopleGrid(options = {}) {
    return createGrid({
        primaryKey: 'ID',
        autoGenerateColumns: false,
        width: '800px',
        height: '300px',
        dataSource: [
            { ID: 1, Name: 'John Smith', Age: 45, active: true },
            { ID: 2, Name: 'Mary Johnson', Age: 32, active: true },
            { ID: 3, Name: 'Bob Ferguson', Age: 27, active: false },
        ],
        columns: [
            { headerText: 'ID', key: 'ID', width: '150px', dataType: 'number' },
            { headerText: 'Name', key: 'Name', dataType: 'string' },
            { headerText: 'Age', key: 'Age', dataType: 'number' },
            { headerText: 'active', key: 'active', dataType: 'bool' },
        ],
        features: [{ name: 'GroupBy' }],
        ...options,
    });
}

describe('igGridGroupBy group-by area', () => {
    describe('rendering', () => {
        it('renders above the headers with a text and a link to the grouping dialog', async () => {
            const $grid = await partsGrid();
            const area = groupByArea($grid);

            expect(area.root()).toHaveLength(1);
            expect(area.root().hasClass('ui-iggrid-groupbyarea')).toBe(true);
            expect(area.root().hasClass('ui-droppable')).toBe(true);
            expect(area.root().is($grid.igGrid('container').children().first())).toBe(true);
            expect(area.root().find('span')).toHaveLength(1);
            expect(area.emptyText().text()).toBe(EMPTY_TEXT);
            expect(area.dialogLink().text()).toBe('select columns');
            expect(area.labels()).toHaveLength(0);
        });

        it('shows the emptyGroupByAreaContent of the locale option', async () => {
            const $grid = await partsGrid({ groupBy: { locale: { emptyGroupByAreaContent: 'Djami' } } });

            expect(groupByArea($grid).emptyText().text()).toBe('Djami');
        });

        it('is not rendered with groupByAreaVisibility: hidden', async () => {
            const $grid = await partsGrid({ groupBy: { groupByAreaVisibility: 'hidden' } });

            expect(groupByArea($grid).root()).toHaveLength(0);
            expect($grid.igGrid('container').find('.ui-iggrid-groupbyarea')).toHaveLength(0);
        });

        it('moves when groupByAreaVisibility changes, and the grid keeps its height', async () => {
            const $grid = await stockGrid({ features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }] });
            const $container = $grid.igGrid('container');
            expect(Math.abs(containerHeight($grid) - 600)).toBeLessThan(2);

            $grid.igGridGroupBy('option', 'groupByAreaVisibility', 'hidden');
            expect(groupByArea($grid).root()).toHaveLength(0);
            expect(Math.abs(containerHeight($grid) - 600)).toBeLessThan(2);

            $grid.igGridGroupBy('option', 'groupByAreaVisibility', 'bottom');
            expect(groupByArea($grid).root().is($container.children(':visible').last())).toBe(true);
            expect(Math.abs(containerHeight($grid) - 600)).toBeLessThan(2);

            $grid.igGridGroupBy('option', 'groupByAreaVisibility', 'top');
            expect(groupByArea($grid).root().is($container.children().first())).toBe(true);
            expect(groupByArea($grid).root().nextAll(':visible').first().find(`#${$grid.attr('id')}_ProductID`)).toHaveLength(1);
            expect(Math.abs(containerHeight($grid) - 600)).toBeLessThan(2);
        });

        // Bug 223072: the labels were lost when groupByAreaVisibility was set with a grouped column.
        it('keeps the labels of the grouped columns when groupByAreaVisibility changes', async () => {
            const $grid = await stockGrid();
            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            $grid.igGridGroupBy('option', 'groupByAreaVisibility', 'bottom');

            expect(groupByArea($grid).keys()).toEqual(['ProductID']);
        });
    });

    describe('labels', () => {
        it('renders a label with an edge, the header text, the sort icon and a remove button', async () => {
            const $grid = await partsGrid();

            $grid.igGridGroupBy('groupByColumn', 'Color');

            const area = groupByArea($grid);
            expect(area.root().find('ul.ui-iggrid-grouparealist')).toHaveLength(1);
            expect(area.labels()).toHaveLength(1);
            const $label = area.label('Color');
            expect($label.hasClass('ui-iggrid-groupedcolumnlabel')).toBe(true);
            expect($label.attr('data-layout')).toBe('');
            expect($label.css('float')).toBe('left');
            const $parts = $label.children();
            expect($parts).toHaveLength(4);
            expect($parts.eq(0).attr('class')).toBe('ui-iggrid-groupedcolumnlabel ui-state-default ui-iggrid-groupbylabelrightedgeend');
            expect($parts.eq(0).css('float')).toBe('right');
            expect($parts.eq(0).attr('data-marker')).toBe('edge');
            expect($parts.eq(1).text()).toBe('Color');
            expect($parts.eq(2).attr('class')).toBe('ui-iggrid-asc ui-icon ui-icon-arrowthick-1-n');
            expect($parts.eq(3).is(area.removeButton('Color'))).toBe(true);
            expect(area.texts()).toEqual(['Color']);
        });

        it('sets the width of the labels from groupByLabelWidth, plus room for the icons', async () => {
            const $grid = await partsGrid({ groupBy: { groupByLabelWidth: 99 } });

            $grid.igGridGroupBy('groupByColumn', 'Color');

            // The label gets 22px more for its icons, paddings and borders.
            expect(Math.ceil(groupByArea($grid).label('Color').width())).toBe(121);
        });

        // Bug 240570: the label showed the HTML of the header text as text.
        it('renders the HTML of the header text', async () => {
            const $grid = await peopleGrid({
                columns: [
                    { headerText: 'ID &amp; &yen; &copy; Stuff', key: 'ID', width: '150px', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                ],
            });

            $grid.igGridGroupBy('groupByColumn', 'ID');

            expect(groupByArea($grid).texts()).toEqual(['ID & ¥ © Stuff']);
        });

        it.each([
            ['Remove Grouped Column', {}],
            ['remove me', { locale: { removeButtonTooltip: 'remove me' } }],
        ])('shows the remove button, titled "%s", while the label is hovered', async (title, groupBy) => {
            const $grid = await partsGrid({ groupBy });
            $grid.igGridGroupBy('groupByColumn', 'Color');
            const area = groupByArea($grid);
            expect(area.removeButton('Color').hasClass('ui-icon-circle-close')).toBe(false);

            await hover(area.label('Color').children('span').eq(1));

            const $button = area.removeButton('Color');
            expect($button.attr('title')).toBe(title);
            expect($button.hasClass('ui-icon ui-icon-circle-close')).toBe(true);
            expect($button.is(':visible')).toBe(true);
            expect($button.width()).toBeGreaterThan(0);
        });
    });

    describe('dragging a column header', () => {
        it('makes the headers draggable and highlights them on hover', async () => {
            const $grid = await partsGrid();

            expect(header($grid, 'Color').hasClass('ui-draggable')).toBe(true);
            expect(header($grid, 'Color').hasClass('ui-state-hover')).toBe(false);

            await hover(header($grid, 'Color'));

            expect(header($grid, 'Color').hasClass('ui-state-hover')).toBe(true);
        });

        it('groups by the column when its header is dropped on the area', async () => {
            const $grid = await partsGrid();

            await dragHeaderToGroupByArea($grid, 'Color');

            const area = groupByArea($grid);
            expect(area.labels()).toHaveLength(1);
            expect(area.labels().first().hasClass('ui-iggrid-groupedcolumnlabel')).toBe(true);
            expect(area.keys()).toEqual(['Color']);
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['Color']);
            expect(groupRows($grid)).toHaveLength(5);
        });

        it('fires groupedColumnsChanging and groupedColumnsChanged', async () => {
            const $grid = await partsGrid();
            const fired = recordEvents($grid, ['iggridgroupbygroupedcolumnschanging', 'iggridgroupbygroupedcolumnschanged']);

            await dragHeaderToGroupByArea($grid, 'Color');

            expect(fired.map(({ type }) => type)).toEqual(['iggridgroupbygroupedcolumnschanging', 'iggridgroupbygroupedcolumnschanged']);
            expect(fired[0].ui).toMatchObject({ key: 'Color', triggeredBy: 'dragAndDrop' });
            expect(fired[1].ui).toMatchObject({ key: 'Color', triggeredBy: 'dragAndDrop' });
            expect(fired[1].ui.groupedColumns.map(({ key }) => key)).toEqual(['Color']);
        });

        it('does not group when groupedColumnsChanging is cancelled', async () => {
            const $grid = await partsGrid();
            $grid.on('iggridgroupbygroupedcolumnschanging', () => false);
            const changed = recordEvents($grid, ['iggridgroupbygroupedcolumnschanged']);

            await dragHeaderToGroupByArea($grid, 'Color');

            expect(changed.map(({ type }) => type)).toEqual([]);
            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupRows($grid)).toHaveLength(0);
        });

        // The old "Column Settings" and "Programmatic" tests: such a column can still be grouped by the
        // API.
        it('cannot drag the header of a column with allowGrouping: false, which the API can still group', async () => {
            const $grid = await partsGrid({ groupBy: { columnSettings: [{ columnKey: 'ProductID', allowGrouping: false }] } });
            expect(header($grid, 'ProductID').hasClass('ui-draggable')).toBe(false);
            expect(header($grid, 'Color').hasClass('ui-draggable')).toBe(true);

            await dragHeaderToGroupByArea($grid, 'ProductID');

            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupByArea($grid).labels()).toHaveLength(0);

            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            expect(groupByArea($grid).keys()).toEqual(['ProductID']);
            expect(groupRows($grid)).toHaveLength(16);
        });
    });

    describe('dragging a label', () => {
        it('changes the grouping order when a label is dropped on another', async () => {
            const $grid = await stockGrid({
                features: [{
                    name: 'GroupBy',
                    columnSettings: [{ columnKey: 'ProductID', isGroupBy: true, groupLabelFormatter: (value) => `${value} --` }],
                }],
            });
            $grid.igGridGroupBy('groupByColumn', 'UnitsInStock');
            expect(groupByArea($grid).texts()).toEqual(['ID', 'Units in Stock']);

            await dragLabelOnto($grid, 'ProductID', 'UnitsInStock');

            expect(groupByArea($grid).texts()).toEqual(['Units in Stock', 'ID']);
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['UnitsInStock', 'ProductID']);
            // Every product is its own group on both levels: 100 × (2 group rows + 1 record).
            const $rows = bodyRows($grid);
            expect($rows).toHaveLength(300);
            expect(groupRowTexts($grid, 0)[0]).toBe('Units in Stock: Units In Stock 0 (1)');
            expect(groupRowTexts($grid, 1)[0]).toBe('ID: 0 -- (1)');
            expect($rows.eq(2).children('td').eq(1).text()).toBe('0');
            // The sort directions do not change.
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ dir }) => dir)).toEqual(['asc', 'asc']);
        });

        // Bug 230276: the new order of the grouped columns was lost when the grid was bound again.
        it('keeps the new grouping order after dataBind', async () => {
            const $grid = await peopleGrid({
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'Name', isGroupBy: true }, { columnKey: 'active', isGroupBy: true }] }],
            });
            expect(groupRowTexts($grid)).toEqual([
                'Name: Bob Ferguson (1)', 'active: false (1)', 'Name: John Smith (1)', 'active: true (1)', 'Name: Mary Johnson (1)',
                'active: true (1)',
            ]);

            await dragLabelOnto($grid, 'Name', 'active');
            $grid.igGrid('dataBind');

            expect(groupByArea($grid).keys()).toEqual(['active', 'Name']);
            expect(groupRowTexts($grid)).toEqual([
                'active: false (1)', 'Name: Bob Ferguson (1)', 'active: true (2)', 'Name: John Smith (1)', 'Name: Mary Johnson (1)',
            ]);
        });
    });
});
