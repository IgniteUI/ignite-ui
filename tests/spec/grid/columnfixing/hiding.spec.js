// igGridColumnFixing with igGridHiding: a hidden column stays in its part (fixed or unfixed) and is
// shown again from the hidden-column indicators of that part; the last shown fixed column cannot be
// hidden, nor a hidden fixed column unfixed; and hiding or showing columns keeps the width of the
// fixed columns, the order in which columns are fixed, the heights of the parts and the horizontal
// scroll position.
import { describe, expect, it, vi } from 'vitest';
import { userEvent } from 'vitest/browser';
import { click, clickExactly, createGrid, loadIgnite, recordEvents, waitForEvent } from '#harness';
import {
    clickFeatureChooserItem, colWidths, expectPartsAligned, expectPartsSameHeight, expectSplitLayout, fixColumn,
    fixedPart, hideColumn, horizontalScrollbar, unfixColumn,
} from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';
import { shownColumnKeys } from '../multicolumnheaders/headers.js';

const $ = await loadIgnite({
    modules: ['igGridColumnFixing', 'igGridHiding', 'igGridResizing', 'igGridMultiColumnHeaders'],
});

function grid({ columnFixing = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', ...columnFixing }, { name: 'Hiding' }, ...features],
        ...options,
    });
}

/** The keys of the columns the `columns` option marks hidden. */
function hiddenKeys($grid) {
    return $grid.igGrid('option', 'columns').filter((column) => column.hidden).map(({ key }) => key);
}

/** The header cell of a column, in either part. */
function headerCell($grid, key) {
    return $grid.igGrid('container').find(`th[id='${$grid.attr('id')}_${key}']`);
}

/**
 * The hidden-column indicators igGridHiding draws at the edge of a header next to hidden columns,
 * in both parts: the side (`left`, `right`) of each header that has one, by column key.
 */
function indicators($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return Object.fromEntries($grid.igGrid('container').find('th[id]').get()
        .map((th) => [th.id.slice(prefix.length), $(th).children('div[data-hiddencolindicator]').attr('data-hiddencolindicator')])
        .filter(([, side]) => side));
}

/** The drop-down of hidden columns that is open, if any. */
function openDropDown($grid) {
    return $(`div[data-hiding-inddropdown='${$grid.attr('id')}']`).filter(':visible');
}

/**
 * Clicks the hidden-column indicator on the `side` of a column's header, then the hidden column
 * `headerText` in the drop-down that opens, and resolves once that column is shown.
 */
async function showFromIndicator($grid, key, side, headerText) {
    const th = headerCell($grid, key)[0];
    const strip = th.querySelector(`div[data-hiddencolindicator=${side}] > span`);
    const thBox = th.getBoundingClientRect();
    const stripBox = strip.getBoundingClientRect();
    // The indicator is a strip much taller than the header, which clips it, so the click goes to
    // the middle of the part inside the header. Every strip has the same title and no text, so
    // only a test id finds this one.
    await clickExactly(strip, { position: { x: stripBox.width / 2, y: thBox.top + thBox.height / 2 - stripBox.top } });
    await vi.waitFor(() => {
        const $dropDown = openDropDown($grid);
        if ($dropDown.length !== 1 || $dropDown.data('isAnimating')) {
            throw new Error(`The hidden-column drop-down of ${key} did not open.`);
        }
    }, { timeout: 3000 });
    const shown = waitForEvent($grid, 'iggridhidingcolumnshown');
    await click(openDropDown($grid).find('li.ui-iggrid-hiding-dropdown-ddlistitemicons')
        .filter((_, li) => li.textContent === headerText));
    await shown;
}

