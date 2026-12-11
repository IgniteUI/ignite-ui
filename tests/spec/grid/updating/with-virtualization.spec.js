// igGridUpdating with row virtualization. Fixed: records deleted while the grid is scrolled down,
// a record added through the API, updateRow while another record is edited, and row edit mode with
// column virtualization, which igGridUpdating refuses. Continuous: updateRow on a checkbox column,
// the vertical scrollbar after a record grows, shrinks or is deleted, and virtualization without
// autoCommit, which igGridUpdating refuses.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, renderedRecordIds, uniqueId } from '#harness';
import { cellCheckboxes, isCellChecked } from '../checkboxes/checkboxes.js';
import { atEnd, displayContainer, moveScrollbar, moveScrollbarTo, verticalScrollbar } from '../virtualization/virtualization.js';
import { cell, editingCells, keyOf } from './updating.js';

const $ = await loadIgnite({ modules: ['igGridUpdating'] });

/** `count` items, IDs 1 to `count`; none is made. */
function items(count) {
    return Array.from({ length: count }, (_, index) => ({ ID: index + 1, Name: `Item ${index + 1}`, Units: (index + 1) * 10, Made: false }));
}

/** The columns of `items()`, 500px in all. */
function itemColumns() {
    return [
        { headerText: 'ID', key: 'ID', dataType: 'number', width: '100px' },
        { headerText: 'Name', key: 'Name', dataType: 'string', width: '200px' },
        { headerText: 'Units', key: 'Units', dataType: 'number', width: '100px' },
        { headerText: 'Made', key: 'Made', dataType: 'bool', width: '100px' },
    ];
}

/** The rendered rows, as their record IDs (numbers). */
const renderedIds = ($grid) => renderedRecordIds($grid).map(Number);

/** The IDs of the records whose rows are wholly in view. */
function idsInView($grid) {
    const area = displayContainer($grid).getBoundingClientRect();
    return $grid.children('tbody').children('tr').filter((_, tr) => {
        const { top, bottom } = tr.getBoundingClientRect();
        return top >= area.top - 1 && bottom <= area.bottom + 1;
    }).map((_, tr) => Number(tr.getAttribute('data-id'))).get();
}

/** The column keys of the cells that are edited, with the records they are in. */
const edited = ($grid) => editingCells($grid).map((_, td) => `${td.parentNode.getAttribute('data-id')} ${keyOf($grid, td)}`).get();

