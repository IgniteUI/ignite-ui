// igGridGroupBy grouping: which groups grouping by one or more columns makes, through the API and
// initially, for columns of different types, with a mapper and with a custom compare function; the
// groupedColumns option; ungrouping; and the setups the feature does not support.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import {
    breads, categorizedProducts, categoryColumn, employeeColumns, employees, parts, partColumns, partsGrid, timedColumns,
    timedProducts,
} from './data.js';
import { groupByArea } from './group-by-area.js';
import { cellOf, groupRows, groupRowTexts, recordRows } from './group-rows.js';

await loadIgnite({ modules: ['igGridGroupBy'] });

/** The number in brackets at the end of each group row's text. */
function counts($grid, level) {
    return groupRowTexts($grid, level).map((text) => Number(/\((\d+)\)$/.exec(text)[1]));
}

describe('igGridGroupBy grouping', () => {
    describe('groupByColumn', () => {
        it('makes one group per value, with the records of that value under it', async () => {
            const $grid = await partsGrid();

            $grid.igGridGroupBy('groupByColumn', 'Color');

            // The parts without a color form a group too, shown first.
            expect(groupRowTexts($grid)).toEqual([
                'Color: (6)', 'Color: Black (4)', 'Color: Red (3)', 'Color: Silver (2)', 'Color: Yellow (1)',
            ]);
            expect(recordRows($grid)).toHaveLength(parts().length);
            const colorsInOrder = recordRows($grid).map((_, row) => cellOf(row, 'Color').text().trim()).get();
            expect(colorsInOrder).toEqual([
                ...Array(6).fill(''), ...Array(4).fill('Black'), ...Array(3).fill('Red'), ...Array(2).fill('Silver'), 'Yellow',
            ]);
            // Each group row comes right before its records.
            const rows = $grid.children('tbody').children('tr').get();
            const groupRowIndexes = groupRows($grid).map((_, row) => rows.indexOf(row)).get();
            expect(groupRowIndexes).toEqual([0, 7, 12, 16, 19]);
        });

        it('groups within the groups when a second column is grouped', async () => {
            const $grid = await partsGrid();

            $grid.igGridGroupBy('groupByColumn', 'Color');
            $grid.igGridGroupBy('groupByColumn', 'SafetyStockLevel');

            expect(counts($grid, 0)).toEqual([6, 4, 3, 2, 1]);
            // Safety levels per color: none 500, 800, 1000; Black 500, 1000; Red 4, 500; Silver 1000;
            // Yellow 100.
            expect(groupRowTexts($grid, 1)).toEqual([
                'Safety Level: 500 (1)', 'Safety Level: 800 (3)', 'Safety Level: 1000 (2)',
                'Safety Level: 500 (2)', 'Safety Level: 1000 (2)',
                'Safety Level: 4 (1)', 'Safety Level: 500 (2)',
                'Safety Level: 1000 (2)',
                'Safety Level: 100 (1)',
            ]);
            expect(groupRows($grid)).toHaveLength(14);
        });

        it('adds the column to the groupedColumns option, in grouping order', async () => {
            const $grid = await partsGrid();

            $grid.igGridGroupBy('groupByColumn', 'Color');
            const afterOne = $grid.igGridGroupBy('option', 'groupedColumns');
            expect(afterOne).toHaveLength(1);
            expect(afterOne[0]).toMatchObject({ key: 'Color', dir: 'asc' });
            expect(afterOne[0].col.headerText).toBe('Color');

            $grid.igGridGroupBy('groupByColumn', 'Name');
            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['Color', 'Name']);
            expect($grid.igGridGroupBy('checkColumnIsGrouped', 'Name')).toBe(true);
            expect($grid.igGridGroupBy('checkColumnIsGrouped', 'ProductID')).toBe(false);
        });

        // The time of a time column decides the group, whatever the date.
        it('groups a time column by the time of day', async () => {
            const $grid = await createGrid({
                dataSource: timedProducts(),
                width: '600px',
                height: '500px',
                autoGenerateColumns: false,
                columns: timedColumns(),
                features: [{ name: 'GroupBy', type: 'local' }],
            });

            $grid.igGridGroupBy('groupByColumn', 'TimeAdded');

            expect(groupByArea($grid).texts()).toEqual(['Time Added']);
            // 12:01 × 2, 12:05 × 1, 13:00 × 3, 13:07 × 4.
            expect(counts($grid)).toEqual([2, 1, 3, 4]);
            expect(groupRowTexts($grid)[0]).toMatch(/^Time Added: 12:01/);

            $grid.igGridGroupBy('groupByColumn', 'InStock');

            expect(counts($grid, 0)).toEqual([2, 1, 3, 4]);
            // 12:01 true; 12:05 false; 13:00 true; 13:07 false and true.
            expect(groupRowTexts($grid, 1)).toEqual([
                'In Stock: true (2)', 'In Stock: false (1)', 'In Stock: true (3)', 'In Stock: false (1)', 'In Stock: true (3)',
            ]);

            $grid.igGridGroupBy('ungroupByColumn', 'TimeAdded');

            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['InStock']);
            expect(groupRowTexts($grid)).toEqual(['In Stock: false (2)', 'In Stock: true (8)']);
        });
    });

    describe('initial grouping', () => {
        it('groups the columns with isGroupBy when the grid renders', async () => {
            const $grid = await partsGrid({ groupBy: { columnSettings: [{ columnKey: 'Color', isGroupBy: true }] } });

            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['Color']);
            expect(groupByArea($grid).keys()).toEqual(['Color']);
            expect(counts($grid)).toEqual([6, 4, 3, 2, 1]);
        });

        // The old page's "Programmatic GroupBy Tests".
        it('groups a column with isGroupBy even when it does not allow grouping from the UI', async () => {
            const $grid = await partsGrid({
                groupBy: { columnSettings: [{ columnKey: 'Color', isGroupBy: true, allowGrouping: false }] },
            });

            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['Color']);
            expect(counts($grid)).toEqual([6, 4, 3, 2, 1]);
        });
    });

    describe('ungrouping', () => {
        it('ungroupByColumn removes one column and keeps the others grouped', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');
            $grid.igGridGroupBy('groupByColumn', 'SafetyStockLevel');

            $grid.igGridGroupBy('ungroupByColumn', 'Color');

            expect($grid.igGridGroupBy('option', 'groupedColumns').map(({ key }) => key)).toEqual(['SafetyStockLevel']);
            expect(groupByArea($grid).keys()).toEqual(['SafetyStockLevel']);
            // 4 × 1, 100 × 1, 500 × 5, 800 × 3, 1000 × 6.
            expect(counts($grid)).toEqual([1, 1, 5, 3, 6]);
        });

        it('ungroupAll removes every grouped column, its label and its group rows', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');
            $grid.igGridGroupBy('groupByColumn', 'ProductID');

            $grid.igGridGroupBy('ungroupAll');

            expect($grid.igGridGroupBy('option', 'groupedColumns')).toEqual([]);
            expect(groupByArea($grid).labels()).toHaveLength(0);
            expect(groupRows($grid)).toHaveLength(0);
            expect(recordRows($grid)).toHaveLength(parts().length);
            expect(recordRows($grid).first().children('td').first().text()).toBe('1');
        });

        it('destroy removes the group-by area, the grouping and the draggable headers', async () => {
            const $grid = await partsGrid();
            $grid.igGridGroupBy('groupByColumn', 'Color');

            $grid.igGridGroupBy('destroy');

            expect(groupByArea($grid).root()).toHaveLength(0);
            expect(groupRows($grid)).toHaveLength(0);
            const headers = partColumns().map(({ key }) => window.jQuery(`#${$grid.attr('id')}_${key}`));
            expect(headers.every(($th) => $th.length === 1)).toBe(true);
            expect(headers.filter(($th) => $th.hasClass('ui-draggable'))).toHaveLength(0);
            expect($grid.data('igGridGroupBy')).toBeUndefined();
        });
    });

    describe('column types', () => {
        // Bug 223123: grouping by a column of type object.
        it('groups an object column with a mapper by the mapped value', async () => {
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

            expect(groupRowTexts($grid)).toEqual(['Category: Beverages (6)', 'Category: Electronics (2)', 'Category: Food (1)']);
        });

        it.each([
            ['grouped through the API', false],
            ['grouped initially', true],
        ])('groups by the mapped value when %s', async (_, initially) => {
            const $grid = await createGrid({
                primaryKey: 'ID',
                width: '800px',
                height: 400,
                autoGenerateColumns: false,
                columns: [
                    { headerText: '', key: 'ID', dataType: 'number', width: '200px' },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
                    categoryColumn({ width: '200px' }),
                ],
                dataSource: breads(100),
                features: [
                    { name: 'GroupBy', type: 'local', columnSettings: initially ? [{ columnKey: 'Category', isGroupBy: true }] : [] },
                ],
            });

            if (!initially) {
                $grid.igGridGroupBy('groupByColumn', 'Category');
            }

            expect(groupRowTexts($grid)).toEqual(['Category: Food 0 (34)', 'Category: Food 1 (33)', 'Category: Food 2 (33)']);
        });
    });

    describe('compareFunc', () => {
        /** Compares two employees by the country they live in, whatever the grouped column. */
        function byCountry(a, b, { recordX, recordY }) {
            return recordX.Country > recordY.Country ? 1 : recordX.Country < recordY.Country ? -1 : 0;
        }

        function employeesGrid(columnSettings) {
            return createGrid({
                autoGenerateColumns: false,
                width: '100%',
                columns: employeeColumns(),
                dataSource: employees(),
                features: [{ name: 'GroupBy', type: 'local', columnSettings }],
            });
        }

        function firstRecordOf(row, key) {
            return cellOf(window.jQuery(row).next('tr'), key).text();
        }

        it('decides which records fall into one group and in which order the groups come', async () => {
            const $grid = await employeesGrid([{ columnKey: 'City', compareFunc: byCountry }]);

            $grid.igGridGroupBy('groupByColumn', 'City');

            // The cities of a country compare equal, so each country is one group, named after the city
            // of its first employee: London for the UK, Seattle (Nancy Davolio) for the USA.
            expect(groupRowTexts($grid)).toEqual(['City: London (4)', 'City: Seattle (5)']);
            const [uk, usa] = groupRows($grid).get();
            expect([firstRecordOf(uk, 'Country'), firstRecordOf(uk, 'City')]).toEqual(['UK', 'London']);
            expect([firstRecordOf(usa, 'Country'), firstRecordOf(usa, 'City')]).toEqual(['USA', 'Seattle']);
        });

        it('applies the compare functions of both grouped columns', async () => {
            const $grid = await employeesGrid([
                { columnKey: 'City', compareFunc: byCountry },
                { columnKey: 'BirthDate', compareFunc: (a, b) => (a > b ? 1 : a < b ? -1 : 0) },
            ]);

            $grid.igGridGroupBy('groupByColumn', 'City');
            $grid.igGridGroupBy('groupByColumn', 'BirthDate');

            // Within the USA the oldest employee, Margaret Peacock of Redmond, now comes first.
            expect(groupRowTexts($grid, 0)).toEqual(['City: London (4)', 'City: Redmond (5)']);
            expect(groupRowTexts($grid, 1).slice(0, 4)).toEqual([
                'Birth Date: 3/4/1955 (1)', 'Birth Date: 5/29/1960 (1)', 'Birth Date: 7/2/1963 (1)', 'Birth Date: 1/27/1966 (1)',
            ]);
        });

        it('applies the compare function of one grouped column and the default comparison of the other', async () => {
            const $grid = await employeesGrid([{ columnKey: 'City', compareFunc: byCountry }]);

            $grid.igGridGroupBy('groupByColumn', 'City');
            $grid.igGridGroupBy('groupByColumn', 'EmployeeID');

            expect(groupRowTexts($grid, 0)).toEqual(['City: London (4)', 'City: Seattle (5)']);
            expect(groupRowTexts($grid, 1).slice(0, 4)).toEqual([
                'Employee ID: 5 (1)', 'Employee ID: 6 (1)', 'Employee ID: 7 (1)', 'Employee ID: 9 (1)',
            ]);
        });

        // The old test set `currentSortDirection`, which is not a GroupBy setting, and grouped through
        // the API; `dir` is the setting for the direction of an initially grouped column.
        it('applies the compare function to an initially grouped column with a sort direction', async () => {
            const $grid = await employeesGrid([{ columnKey: 'City', isGroupBy: true, dir: 'desc', compareFunc: byCountry }]);

            expect(groupRowTexts($grid)).toEqual(['City: Seattle (5)', 'City: London (4)']);
        });
    });

    describe('unsupported setups', () => {
        it.each([
            ['rowVirtualization', { rowVirtualization: true, virtualizationMode: 'fixed' }],
            ['virtualization', { virtualization: true, virtualizationMode: 'fixed' }],
            ['columnVirtualization', { columnVirtualization: true }],
        ])('throws when the grid uses fixed %s', async (_, virtualization) => {
            await expect(partsGrid(virtualization)).rejects.toThrow(
                "Group By requires another virtualization setting. The virtualizationMode should be set to 'continuous'.",
            );
        });
    });
});

