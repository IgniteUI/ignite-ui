// Data, fake services and helpers of the specs of $.ig.DataSource's options, accessors and API methods
// (the old QUnit page tests/unit/dataSource/properties). They call `window.jQuery`, so a spec loads the
// data source with loadIgnite (see ../datasource.js) before it uses them.
import { onTestFinished } from 'vitest';
import { fakeRemote, http, HttpResponse } from '#harness';
import { odataProducts } from '../data.js';

/**
 * The first three products of ../data.js with a numeric price, `{ ID, Name, Price }`: 0 Bread 2.5,
 * 1 Milk 3.5, 2 Vint Soda 20.9. The data of the old page.
 */
export function products() {
    return odataProducts().slice(0, 3).map(({ ID, Name, Price }) => ({ ID, Name, Price: Number(Price) }));
}

/** products() as arrays: `[ID, Name, Price]`. */
export function productRows() {
    return products().map(({ ID, Name, Price }) => [ID, Name, Price]);
}

/** Schema fields of products(), untyped, as the old page gave them. */
export function productFields() {
    return [{ name: 'ID' }, { name: 'Name' }, { name: 'Price' }];
}

/**
 * A data source of products() with `ID` as its primary key and the schema of productFields(), bound.
 * `options` add to these or replace them.
 */
export function productsDataSource(options = {}) {
    return new window.jQuery.ig.DataSource({
        dataSource: products(),
        primaryKey: 'ID',
        schema: { fields: productFields() },
        ...options,
    }).dataBind();
}

/** The IDs of the records of `records` (a data source's dataView(), data(), filteredData() …), in order. */
export function ids(records) {
    return records.map((record) => record.ID);
}

/**
 * Answers GET requests to `path` with what `respond(request)` returns (an empty JSON array without
 * it), once `answer` (a promise) settles. Returns the URL of every request, as a `URL`, in the order
 * they came; read their parameters with `searchParams`.
 */
export async function service(path, { respond = () => HttpResponse.json([]), answer } = {}) {
    const requests = [];
    await fakeRemote(http.get(path, async ({ request }) => {
        requests.push(new URL(request.url));
        await answer;
        return respond(request);
    }));
    return requests;
}

/** A response with `xml` as its body and `contentType` as its content type. */
export function xmlResponse(xml, contentType = 'application/xml') {
    return new HttpResponse(xml, { headers: { 'Content-Type': contentType } });
}

/**
 * Answers the changes saveChanges posts to /api/save with what `answer()` returns: by default
 * `{ Success: true }`, which tells the data source that the server saved them. Set `service.answer`
 * between saves to answer differently. `service.posts` holds the transactions of every post, as the
 * server reads them from `ig_transactions`.
 */
export async function saveService(answer = () => HttpResponse.json({ Success: true })) {
    const server = { answer, posts: [] };
    await fakeRemote(http.post('/api/save', async ({ request }) => {
        server.posts.push(JSON.parse(new URLSearchParams(await request.text()).get('ig_transactions')));
        return server.answer();
    }));
    return server;
}

/**
 * Calls `dataSource.saveChanges` and resolves once it has called back, with `{ success, args }`:
 * which of its two callbacks it called, and the arguments it gave it.
 */
export function saved(dataSource) {
    return new Promise((resolve) => {
        dataSource.saveChanges(
            (...args) => resolve({ success: true, args }),
            (...args) => resolve({ success: false, args }),
        );
    });
}

/**
 * Collects the errors thrown outside the test until it ends (an exception in a response handler, a
 * rejected promise nobody handles) into the array it returns, so that a test can assert on them
 * instead of Vitest reporting them as unhandled errors of the whole file. From the mashup specs.
 */
export function collectUncaughtErrors() {
    const errors = [];
    const onError = (event) => {
        errors.push(event.error ?? event.message);
        event.preventDefault();
    };
    const onRejection = (event) => {
        errors.push(event.reason);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    onTestFinished(() => {
        window.removeEventListener('error', onError);
        window.removeEventListener('unhandledrejection', onRejection);
    });
    return errors;
}
