// igGridColumnFixing with igGridResizing: dragging the edge of a fixed or an unfixed column resizes
// it in its part and keeps the parts lined up, with and without fixed headers; a fixed column cannot
// be made so wide that the unfixed part keeps less than minimalVisibleAreaWidth; resizing a fixed
// column of a virtual grid moves the unfixed part with the edge of the fixed part; and a virtual
// grid keeps its width and its horizontal scrollbar when columns are resized, fixed and unfixed.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, recordEvents } from '#harness';
import {
    colWidths, expectPartsSameHeight, expectSplitLayout, fixColumn, fixedPart, scrollbarWidth, unfixColumn, unfixedPart,
} from './fixed-layout.js';
import { columnKeysExcept, columns, records } from './records.js';
import { dragColumnEdgeTo, headerCell } from '../resizing/resizing.js';

const $ = await loadIgnite({
    modules: ['igGridColumnFixing', 'igGridResizing', 'igGridHiding', 'igGridSelection', 'igGridRowSelectors', 'igGridPaging'],
});

/** An 800px grid of `columns()` (1240px) with igGridColumnFixing and igGridResizing. */
function grid({ columnFixing = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: records(),
        width: '800px',
        height: '300px',
        features: [{ name: 'ColumnFixing', ...columnFixing }, { name: 'Resizing' }, ...features],
        ...options,
    });
}

/** The width of a column: in the column options, and of its header cell as rendered (px). */
function columnWidth($grid, key) {
    return { option: $grid.igGrid('columnByKey', key).width, header: headerCell($grid, key)[0].offsetWidth };
}

/**
 * Where the fixed part ends and the unfixed part starts (px from the grid's left edge), in the
 * header and in the rows: the right edge of the fixed part and the left edge of the unfixed part.
 */
function partEdges($grid) {
    const left = $grid.igGrid('container')[0].getBoundingClientRect().left;
    const edge = ($element, side) => Math.round($element[0].getBoundingClientRect()[side] - left);
    return {
        header: [edge($grid.igGrid('fixedHeaderContainer'), 'right'), edge(unfixedPart($grid).header, 'left')],
        rows: [edge($grid.igGrid('fixedBodyContainer'), 'right'), edge(unfixedPart($grid).body, 'left')],
    };
}

