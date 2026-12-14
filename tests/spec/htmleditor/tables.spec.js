// igHtmlEditor tables: the table dialog of the insert object toolbar's table button inserts a table of
// the size the pointer marks in its sample table, and the add and remove row and column buttons change
// the table the caret is in, or the table selected through the DOM path.
import { describe, expect, it } from 'vitest';
import { clickExactly, hover } from '#harness';
import { createHtmlEditor, htmlEditor, loadHtmlEditor } from './htmleditor.js';

const $ = await loadHtmlEditor();

const TABLE_BUTTONS = ['addRow', 'addColumn', 'removeRow', 'removeColumn'];

/** A 2 by 2 table with "asd" in its first cell, and two line breaks after it. */
const TABLE = "<table border='1'><tbody><tr><td>asd</td><td>&nbsp;</td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table><br><br>";

/** The number of rows and of cells in the content, nested tables included. */
function size(editor) {
    const body = editor.body();
    return { rows: body.querySelectorAll('tr').length, cells: body.querySelectorAll('td').length };
}

/** The rows of the outer table. */
function rows(editor) {
    return [...editor.body().querySelector('table').rows];
}

/** The cells of a row. */
function cells(row) {
    return [...row.cells];
}

/** The node names of the children of `node`. */
function nodeNames(node) {
    return [...node.childNodes].map((child) => child.nodeName);
}

/** The texts of a table's cells, row by row. */
function tableShape(table) {
    return [...table.rows].map((row) => [...row.cells].map((cell) => cell.textContent));
}

/** Each element's name in `known` ({ name: element }), or "new" for an element not there. */
function named(elements, known) {
    return elements.map((element) => Object.keys(known).find((name) => known[name] === element) ?? 'new');
}

/** Clicks the table button and resolves once the table dialog shows. */
async function openTableDialog(editor) {
    await clickExactly(editor.item('table'));
    await expect.poll(() => editor.tableDialog.shown()).toBe(true);
}

