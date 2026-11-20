// igGridColumnFixing with igGridMultiColumnHeaders: a top-level multi-column header is fixed and
// unfixed as a whole, with its pin button or through the API, and the columns inside it cannot be
// fixed on their own. The fixed part has a header table of its own with the header rows of the
// fixed headers. Also: allowFixing on a multi-column header, the room check when one is fixed, a
// column hidden from the start, a grid created while it is hidden, and unfixing a column next to a
// multi-column header with a hidden column.
import { describe, expect, it } from 'vitest';
import { createGrid, fixture, loadIgnite } from '#harness';
import {
    colWidths, expectPartsAligned, expectPartsSameHeight, expectSplitLayout, fixColumn, fixedPart, hideColumn,
    unfixColumn, unfixedPart,
} from './fixed-layout.js';
import { columnKeys, columns, records } from './records.js';
import { columnHeader, headerText, shownColumnKeys } from '../multicolumnheaders/headers.js';

const $ = await loadIgnite({ modules: ['igGridColumnFixing', 'igGridMultiColumnHeaders', 'igGridHiding'] });

/** The columns of the column fixing specs, with Units in Stock and both descriptions under Root. */
function rootColumns() {
    const [productId, unitsInStock, description, description2, ...rest] = columns();
    return [productId, { headerText: 'Root', key: 'Root', group: [unitsInStock, description, description2] }, ...rest];
}

/** The columns under Root, and the other columns. */
const rootKeys = ['UnitsInStock', 'ProductDescription', 'ProductDescription2'];
const otherKeys = ['ProductID', 'UnitPrice', 'Seller', 'Country', 'Position'];

function grid({ columnFixing = {}, ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: rootColumns(),
        primaryKey: 'ProductID',
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', ...columnFixing }, { name: 'MultiColumnHeaders' }],
        ...options,
    });
}

/**
 * The header rows of a header table, from top to bottom: the cells shown in each, as their text
 * with the number of columns or rows they span when it is more than one (`Root colspan=3`).
 */
function headerRowsOf($table) {
    return $table.children('thead').children('tr').get().map((tr) => $(tr).children('th').filter(':visible').get()
        .map((th) => [headerText(th), th.colSpan > 1 && `colspan=${th.colSpan}`, th.rowSpan > 1 && `rowspan=${th.rowSpan}`]
            .filter(Boolean).join(' ')));
}

/** The keys of the columns and multi-column headers that have a pin button, in both parts. */
function keysWithPinButton($grid) {
    const prefix = `${$grid.attr('id')}_header_cell_fixing_`;
    return $grid.igGrid('container').find('a[data-fixing-indicator]').get().map((a) => a.id.slice(prefix.length));
}

/** The keys of the column options, with ` (fixed)` after the fixed ones. */
function columnOptions($grid) {
    return $grid.igGrid('option', 'columns').map(({ key, fixed }) => (fixed ? `${key} (fixed)` : key));
}

