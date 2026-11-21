// igGridColumnFixing: configurations it refuses with an error when the grid is created, ones it
// must accept, and destroying a grid that combines column fixing with other features.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite } from '#harness';
import { expectDestroyed, expectPartsAligned, fixedPart } from './fixed-layout.js';
import { columns, records, rootColumns } from './records.js';

await loadIgnite({
    modules: [
        'igGridColumnFixing', 'igGridMultiColumnHeaders', 'igGridRowSelectors', 'igGridSelection', 'igGridSorting',
        'igGridFiltering',
    ],
});

describe('igGridColumnFixing initialization', () => {
    // Work item 181754, bug 217845.
    it('throws when the grid has no width', async () => {
        await expect(createGrid({
            autoGenerateColumns: false,
            columns: columns(),
            dataSource: records(),
            height: '300px',
            features: [{ name: 'ColumnFixing' }],
        })).rejects.toThrow('Column Fixing requires a different configuration. The grid width should be set either as percentages or as number in pixels.');
    });

    // Bug 213090.
    it('throws when a hidden column is to be fixed from the start', async () => {
        await expect(createGrid({
            autoGenerateColumns: false,
            columns: columns().map((column) => (column.key === 'ProductID' ? { ...column, hidden: true } : column)),
            dataSource: records(),
            height: '300px',
            width: '800px',
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }],
        })).rejects.toThrow('Initial fixing could not be applied for column with key: ProductID. Reason: '
            + 'Fixing/Unfixing this column is currently not possible. The showColumn() method should be used on the column first.');
    });

    // Bug 187174: column fixing does not support unbound columns, so a grid with one is refused
    // instead of rendered. The check runs before columns are fixed from the start, and the grid
    // flattens multi-column headers before its features start, so it finds the unbound column there too.
    describe('with an unbound column', () => {
        /** `columns()` with an unbound column after them, or with it under the multi-column header Root. */
        function columnsWithUnbound(underHeader) {
            const unbound = { headerText: 'Unbound Column', key: 'Unbound', unbound: true, width: '120px' };
            if (!underHeader) {
                return [...columns(), unbound];
            }
            const withHeader = rootColumns();
            withHeader.find(({ key }) => key === 'Root').group.push(unbound);
            return withHeader;
        }

        it.each([
            { when: 'no column is fixed', columnSettings: [] },
            { when: 'the unbound column is to be fixed from the start', columnSettings: [{ columnKey: 'Unbound', isFixed: true }] },
            { when: 'another column is to be fixed from the start', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] },
            { when: 'the unbound column is under a multi-column header', columnSettings: [], underHeader: true },
        ])('throws when $when', async ({ columnSettings, underHeader = false }) => {
            await expect(createGrid({
                autoGenerateColumns: false,
                columns: columnsWithUnbound(underHeader),
                dataSource: records(),
                height: '300px',
                width: '800px',
                features: [
                    ...(underHeader ? [{ name: 'MultiColumnHeaders' }] : []),
                    { name: 'ColumnFixing', columnSettings },
                ],
            })).rejects.toThrow('Column Fixing requires a different configuration. Unbound Columns should be disabled.');
        });
    });

    // Bug 218722: with showHeader false, fixing columns from the start threw "fixedTable is undefined".
    it('fixes columns from the start in a grid without headers', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: columns().filter(({ key }) => ['ProductID', 'UnitsInStock', 'UnitPrice', 'Seller'].includes(key)),
            dataSource: records(),
            height: '300px',
            width: '500px',
            showHeader: false,
            features: [{
                name: 'ColumnFixing',
                columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'UnitsInStock', isFixed: true }],
            }],
        });

        expect(fixedPart($grid).body.children('tbody').children('tr').first().children('td').map((_, td) => td.textContent).get()).toEqual(['0', '0']);
        expect($grid.children('tbody').children('tr').first().children('td').map((_, td) => td.textContent).get()).toEqual(['$ 0', 'Krisi0']);
        expect($grid.igGrid('container').find('thead th:visible')).toHaveLength(0);
        expectPartsAligned($grid);
    });

    describe('destroy', () => {
        // Bug 220937.
        it('destroys a grid with multi-column headers, a fixed column and row selectors', async () => {
            const $grid = await createGrid({
                primaryKey: 'ID',
                dataSource: [
                    { ID: 1, name: 'John Smith', age: 45, sex: '男' },
                    { ID: 2, name: 'Mary Johnson', age: 32, sex: '男' },
                    { ID: 3, name: 'Bob Ferguson', age: 27, sex: '男' },
                ],
                autoGenerateColumns: false,
                width: 400,
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'number', width: 100 },
                    {
                        headerText: 'Personal Data',
                        key: 'PersonalData',
                        group: [
                            { headerText: 'name', key: 'name', width: 100 },
                            { headerText: 'age', key: 'age', width: 100 },
                            { headerText: 'sex', key: 'sex', width: 100 },
                        ],
                    },
                ],
                features: [
                    { name: 'MultiColumnHeaders' },
                    { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ID', isFixed: true }] },
                    { name: 'RowSelectors', requireSelection: false },
                ],
            });
            expect($grid.igGrid('fixedContainer')).toHaveLength(1);

            expectDestroyed($grid);
        });

        // Bug 228431: destroying threw "Cannot read property 'style' of undefined".
        it('destroys a grid with fixed columns, multi-column headers and other features', async () => {
            const $grid = await createGrid({
                primaryKey: 'ProductID',
                dataSource: [],
                autoGenerateColumns: false,
                width: '1200px',
                columns: [
                    { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '200px' },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: '400px' },
                    {
                        headerText: 'Group',
                        group: [
                            { headerText: 'ProductNumber', key: 'ProductNumber', dataType: 'string', width: '200px' },
                            { headerText: 'ListPrice', key: 'ListPrice', dataType: 'number', width: '200px' },
                        ],
                    },
                ],
                features: [
                    { name: 'Sorting' },
                    { name: 'Filtering', mode: 'advanced' },
                    { name: 'Selection' },
                    { name: 'RowSelectors' },
                    { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'Name', isFixed: true }] },
                    { name: 'MultiColumnHeaders' },
                ],
            });
            expect($grid.igGrid('fixedContainer')).toHaveLength(1);

            expectDestroyed($grid);
        });
    });
});
