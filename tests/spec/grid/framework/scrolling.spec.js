// igGrid scrollbars and virtualization: when the grid shows a scrollbar, how its parts line up with
// one, and how a virtual grid scrolls.
//
// Headless Chromium hides scrollbars: they work but take no room ($.ig.util.getScrollWidth() is 0).
// The checks below compare with the scrollbar width the grid measures, and look at overflow rather
// than at the room a scrollbar takes.
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { createGrid, fixture, loadIgnite, waitForEvent } from '#harness';
import { parts, sellerColumns, sellerRecords, width } from './framework.js';

const $ = await loadIgnite({ modules: ['igGridSummaries', 'igGridRowSelectors', 'igGridSelection', 'igGridGroupBy', 'igGridColumnFixing', 'igGridUpdating'] });

/** `count` records with a ProductID (0, 2, 4, …) and a Name. */
function namedRecords(count) {
    return Array.from({ length: count }, (_, index) => ({ ProductID: index * 2, Name: `Name ${index}` }));
}

/** Whether the content of an element is wider than the element shows. */
function overflowsHorizontally(element) {
    const node = $(element)[0];
    return node.scrollWidth > node.clientWidth;
}

describe('igGrid scrolling', () => {
    // Bugs 220890 (the header was not fully visible with fixedHeaders: false) and 229818: the last
    // header, footer and data cell make room for the vertical scrollbar by the same padding.
    // The grid needs a height and fixedHeaders: false: red on jQuery 4 until #95 fixes #94.
    it('pads the last header, footer and data cell alike for the vertical scrollbar when headers scroll with the rows', async () => {
        const $grid = await createGrid({
            dataSource: sellerRecords().concat(sellerRecords().map((record) => ({ ...record, ProductID: record.ProductID + 10 }))),
            primaryKey: 'ProductID',
            fixedHeaders: false,
            fixedFooters: false,
            width: 450,
            height: 300,
            columns: [
                { headerText: 'ProductID', key: 'ProductID', width: '150px' },
                { headerText: 'ProductDescription', key: 'ProductDescription', width: '150px' },
                { headerText: 'UnitPrice', key: 'UnitPrice', width: '150px' },
            ],
            features: [{ name: 'Summaries' }],
        });
        const padding = (cell) => parseFloat($(cell).css('padding-right'));
        const head = padding($grid.find('>thead>tr:first>th:last'));
        expect($grid.igGrid('hasVerticalScrollbar')).toBe(true);

        expect(head).toBeGreaterThanOrEqual($.ig.util.getScrollWidth());
        expect(padding($grid.find('>tfoot>tr:first>td:last'))).toBe(head);
        expect(padding($grid.find('>tbody>tr:first>td:last'))).toBe(head);
    });

    // Bug 260849: columns with width "*", a row selector column and autofitLastColumn made the grid
    // wider than its container.
    it('fits columns with width "*" next to a row selector column without a horizontal scrollbar', async () => {
        const $grid = await createGrid({
            width: '100%',
            dataSource: [
                { EmployeeID: 1, LastName: 'Davolio', FirstName: 'Nancy', Title: 'Sales Representative' },
                { EmployeeID: 9, LastName: 'Dodsworth', FirstName: 'Anne', Title: 'Sales Representative' },
            ],
            autoGenerateColumns: false,
            autofitLastColumn: true,
            primaryKey: 'EmployeeID',
            columns: [
                { key: 'EmployeeID', headerText: 'Employee ID', dataType: 'number', width: '*' },
                { key: 'LastName', headerText: 'Last Name', dataType: 'string', width: '*' },
                { key: 'FirstName', headerText: 'First Name', dataType: 'string', width: '*' },
                { key: 'Title', headerText: 'Title', dataType: 'string', width: '*' },
            ],
            features: [
                { name: 'RowSelectors' },
                { name: 'Selection' },
                { name: 'GroupBy', columnSettings: [{ columnKey: 'LastName', isGroupBy: true }] },
            ],
        });

        expect(overflowsHorizontally(parts($grid).scroll())).toBe(false);
        expect(width($grid)).toBeLessThanOrEqual(width(parts($grid).container()));
    });

    // Bug 232103: a grid 100% wide with columns in percent and fixed row virtualization showed a
    // horizontal scrollbar.
    it('shows no horizontal scrollbar for columns in percent with fixed row virtualization', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            renderCheckboxes: true,
            width: '100%',
            height: '400px',
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            avgRowHeight: '20px',
            columns: [
                { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '15%' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '40%' },
                { headerText: 'Product Number', key: 'ProductNumber', dataType: 'number', width: '30%' },
                { headerText: 'Make Flag', key: 'MakeFlag', dataType: 'bool', width: '15%' },
            ],
            dataSource: Array.from({ length: 500 }, (_, index) => ({ ProductID: index * 2, Name: `Name ${index}`, ProductNumber: index * 3, MakeFlag: index % 2 === 0 })),
        });

        expect(parts($grid).hscrollerContainer().is(':visible')).toBe(false);
    });

    // Bug 214909: calling commit changed the width of the horizontal scrollbar.
    it('keeps the horizontal scrollbar in line with the rows when commit is called', async () => {
        const $grid = await createGrid({
            dataSource: sellerRecords(),
            primaryKey: 'ProductID',
            autoGenerateColumns: false,
            columns: [
                ...sellerColumns(),
                { headerText: 'Seller', key: 'Seller', dataType: 'string', width: '100px' },
                { headerText: 'Office', key: 'Office', dataType: 'string', width: '100px' },
                { headerText: 'Position Level', key: 'PositionLevel', dataType: 'string', width: '100px' },
                { headerText: 'Birth Date', key: 'BirthDate', dataType: 'date', width: '100px' },
                { headerText: 'Is Active', key: 'IsActive', dataType: 'bool', width: '100px' },
            ],
            width: '550px',
            height: '250px',
            features: [{ name: 'Updating' }],
        });
        const p = parts($grid);
        const before = width(p.hscrollerInner());

        $grid.igGrid('commit');

        expect(p.hscroller().css('overflow-x')).toBe('scroll');
        expect(width(p.hscrollerInner())).toBeCloseTo(before, 0);
        expect(width(p.hscrollerInner())).toBeCloseTo(width($grid) - $.ig.util.getScrollWidth(), 0);
        expect(p.headersTable().parent()[0].getBoundingClientRect().left).toBeCloseTo(p.scroll()[0].getBoundingClientRect().left, 0);
    });

    describe('hasVerticalScrollbar', () => {
        // Bug 217557: it returned true for a grid without a height.
        it('is false for a grid without a height', async () => {
            const $grid = await createGrid({ dataSource: sellerRecords(), primaryKey: 'ProductID', autoGenerateColumns: false, columns: sellerColumns() });

            expect($grid.igGrid('hasVerticalScrollbar')).toBe(false);
        });

        // #253189: it was wrong with autoAdjustHeight: false.
        it('is true with autoAdjustHeight: false when the rows do not fit', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                autoAdjustHeight: false,
                autofitLastColumn: false,
                width: '600px',
                height: 630,
                columns: [
                    { headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: '100px', hidden: true },
                ],
                dataSource: namedRecords(24),
            });
            expect($grid.igGrid('scrollContainer')[0].scrollHeight).toBeGreaterThan(630);

            expect($grid.igGrid('hasVerticalScrollbar')).toBe(true);
        });

        it('is false with autoAdjustHeight: false when the rows fit', async () => {
            const $grid = await createGrid({
                autoGenerateColumns: false,
                autoAdjustHeight: false,
                width: '600px',
                height: 630,
                columns: [{ headerText: 'Product ID', key: 'ProductID', dataType: 'number', width: '100px' }],
                dataSource: namedRecords(3),
            });

            expect($grid.igGrid('hasVerticalScrollbar')).toBe(false);
        });
    });

    describe('with virtualization', () => {
        // Bug 212105: with row virtualization, autofitLastColumn: false did not keep the columns at
        // their widths when they are narrower than the grid.
        it('keeps the column widths with autofitLastColumn: false and row virtualization', async () => {
            const $grid = await createGrid({
                dataSource: Array.from({ length: 1500 }, (_, index) => ({ ID: index, CompanyName: `Name ${index}`, ContactName: `Maria Anders ${index}` })),
                primaryKey: 'ID',
                columns: [
                    { headerText: 'Customer ID', key: 'ID', dataType: 'string', width: '100px' },
                    { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', width: '200px' },
                    { headerText: 'Contact Name', key: 'ContactName', dataType: 'string', width: '100px' },
                ],
                autoGenerateColumns: false,
                width: '800px',
                height: '400px',
                autofitLastColumn: false,
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                avgRowHeight: 75,
            });
            const p = parts($grid);
            const cols = p.headersTable().children('colgroup').children('col');

            expect(cols.map((_, col) => width(col)).get()).toEqual([100, 200, 100]);
            expect(width($grid)).toBeCloseTo(400, 0);
            expect(width(p.displayContainer())).toBeCloseTo(width(p.container()) - width(p.scrollContainer()), 0);
        });

        // Bug 265038: row selectors in a virtual grid put the cells out of line with their headers.
        it('lines up the cells with their headers with row selectors and continuous row virtualization', async () => {
            const $grid = await createGrid({
                width: '1024px',
                height: '200px',
                dataSource: Array.from({ length: 5 }, (_, index) => ({ ProductID: index, Name: `Name${index}`, ProductNumber: `ProductNumber${index}`, ListPrice: 100 })),
                rowVirtualization: true,
                virtualizationMode: 'continuous',
                columns: [
                    { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '100' },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: '200' },
                    { headerText: 'ProductNumber', key: 'ProductNumber', dataType: 'string', width: '250' },
                    { headerText: 'ListPrice', key: 'ListPrice', dataType: 'number', width: '150' },
                ],
                features: [
                    { name: 'Selection' },
                    { name: 'RowSelectors', rowSelectorColumnWidth: 42 },
                    { name: 'ColumnFixing' },
                ],
            });
            const headers = $grid.igGrid('headersTable').find('tr[data-header-row]').children();
            const cells = $grid.igGrid('rows').first().children();

            expect(cells).toHaveLength(headers.length);
            headers.each((index, th) => {
                const header = th.getBoundingClientRect();
                const cell = cells[index].getBoundingClientRect();
                expect(cell.left, `left of cell ${index}`).toBeCloseTo(header.left, 0);
                expect(cell.width, `width of cell ${index}`).toBeCloseTo(header.width, 0);
            });
        });

        // Bug 230855: getElementInfo returned the index among the rendered rows, not among all rows.
        it('tells the row and record index of a row rendered after scrolling', async () => {
            const data = namedRecords(500);
            const $grid = await createGrid({
                width: '1000px',
                height: '800px',
                dataSource: data,
                primaryKey: 'ProductID',
                virtualization: true,
                virtualizationMode: 'continuous',
                columns: [
                    { headerText: 'ProductID (PrimaryKey)', key: 'ProductID', dataType: 'number', width: '200px' },
                    { headerText: 'Name', key: 'Name', dataType: 'string', width: '300px' },
                ],
            });

            const rendered = waitForEvent($grid, 'iggridvirtualrecordsrender');
            $grid.igGrid('virtualScrollTo', 1000);
            await rendered;

            const $last = $grid.children('tbody').children('tr').last();
            const info = $grid.igGrid('getElementInfo', $last);
            expect($last.attr('data-id')).toBe(String(data[data.length - 1].ProductID));
            expect(info.rowIndex).toBe(data.length - 1);
            expect(info.recordIndex).toBe(data.length - 1);
            expect(info.rowId).toBe(data[data.length - 1].ProductID);
        });

        // Bug 230823: the mouse wheel over a virtual grid scrolls the grid only, not the page or the
        // container around it, and ctrl + wheel (the browser's zoom) does not scroll it.
        describe('mouse wheel', () => {
            async function wheelGrid() {
                const $scrollable = $('<div style="height: 200px; overflow: scroll;"></div>').appendTo(fixture());
                const $outside = $('<div style="height: 50px;">outside</div>').appendTo(fixture());
                const $grid = await createGrid({
                    width: '1000px',
                    height: '300px',
                    avgRowHeight: 30,
                    virtualizationMouseWheelStep: 100,
                    dataSource: namedRecords(500),
                    primaryKey: 'ProductID',
                    virtualization: true,
                    columns: [
                        { headerText: 'ProductID', key: 'ProductID', dataType: 'number', width: '200px' },
                        { headerText: 'Name', key: 'Name', dataType: 'string', width: '300px' },
                    ],
                }, { parent: $scrollable[0] });
                return { $grid, $scrollable, $outside, rows: parts($grid).displayContainer(), scrollTop: () => parts($grid).scrollContainer().scrollTop() };
            }

            // The wheel is handled by igScroll on the rows (scrollSettings.wheelStep), which does not apply
            // virtualizationMouseWheelStep; the old test fired a synthetic event at the document
            // handler that does. The step is not checked here.
            it('scrolls the grid and not the container around it', async () => {
                const { $scrollable, rows, scrollTop } = await wheelGrid();
                // Moving the pointer there scrolls the rows into view first.
                await userEvent.hover(rows[0]);
                const outer = $scrollable.scrollTop();

                await userEvent.wheel(rows[0], { delta: { y: 100 } });

                await expect.poll(scrollTop).toBeGreaterThan(0);
                expect($scrollable.scrollTop()).toBe(outer);
            });

            it('does not scroll the grid when the wheel turns outside it', async () => {
                const { $outside, scrollTop } = await wheelGrid();

                await userEvent.wheel($outside[0], { delta: { y: 100 } });

                expect(scrollTop()).toBe(0);
            });

            it('does not scroll the grid with ctrl + wheel', async () => {
                const { rows, scrollTop } = await wheelGrid();

                await userEvent.keyboard('{Control>}');
                try {
                    await userEvent.wheel(rows[0], { delta: { y: 100 } });
                } finally {
                    await userEvent.keyboard('{/Control}');
                }

                expect(scrollTop()).toBe(0);
            });
        });
    });
});
