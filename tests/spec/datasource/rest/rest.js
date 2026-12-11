// Data, a fake REST service and helpers of the $.ig.RESTDataSource specs. They call `window.jQuery`,
// so a spec loads the data source with loadIgnite (see ../datasource.js) before it uses them.
//
// A REST data source saves the changes since the last save with HTTP requests of their own instead of
// posting its transaction log to an updateUrl: a new record (addRow) with POST, a changed one
// (updateRow, setCellValue) with PUT, a removed one (deleteRow) with DELETE. Each change has its own
// request, or, with `batch`, each verb one request for all its records. restService() answers them
// the way a REST service does and records what each request carried.
import { onTestFinished, vi } from 'vitest';
import { fakeRemote, http, HttpResponse } from '#harness';

// [ProductID, Name, ProductNumber]: AdventureWorks products, as the old page's data had them.
const PRODUCTS = [
    [1, 'Adjustable Race', 'AR-5381'],
    [2, 'Bearing Ball', 'BA-8327'],
    [3, 'BB Ball Bearing', 'BE-2349'],
    [4, 'Headset Ball Bearings', 'BE-2908'],
    [316, 'Blade', 'BL-2036'],
    [317, 'LL Crankarm', 'CA-5965'],
];

/** Six products with `ProductID` (1 to 4, 316 and 317; the primary key), `Name` and `ProductNumber`. */
export function products() {
    return PRODUCTS.map(([ProductID, Name, ProductNumber]) => ({ ProductID, Name, ProductNumber }));
}

/** The product of products() with the ProductID `id`. */
export function product(id) {
    return products().find((record) => record.ProductID === id);
}

/** A product that is not in products(), with the ProductID `id`. */
export function newProduct(id = 1001) {
    return { ProductID: id, Name: `New product ${id}`, ProductNumber: `NP-${id}` };
}

/** The content type of a request with a JSON body, the data source's default `contentType`. */
export const JSON_TYPE = 'application/json; charset=utf-8';

/**
 * A bound $.ig.RESTDataSource of products() with `ProductID` as its primary key and the
 * `restSettings` given. `options` add to these or replace them.
 */
export function restDataSource(restSettings, options = {}) {
    return new window.jQuery.ig.RESTDataSource({ dataSource: products(), primaryKey: 'ProductID', restSettings, ...options }).dataBind();
}

let shippedDefaults;

/**
 * Gives $.ig.RESTDataSource back the restSettings defaults it was loaded with. Each spec file calls
 * it in beforeEach, so that every test starts from them: a REST data source merges the restSettings
 * it is given into its prototype's, so they become the defaults of every REST data source created
 * after it (known bug REST-SHARED-SETTINGS, #2412, tests/README.md). The defaults are taken at the
 * first call, before the file has created a REST data source.
 */
export function restoreRestDefaults() {
    const $ = window.jQuery;
    const settings = $.ig.RESTDataSource.prototype.settings;
    shippedDefaults ??= $.extend(true, {}, settings.restSettings);
    settings.restSettings = $.extend(true, {}, shippedDefaults);
}

/** What a REST service answers to each verb when it accepts the request. */
const ACCEPTED = { POST: 201, PUT: 200, DELETE: 204 };

function respond(status) {
    if (status === 204) {
        return new HttpResponse(null, { status });
    }
    return status < 300 ? HttpResponse.json({}, { status }) : new HttpResponse('The request failed', { status });
}

function parseBody(text) {
    try {
        return text === '' ? '' : JSON.parse(text);
    } catch {
        return text;
    }
}

/**
 * Answers every request to `/api/…` the way a REST service does: POST with 201 Created, PUT with
 * 200 OK, DELETE with 204 No Content, or with the status that `service.status[verb]` gives (set it
 * when creating the service or between saves; 4xx and 5xx fail the request). Returns the service.
 *
 * `service.requests` holds every request, in the order they were sent, as
 * `{ method, url, type, body }`: the URL's path (decoded) and query, the Content-Type header, and the
 * body parsed as JSON ('' when there is none, the text when it is not JSON).
 *
 * With `hold`, each response waits in `service.held` until `service.release(verb)` lets the oldest
 * one of that verb go (the oldest of all without a verb). Responses still held when the test ends
 * are let go then, so that a test that fails does not leave requests in progress for the next one.
 */
export async function restService({ status = {}, hold = false } = {}) {
    const service = {
        requests: [],
        status: { ...ACCEPTED, ...status },
        held: [],
        release(method) {
            const index = method ? service.held.findIndex((held) => held.method === method) : 0;
            if (index < 0 || !service.held.length) {
                throw new Error(`No ${method ?? ''} response is held`);
            }
            service.held.splice(index, 1)[0].resolve();
        },
    };
    if (hold) {
        onTestFinished(() => vi.waitFor(() => {
            while (service.held.length) {
                service.release();
            }
            if (window.jQuery.active) {
                throw new Error('requests in progress');
            }
        }, { timeout: 5000 }));
    }
    await fakeRemote(http.all('/api/*', async ({ request }) => {
        const url = new URL(request.url);
        const sent = { method: request.method, url: decodeURI(url.pathname) + url.search, type: request.headers.get('content-type') };
        service.requests.push(sent);
        sent.body = parseBody(await request.text());
        if (hold) {
            await new Promise((resolve) => service.held.push({ method: request.method, resolve }));
        }
        return respond(service.status[request.method]);
    }));
    return service;
}

/** The method and URL of each request, `'PUT /api/products/2'`, to compare where requests went. */
export function targets(requests) {
    return requests.map(({ method, url }) => `${method} ${url}`);
}

/**
 * Resolves once jQuery has no request in progress, at once if it has none: then every response has
 * been handled, the data source's handlers of the status codes (which commit the saved changes)
 * included. Call it after the requests have been sent.
 */
export function requestsSettled() {
    const $ = window.jQuery;
    return new Promise((resolve) => {
        if ($.active === 0) {
            resolve();
        } else {
            $(document).one('ajaxStop', () => resolve());
        }
    });
}

/**
 * Calls saveChanges and resolves once every request it sent has been answered and handled, with the
 * number of times it called its success and its error callback: `{ successes, errors }`.
 */
export async function saved(dataSource) {
    const calls = { successes: 0, errors: 0 };
    dataSource.saveChanges(() => calls.successes++, () => calls.errors++);
    await requestsSettled();
    return calls;
}