describe('igGridColumnFixing with igGridMultiColumnHeaders', () => {
    // Bug 158504: the pin button of a top-level multi-column header ignored allowFixing: false.
    it('shows no pin button on a multi-column header or column whose allowFixing is false', async () => {
        const $grid = await grid({
            fixedHeaders: false,
            columnFixing: { columnSettings: [{ columnKey: 'Root', allowFixing: false }, { columnKey: 'ProductID', allowFixing: false }] },
        });

        expect(keysWithPinButton($grid)).toEqual(['UnitPrice', 'Seller', 'Country', 'Position']);
    });

    it('fixes a top-level multi-column header with its columns from its pin button, and unfixes it', async () => {
        const $grid = await grid({ fixedHeaders: false });
        // Only the top-level headers have a pin button, not the columns under Root.
        expect(keysWithPinButton($grid)).toEqual(['ProductID', 'Root', 'UnitPrice', 'Seller', 'Country', 'Position']);

        await fixColumn($grid, 'Root');

        expectSplitLayout($grid, { fixed: rootKeys, unfixed: otherKeys, headers: false });
        expect(headerRowsOf(fixedPart($grid).header)).toEqual([
            ['Root colspan=3'],
            ['Units in Stock', 'Product Description', 'Product Description2'],
        ]);
        expect(headerRowsOf(unfixedPart($grid).header)).toEqual([
            ['ProductID rowspan=2', 'Unit Price rowspan=2', 'Seller rowspan=2', 'Country rowspan=2', 'Position rowspan=2'],
            [],
        ]);

        await unfixColumn($grid, 'Root');

        // An unfixed column becomes the first unfixed column.
        expectSplitLayout($grid, { fixed: [], unfixed: [...rootKeys, ...otherKeys], headers: false });
        expect(headerRowsOf(unfixedPart($grid).header)).toEqual([
            ['Root colspan=3', 'ProductID rowspan=2', 'Unit Price rowspan=2', 'Seller rowspan=2', 'Country rowspan=2', 'Position rowspan=2'],
            ['Units in Stock', 'Product Description', 'Product Description2'],
        ]);
    });

    it('refuses to fix or unfix a column under a multi-column header on its own', async () => {
        const $grid = await grid({ fixedHeaders: false });

        expect($grid.igGridColumnFixing('fixColumn', 'UnitsInStock').result).toBe(false);
        expect(columnOptions($grid)).toEqual(columnKeys());

        expect($grid.igGridColumnFixing('fixColumn', 'Root').result).toBe(true);
        expect($grid.igGridColumnFixing('unfixColumn', 'UnitsInStock').result).toBe(false);

        expectSplitLayout($grid, { fixed: rootKeys, unfixed: otherKeys, headers: false });
    });

    // Bug 225889: the header cells were rendered wrongly after a multi-column header was unfixed.
    it('renders the header rows of a fixed three-level multi-column header, and all of them again once it is unfixed', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: threeLevelColumns(),
            dataSource: Array.from({ length: 20 }, (_, row) => Object.fromEntries(colKeys(0, 27).map((key) => [key, `${key}.${row}`]))),
            width: 1000,
            height: '400px',
            fixedHeaders: true,
            defaultColumnWidth: 100,
            features: [{ name: 'MultiColumnHeaders' }, { name: 'ColumnFixing' }],
        });

        // Root0 has no key: '0' is the identifier the grid generated for it.
        expect($grid.igGridColumnFixing('fixColumn', '0').result).toBe(true);

        expectSplitLayout($grid, { fixed: colKeys(0, 9), unfixed: colKeys(9, 27), headers: false });
        expect(headerRowsOf(fixedPart($grid).header)).toEqual([
            ['Root0 colspan=9'],
            ['Group0 colspan=3', 'Group3 colspan=3', 'Group6 colspan=3'],
            colTexts(0, 9),
        ]);
        expect(headerRowsOf(unfixedPart($grid).header)).toEqual([
            ['Root9 colspan=9', 'Root18 colspan=9'],
            ['Group9', 'Group12', 'Group15', 'Group18', 'Group21', 'Group24'].map((text) => `${text} colspan=3`),
            colTexts(9, 27),
        ]);

        expect($grid.igGridColumnFixing('unfixColumn', '0').result).toBe(true);

        expectSplitLayout($grid, { fixed: [], unfixed: colKeys(0, 27), headers: false });
        expect(headerRowsOf(unfixedPart($grid).header)).toEqual([
            ['Root0 colspan=9', 'Root9 colspan=9', 'Root18 colspan=9'],
            Array.from({ length: 9 }, (_, group) => `Group${group * 3} colspan=3`),
            colTexts(0, 27),
        ]);
    });

    // Bug 231206: a multi-column header was fixed although it did not fit beside the fixed columns.
    it('refuses to fix a multi-column header that is wider than the room beside the fixed columns', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '200px' },
                {
                    headerText: 'Product Data',
                    key: 'ProductData',
                    group: [
                        { headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' },
                        { headerText: 'Product Number', key: 'ProductNumber', dataType: 'string', width: '200px' },
                    ],
                },
                { headerText: 'Dummy 1', key: 'Dummy1', dataType: 'string', width: '110px' },
                { headerText: 'Dummy 2', key: 'Dummy2', dataType: 'string', width: '110px' },
            ],
            features: [
                { name: 'MultiColumnHeaders' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'Dummy1', isFixed: true }] },
            ],
            width: '600px',
            dataSource: [{ ProductID: 1, Name: 'Adjustable Race', ProductNumber: 'AR-5381', Dummy1: 'aaaa', Dummy2: 'AAAA' }],
        });

        // 310px are fixed; 400px more would leave less than minimalVisibleAreaWidth of the 600px.
        expect($grid.igGridColumnFixing('fixColumn', 'ProductData')).toMatchObject({
            result: false,
            colWidth: 400,
            error: 'This column cannot be fixed. Its width exceeds the available space for fixing a column in the grid.',
        });
        expect(columnOptions($grid)).toEqual(['ProductID (fixed)', 'Dummy1 (fixed)', 'Name', 'ProductNumber', 'Dummy2']);
        expect(headerRowsOf(fixedPart($grid).header)).toEqual([['Product ID rowspan=2', 'Dummy 1 rowspan=2'], []]);
    });

    // Bug 240921: with a column hidden from the start, the fixed column under a multi-column header
    // got the width of another column.
    it('gives a fixed column under a multi-column header its width when a column before it is hidden from the start', async () => {
        const $grid = await createGrid({
            height: 200,
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '0px', hidden: true },
                { headerText: 'Product Data', key: 'ProductData', group: [{ headerText: 'Product Name', key: 'Name', dataType: 'string', width: '200px' }] },
                { headerText: 'Dummy 1', key: 'Dummy1', dataType: 'string', width: '110px' },
                { headerText: 'Dummy 2', key: 'Dummy2', dataType: 'string', width: '110px' },
            ],
            features: [
                { name: 'MultiColumnHeaders' },
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductData', isFixed: true }] },
            ],
            width: '600px',
            dataSource: [{ ProductID: 1, Name: 'Adjustable Race', ProductNumber: 'AR-5381', Dummy1: 'aaaa', Dummy2: 'AAAA' }],
        });

        expect(colWidths(fixedPart($grid).header)).toEqual([200]);
        expect(colWidths(fixedPart($grid).body)).toEqual([200]);
        expect(columnHeader($grid, 'Name').outerWidth()).toBe(200);
        expect(columnHeader($grid, 'Dummy1').outerWidth()).toBe(110);
    });

    // Bug 244110: the fixed part was out of place and too small when a grid with multi-column
    // headers was created while it was hidden.
    it('sizes the fixed part when a grid created in a hidden container is shown', async () => {
        const options = () => ({
            primaryKey: 'ID',
            dataSource: [
                { ID: 1, name: 'John Smith', age: 45, sex: 'male' },
                { ID: 2, name: 'Mary Johnson', age: 32, sex: 'male' },
                { ID: 3, name: 'Bob Ferguson', age: 27, sex: 'male' },
            ],
            height: '100%',
            autoGenerateColumns: false,
            width: 400,
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: 100 },
                {
                    headerText: 'PersonalData',
                    key: 'PersonalData',
                    group: ['name', 'age', 'sex'].map((key) => ({ headerText: key, key, width: 100 })),
                },
            ],
            features: [{ name: 'MultiColumnHeaders' }, { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ID', isFixed: true }] }],
        });
        const size = ($grid) => {
            const { width, height } = $grid.igGrid('fixedContainer')[0].getBoundingClientRect();
            return [Math.round(width), Math.round(height)];
        };
        // The same grid, created visible.
        const expected = size(await createGrid(options()));
        expect(expected[0]).toBe(100);

        const parent = $('<div></div>').css('display', 'none').appendTo(fixture())[0];
        const $grid = await createGrid(options(), { parent });
        parent.style.display = '';

        // The grid notices on a timer that it has become visible.
        await expect.poll(() => size($grid), { timeout: 3000 }).toEqual(expected);
        expectPartsSameHeight($grid);
        expectPartsAligned($grid);
    });

    // Bug 264865: after a column of a multi-column header was hidden, a column unfixed in front of
    // that header showed its cells under another column's header.
    it('shows the cells of an unfixed column under its header when the first column of the multi-column header beside it is hidden', async () => {
        const $grid = await createGrid({
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'string', width: '100px' },
                { headerText: 'Address', key: 'Address', dataType: 'string', width: '200px' },
                { headerText: 'City', key: 'City', dataType: 'string', width: '150px' },
                { headerText: 'Country', key: 'Country', dataType: 'string', width: '150px' },
                {
                    headerText: 'Company Information',
                    group: [
                        { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', width: '150px' },
                        { headerText: 'Contact Name', key: 'ContactName', dataType: 'string', width: '150px' },
                        { headerText: 'Contact Title', key: 'ContactTitle', dataType: 'string', width: '150px' },
                    ],
                },
            ],
            autoGenerateColumns: false,
            dataSource: customers(),
            width: '100%',
            height: '400px',
            primaryKey: 'ID',
            features: [{ name: 'MultiColumnHeaders' }, { name: 'ColumnFixing' }, { name: 'Hiding' }],
        });
        for (const key of ['ID', 'Address', 'City', 'Country']) {
            await fixColumn($grid, key);
        }
        await hideColumn($grid, 'CompanyName');

        await unfixColumn($grid, 'ID');

        expect(shownColumnKeys($grid)).toEqual(['Address', 'City', 'Country', 'ID', 'ContactName', 'ContactTitle']);
        // The last column is widened to fill the grid.
        expectSplitLayout($grid, {
            fixed: ['Address', 'City', 'Country'], unfixed: ['ID', 'CompanyName', 'ContactName', 'ContactTitle'], headers: false, widths: false,
        });
        expect(cellsUnderHeaders($grid)).toEqual({ ID: 'ALFKI', ContactName: 'Maria Anders', ContactTitle: 'Sales Representative' });
    });
});

