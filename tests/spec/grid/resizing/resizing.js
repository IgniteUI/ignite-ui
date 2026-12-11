// igGridResizing puts a resize handle at the right edge of every resizable header cell: a narrow
// `<span>` in a `<div data-resizinghandle="true">` at the start of the `<th>`. Dragging the handle
// sets the column's width to the distance from the header cell's left edge to the pointer, on every
// pointer move or, with `deferredResizing`, once when the button is released. Double-clicking it
// sizes the column to fit its content. A new width goes to the column's `<col>` in each of the grid's
// tables (header, body and footer).
//
// This file knows that markup and drives the handles with real input, so the resizing specs, and the
// specs of other features that resize columns, read as behaviour.
import { dblClickExactly, dragAndDrop } from '#harness';

/**
 * The header cell of a column, or of a group of multi-column headers, by its key: `<th
 * id="<grid id>_<key>">`. Fixed columns have theirs in the header table of the fixed part.
 */
export function headerCell($grid, key) {
    return window.jQuery(document.getElementById(`${$grid.attr('id')}_${key}`));
}

/** The resize handle in the header cell of a column or group (empty when it cannot be resized). */
export function resizeHandle($grid, key) {
    return headerCell($grid, key).find('div[data-resizinghandle=true] > a > span');
}

/**
 * Drags the resize handle of a column or group with the mouse, so that the button is released
 * `width` px right of the header cell's left edge: the width the user asks for, before the column's
 * minimum and maximum width apply. The handle is grabbed in its middle and moved in five steps.
 */
export function dragColumnEdgeTo($grid, key, width) {
    return dragHandle($grid, key, ({ cell }) => cell.left + width);
}

/** Drags the resize handle of a column or group `offset` px to the right (negative: to the left). */
export function dragResizeHandleBy($grid, key, offset) {
    return dragHandle($grid, key, ({ grabX }) => grabX + offset);
}

/** Double-clicks the resize handle of a column or group, which sizes it to fit its content. */
export function doubleClickResizeHandle($grid, key) {
    const { handle, cell } = boxes($grid, key);
    return dblClickExactly(resizeHandle($grid, key), { position: { x: handle.width / 2, y: middle(cell) - handle.top } });
}

/**
 * The widths (`style.width`) of a table's `<col>` elements, one per data column: the `<col>`
 * elements of row selectors, group-by indentation and the like (`data-skip`) are left out.
 */
export function colStyleWidths($table) {
    return $table.children('colgroup').children('col').not('[data-skip=true]').map((_, col) => col.style.width).get();
}

/**
 * The tables of the grid's unfixed part that carry the column widths, by role: `header`, `body` and
 * `footer`. Without fixed headers (or footers) the body table holds them, and that role is left out.
 */
export function columnTables($grid) {
    const tables = { body: $grid };
    const header = $grid.igGrid('headersTable');
    const footer = $grid.igGrid('footersTable');
    if (header.length && header[0] !== $grid[0]) {
        tables.header = header;
    }
    if (footer.length && footer[0] !== $grid[0]) {
        tables.footer = footer;
    }
    return tables;
}

/** The width of one column (`style.width` of its `<col>`) in each of `columnTables`, by role. */
export function columnWidthByTable($grid, index) {
    return Object.fromEntries(Object.entries(columnTables($grid)).map(([role, $table]) => [role, colStyleWidths($table)[index]]));
}

/** Drags the handle from its middle to `dropX({ cell, grabX })` (viewport coordinates), level with the header cell's middle. */
function dragHandle($grid, key, dropX) {
    const { handle, cell } = boxes($grid, key);
    const grab = { x: handle.width / 2, y: middle(cell) - handle.top };
    const drop = { x: dropX({ cell, grabX: handle.left + grab.x }), y: middle(cell) };
    // The drop point is given relative to <body>, not to the handle: Playwright scrolls a point it
    // aims at into view, and a point beside the handle lies outside the header cell, which clips its
    // content, so the cell would scroll its content (and the handle) sideways. While the column
    // resizes, the handle moves with its edge and the resize line lies under the pointer: `force`
    // skips Playwright's check of what is under the pointer.
    const body = document.body.getBoundingClientRect();
    return dragAndDrop(resizeHandle($grid, key), document.body, {
        sourcePosition: grab,
        targetPosition: { x: drop.x - body.left, y: drop.y - body.top },
        steps: 5,
        force: true,
    });
}

/**
 * The boxes (viewport coordinates) of the handle and its header cell. The handle is much taller
 * than the cell and reaches above it, so the pointer aims at the middle of the cell instead.
 */
function boxes($grid, key) {
    const $handle = resizeHandle($grid, key);
    if (!$handle.length) {
        throw new Error(`The header of ${key} has no resize handle.`);
    }
    return { handle: $handle[0].getBoundingClientRect(), cell: headerCell($grid, key)[0].getBoundingClientRect() };
}

function middle(box) {
    return box.top + box.height / 2;
}
