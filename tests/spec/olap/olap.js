// OLAP data sources in a test: loading them, creating one and waiting for its promises, and reading
// what they and the table view of a result hold as plain arrays.
//
// igOlapFlatDataSource ($.ig.OlapFlatDataSource), igOlapXmlaDataSource ($.ig.OlapXmlaDataSource),
// the table view ($.ig.OlapTableView) and the classes around them come from the xplatform package
// (infragistics.olap.js, infragistics.olapflatdatasource.js, infragistics.olapxmladatasource.js).
// They have no UI: the specs check the data source's metadata, axes and results, and the table
// view's headers and cells. `initialize()` and `update()` return jQuery promises; `initialized` and
// `updated` turn them into native ones that reject with an Error that carries the data source's
// message, so a test that awaits them fails when the data source fails.
import { loadIgnite } from '#harness';
import { people, testCube } from './data.js';

const jq = () => window.jQuery;

/**
 * The modules of igOlapFlatDataSource. It wraps its items in a $.ig.DataSource (the open-source
 * infragistics.datasource), which its AMD wrapper does not name
 * (Infragistics-Developer-Tools/dev-tools#4246); the combined files carry it in infragistics.core.js.
 */
export const FLAT_DATA_SOURCE = ['infragistics.datasource', 'infragistics.olapflatdatasource'];

/** Loads igOlapFlatDataSource with its dependencies. Returns the page's jQuery. */
export function loadFlatDataSource() {
    return loadIgnite({ modules: FLAT_DATA_SOURCE, theme: false });
}

/**
 * The modules of igOlapXmlaDataSource. It sends its requests with $.ig.util.ajax (the open-source
 * infragistics.util.jquery), which its AMD wrapper does not name
 * (Infragistics-Developer-Tools/dev-tools#4246); the combined files carry it in infragistics.core.js.
 */
export const XMLA_DATA_SOURCE = ['infragistics.util.jquery', 'infragistics.olapxmladatasource'];

/** Loads igOlapXmlaDataSource with its dependencies. Returns the page's jQuery. */
export function loadXmlaDataSource() {
    return loadIgnite({ modules: XMLA_DATA_SOURCE, theme: false });
}

/**
 * The text of an exception of the product: its `message()`, or for the FaultException of an XMLA
 * fault, which has none, the fault string the server sent (its `reason()`).
 */
function exceptionText(exception) {
    const message = typeof exception.message === 'function' ? exception.message() : null;
    return message ?? (typeof exception.reason === 'function' ? String(exception.reason()) : String(exception));
}

/**
 * The Error a data source's promise rejects with: the text of the product's exception and of the
 * exceptions it wraps (the XMLA data source wraps a server's fault in "Exception occurred during
 * task execution"), each once.
 */
function toError(reason) {
    if (reason instanceof Error) {
        return reason;
    }
    const texts = [];
    for (let exception = reason; exception; exception = exception.innerException?.()) {
        const text = exceptionText(exception);
        if (texts.at(-1) !== text) {
            texts.push(text);
        }
    }
    return new Error(texts.length ? texts.join(': ') : String(reason), { cause: reason });
}

/** A jQuery promise as a native one, which rejects with an Error (see `toError`). */
export function settle(promise) {
    return new Promise((resolve, reject) => {
        promise.done((value) => resolve(value)).fail((reason) => reject(toError(reason)));
    });
}

/** Initializes a data source: resolves with its metadata tree. */
export function initialized(dataSource) {
    return settle(dataSource.initialize());
}

/** Updates a data source with its pending changes: resolves with its new result. */
export function updated(dataSource) {
    return settle(dataSource.update());
}

/** Creates an igOlapFlatDataSource with `options` and resolves with it once it is initialized. */
export async function flatDataSource(options) {
    const dataSource = new (jq().ig.OlapFlatDataSource)(options);
    await initialized(dataSource);
    return dataSource;
}

/** Creates an igOlapXmlaDataSource with `options` and resolves with it once it is initialized. */
export async function xmlaDataSource(options) {
    const dataSource = new (jq().ig.OlapXmlaDataSource)(options);
    await initialized(dataSource);
    return dataSource;
}

/**
 * The items of a collection of the product as an array: an array (what `rowAxis()` and the other
 * axes return), or a collection with `count()` and `item(index)` (a result's axes, tuples and cells).
 */
export function items(collection) {
    if (Array.isArray(collection)) {
        return [...collection];
    }
    return Array.from({ length: collection.count() }, (_, index) => collection.item(index));
}

/** The unique names of the items of a collection, in order. */
export function uniqueNames(collection) {
    return items(collection).map((item) => item.uniqueName());
}

/**
 * The tuples of an axis of a result, in order, each as the unique names of its members. The first
 * axis a result has is `0`; a result of a data source with only rows has just that one axis.
 */
export function axisTuples(result, axisIndex) {
    return items(result.axes().item(axisIndex).tuples()).map((tuple) => uniqueNames(tuple.members()));
}

/** The names of the axes of a result, in order: `Axis0`, `Axis1` and, from an XMLA server, `SlicerAxis`. */
export function axisNames(result) {
    return items(result.axes()).map((axis) => axis.name());
}