describe('igGridUpdating with fixed row virtualization', () => {
    /**
     * 100 items in a grid 320px high with autoCommit, which renders the rows that fit (32px each by
     * `avgRowHeight`) and the records that scroll into view in them. `createOptions` go to createGrid.
     */
    function fixedGrid(options = {}, createOptions = {}) {
        return createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            height: '320px',
            avgRowHeight: 32,
            rowVirtualization: true,
            virtualizationMode: 'fixed',
            columns: itemColumns(),
            dataSource: items(100),
            features: [{ name: 'Updating' }],
            ...options,
        }, createOptions);
    }

    // Bug 164875: deleting a record while the grid was scrolled down did not render the records
    // around it.
    it('renders the next records in place of a record deleted while the grid is scrolled down', async () => {
        const $grid = await fixedGrid();
        await moveScrollbar($grid, 1000);
        const before = renderedIds($grid);
        expect(before[0], 'first rendered record').toBeGreaterThan(20);
        const deleted = before[1];

        $grid.igGridUpdating('deleteRow', deleted);

        expect(renderedIds($grid)).toEqual([before[0], ...before.slice(2), before.at(-1) + 1]);
        expect(verticalScrollbar($grid).scrollTop).toBe(1000);
        expect($grid.igGrid('findRecordByKey', deleted)).toBeNull();
    });

    // Bug 164883: a record shown in the same row as a record deleted before it could not be deleted.
    it('deletes the records a row shows in turn while the grid is scrolled down', async () => {
        const $grid = await fixedGrid();
        await moveScrollbar($grid, 1000);
        const tr = $grid.children('tbody').children('tr')[2];
        const first = Number(tr.getAttribute('data-id'));

        $grid.igGridUpdating('deleteRow', first);

        expect($grid.children('tbody').children('tr')[2]).toBe(tr);
        expect(tr.getAttribute('data-id')).toBe(String(first + 1));
        expect(renderedIds($grid)).not.toContain(first);

        $grid.igGridUpdating('deleteRow', first + 1);

        expect(tr.getAttribute('data-id')).toBe(String(first + 2));
        expect(renderedIds($grid)).not.toContain(first + 1);
        expect(new Set(renderedIds($grid)).size).toBe(renderedIds($grid).length);
        expect($grid.igGrid('option', 'dataSource').map(({ ID }) => ID).filter((id) => id >= first - 1 && id <= first + 2)).toEqual([first - 1, first + 2]);
    });

    it('shows a record added through the API in view at the end of the rows', async () => {
        const $grid = await fixedGrid();
        const scrollbar = verticalScrollbar($grid);
        const range = scrollbar.scrollHeight;

        $grid.igGridUpdating('addRow', { ID: 1001, Name: 'Added', Units: 1, Made: false });
        await moveScrollbarTo($grid, 1);

        // The scrollbar reaches one more row of `avgRowHeight`.
        expect(scrollbar.scrollHeight).toBe(range + 32);
        expect(atEnd(scrollbar)).toBe(true);
        await expect.poll(() => renderedIds($grid).at(-1)).toBe(1001);
        expect(idsInView($grid)).toContain(1001);
        expect(cell($grid, 1001, 'Name').text()).toBe('Added');
    });

    // Bug 218809: updateRow on another record threw while a record was edited.
    it('updates another record with updateRow and keeps editing the edited one', async () => {
        const $grid = await fixedGrid();
        $grid.igGridUpdating('startEdit', 1, 1);
        expect(edited($grid)).toEqual(['1 ID', '1 Name', '1 Units', '1 Made']);

        $grid.igGridUpdating('updateRow', 4, { Name: 'test' });

        expect($grid.data('igGrid').getCellValue(4, 'Name')).toBe('test');
        expect(cell($grid, 4, 'Name').text()).toBe('test');
        expect($grid.igGridUpdating('isEditing')).toBe(true);
        expect(edited($grid)).toEqual(['1 ID', '1 Name', '1 Units', '1 Made']);
        expect(cell($grid, 1, 'Name').find('input.ui-igedit-input').val()).toBe('Item 1');
    });

    // Bug 229970: with column virtualization, starting to edit a row threw. Row edit mode refuses
    // the setup instead.
    it('refuses row edit mode with column virtualization, and the grid does not render', async () => {
        const id = uniqueId('grid');

        await expect(fixedGrid({
            width: '450px',
            rowVirtualization: false,
            columnVirtualization: true,
            features: [{ name: 'Updating', editMode: 'row' }],
        }, { id })).rejects.toThrow('Updating with editMode: "row" requires different configuration. columnVirtualization should be disabled.');

        expect(document.getElementById(`${id}_container`)).toBeNull();
        expect($(`#${id}`).children()).toHaveLength(0);
    });
});

