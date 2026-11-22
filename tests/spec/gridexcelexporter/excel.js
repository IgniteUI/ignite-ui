// Exporting a grid with igGridExcelExporter in a test, and reading the workbook it saves.
//
// The exporter builds the workbook on a timer and hands the saved file to FileSaver's global
// `saveAs`. `exportGrid` puts a stub in its place for the export, so nothing is downloaded, and
// reads the file back with the Excel engine (`$.ig.excel.Workbook.load`): the specs check the file
// a user gets. Read back, a date is an Excel serial number (see `excelDate`) and a color is
// `rgba(r,g,b,a)` (see `rgb`).
//
// The specs load the exporter with `loadIgnite({ modules: [..., EXPORTER] })`, which brings the
// Excel engine of the xplatform package with it.
import { vi } from 'vitest';

const jq = () => window.jQuery;
const SAVE_TIMEOUT = 5000;

/** The module name of igGridExcelExporter, for `loadIgnite`. */
export const EXPORTER = 'infragistics.gridexcelexporter';

let defaultFeatureOptions;

/**
 * The exporter copies its settings shallowly, so every export writes the features of its grid
 * into the same `gridFeatureOptions` object on the prototype, and the next export of another grid
 * starts from them (noticed while migrating, not logged). Every export in a test starts from the
 * defaults instead, as the first export on a page does, so the tests do not depend on their order.
 */
function resetFeatureOptions() {
    const options = jq().ig.GridExcelExporter.prototype.settings.gridFeatureOptions;
    defaultFeatureOptions ??= { ...options };
    for (const key of Object.keys(options)) {
        delete options[key];
    }
    Object.assign(options, defaultFeatureOptions);
}

/** Reads an .xlsx Blob with the Excel engine. */
export async function readWorkbook(blob) {
    const data = new Uint8Array(await blob.arrayBuffer());
    return new Promise((resolve, reject) => jq().ig.excel.Workbook.load(data, resolve, reject));
}

/**
 * Exports a grid (`$.ig.GridExcelExporter.exportGrid`) with `settings` and `callbacks`, and
 * resolves once the file is saved, with its name, the saved Blob, and the workbook and first
 * worksheet read back from it. The `success` and `error` callbacks are still called.
 */
export async function exportGrid($grid, settings = {}, callbacks = {}) {
    resetFeatureOptions();
    const previous = window.saveAs;
    let file;
    let timer;
    try {
        await new Promise((resolve, reject) => {
            timer = setTimeout(() => reject(new Error(`The export did not save a file within ${SAVE_TIMEOUT} ms.`)), SAVE_TIMEOUT);
            window.saveAs = (blob, fileName) => {
                file = { blob, fileName };
            };
            jq().ig.GridExcelExporter.exportGrid($grid, settings, {
                ...callbacks,
                success(sender, data) {
                    callbacks.success?.(sender, data);
                    resolve();
                },
                error(sender, error) {
                    callbacks.error?.(sender, error);
                    reject(error);
                },
            });
        });
    } finally {
        clearTimeout(timer);
        window.saveAs = previous;
    }
    const workbook = await readWorkbook(file.blob);
    return { fileName: file.fileName, blob: file.blob, workbook, worksheet: workbook.worksheets(0) };
}

/**
 * Starts an export the way `exportGrid` does, for a test whose callbacks cancel it, and resolves
 * once the exporter's timers have run: `{ ended, saved }`, whether exportEnding was called and
 * whether the workbook was saved. (The save is replaced by a spy that does nothing.)
 */
export async function exportCancelled($grid, settings = {}, callbacks = {}) {
    resetFeatureOptions();
    const save = vi.spyOn(jq().ig.excel.Workbook.prototype, 'save').mockImplementation(() => {});
    let ended = false;
    let saved;
    try {
        await new Promise((resolve) => {
            // The exporter builds the workbook on a 0 ms timer, which runs before this one.
            let timer = setTimeout(resolve, 20);
            jq().ig.GridExcelExporter.exportGrid($grid, settings, {
                ...callbacks,
                exportEnding(sender, args) {
                    ended = true;
                    // It saves the workbook on a 1 ms timer after exportEnding, which runs before this one.
                    clearTimeout(timer);
                    timer = setTimeout(resolve, 20);
                    return callbacks.exportEnding?.(sender, args);
                },
            });
        });
    } finally {
        saved = save.mock.calls.length > 0;
        save.mockRestore();
    }
    return { ended, saved };
}

/** The first table of a worksheet (the exporter adds one). */
export function tableOf(worksheet) {
    return worksheet.tables(0);
}

/** A worksheet region in A1 notation without the sheet: `A1:C11`. */
export function regionText(region) {
    return region.toString(jq().ig.excel.CellReferenceMode.a1, false, true, true);
}

/** Name, style and range (`A1:C11`) of the worksheet's table. */
export function tableSummary(worksheet) {
    const table = tableOf(worksheet);
    return { name: table.name(), style: table.style().name(), range: regionText(table.wholeTableRegion()) };
}

/** The number of columns of the worksheet's table. */
export function columnCount(worksheet) {
    return tableOf(worksheet).columns().count();
}

