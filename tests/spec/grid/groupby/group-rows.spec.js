// igGridGroupBy group rows: their markup and text (templates, label formatters, summaries in the group
// row), expanding and collapsing them with the mouse and the API, and the options for both.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, hover, loadIgnite, nextFrame } from '#harness';
import { categorizedProducts, categoryColumn, groupedProducts, partsGrid, stockGrid } from './data.js';
import {
    bodyRows, clickExactly, expandButton, expanderCell, expansionState, groupRows, groupRowText, groupRowTexts, recordRows,
    toggleGroupRow,
} from './group-rows.js';

await loadIgnite({ modules: ['igGridGroupBy'] });

describe('igGridGroupBy group rows', () => {
    describe('markup', () => {
        it('renders a group row with an expander cell and a text cell spanning the columns', async () => {
            const $grid = await partsGrid();

            $grid.igGridGroupBy('groupByColumn', 'Color');

            const $row = bodyRows($grid).first();
            expect($row.is(groupRows($grid).first())).toBe(true);
            expect($row.hasClass('ui-iggrid-groupedrow')).toBe(true);
            expect($row.attr('data-grouprow')).toBe('true');
            expect($row.attr('data-state')).toBe('expanded');
            expect($row.attr('data-glevel')).toBe('0');
            expect($row.children('td')).toHaveLength(2);
            expect($row.children('td').eq(1).attr('colspan')).toBe('5');
            expect(groupRowText($row)).toBe('Color: (6)');

            const $expander = expanderCell($row);
            expect($expander.is($row.children('td').first())).toBe(true);
            expect($expander.hasClass('ui-iggrid-expandcolumn')).toBe(true);
            const $container = $expander.children('span');
            expect($container.hasClass('ui-iggrid-expandbuttoncontainer-group-by')).toBe(true);
            const $button = $container.children('span');
            expect($button.length).toBe(1);
            expect($button.hasClass('ui-iggrid-expandbutton')).toBe(true);
            expect($button.hasClass('ui-icon')).toBe(true);
            expect($button.hasClass('ui-icon-minus')).toBe(true);
        });

        it('marks the level of nested group rows and indents their expanders by the indentation', async () => {
            const $grid = await partsGrid({ groupBy: { indentation: 90 } });

            $grid.igGridGroupBy('groupByColumn', 'Color');
            $grid.igGridGroupBy('groupByColumn', 'SafetyStockLevel');

            const margin = (row) => expanderCell(row).children('span').css('margin-left');
            expect(margin(groupRows($grid, 0).first())).toBe('0px');
            expect(margin(groupRows($grid, 1).first())).toBe('90px');
            // The header cell over the expanders is as wide as one indentation per grouped column.
            expect($grid.igGrid('headersTable').find('th.ui-iggrid-expandheadercellgb').outerWidth()).toBe(180);
        });

        it('makes the expander header cell as wide as the indentation', async () => {
            const $grid = await partsGrid({ groupBy: { indentation: 90 } });

            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect($grid.igGrid('headersTable').find('th.ui-iggrid-expandheadercellgb').outerWidth()).toBe(90);
        });
    });

    describe('text', () => {
        it('formats the group value with the groupLabelFormatter of the column', async () => {
            const $grid = await stockGrid({
                features: [{
                    name: 'GroupBy',
                    columnSettings: [{ columnKey: 'ProductID', isGroupBy: true, groupLabelFormatter: (value) => `${value} --` }],
                }],
            });

            expect(groupRowTexts($grid).slice(0, 2)).toEqual(['ID: 0 -- (1)', 'ID: 1 -- (1)']);
        });

        it('builds the text from groupedRowTextTemplate', async () => {
            const $grid = await partsGrid({ groupBy: { groupedRowTextTemplate: '${key}: ${val} kkur (${count})' } });

            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(groupRowTexts($grid)).toEqual([
                'Color: kkur (6)', 'Color: Black kkur (4)', 'Color: Red kkur (3)', 'Color: Silver kkur (2)', 'Color: Yellow kkur (1)',
            ]);
        });

        // Old "Programmatic GroupBy Tests": a summary in the column settings shows in the group row.
        it('shows the summaries of the column settings after the count', async () => {
            const $grid = await partsGrid({
                groupBy: {
                    columnSettings: [
                        { columnKey: 'Color', isGroupBy: true, allowGrouping: false },
                        { columnKey: 'StandardCost', summaries: [{ summaryFunction: 'sum', text: 'Jami' }] },
                    ],
                },
            });

            // 1.5 + 2.25 + 3 + 4.75 + 1000 + 25.48 for the parts without a color; Black 77.92 + 113.88 +
            // 185.84 + 20.5.
            expect(groupRowTexts($grid).slice(0, 2)).toEqual(['Color: (6) Standard Cost Jami 1,036.98', 'Color: Black (4) Standard Cost Jami 398.14']);
        });

        // Bug 218306: the summaries in the group row showed the column key instead of its header text.
        it('names the columns of the summaries by their header text', async () => {
            const $grid = await createGrid({
                dataSource: groupedProducts(),
                autoGenerateColumns: false,
                height: '400px',
                columns: [
                    { headerText: 'Product ID', key: 'ProductID', dataType: 'number' },
                    { headerText: 'Product Group', key: 'ProductGroup', dataType: 'string' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                ],
                features: [{
                    name: 'GroupBy',
                    type: 'local',
                    columnSettings: [
                        { columnKey: 'ProductGroup', isGroupBy: true, summaries: [{ summaryFunction: 'count', text: 'Total Count:' }] },
                        { columnKey: 'ProductID', summaries: [{ summaryFunction: 'max', text: 'Max:' }] },
                    ],
                }],
            });

            // Group 8010 holds products 3, 316, 318 and 319.
            expect(groupRowText(groupRows($grid).first())).toBe('Product Group: 8010 (4) Product ID Max: 319.00 Product Group Total Count: 4.00');
        });

        // Bug 247797: the summary of a date column in the group row showed a number.
        it('formats the summary of a date column as a date', async () => {
            const day = new Date(2017, 9, 2);
            const $grid = await createGrid({
                primaryKey: 'id',
                autoCommit: true,
                columns: [
                    { key: 'id', headerText: 'id', dataType: 'number', width: '100px' },
                    { key: 'col1', headerText: 'col1', dataType: 'number', width: '100px' },
                    { key: 'col2', headerText: 'col2', dataType: 'date', width: '200px' },
                    { key: 'col3', headerText: 'col3', dataType: 'number', width: '200px' },
                ],
                // Three days: 10/2/2017 × 4, 10/3/2017 × 3, 10/4/2017 × 3.
                dataSource: Array.from({ length: 10 }, (_, i) => ({
                    id: i, col1: i, col2: new Date(2017, 9, 2 + (i % 3)), col3: i % 3,
                })),
                features: [{
                    name: 'GroupBy',
                    type: 'local',
                    columnSettings: [{ columnKey: 'col2', isGroupBy: true, summaries: [{ summaryFunction: 'max' }] }],
                }],
            });

            const formatted = window.jQuery.ig.formatter(day, 'date');
            expect(formatted).toBe('10/2/2017');
            expect(groupRowTexts($grid)).toEqual([
                'col2: 10/2/2017 (4) col2 max 10/2/2017', 'col2: 10/3/2017 (3) col2 max 10/3/2017', 'col2: 10/4/2017 (3) col2 max 10/4/2017',
            ]);
        });
    });

    describe('expanding and collapsing', () => {
        it('collapses a group when its expander is clicked and expands it on the next click', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');

            await toggleGroupRow(groupRows($grid).first());

            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(expansionState(groupRows($grid).eq(1))).toBe('expanded');
            // The six parts without a color are no longer rendered: the Black group follows at once.
            expect(bodyRows($grid).eq(1).is(groupRows($grid).eq(1))).toBe(true);
            expect(recordRows($grid)).toHaveLength(10);

            await toggleGroupRow(groupRows($grid).first());

            expect(expansionState(groupRows($grid).first())).toBe('expanded');
            expect(recordRows($grid)).toHaveLength(16);
        });

        it('collapses and expands a group through the API', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');
            const id = groupRows($grid).eq(1).attr('data-id');

            $grid.igGridGroupBy('collapse', id);
            expect(expansionState(groupRows($grid).eq(1))).toBe('collapsed');
            expect(recordRows($grid)).toHaveLength(12);

            $grid.igGridGroupBy('expand', id);
            expect(expansionState(groupRows($grid).eq(1))).toBe('expanded');
            expect(recordRows($grid)).toHaveLength(16);
        });

        it('titles the expander "Collapse Grouped Row" while expanded and "Expand Grouped Row" while collapsed', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(expandButton(groupRows($grid).first()).attr('title')).toBe('Collapse Grouped Row');

            await toggleGroupRow(groupRows($grid).first());

            expect(expandButton(groupRows($grid).first()).attr('title')).toBe('Expand Grouped Row');
        });

        it('uses the expandTooltip and collapseTooltip of the locale option', async () => {
            const $grid = await partsGrid({
                groupBy: { initialExpand: false, locale: { expandTooltip: 'expand me', collapseTooltip: 'collapse me' } },
            });
            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(expandButton(groupRows($grid).first()).attr('title')).toBe('expand me');

            await toggleGroupRow(groupRows($grid).first());

            expect(expandButton(groupRows($grid).first()).attr('title')).toBe('collapse me');
        });

        it('renders the groups collapsed with initialExpand: false', async () => {
            const $grid = await partsGrid({ groupBy: { initialExpand: false } });

            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(groupRows($grid).map((_, row) => expansionState(row)).get()).toEqual(Array(5).fill('collapsed'));
            expect(recordRows($grid)).toHaveLength(0);
        });

        it('renders no expand buttons with expansionIndicatorVisibility: false', async () => {
            const $grid = await partsGrid({ groupBy: { expansionIndicatorVisibility: false } });

            $grid.igGridGroupBy('groupByColumn', 'Color');

            expect(groupRows($grid)).toHaveLength(5);
            expect(groupRows($grid).map((_, row) => expanderCell(row).length).get()).toEqual(Array(5).fill(1));
            expect($grid.find('.ui-iggrid-expandbutton')).toHaveLength(0);
        });

        // Bug 223603: the expansion states were lost when dataBind was called.
        it('keeps collapsed groups collapsed after dataBind', async () => {
            const $grid = await stockGrid({ features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }] });
            await toggleGroupRow(groupRows($grid).first());

            $grid.igGrid('dataBind');

            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(expansionState(groupRows($grid).eq(1))).toBe('expanded');
            // 100 group rows and the records of the 99 expanded groups.
            expect(bodyRows($grid)).toHaveLength(199);
        });

        // Bug 237417: collapsing a group in a `rendered` handler rendered the grid again.
        it('can collapse a group in a rendered handler without rendering the grid again', async () => {
            let rendered = 0;
            const $grid = await createGrid({
                primaryKey: 'ProductID',
                autoCommit: false,
                width: '600px',
                height: '600px',
                columns: [
                    { headerText: 'Product ID', key: 'ProductID', width: '150px', dataType: 'number' },
                    { headerText: 'Name', key: 'Name', dataType: 'string' },
                    { headerText: 'Product Number', key: 'ProductNumber' },
                ],
                dataSource: Array.from({ length: 10 }, (_, i) => ({ ProductID: i, Name: 'Adjustable Race', ProductNumber: 'AR-5381' })),
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'Name', isGroupBy: true }] }],
                rendered: (event, ui) => {
                    rendered += 1;
                    const $owner = ui.owner.element;
                    $owner.igGridGroupBy('collapse', groupRows($owner).first().attr('data-id'));
                },
            });
            await nextFrame();

            expect(rendered).toBe(1);
            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(recordRows($grid)).toHaveLength(0);
        });

        // Bug 225656: expanding or collapsing a group scrolled the page. The grid focuses the expander
        // it renders again, and the page scrolled to show it when the group row was only partly in view.
        it('keeps the scroll position of the page when a group row at the edge of the view is collapsed', async () => {
            const $ = window.jQuery;
            $('<div></div>').css('height', '1500px').appendTo(fixture());
            const $grid = await stockGrid({ features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'ProductID', isGroupBy: true }] }] });
            $('<div></div>').css('height', '3000px').appendTo(fixture());
            const $cell = expanderCell(groupRows($grid).first());
            // Scroll the page so that only the top 8px of the first group row are in view.
            const scrollTop = Math.round($cell.offset().top + 8 - window.innerHeight);
            window.scrollTo(0, scrollTop);
            expect(window.scrollY).toBe(scrollTop);
            expect($cell[0].getBoundingClientRect().bottom).toBeGreaterThan(window.innerHeight);

            await clickExactly($cell, 'expander', { position: { x: 10, y: 4 } });

            expect(expansionState(groupRows($grid).first())).toBe('collapsed');
            expect(window.scrollY).toBe(scrollTop);
        });

        // Bug 223123: with a grouped object column, hovering a group row highlighted other rows too.
        it('highlights only the hovered group row', async () => {
            const $grid = await createGrid({
                dataSource: categorizedProducts(),
                autoGenerateColumns: false,
                width: '600px',
                height: '500px',
                columns: [
                    { headerText: '', key: 'ID', dataType: 'number', hidden: true },
                    { headerText: 'Product Name', key: 'Name', dataType: 'string' },
                    { headerText: 'Description', key: 'Description', dataType: 'string' },
                    categoryColumn(),
                ],
                features: [{ name: 'GroupBy', columnSettings: [{ columnKey: 'Category', isGroupBy: true }] }],
            });

            await hover(groupRows($grid).first().children('td').eq(1));

            const highlighted = (row) => window.jQuery(row).children('td.ui-state-hover').length;
            expect(groupRows($grid).map((_, row) => highlighted(row)).get()).toEqual([2, 0, 0]);
            expect(recordRows($grid).find('td.ui-state-hover')).toHaveLength(0);
        });
    });
});