describe('igGridUpdating with continuous row virtualization', () => {
    const LONG_TEXT = 'Lorem ipsum dolor sit amet, consectetur adipisicing elit. Perferendis commodi, unde aut, facere tempora quibusdam '
        + 'ratione officia itaque! Quidem ex cupiditate modi ducimus obcaecati voluptatibus cumque, praesentium illo veritatis laudantium.';

    /**
     * A grid 400px × 200px of `data`, ID and Name columns, with continuous virtualization, autoCommit
     * and igGridUpdating in cell mode.
     */
    function continuousGrid(data, options = {}) {
        return createGrid({
            width: '400px',
            height: '200px',
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: [
                { headerText: 'ID', key: 'ID', dataType: 'number', width: '20%' },
                { headerText: 'Name', key: 'Name', dataType: 'string', width: '40%' },
            ],
            dataSource: data,
            features: [{ name: 'Updating', editMode: 'cell' }],
            ...options,
        });
    }

    /** What the vertical scrollbar scrolls through: the height of its content and of the rendered rows. */
    function scrollRange($grid) {
        const scrollbar = verticalScrollbar($grid);
        return { content: scrollbar.firstElementChild.offsetHeight, rows: $grid.children('tbody')[0].offsetHeight };
    }

    it('checks the checkbox of a cell set to true with updateRow', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: false,
            autoCommit: true,
            primaryKey: 'ID',
            height: '320px',
            renderCheckboxes: true,
            rowVirtualization: true,
            virtualizationMode: 'continuous',
            columns: itemColumns(),
            dataSource: items(50),
            features: [{ name: 'Updating' }],
        });
        expect(isCellChecked(cellCheckboxes(cell($grid, 1, 'Made'))[0])).toBe(false);

        $grid.igGridUpdating('updateRow', 1, { Made: true });

        expect(isCellChecked(cellCheckboxes(cell($grid, 1, 'Made'))[0])).toBe(true);
        expect(isCellChecked(cellCheckboxes(cell($grid, 2, 'Made'))[0])).toBe(false);
        expect($grid.igGrid('findRecordByKey', 1).Made).toBe(true);
    });

    // Bug 232373: the vertical scrollbar did not change when a cell's new value made its row taller
    // or shorter.
    it('makes the scrollbar reach the rows when updateRow makes a row taller and setCellValue makes it short again', async () => {
        const $grid = await continuousGrid([0, 1, 2].map((ID) => ({ ID, Name: 'Name 1' })));
        const scrollbar = verticalScrollbar($grid);
        const before = scrollRange($grid);
        expect(before.content).toBe(before.rows);
        expect(scrollbar.scrollHeight, 'nothing to scroll').toBe(scrollbar.clientHeight);

        $grid.igGridUpdating('updateRow', 2, { Name: LONG_TEXT });

        const taller = scrollRange($grid);
        expect(taller.rows).toBeGreaterThan(before.rows + 100);
        expect(taller.content).toBe(taller.rows);
        expect(scrollbar.scrollHeight).toBeGreaterThan(scrollbar.clientHeight);

        $grid.igGridUpdating('setCellValue', 2, 'Name', '1');

        expect(scrollRange($grid)).toEqual(before);
        expect(scrollbar.scrollHeight, 'nothing to scroll').toBe(scrollbar.clientHeight);
    });

    // Bug 234239: the vertical scrollbar did not change when a record was deleted.
    it('makes the scrollbar reach the rows that are left when a tall row is deleted', async () => {
        const $grid = await continuousGrid([{ ID: 0, Name: 'Name 1' }, { ID: 1, Name: 'Name 1' }, { ID: 2, Name: LONG_TEXT }]);
        const scrollbar = verticalScrollbar($grid);
        const before = scrollRange($grid);
        expect(before.content).toBe(before.rows);
        expect(scrollbar.scrollHeight).toBeGreaterThan(scrollbar.clientHeight);

        $grid.igGridUpdating('deleteRow', 2);

        const after = scrollRange($grid);
        expect(after.content).toBeLessThan(before.content - 100);
        expect(after.content).toBe(after.rows);
        expect(scrollbar.scrollHeight, 'nothing to scroll').toBe(scrollbar.clientHeight);
    });

    // Bug 232372: igGridUpdating with virtualization and without autoCommit is not supported.
    it('refuses virtualization without autoCommit', async () => {
        await expect(continuousGrid([{ ID: 0, Name: 'Name 1' }], { autoCommit: false })).rejects.toThrow(
            "Enabling Updating and Virtualization while autoCommit is set to false is not supported. Please set the grid's autoCommit option to true.",
        );
    });
});
