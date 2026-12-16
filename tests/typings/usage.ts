// A TypeScript project that uses the typings of the package. It is compiled, never run:
// `npm run check:typings` (build/check-typings.mjs) does it after a build, in strict mode, against
// every line of the jQuery typings. A line under @ts-expect-error must not compile.

// --- Options ---------------------------------------------------------------------------------------
const column: IgGridColumn = { key: "ProductID", headerText: "ID", dataType: "number", width: "100px", hidden: false };
const options: IgGrid = {
    width: "100%",
    height: null,
    autoGenerateColumns: false,
    columns: [column, { key: "Name", headerText: "Name", dataType: "string", formatter: (value: string) => value.trim() }],
    dataSource: [{ ProductID: 1, Name: "Adjustable Race" }],
    features: [{ name: "Paging", type: "local", pageSize: 10 }],
    cellClick: (evt, ui) => {
        const index: number | undefined = ui.rowIndex;
        return index === undefined ? false : evt.preventDefault();
    },
};

// @ts-expect-error: a width is a string or a number
const wrongWidth: IgGrid = { width: {} };

// @ts-expect-error: columns is a list
const wrongColumns: IgGrid = { columns: column };

// Options the comments do not document, removed ones among them, are still accepted.
const undocumented: IgCombo = { noMatchFoundText: "Nothing found" };

// --- The jQuery functions ---------------------------------------------------------------------------
const $grid: JQuery = $("#grid").igGrid(options);
$("#combo").igCombo(undocumented);
$("#tree").igTree();
$("#save").igButton({ labelText: "Save", width: 80, icons: { primary: "ui-icon-disk" }, disabled: true, click: () => $grid.igGrid("dataBind") });
const hoverClass: string = $("#save").igButton("option", "css").buttonHoverClasses;
$("#save").igButton("option", "labelText", "Saved").igButton("option", "disabled", false);

const cell: any = $grid.igGrid("cellById", 1, "Name");
const width: string | number = $grid.igGrid("option", "width");
const autoGenerate: boolean = $grid.igGrid("option", "autoGenerateColumns");
$grid.igGrid("option", "width", 800).igGrid("option", { height: 400 });
$grid.igGrid("option", "someFeatureOption", true);
$grid.igGrid("dataBind");

// The documented name decides the type.
// @ts-expect-error: the option is a boolean
const wrongOption: string = $grid.igGrid("option", "autoGenerateColumns");

const methods: IgGridMethods = $grid.data("igGrid");
const rows: any[] = methods.selectedRows();
// @ts-expect-error: not a method of igGrid
methods.noSuchMethod();

// --- Events -----------------------------------------------------------------------------------------
// The arguments of every control with an event of this name.
const onSelectionChanged: IgTreeSelectionChangedEvent = (evt, ui) => ui.selectedNodes?.length;
// Arguments the description names, without a line of their own.
const onTileRendering: TileRenderingEvent = (evt, ui) => ui.owner;
// The event of the controls is not the one of the browser.
const onFocus: IgFocusEvent = (evt, ui) => ui.owner;
const browserEvent: boolean = new FocusEvent("focus").relatedTarget === null;

// --- Classes ----------------------------------------------------------------------------------------
const settings: JSONDataSourceSettings = { dataSource: [{ id: 1 }], paging: { enabled: true, pageSize: 5 } };
const source: Infragistics.JSONDataSource = new $.ig.JSONDataSource(settings);
const view: any[] = source.dataView();
const required: Infragistics.igValidatorRequiredRule = new $.ig.igValidatorRequiredRule($("#name").data("igValidator"));

// An editor of the grid, the way the documentation of editorProvider shows it.
const NumberProvider = $.ig.EditorProvider.extend({
    createEditor: function (callbacks: object, key: string, editorOptions: object, tabIndex: number, format: string, element: JQuery) {
        element = element || $('<input type="number" />');
        this._super(callbacks, key, editorOptions, tabIndex, format, element);
        this.editor = { element };
        return element;
    },
    getValue: function () {
        return Number(this.editor.element.val());
    },
});
const provider = new NumberProvider();
const entered: number = provider.getValue();
// Members the class does not replace are those of the base class.
const valid: any = provider.isValid();
const RangeProvider = NumberProvider.extend({ minimum: 0 });
const minimum: number = new RangeProvider().minimum + new RangeProvider().getValue();
class TextProvider extends $.ig.EditorProviderText {
    getValue(): string {
        return "";
    }
}
$grid.igGridUpdating({ columnSettings: [{ columnKey: "ProductID", editorProvider: provider }, { columnKey: "Name", editorProvider: new TextProvider() }] });

const workbook: Infragistics.excel.Workbook = new $.ig.excel.Workbook($.ig.excel.WorkbookFormat.excel2007);
const sheet: Infragistics.excel.Worksheet = workbook.worksheets().add("Sheet1");
sheet.getCell("A1").value("Total");

// --- What is written by hand ------------------------------------------------------------------------
$.ig.loader({ scriptPath: "/js/", cssPath: "/css/", resources: "igGrid.Paging", ready: () => $("#grid").igGrid(options) });
const text: string = $.ig.formatter(new Date(), "date", "dd.MM.yyyy");

export {
    wrongWidth, wrongColumns, cell, width, autoGenerate, wrongOption, rows, onSelectionChanged, onTileRendering, onFocus,
    browserEvent, view, required, hoverClass, entered, valid, minimum, text,
};