describe('igGridColumnFixing with igGridResizing', () => {
    it('resizes a fixed and an unfixed column to where their edges are dragged, without fixed headers', async () => {
        const $grid = await grid({ primaryKey: 'ProductID', fixedHeaders: false });
        await fixColumn($grid, 'UnitsInStock');
        await fixColumn($grid, 'ProductID');
        const split = { fixed: ['UnitsInStock', 'ProductID'], unfixed: columnKeysExcept('UnitsInStock', 'ProductID') };

        // 20px is igGridResizing's default minimumWidth.
        await dragColumnEdgeTo($grid, 'ProductID', 20);

        expect(columnWidth($grid, 'ProductID')).toEqual({ option: '20px', header: 20 });
        expect($grid.igGrid('fixedContainer').outerWidth(), 'fixed part').toBe(120 + 20);
        expectSplitLayout($grid, split);
        expectPartsSameHeight($grid);

        await dragColumnEdgeTo($grid, 'ProductDescription', 400);

        expect(columnWidth($grid, 'ProductDescription')).toEqual({ option: '400px', header: 400 });
        expect($grid.igGrid('fixedContainer').outerWidth(), 'fixed part').toBe(120 + 20);
        expectSplitLayout($grid, split);
        expectPartsSameHeight($grid);
    });

    it('resizes a fixed column with fixed headers, but not so that the unfixed part shows less than minimalVisibleAreaWidth', async () => {
        const $grid = await grid({ columnFixing: { minimalVisibleAreaWidth: 30 } });
        await fixColumn($grid, 'UnitsInStock');
        const split = { fixed: ['UnitsInStock'], unfixed: columnKeysExcept('UnitsInStock') };

        // The fixed part can take up to 800 - scrollbarWidth() - 30px: the unfixed part keeps
        // minimalVisibleAreaWidth beside the vertical scrollbar, which is in the unfixed part.
        expect(800 - scrollbarWidth() - 30, 'widest fixed part').toBeGreaterThanOrEqual(750);
        await dragColumnEdgeTo($grid, 'UnitsInStock', 750);

        expect(columnWidth($grid, 'UnitsInStock')).toEqual({ option: '750px', header: 750 });
        expect($grid.igGrid('fixedContainer').outerWidth(), 'fixed part').toBe(750);
        expect($grid.igGrid('scrollContainer').outerWidth(), 'unfixed part').toBe(50);
        expectSplitLayout($grid, split);
        expectPartsSameHeight($grid);

        const fired = recordEvents($grid, ['iggridresizingcolumnresized', 'iggridresizingcolumnresizingrefused']);
        await dragColumnEdgeTo($grid, 'UnitsInStock', 1000);

        expect(new Set(fired.map(({ type }) => type)), 'events').toEqual(new Set(['iggridresizingcolumnresizingrefused']));
        expect(fired.at(-1).ui).toMatchObject({ columnKey: 'UnitsInStock', desiredWidth: 1000 });
        expect(columnWidth($grid, 'UnitsInStock')).toEqual({ option: '750px', header: 750 });
        expect($grid.igGrid('scrollContainer').outerWidth(), 'unfixed part').toBe(50);

        // The unfixed part is 50px wide, and the edge of Product Description (270px into its columns)
        // is out of view: resize that column with the method.
        $grid.igGridResizing('resize', 'ProductDescription', 400);

        expect(columnWidth($grid, 'ProductDescription').option).toBe('400px');
        expect(columnWidth($grid, 'UnitsInStock')).toEqual({ option: '750px', header: 750 });
        expectSplitLayout($grid, split);
        expectPartsSameHeight($grid);
    });

    // The old test's comment named bug 158504 (allowFixing and multi-column headers), which
    // multi-column-headers.spec.js covers; the test itself resized a fixed column of a virtual grid.
    it('resizes the fixed part of a grid with row virtualization when a fixed column is resized', async () => {
        const $grid = await grid({ primaryKey: 'ProductID', rowVirtualization: true, fixedHeaders: false });
        await fixColumn($grid, 'ProductDescription');
        await fixColumn($grid, 'ProductDescription2');
        const split = { fixed: ['ProductDescription', 'ProductDescription2'], unfixed: columnKeysExcept('ProductDescription', 'ProductDescription2') };
        expect(partEdges($grid)).toEqual({ header: [300, 300], rows: [300, 300] });

        $grid.igGridResizing('resize', 'ProductDescription', 50);

        expect(columnWidth($grid, 'ProductDescription')).toEqual({ option: '50px', header: 50 });
        for (const [name, $table] of Object.entries(fixedPart($grid))) {
            expect(colWidths($table), `<col> widths of the fixed ${name}`).toEqual([50, 150]);
        }
        // The unfixed part follows the fixed part's new right edge.
        expect(partEdges($grid)).toEqual({ header: [200, 200], rows: [200, 200] });
        expect(fixedPart($grid).header[0].getBoundingClientRect().top, 'top of the fixed header')
            .toBe(unfixedPart($grid).header[0].getBoundingClientRect().top);
        // A virtual grid narrows its last column for the vertical scrollbar.
        expectSplitLayout($grid, { ...split, widths: false });
    });

    // Bug 216301: resizing a column, then fixing and unfixing a column, removed the horizontal
    // scrollbar of a grid with continuous virtualization.
    it('keeps the horizontal scrollbar of a grid with continuous virtualization when a column is fixed and unfixed after a resize', async () => {
        const $grid = await grid({
            primaryKey: 'ProductID',
            height: '400px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            features: [{ name: 'Hiding' }],
        });
        const $scrollbar = $(`#${$grid.attr('id')}_horizontalScrollContainer`);

        $grid.igGridResizing('resize', 'ProductDescription', 800);
        await fixColumn($grid, 'ProductID');
        await unfixColumn($grid, 'ProductID');

        expect($scrollbar.is(':visible'), 'horizontal scrollbar shown').toBe(true);
        expect($scrollbar[0].offsetHeight, 'height').toBe(scrollbarWidth());
        expect($scrollbar.css('overflow-x')).toBe('scroll');
        // It scrolls through the columns, 1240px with Product Description 650px wider (the last
        // column may reach under the vertical scrollbar).
        expect($scrollbar[0].scrollWidth, 'width it scrolls through').toBeGreaterThanOrEqual(1890 - scrollbarWidth());
        expect($scrollbar[0].scrollWidth, 'width it scrolls through').toBeLessThanOrEqual(1890);
    });

    // Work item 209490.
    it('keeps a grid with continuous virtualization as wide as it is when an initially fixed column is resized, with paging, selection and row selectors', async () => {
        const $grid = await grid({
            width: '600px',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columnFixing: { columnSettings: [{ columnKey: 'ProductID', isFixed: true }, { columnKey: 'UnitsInStock', isFixed: true }] },
            features: [{ name: 'Selection' }, { name: 'RowSelectors' }, { name: 'Paging' }],
        });
        const $virtualContainer = $(`#${$grid.attr('id')}_virtualContainer`);
        // The row selectors are in the fixed part, in front of the fixed columns.
        const [rowSelectors] = colWidths(fixedPart($grid).body);
        const before = partEdges($grid);
        expect(before).toEqual({ header: [rowSelectors + 240, rowSelectors + 240], rows: [rowSelectors + 240, rowSelectors + 240] });

        $grid.igGridResizing('resize', 'UnitsInStock', 150);

        expect(columnWidth($grid, 'UnitsInStock')).toEqual({ option: '150px', header: 150 });
        expect(colWidths(fixedPart($grid).body), '<col> widths of the fixed rows').toEqual([rowSelectors, 120, 150]);
        expect(partEdges($grid)).toEqual({ header: [rowSelectors + 270, rowSelectors + 270], rows: [rowSelectors + 270, rowSelectors + 270] });
        expect($grid.igGrid('container').outerWidth(), 'grid').toBe(600);
        expect($virtualContainer.outerWidth(), 'parts together').toBe(600);
    });
});