describe('igHtmlEditor tables', () => {
    it('inserts a table of the size the pointer marks in the table dialog where the caret is, when that cell is clicked', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        const dialog = editor.tableDialog;
        $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
        await openTableDialog(editor);

        await hover(dialog.cell(2, 2));
        expect(dialog.hoveredCells()).toBe(4);
        await hover(editor.viewSourceButton());
        expect(dialog.hoveredCells()).toBe(0);
        await clickExactly(dialog.cell(2, 2));

        // No selection: the caret is at the start of the first paragraph.
        const paragraph = editor.body().firstChild;
        expect(nodeNames(paragraph)).toEqual(['TABLE', 'BR', '#text']);
        expect(tableShape(paragraph.firstChild)).toEqual([['\u00a0', '\u00a0'], ['\u00a0', '\u00a0']]);
        expect(paragraph.firstChild.getAttribute('border')).toBe('1');
        await expect.poll(() => dialog.hidden()).toBe(true);

        // It opens again, and the table stays as it is.
        await openTableDialog(editor);
        expect(size(editor)).toEqual({ rows: 2, cells: 4 });
    });

    it('inserts the table chosen in the table dialog into the cell the caret is in', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', TABLE, 'html');
        await editor.clickIn(editor.body().querySelector('td'));
        await openTableDialog(editor);

        await clickExactly(editor.tableDialog.cell(1, 1));

        expect(size(editor)).toEqual({ rows: 3, cells: 5 });
        const cell = editor.body().querySelector('td');
        expect(nodeNames(cell)).toEqual(['#text', 'TABLE', 'BR']);
        expect(tableShape(cell.querySelector('table'))).toEqual([['\u00a0']]);
    });

    // Known bug HTMLEDITOR-TABLE-TBODY, #2524 (tests/README.md): the table helper of the editor
    // (tableManipulator) appends the rows of a new table to the <table> with jQuery and finds the rows
    // of a table in its <tbody>. jQuery 1.9 put rows appended to a table into a <tbody> it created;
    // jQuery 3 and 4 append them to the table itself, so with them the add and remove row and column
    // buttons find no rows in a table the table dialog inserted, and do nothing.
    it('adds and removes rows and columns of a table the table dialog inserted', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', '<p>test</p>', 'html');
        await openTableDialog(editor);
        await clickExactly(editor.tableDialog.cell(2, 2));
        await editor.clickIn(editor.body().querySelector('td'));
        expect(TABLE_BUTTONS.filter((name) => editor.isDisabled(name))).toEqual([]);

        await clickExactly(editor.item('addRow'));
        expect(size(editor)).toEqual({ rows: 3, cells: 6 });
        await editor.clickIn(editor.body().querySelector('td'));
        await clickExactly(editor.item('addColumn'));
        expect(size(editor)).toEqual({ rows: 3, cells: 9 });
        await editor.clickIn(editor.body().querySelector('td'));
        await clickExactly(editor.item('removeRow'));
        expect(size(editor)).toEqual({ rows: 2, cells: 6 });
        // Not the first cell: with the caret's row removed, the caret is before the table, and the
        // browser takes a click at the start of the first cell for the same place and leaves it there.
        await editor.clickIn(rows(editor)[1].cells[0]);
        await clickExactly(editor.item('removeColumn'));
        expect(size(editor)).toEqual({ rows: 2, cells: 4 });
    });

    // The editor's selection wrapper, $.ig.SelectionWrapper, puts a new table in place of a selected table
    // or line break. The table dialog cannot reach that: for a selected table it gives the dialog the
    // table itself to edit. A wrapper of the content window is used here.
    it.each([
        { selected: 'table', content: TABLE },
        { selected: 'br', content: '<br />' },
    ])('puts a table in place of a selected $selected with SelectionWrapper.insertTable', ({ selected, content }) => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', content, 'html');
        const wrapper = new $.ig.SelectionWrapper(editor.contentWindow());
        const table = editor.contentDocument().createElement('table');
        table.insertRow(0).insertCell(0);
        const old = editor.body().querySelector(selected);

        wrapper.select($(old));
        wrapper.insertTable($(table));

        expect(size(editor)).toEqual({ rows: 1, cells: 1 });
        expect(table.isConnected).toBe(true);
        expect(old.isConnected).toBe(false);
    });

    // A new cell is empty, or holds &nbsp; once the table dialog has been used on the page: the
    // tables' helper keeps that setting for all tables. The tests follow the rows and cells, not texts.
    it('adds and removes rows and columns next to the cell the caret is in', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', TABLE, 'html');
        expect(TABLE_BUTTONS.filter((name) => editor.isDisabled(name))).toEqual(TABLE_BUTTONS);
        const [first, second] = rows(editor);
        const [asd, cell12] = cells(first);
        const [cell21, cell22] = cells(second);

        await editor.clickIn(asd);
        expect(TABLE_BUTTONS.filter((name) => editor.isDisabled(name))).toEqual([]);
        await clickExactly(editor.item('addRow'));
        const added = rows(editor)[1];
        expect(named(rows(editor), { first, second })).toEqual(['first', 'new', 'second']);
        expect(cells(added)).toHaveLength(2);

        await editor.clickIn(asd);
        await clickExactly(editor.item('addColumn'));
        expect(size(editor)).toEqual({ rows: 3, cells: 9 });
        expect(named(cells(first), { asd, cell12 })).toEqual(['asd', 'new', 'cell12']);
        expect(named(cells(second), { cell21, cell22 })).toEqual(['cell21', 'new', 'cell22']);

        await editor.clickIn(asd);
        await clickExactly(editor.item('removeRow'));
        expect(named(rows(editor), { added, second })).toEqual(['added', 'second']);

        await editor.clickIn(cell21);
        await clickExactly(editor.item('removeColumn'));
        expect(size(editor)).toEqual({ rows: 2, cells: 4 });
        expect(named(cells(second), { cell21, cell22 })).toEqual(['new', 'cell22']);
    });

    it('adds and removes rows and columns at the end of the table selected with the TABLE button of the DOM path', async () => {
        const $editor = createHtmlEditor();
        const editor = htmlEditor($editor);
        $editor.igHtmlEditor('setContent', TABLE, 'html');
        const table = editor.body().querySelector('table');
        const [first, second] = rows(editor);
        const [asd, cell12] = cells(first);
        const [cell21, cell22] = cells(second);
        await editor.clickIn(asd);

        await clickExactly(editor.pathButton('TABLE'));
        expect($editor.igHtmlEditor('selection').getRangeAt(0).commonAncestorContainer).toBe(table);

        await clickExactly(editor.item('addRow'));
        expect(named(rows(editor), { first, second })).toEqual(['first', 'second', 'new']);
        await clickExactly(editor.item('addColumn'));
        expect(size(editor)).toEqual({ rows: 3, cells: 9 });
        expect(named(cells(first), { asd, cell12 })).toEqual(['asd', 'cell12', 'new']);
        await clickExactly(editor.item('removeRow'));
        expect(named(rows(editor), { first, second })).toEqual(['first', 'second']);
        await clickExactly(editor.item('removeColumn'));
        expect(size(editor)).toEqual({ rows: 2, cells: 4 });
        expect([...named(cells(first), { asd, cell12 }), ...named(cells(second), { cell21, cell22 })])
            .toEqual(['asd', 'cell12', 'cell21', 'cell22']);
    });
});