/** The values of cells 0 to `count - 1` of a row. Empty cells are null. */
export function rowValues(worksheet, index, count = columnCount(worksheet)) {
    const row = worksheet.rows(index);
    return Array.from({ length: count }, (_, column) => row.getCellValue(column));
}

/**
 * The values of every row of the worksheet, each as `rowValues`, up to the last row that holds a
 * value. (Reading a row creates it, so the number of rows is taken first. A row can be in the file
 * without values, for example an empty row an Excel filter hides.)
 */
export function sheetValues(worksheet, count = columnCount(worksheet)) {
    const rows = Array.from({ length: worksheet.rows().count() }, (_, index) => rowValues(worksheet, index, count));
    while (rows.length && rows[rows.length - 1].every((value) => value === null)) {
        rows.pop();
    }
    return rows;
}

/** The values of one column, from row 1 (below the header) to the last row. */
export function columnValues(worksheet, column) {
    return sheetValues(worksheet, column + 1).slice(1).map((values) => values[column]);
}

/** The outline level of every row, as `sheetValues` reads them. */
export function outlineLevels(worksheet) {
    const rows = worksheet.rows().count();
    return Array.from({ length: rows }, (_, index) => worksheet.rows(index).outlineLevel());
}

/** The local date and time of an Excel serial date (days since 30 December 1899, with a fraction). */
export function excelDate(serial) {
    const days = Math.floor(serial);
    const milliseconds = Math.round((serial - days) * 24 * 60 * 60 * 1000);
    return new Date(1899, 11, 30 + days, 0, 0, 0, milliseconds);
}

/** The number format of a cell (`m/d/yyyy`, `"Sum = "0.00`, …). */
export function numberFormat(worksheet, row, column) {
    return worksheet.rows(row).getCellFormat(column).formatString();
}

/** The formula of a cell as Excel shows it (`=SUBTOTAL(109,B2:B11)`), or null. */
export function formulaOf(worksheet, row, column) {
    return worksheet.rows(row).getCellFormula(column)?.toString() ?? null;
}

/** Normalizes a CSS or Excel color (`rgba(136,136,136,1)`) to `rgb(136, 136, 136)`. */
export function rgb(color) {
    const [r, g, b] = String(color).match(/\d+(\.\d+)?/g).map(Number);
    return `rgb(${r}, ${g}, ${b})`;
}

/** The background color of a cell's solid fill, as `rgb(…)`, or null without a fill. */
export function fillColor(worksheet, row, column) {
    const fill = worksheet.rows(row).getCellFormat(column).fill();
    return fill ? rgb(fill.backgroundColorInfo().color()) : null;
}

/** The font color of a cell, as `rgb(…)`, or null when it has none of its own. */
export function fontColor(worksheet, row, column) {
    const color = worksheet.rows(row).getCellFormat(column).font().colorInfo();
    return color ? rgb(color.color()) : null;
}

/** Whether a cell's font is bold. */
export function isBold(worksheet, row, column) {
    return Boolean(worksheet.rows(row).getCellFormat(column).font().bold());
}

/** The width of a worksheet column in pixels. */
export function columnWidth(worksheet, column) {
    return worksheet.columns(column).getWidth(jq().ig.excel.WorksheetColumnWidthUnit.pixel);
}

/** Whether a worksheet column is hidden. */
export function isColumnHidden(worksheet, column) {
    return worksheet.columns(column).hidden();
}

/** The frozen rows and columns of a worksheet: `{ rows, columns }`, or null when nothing is frozen. */
export function frozenPanes(worksheet) {
    const options = worksheet.displayOptions();
    if (!options.panesAreFrozen()) {
        return null;
    }
    const panes = options.frozenPaneSettings();
    return { rows: panes.frozenRows(), columns: panes.frozenColumns() };
}

function enumName(enumeration, value) {
    return Object.keys(enumeration).find((name) => enumeration[name] === value) ?? value;
}

/**
 * The filter of a table column: `{ operator, value }` for a custom filter (`operator` is the name
 * of an `ExcelComparisonOperator`, such as `lessThan`), or null when the column is not filtered.
 */
export function filterOf(worksheet, column) {
    const filter = tableOf(worksheet).columns(column).filter();
    if (!filter) {
        return null;
    }
    const condition = filter.condition1();
    return { operator: enumName(jq().ig.excel.ExcelComparisonOperator, condition.comparisonOperator()), value: condition.value() };
}

/** The table's sort conditions in order: `[{ column, direction }]`, `direction` being `ascending` or `descending`. */
export function sortConditionsOf(worksheet) {
    const conditions = tableOf(worksheet).sortSettings().sortConditions();
    return Array.from({ length: conditions.count() }, (_, index) => {
        const pair = conditions.item(index);
        return { column: pair.key().index(), direction: enumName(jq().ig.excel.SortDirection, pair.value().sortDirection()) };
    });
}

/** The function number Excel's SUBTOTAL takes for each summary type of igGridSummaries. */
export const SUBTOTAL = { avg: 101, count: 103, max: 104, min: 105, sum: 109 };

/** The letter of a worksheet column (0 is A), for the first 26 columns. */
export function columnLetter(index) {
    return String.fromCharCode(65 + index);
}
