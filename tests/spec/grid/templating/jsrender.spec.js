// igGrid with `templatingEngine: "jsRender"`: the grid registers its column templates, and the
// features the templates of their dialogs, as named jsRender templates whose names start with the
// grid's id, and renders the cells and dialogs through jsRender.
//
// The old page was written for jsRender 1.0.0-beta. Its date template called the helper through
// `#view.hlp('toDate')(…)`, which jsRender 1.x no longer has (it throws "view.hlp is not a function");
// the template here calls it as `~toDate(…)`, the jsRender 1.x syntax with the same meaning. The
// other templates mean the same in both versions.
import { describe, expect, it } from 'vitest';
import { clickExactly, createGrid, dataRows, fixture, loadIgnite, recordEvents, uniqueId } from '#harness';
import { filterDialog, openFilterDialog } from '../filtering/filter-dialog.js';
import { movies, productColumns, productsResponse } from './data.js';

const $ = await loadIgnite({ modules: ['igGridFiltering', 'igGridUpdating'], libraries: ['jsrender'] });

// A jsRender helper, as the old page registered it: the date template compares dates through it.
$.views.helpers({ toDate: (value) => new Date(value) });

/** The old page's column templates: each value in a coloured span; dates after 2000 blue, older red. */
function templatedColumns() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '48px', template: "<span style='color:#6d8c83;'>{{>ProductID}}</span>" },
        { headerText: 'Stock', key: 'UnitsInStock', dataType: 'number', width: '108px', template: "<span style='color:#d28c32;'>{{>UnitsInStock}}</span>" },
        { headerText: 'Description', key: 'ProductDescription', dataType: 'string', width: '138px', template: "<span style='color:#5dd39;'>{{>ProductDescription}}</span>" },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '138px', template: "<span style='color:#9530e4;'>{{>UnitPrice}}</span>" },
        {
            headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '123px',
            template: "<span style='color:{{if ~toDate(DateAdded) > ~toDate('2001-01-01T00:00:00.000')}}blue{{else}}red{{/if}};'>{{>DateAdded}}</span>",
        },
    ];
}

/** The old page's advanced filter dialog templates: plain `<select>` elements instead of editors. */
const FILTER_DIALOG_TEMPLATES = {
    filterDialogAddConditionTemplate: '<div><span>{{>label1}}</span><div><select></select></div><span>{{>label2}}</span></div>',
    filterDialogAddConditionDropDownTemplate: "<option value='{{>value}}'>{{>text}}</option>",
    filterDialogFilterTemplate: '<tr><td><input/></td><td><select data-af-cond></select></td><td><input /> </td><td><span></span></td></tr>',
    filterDialogFilterConditionTemplate: "<option value='{{>condition}}'>{{>text}}</option>",
};

/** A 600×300 grid of the products, bound the way the old page bound them, rendered with jsRender. */
function productGrid(options) {
    return createGrid({
        width: '600px',
        height: '300px',
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: productsResponse(),
        dataSourceType: 'json',
        responseDataKey: 'Products',
        primaryKey: 'ProductID',
        templatingEngine: 'jsrender',
        ...options,
    });
}

/** The products grid with dialog editing; ProductID is read-only. */
function updatingGrid(rowEditDialogOptions) {
    return productGrid({
        features: [{
            name: 'Updating',
            editMode: 'dialog',
            rowEditDialogOptions,
            columnSettings: [{ columnKey: 'ProductID', readOnly: true }],
        }],
    });
}

/** The `{ value, text }` of each `<option>` of a `<select>`. */
const options = ($select) => $select.children('option').map((_, option) => ({ value: option.value, text: option.text })).get();

/**
 * Clicks a cell of the grid and resolves once the row edit dialog has opened. An error thrown while
 * the dialog opens fails the test at once with its message instead of a timeout.
 */