/** The tuples of an axis of a result, in order, each as the captions of its members. */
export function axisCaptions(result, axisIndex) {
    return items(result.axes().item(axisIndex).tuples()).map((tuple) => items(tuple.members()).map((member) => member.caption()));
}

/** The cells of a result, in order, as `{ ordinal, value }`. */
export function resultCells(result) {
    return items(result.cells()).map((cell) => ({ ordinal: cell.cellOrdinal(), value: cell.properties().item('Value') }));
}

/**
 * The values of a result as a table: a row for each tuple of axis 1 (the rows), with a value for each
 * tuple of axis 0 (the columns), in the order of the axes. A result holds only the cells that have a
 * value, each at the ordinal `row * columns + column`; the others are null. A result with one axis
 * is one row.
 */
export function resultGrid(result) {
    const tupleCount = (index) => (index < result.axes().count() ? result.axes().item(index).tuples().count() : 1);
    const columns = tupleCount(0);
    const grid = Array.from({ length: tupleCount(1) }, () => Array(columns).fill(null));
    for (const { ordinal, value } of resultCells(result)) {
        grid[Math.floor(ordinal / columns)][ordinal % columns] = value;
    }
    return grid;
}

/**
 * Whether the table view cannot sort by the values of a column on this page's jQuery because of a
 * known defect of the xplatform package: on jQuery 4, `$.ig.OlapTableView` reads every sort
 * direction `columnSortDirections` is given with `tupleSortDirectionFromJavascriptObject`
 * (infragistics.olap.js, 25.1.86), which calls `$.isFunction`, which jQuery 4 removed, and throws
 * "$.isFunction is not a function". The defect is in the cross-platform build and is logged there
 * (Infragistics-Developer-Tools/dev-tools#4230), not here; while it lasts, the specs skip the tests
 * that sort by a column on jQuery 4 (the job lists them as skipped), and they run again by themselves
 * once the package no longer throws. Any other error is not covered and fails the tests.
 */
export function columnSortBlockedByXplatformDefect() {
    try {
        jq().ig.OlapTableView.prototype.tupleSortDirectionFromJavascriptObject({ tupleIndex: 0, sortDirection: 'ascending' });
        return false;
    } catch (error) {
        return error instanceof TypeError && error.message.includes('$.isFunction is not a function');
    }
}

/**
 * Whether igPivotGrid and igPivotDataSelector cannot take a data source on this page's jQuery because of
 * a known defect of the xplatform package: on jQuery 4, the OLAP data sources' `bindCollectionChanged`
 * and `unbindCollectionChanged` (infragistics.olap.js, 25.1.86), which the widgets call with the handlers
 * that keep their drop areas up to date, call `$.isFunction`, which jQuery 4 removed, and throw
 * "$.isFunction is not a function". The defect is in the cross-platform build and is logged there
 * (Infragistics-Developer-Tools/dev-tools#4230), not here; while it lasts, the specs skip the tests of
 * these widgets on jQuery 4 (the job lists them as skipped), and they run again by themselves once the
 * package no longer throws. With no handlers to bind, the call changes nothing on the other jQuery lines.
 * Any other error is not covered and fails the tests. Needs igOlapFlatDataSource.
 */
export function collectionBindingBlockedByXplatformDefect() {
    const dataSource = new (jq().ig.OlapFlatDataSource)({ dataSource: people(), metadata: testCube() });
    try {
        dataSource.bindCollectionChanged({});
        return false;
    } catch (error) {
        return error instanceof TypeError && error.message.includes('$.isFunction is not a function');
    }
}

/** `row 2` for one row, `rows 0-2` for three. */
function cellRange(name, index, span) {
    return span > 1 ? `${name}s ${index}-${index + span - 1}` : `${name} ${index}`;
}

/**
 * The header cells of a table view ($.ig.OlapTableView `rowHeaders()` or `columnHeaders()`), in
 * order, each as its caption and the rows and columns of the header area it takes:
 * `'All Names (rows 0-2, column 0)'`. Null when the table view has no such headers.
 */
export function tableHeaders(headers) {
    if (headers === null) {
        return null;
    }
    return items(headers).map((header) => `${header.caption()} (${cellRange('row', header.rowIndex(), header.rowSpan())}, ${cellRange('column', header.columnIndex(), header.columnSpan())})`);
}

/** The number of rows (`rowIndex`) or columns (`columnIndex`) a table view's headers take, 1 without headers. */
function extent(headers, index, span) {
    return headers === null ? 1 : Math.max(...items(headers).map((header) => header[index]() + header[span]()));
}

/**
 * The values of a table view's cells as a table, in the order the table view shows them: a row for
 * each row of the row headers, with a value for each column of the column headers. A cell's
 * `cellOrdinal` is its place in that table (`row * columns + column`); places without a cell are null.
 */
export function tableGrid(view) {
    const columns = extent(view.columnHeaders(), 'columnIndex', 'columnSpan');
    const grid = Array.from({ length: extent(view.rowHeaders(), 'rowIndex', 'rowSpan') }, () => Array(columns).fill(null));
    for (const cell of items(view.resultCells())) {
        grid[Math.floor(cell.cellOrdinal() / columns)][cell.cellOrdinal() % columns] = cell.value();
    }
    return grid;
}