describe('igGridColumnFixing with igGridHiding', () => {
    it('splits the grid when two columns are fixed through the feature chooser and joins it when they are unfixed', async () => {
        const $grid = await grid({ primaryKey: 'ProductID', fixedHeaders: false });

        await fixColumn($grid, 'ProductID');
        await fixColumn($grid, 'UnitsInStock');

        expectSplitLayout($grid, { fixed: ['ProductID', 'UnitsInStock'], unfixed: columnKeysExcept('ProductID', 'UnitsInStock') });

        await unfixColumn($grid, 'ProductID');
        await unfixColumn($grid, 'UnitsInStock');

        // An unfixed column becomes the first unfixed column.
        expectSplitLayout($grid, { fixed: [], unfixed: ['UnitsInStock', 'ProductID', ...columnKeysExcept('ProductID', 'UnitsInStock')] });
    });

    describe('a hidden column in the fixed part', () => {
        const fixed = ['UnitsInStock', 'ProductID'];
        const split = { fixed, unfixed: columnKeysExcept(...fixed) };

        /** UnitsInStock and ProductID fixed, then ProductID hidden, without fixed headers. */
        async function fixedColumnHidden() {
            const $grid = await grid({ primaryKey: 'ProductID', fixedHeaders: false });
            await fixColumn($grid, 'UnitsInStock');
            await fixColumn($grid, 'ProductID');
            await hideColumn($grid, 'ProductID');
            return $grid;
        }

        it('stays fixed while the other fixed column is shown in the fixed part', async () => {
            const $grid = await fixedColumnHidden();

            expect(hiddenKeys($grid)).toEqual(['ProductID']);
            expectSplitLayout($grid, split);
        });

        it('is marked by an indicator in the fixed part, and a hidden unfixed column by one in the unfixed part', async () => {
            const $grid = await fixedColumnHidden();

            await hideColumn($grid, 'ProductDescription2');

            expect(hiddenKeys($grid)).toEqual(['ProductID', 'ProductDescription2']);
            expectSplitLayout($grid, split);
            // ProductID is hidden right of UnitsInStock, ProductDescription2 left of UnitPrice.
            expect(indicators($grid)).toEqual({ UnitsInStock: 'right', UnitPrice: 'left' });
        });

        it('keeps the last shown fixed column from being hidden', async () => {
            const $grid = await fixedColumnHidden();
            const fired = recordEvents($grid, ['iggridhidingcolumnhidingrefused', 'iggridhidingcolumnhidden']);

            await clickFeatureChooserItem($grid, 'UnitsInStock', 'Hiding');

            // igGridHiding refuses at once, before it would start to hide the column on a timer.
            expect(fired.map(({ type }) => type)).toEqual(['iggridhidingcolumnhidingrefused']);
            expect(fired[0].ui.columnKeys).toEqual(['UnitsInStock']);
            expect(hiddenKeys($grid)).toEqual(['ProductID']);
            expectSplitLayout($grid, split);
            expect(indicators($grid)).toEqual({ UnitsInStock: 'right' });
        });

        it('is shown again in the fixed part from the indicator, after which the columns can be unfixed', async () => {
            const $grid = await fixedColumnHidden();
            await hideColumn($grid, 'ProductDescription2');

            await showFromIndicator($grid, 'UnitsInStock', 'right', 'ProductID');
            await showFromIndicator($grid, 'UnitPrice', 'left', 'Product Description2');

            expect(hiddenKeys($grid)).toEqual([]);
            expect(indicators($grid)).toEqual({});
            expectSplitLayout($grid, split);

            await unfixColumn($grid, 'UnitsInStock');
            await unfixColumn($grid, 'ProductID');

            expectSplitLayout($grid, { fixed: [], unfixed: ['ProductID', 'UnitsInStock', ...columnKeysExcept(...fixed)] });
        });

        it('cannot be unfixed, with continuous row virtualization', async () => {
            const $grid = await grid({
                primaryKey: 'ProductID',
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                columnFixing: { columnSettings: [{ columnKey: 'UnitsInStock', isFixed: true }, { columnKey: 'ProductDescription', isFixed: true }] },
                features: [{ name: 'Resizing' }],
            });
            $grid.igGridResizing('resize', 'UnitsInStock', 50);
            await hideColumn($grid, 'ProductDescription');

            expect($grid.igGridColumnFixing('unfixColumn', 'ProductDescription')).toMatchObject({
                result: false,
                error: 'Fixing/Unfixing this column is currently not possible. The showColumn() method should be used on the column first.',
            });

            // A virtual grid narrows its last column for the vertical scrollbar.
            expectSplitLayout($grid, { fixed: ['UnitsInStock', 'ProductDescription'], unfixed: columnKeysExcept('UnitsInStock', 'ProductDescription'), widths: false });
            expect(colWidths(fixedPart($grid).header)).toEqual([50]);
            expect(colWidths(fixedPart($grid).body)).toEqual([50]);
        });
    });

    // Bug 218150: hiding a column of the unfixed part changed the widths in the fixed part.
    it('keeps the width of the fixed column when a column of the unfixed part is hidden', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Customer ID', key: 'ID', dataType: 'string', width: '100px' },
                { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', width: '200px' },
                { headerText: 'Contact Name', key: 'ContactName', dataType: 'string', width: '100px' },
            ],
            dataSource: Array.from({ length: 20 }, (_, i) => ({ ID: i, CompanyName: `Name ${i}`, ContactName: `Maria Anders ${i}` })),
            width: '800px',
            height: '400px',
            autofitLastColumn: true,
            features: [
                { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ContactName', isFixed: true }] },
                { name: 'Resizing' },
                { name: 'Hiding' },
            ],
        });
        /** The width of the fixed column (its `<col>`s, header and first cell) and of the fixed part. */
        const fixedWidths = () => ({
            cols: [colWidths(fixedPart($grid).header), colWidths(fixedPart($grid).body)],
            header: headerCell($grid, 'ContactName').outerWidth(),
            cell: fixedPart($grid).body.find('td').first().outerWidth(),
            part: $grid.igGrid('fixedContainer').outerWidth(),
        });
        // ContactName is the last column, so autofitLastColumn gives it the width the other
        // columns leave free in the grid, and the fixed part is as wide as it.
        const before = fixedWidths();
        const width = before.part;
        expect(before).toEqual({ cols: [[width], [width]], header: width, cell: width, part: width });
        expect(width).toBeGreaterThanOrEqual(100);

        await hideColumn($grid, 'CompanyName');

        expect(fixedWidths()).toEqual(before);
    });

    // Bug 267167: a column fixed while a fixed column was hidden went in front of the other fixed
    // columns instead of after them.
    it('fixes a column after the fixed columns when one of them is hidden', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            columns: ['ID', 'City', 'Address', 'Country'].map((key) => ({ headerText: key, key, dataType: 'string', width: '200px' })),
            dataSource: records().map(({ ProductID, Seller, Country, Position }) => ({ ID: ProductID, City: Seller, Address: Position, Country })),
            width: '100%',
            height: '400px',
            virtualization: true,
            virtualizationMode: 'continuous',
            features: [{ name: 'Hiding' }, { name: 'ColumnFixing' }],
        });
        $grid.igGridColumnFixing('fixColumn', 'City');
        $grid.igGridColumnFixing('fixColumn', 'Address');
        await new Promise((resolve) => {
            $grid.igGridHiding('hideColumn', 'City', resolve);
        });

        expect($grid.igGridColumnFixing('fixColumn', 'ID').result).toBe(true);
        await new Promise((resolve) => {
            $grid.igGridHiding('showColumn', 'City', resolve);
        });

        expect($grid.igGrid('option', 'columns').map(({ key, fixed }) => (fixed ? `${key} (fixed)` : key)))
            .toEqual(['City (fixed)', 'Address (fixed)', 'ID (fixed)', 'Country']);
        const cellKeys = fixedPart($grid).body.children('tbody').children('tr').first().children('td')
            .map((_, td) => td.getAttribute('aria-describedby')).get();
        expect(cellKeys).toEqual(['City', 'Address', 'ID'].map((key) => `${$grid.attr('id')}_${key}`));
    });

    // Bug 244565: without fixed headers, the fixed part was taller than the unfixed part once hiding
    // columns of the unfixed part had removed its horizontal scrollbar.
    it('keeps the parts as tall as each other when hiding columns removes the horizontal scrollbar, without fixed headers', async () => {
        const $grid = await grid({ primaryKey: 'ProductID', fixedHeaders: false });
        await fixColumn($grid, 'ProductID');
        expect(horizontalScrollbar($grid).container.is(':visible')).toBe(true);

        await hideColumn($grid, 'UnitsInStock');
        await hideColumn($grid, 'UnitPrice');
        await hideColumn($grid, 'Seller');

        // 120px fixed and 600px unfixed fit into 800px.
        expect(horizontalScrollbar($grid).container.is(':visible')).toBe(false);
        expectPartsSameHeight($grid);
        expectPartsAligned($grid);
    });

    // Bug 231766: paging, sorting, filtering and hiding reset the horizontal scroll position.
    it.each([
        ['', {}, ($grid) => $(`#${$grid.attr('id')}_hscroller`)],
        [', with continuous row virtualization', { rowVirtualization: true, virtualizationMode: 'continuous' }, ($grid) => $(`#${$grid.attr('id')}_horizontalScrollContainer`)],
    ])('keeps the horizontal scroll position of the unfixed part when one of its columns is hidden%s', async (_, options, scrollbar) => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            dataSource: records(),
            width: '500px',
            height: '400px',
            autofitLastColumn: false,
            columns: columns().filter(({ key }) => ['ProductID', 'UnitsInStock', 'UnitPrice', 'Seller', 'Country'].includes(key))
                .map((column) => ({ ...column, width: column.key === 'ProductID' ? '100px' : '300px' })),
            features: [{ name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', isFixed: true }] }, { name: 'Hiding' }],
            ...options,
        });
        const $scrollbar = scrollbar($grid);
        /** How far the unfixed rows and headers are scrolled, as the user sees it. */
        const scrolledBy = () => {
            const fixedRight = fixedPart($grid).body[0].getBoundingClientRect().right;
            return [$grid.igGrid('headersTable'), $grid].map(($table) => Math.round(fixedRight - $table[0].getBoundingClientRect().left));
        };
        expect($scrollbar.scrollLeft()).toBe(0);

        // The unfixed part shows about 385px of its 1200px of columns; scrolled by 300px or a little
        // more, it shows the unit price, so the user hides that column.
        await userEvent.wheel($grid.children('tbody').children('tr').first().children('td')[0], { delta: { x: 300 } });
        await expect.poll(() => $scrollbar.scrollLeft()).toBeGreaterThanOrEqual(300);

        // Clicking the feature chooser may scroll it into view: compare with the position the
        // hiding starts from.
        let before;
        $grid.one('iggridhidingcolumnhiding', () => {
            before = $scrollbar.scrollLeft();
        });
        await hideColumn($grid, 'UnitPrice');

        expect(before).toBeGreaterThanOrEqual(300);
        expect($scrollbar.scrollLeft()).toBe(before);
        expect(scrolledBy()).toEqual([before, before]);
    });

    describe('with multi-column headers', () => {
        // Bug 218799: with a fixed column, a column of a multi-column header hidden from the start
        // was not rendered properly when it was shown.
        it('shows a column of a multi-column header that was hidden from the start', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                dataSource: records(),
                columns: [
                    { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '120px' },
                    { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '120px' },
                    {
                        headerText: 'Group',
                        group: [
                            { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '150px' },
                            { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'string', width: '250px' },
                        ],
                    },
                ],
                width: '800px',
                height: '300px',
                features: [
                    { name: 'MultiColumnHeaders' },
                    { name: 'ColumnFixing', columnSettings: [{ columnKey: 'ProductID', allowFixing: true, isFixed: true }] },
                    { name: 'Hiding', columnSettings: [{ columnKey: 'UnitPrice', hidden: true }] },
                ],
            });
            expect(shownColumnKeys($grid)).toEqual(['ProductID', 'UnitsInStock', 'ProductDescription']);
            expect(indicators($grid)).toEqual({ ProductDescription: 'right' });

            await showFromIndicator($grid, 'ProductDescription', 'right', 'Unit Price');

            expect(shownColumnKeys($grid)).toEqual(['ProductID', 'UnitsInStock', 'ProductDescription', 'UnitPrice']);
            expect(headerCell($grid, 'UnitPrice')[0].style.display).not.toBe('none');
            expect($grid.children('tbody').children('tr').first().children('td').map((_, td) => td.textContent).get())
                .toEqual(['0', 'beer0 a', '$ 0']);
        });

        // Bug 243505: the fixed columns got wrong widths when the first column was hidden from the
        // start.
        it('gives the columns their widths when a column hidden from the start comes before the fixed columns', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                autofitLastColumn: false,
                height: '200px',
                width: '900px',
                columns: [
                    { headerText: 'ID', key: 'ID', dataType: 'string', width: '0px', hidden: true },
                    { headerText: 'Company', key: 'Company', group: [{ headerText: 'CompanyName', key: 'CompanyName', dataType: 'string', width: '100px' }] },
                    { headerText: 'ContactTitle', key: 'ContactTitle', dataType: 'string', width: '100px' },
                    { headerText: 'Address', key: 'Address', dataType: 'string', width: '200px' },
                    { headerText: 'City', key: 'City', dataType: 'string', width: '150px' },
                    { headerText: 'Country', key: 'Country', dataType: 'string', width: '150px' },
                ],
                features: [
                    {
                        name: 'ColumnFixing',
                        fixingDirection: 'left',
                        columnSettings: [
                            { columnKey: 'ID' },
                            { columnKey: 'Company', isFixed: true },
                            { columnKey: 'ContactTitle', isFixed: true },
                            { columnKey: 'Address', isFixed: true },
                            { columnKey: 'City', isFixed: false },
                            { columnKey: 'Country', isFixed: false },
                        ],
                    },
                    { name: 'MultiColumnHeaders' },
                    { name: 'Hiding' },
                ],
            });

            expect(colWidths(fixedPart($grid).header)).toEqual([100, 100, 200]);
            expect(colWidths($grid.igGrid('headersTable'))).toEqual([150, 150]);
            const widths = Object.fromEntries(['CompanyName', 'ContactTitle', 'Address', 'City', 'Country']
                .map((key) => [key, Math.round(headerCell($grid, key)[0].getBoundingClientRect().width)]));
            expect(widths).toEqual({ CompanyName: 100, ContactTitle: 100, Address: 200, City: 150, Country: 150 });
        });
    });
});
