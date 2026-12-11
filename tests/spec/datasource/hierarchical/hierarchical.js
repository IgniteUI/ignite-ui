// Data and data sources of the $.ig.HierarchicalDataSource specs. They call `window.jQuery`, so a spec
// loads the data source with loadIgnite (see ../datasource.js) before it uses them.
//
// A hierarchical data source binds the parent records through a flat data source, its root
// (`root()`), and leaves the child collections nested in them. `dataAt(path, keysPath)` returns the
// child collection of a parent row, which igHierarchicalGrid binds the child grid of that row and
// layout to: `path` names the row by its key on each level (`CustomerID:3/AddressID:559`), `keysPath`
// the property that holds the child collection on each level (`CustomerAddresses/StoreContacts`).
//
// The records are those of the igHierarchicalGrid specs (../../grid/hierarchical/data.js):
// customerSales(), customers whose child collections are wrapped in `{ Records: [...] }` on every
// level, and transactions(count), bank transactions with their notes in plain arrays.
import { fakeRemote, http, HttpResponse, jsonp } from '#harness';
import { customerSales, transactions } from '../../grid/hierarchical/data.js';

/** Schema fields of a customer of customerSales(): typed values and the two child collections. */
export function customerFields() {
    return [
        { name: 'CustomerID', type: 'number' },
        { name: 'AccountNumber', type: 'string' },
        { name: 'ModifiedDate', type: 'date' },
        { name: 'GeneratedSales', type: 'number' },
        { name: 'CustomerAddresses' },
        { name: 'SalesPersons' },
    ];
}

/**
 * A hierarchical data source (not bound) of the 25 customers of customerSales(), in the shape
 * igHierarchicalGrid creates it for them: `{ Records: [...] }` read with `responseDataKey`, and the
 * schema of customerFields(). It has no child layouts, which dataAt does not need; a spec that needs
 * them passes a `schema` with gridLayouts(). `options` replace these.
 */
export function customersDataSource(options = {}) {
    return new window.jQuery.ig.HierarchicalDataSource({
        dataSource: customerSales(),
        primaryKey: 'CustomerID',
        responseDataKey: 'Records',
        schema: { fields: customerFields(), searchField: 'Records' },
        ...options,
    });
}

/** Schema fields of a transaction of transactions(): typed values and the notes. */
export function transactionFields() {
    return [
        { name: 'txnId', type: 'number' },
        { name: 'statementNarrative', type: 'string' },
        { name: 'amount', type: 'number' },
        { name: 'transactionDate', type: 'date' },
        { name: 'notes' },
    ];
}

/**
 * A hierarchical data source (not bound) of `{ Records: transactions(4) }`, read with
 * `responseDataKey` and the schema of transactionFields(). Transactions 84020000 and 84020003 have
 * two notes each (note ids 1, 2 and 31, 32), the others none. `options` replace these: a
 * `dataSource` of `/api/transactions` binds the service of transactionsService().
 */
export function transactionsDataSource(options = {}) {
    return new window.jQuery.ig.HierarchicalDataSource({
        dataSource: { Records: transactions(4) },
        primaryKey: 'txnId',
        responseDataKey: 'Records',
        schema: { fields: transactionFields(), searchField: 'Records' },
        ...options,
    });
}

/**
 * The transactions of transactionsDataSource() the way its root holds them once bound: the fields
 * of transactionFields() only, typed, with the notes as the data holds them.
 */
export function boundTransactions() {
    return transactions(4).map(({ txnId, statementNarrative, amount, transactionDate, notes }) => ({
        txnId, statementNarrative, amount, transactionDate, notes,
    }));
}

/**
 * A service at /api/transactions that answers with `{ Records: transactions(4) }` (the dates as
 * JSON writes them, ISO strings in UTC), and with the notes of one transaction, `{ Records: notes }`,
 * when the request names a parent row and a layout (`path=txnId:84020003&layout=notes`). It answers
 * JSONP when the request has a `$callback` parameter. Returns the query parameters of each request,
 * in order.
 */
export async function transactionsService() {
    const requests = [];
    await fakeRemote(http.get('/api/transactions', ({ request }) => {
        const params = new URL(request.url).searchParams;
        requests.push(params);
        let records = transactions(4);
        if (params.has('layout')) {
            const [, id] = params.get('path').split(':');
            records = records.find((record) => record.txnId === Number(id))[params.get('layout')];
        }
        const body = { Records: records };
        return params.has('$callback') ? jsonp(request, body, { callbackParam: '$callback' }) : HttpResponse.json(body);
    }));
    return requests;
}

/**
 * Child layouts the way igHierarchicalGrid hands them to the data source (`_hschema` and
 * `_parseLayouts` in infragistics.ui.grid.hierarchical.js): an array used as a map from the path of
 * each layout, `/<children property>:<primary key>` after the path of its parent layout, to the
 * layout's options.
 */
export function gridLayouts(layoutsByPath) {
    return Object.assign([], layoutsByPath);
}