async function openRowEditDialog($grid, rowIndex, cellIndex) {
    const opened = recordEvents($grid, ['iggridupdatingroweditdialogafteropen']);
    const errors = [];
    const onError = (event) => {
        errors.push(event.message);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    try {
        await clickExactly(dataRows($grid).eq(rowIndex).children('td').eq(cellIndex));
    } finally {
        window.removeEventListener('error', onError);
    }
    expect(errors, 'errors thrown while the row edit dialog opened').toEqual([]);
    await expect.poll(() => opened.length, { timeout: 5000 }).toBe(1);
    opened.stop();
}

/** The rows of the row edit dialog's content. */
function rowEditDialogRows($grid) {
    return $(`#${$grid.attr('id')}_updating_dialog_container`).find('.ui-dialog-content').find('tr');
}

/** The editor widgets on an input (`igNumericEditor`, `igTextEditor`, …). */
const editorsOn = ($input) => Object.keys($input.data()).filter((key) => /^ig\w*Editor$/.test(key));

/** One row per column: its header text, the input marked for it, the editor on that input and the input's wrapper. */
function dialogEditors($grid) {
    const $rows = rowEditDialogRows($grid);
    return productColumns().map(({ key }) => {
        const $input = $rows.find(`input[data-editor-for-${key.toLowerCase()}]`);
        return {
            key,
            header: $input.closest('tr').children('td').first().text().trim(),
            inputs: $input.length,
            marker: $input.attr(`data-editor-for-${key.toLowerCase()}`),
            editors: editorsOn($input),
            wrapped: $input.parent().parent().hasClass('ui-igedit'),
        };
    });
}

/** What `dialogEditors` reads when every column got its row from a template that marks the input with `'true'`. */
const EDITORS_FROM_TEMPLATE = [
    { key: 'ProductID', header: 'ID', inputs: 1, marker: 'true', editors: ['igNumericEditor'], wrapped: true },
    { key: 'UnitsInStock', header: 'Units in Stock', inputs: 1, marker: 'true', editors: ['igNumericEditor'], wrapped: true },
    { key: 'ProductDescription', header: 'Product Description', inputs: 1, marker: 'true', editors: ['igTextEditor'], wrapped: true },
    { key: 'UnitPrice', header: 'Unit Price', inputs: 1, marker: 'true', editors: ['igNumericEditor'], wrapped: true },
    { key: 'DateAdded', header: 'Date Added', inputs: 1, marker: 'true', editors: ['igDateEditor'], wrapped: true },
];

describe('igGrid column templates with jsRender', () => {
    it('registers each column template as the jsRender template <grid id>_<column key>', async () => {
        const columns = templatedColumns();
        const $grid = await productGrid({ columns: templatedColumns() });

        for (const { key, template } of columns) {
            const name = `${$grid.attr('id')}_${key}`;
            expect($.templates[name]?.markup, name).toBe(template);
            expect(typeof $.render[name], name).toBe('function');
        }
    });

    it('renders each cell from its column template, with {{if}}/{{else}}, a helper and the formatted date', async () => {
        const $grid = await productGrid({ columns: templatedColumns() });

        const cellHtml = dataRows($grid).slice(0, 3).map((_, row) => [$(row).children('td').map((__, td) => td.innerHTML).get()]).get();

        expect(cellHtml).toEqual([
            [
                '<span style="color:#6d8c83;">1</span>',
                '<span style="color:#d28c32;">385</span>',
                '<span style="color:#5dd39;">hcupquwaf oh</span>',
                '<span style="color:#9530e4;">358.74353459046387</span>',
                '<span style="color:blue;">6/20/2004</span>',
            ],
            [
                '<span style="color:#6d8c83;">2</span>',
                '<span style="color:#d28c32;">602</span>',
                '<span style="color:#5dd39;">eliyoqfqfei</span>',
                '<span style="color:#9530e4;">140.2894189303226</span>',
                '<span style="color:red;">2/21/2000</span>',
            ],
            [
                '<span style="color:#6d8c83;">3</span>',
                '<span style="color:#d28c32;">608</span>',
                '<span style="color:#5dd39;">vduejuievck</span>',
                '<span style="color:#9530e4;">567.4313109216425</span>',
                '<span style="color:blue;">4/21/2002</span>',
            ],
        ]);
    });

    it('renders {{for}} over an array property, and its {{else}} for an empty array', async () => {
        const $grid = await createGrid({
            autoGenerateColumns: true,
            width: '600px',
            columns: [
                {
                    headerText: 'Languages', key: 'Languages', dataType: 'object',
                    template: '{{for Languages}}<div><em>{{>Name}}</em></div>{{else}}No alternate languages{{/for}}',
                },
                { headerText: 'Sname', key: 'Sname', dataType: 'string' },
                { headerText: 'ReleaseYear', key: 'ReleaseYear', dataType: 'date' },
                { headerText: 'Director', key: 'Director', dataType: 'string' },
                { headerText: 'firstMovie', key: 'FirstMovie', dataType: 'string' },
                { headerText: 'Price', key: 'Price', dataType: 'string' },
            ],
            dataSource: movies(),
            dataSourceType: 'json',
            templatingEngine: 'jsrender',
            localSchemaTransform: false,
        });

        const languageCells = dataRows($grid).map((_, row) => row.cells[0]).get();

        expect(languageCells.map((cell) => [...cell.querySelectorAll(':scope > div > em')].map((em) => em.textContent)))
            .toEqual([['English', 'French'], ['French', 'Mandarin', 'Spanish'], []]);
        expect(languageCells.map((cell) => cell.textContent)).toEqual(['EnglishFrench', 'FrenchMandarinSpanish', 'No alternate languages']);
        expect(dataRows($grid).map((_, row) => row.cells[1].textContent).get()).toEqual(['The Red Violin', 'Eyes Wide Shut', 'The Inheritance']);
    });
});

describe('igGridFiltering advanced filter dialog templates with jsRender', () => {
    function filteringGrid() {
        return productGrid({
            columns: templatedColumns(),
            features: [{ name: 'Filtering', type: 'local', mode: 'advanced', ...FILTER_DIALOG_TEMPLATES }],
        });
    }

    it('registers each dialog template as the jsRender template <grid id>_<option name>', async () => {
        const $grid = await filteringGrid();

        for (const [option, template] of Object.entries(FILTER_DIALOG_TEMPLATES)) {
            const name = `${$grid.attr('id')}_${option}`;
            expect($.templates[name]?.markup, name).toBe(template);
            expect(typeof $.render[name], name).toBe('function');
        }
    });

    it('renders the dialog from its templates', async () => {
        const $grid = await filteringGrid();

        await openFilterDialog($grid, 'UnitPrice');

        const $content = filterDialog($grid).find('.ui-dialog-content');
        // filterDialogAddConditionTemplate, with the two labels around a <select> of the logic
        const $addCondition = $content.children('.ui-iggrid-filterdialogaddcondition');
        expect($addCondition.children('span').map((_, span) => span.textContent).get())
            .toEqual(['Show records matching ', ' of the following criteria']);
        // filterDialogAddConditionDropDownTemplate, once per logic
        expect(options($addCondition.children('div').children('select'))).toEqual([
            { value: 'all', text: 'ALL' },
            { value: 'any', text: 'ANY' },
        ]);
        // filterDialogFilterTemplate, with the conditions of the number column in its <select> through
        // filterDialogFilterConditionTemplate
        const $filterRows = $content.find('table.ui-iggrid-filtertable > tbody > tr');
        expect($filterRows).toHaveLength(1);
        expect(options($filterRows.find('select[data-af-cond]'))).toEqual([
            { value: 'equals', text: 'Equals' },
            { value: 'doesNotEqual', text: 'Does not equal' },
            { value: 'greaterThan', text: 'Greater than' },
            { value: 'lessThan', text: 'Less than' },
            { value: 'greaterThanOrEqualTo', text: 'Greater than or equal to' },
            { value: 'lessThanOrEqualTo', text: 'Less than or equal to' },
        ]);
    });
});

describe('igGridUpdating row edit dialog templates with jsRender', () => {
    const EDITORS_TEMPLATE = "<tr><td>{{>headerText}}</td><td><input data-editor-for-{{>key}}='true' /></td></tr>";

    it('registers editorsTemplate as the jsRender template <grid id>_rowEditDialogEditorsTemplate', async () => {
        const $grid = await updatingGrid({ editorsTemplate: EDITORS_TEMPLATE });

        const name = `${$grid.attr('id')}_rowEditDialogEditorsTemplate`;
        expect($.templates[name]?.markup).toBe(EDITORS_TEMPLATE);
        expect(typeof $.render[name]).toBe('function');
    });

    it('renders a row from editorsTemplate for every column, with an editor on its input', async () => {
        const $grid = await updatingGrid({ editorsTemplate: EDITORS_TEMPLATE });

        await openRowEditDialog($grid, 3, 1);

        expect(rowEditDialogRows($grid)).toHaveLength(5);
        expect(dialogEditors($grid)).toEqual(EDITORS_FROM_TEMPLATE);
    });

    // Known bug JSRENDER-SELECTOR-WHITESPACE, #177 (Tests/README.md): on jQuery 1.9 opening the dialog
    // throws "Syntax error, unrecognized expression: <tr …". The template in the <script> starts with
    // white space, as the old page's did; igGridUpdating passes jsRender's output to $() without
    // trimming it (it trims for igTemplating), and jQuery 1.9 takes a string that does not start with
    // "<" for a selector.
    it('renders a row from the template editorsTemplateSelector points to for every column, with an editor on its input', async () => {
        const id = uniqueId('editorsTemplate');
        $('<script type="text/x-jsrender"></script>').attr('id', id).text(`
            <tr style="background-color: red;">
                <td style="background-color: yellow!important;"> {{>headerText}}
                </td>
                <td>
                    <input data-editor-for-{{>key}}='true' />
                </td>
            </tr>`).appendTo(fixture());
        const $grid = await updatingGrid({ editorsTemplateSelector: `#${id}` });

        await openRowEditDialog($grid, 3, 1);

        expect(rowEditDialogRows($grid)).toHaveLength(5);
        expect(rowEditDialogRows($grid).map((_, row) => row.style.backgroundColor).get()).toEqual(Array(5).fill('red'));
        expect(dialogEditors($grid)).toEqual(EDITORS_FROM_TEMPLATE);
    });
});