/** `col<from>` … `col<to - 1>`. */
function colKeys(from, to) {
    return Array.from({ length: to - from }, (_, i) => `col${from + i}`);
}

/** `Col <from>` … `Col <to - 1>`. */
function colTexts(from, to) {
    return Array.from({ length: to - from }, (_, i) => `Col ${from + i}`);
}

/**
 * Three top-level multi-column headers without keys, each of three groups of three 70px columns:
 * Root0 > Group0 > Col 0, Col 1, Col 2; Group3 > Col 3, …; Root9 > Group9 > Col 9, …
 */
function threeLevelColumns() {
    return [0, 9, 18].map((root) => ({
        headerText: `Root${root}`,
        group: [0, 3, 6].map((group) => ({
            headerText: `Group${root + group}`,
            group: colKeys(root + group, root + group + 3).map((key, i) => ({
                headerText: colTexts(root + group, root + group + 3)[i], key, width: '70px', dataType: 'string',
            })),
        })),
    }));
}

function customers() {
    return [
        { ID: 'ALFKI', Address: 'Obere Str. 57', City: 'Berlin', Country: 'Germany', CompanyName: 'Alfreds Futterkiste', ContactName: 'Maria Anders', ContactTitle: 'Sales Representative' },
        { ID: 'ANATR', Address: 'Avda. de la Constitucion 2222', City: 'Mexico D.F.', Country: 'Mexico', CompanyName: 'Ana Trujillo Emparedados y helados', ContactName: 'Ana Trujillo', ContactTitle: 'Owner' },
        { ID: 'ANTON', Address: 'Mataderos 2312', City: 'Mexico D.F.', Country: 'Mexico', CompanyName: 'Antonio Moreno Taqueria', ContactName: 'Antonio Moreno', ContactTitle: 'Owner' },
    ];
}

/**
 * The text of the first unfixed row's cell under each shown header of the unfixed part, by column
 * key: the cell whose left and right edges are those of the header.
 */
function cellsUnderHeaders($grid) {
    const prefix = `${$grid.attr('id')}_`;
    const cells = $grid.children('tbody').children('tr').first().children('td').get();
    const edges = (element) => {
        const { left, right } = element.getBoundingClientRect();
        return [Math.round(left), Math.round(right)].join();
    };
    return Object.fromEntries(unfixedPart($grid).header.find('th[data-isheadercell]').filter(':visible').get().map((th) => [
        th.id.slice(prefix.length),
        cells.find((td) => edges(td) === edges(th))?.textContent,
    ]));
}
