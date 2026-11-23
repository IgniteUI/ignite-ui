// OLAP data sources in a test: loading them, creating one and waiting for its promises, and reading
// what they hold as plain arrays.
//
// igOlapFlatDataSource ($.ig.OlapFlatDataSource) and the classes around it come from the xplatform
// package (infragistics.olap.js, infragistics.olapflatdatasource.js). They have no UI: the specs
// check the data source's metadata, axes and results. `initialize()` and `update()` return jQuery
// promises; `initialized` and `updated` turn them into native ones that reject with an Error that
// carries the data source's message, so a test that awaits them fails when the data source fails.
import { loadIgnite } from '#harness';

const jq = () => window.jQuery;

/**
 * The modules of igOlapFlatDataSource. It wraps its items in a $.ig.DataSource (the open-source
 * infragistics.datasource), which its AMD wrapper does not name; the combined files carry it in
 * infragistics.core.js.
 */
export const FLAT_DATA_SOURCE = ['infragistics.datasource', 'infragistics.olapflatdatasource'];

/** Loads igOlapFlatDataSource with its dependencies. Returns the page's jQuery. */
export function loadFlatDataSource() {
    return loadIgnite({ modules: FLAT_DATA_SOURCE, theme: false });
}

/** The Error a data source's promise rejects with: the product's exceptions have a `message()` method. */
function toError(reason) {
    if (reason instanceof Error) {
        return reason;
    }
    const message = typeof reason?.message === 'function' ? reason.message() : String(reason);
    return new Error(message, { cause: reason });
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
