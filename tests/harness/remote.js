// Fake remote data. Requests are answered with MSW request handlers (`http.get(…)`), matched by
// MSW's own `getResponse`. They are caught in the page by @mswjs/interceptors, which wraps
// XMLHttpRequest and fetch, so `$.ajax` (JSON, XML, and JSONP to the same origin, which every
// supported jQuery sends over XHR) is answered without touching the product or jQuery.
//
//   await fakeRemote(
//       http.get('/api/products', ({ request }) => HttpResponse.json(products)),
//   );
//
// Use same-origin URLs (`/api/…`): a cross-origin JSONP request is a <script> tag, which the
// interceptor cannot see.
//
// Why not MSW's service worker: every spec file runs in its own iframe of one origin, and with
// files running in parallel a worker started by one file made other files' iframes hang at
// start-up now and then, even with a worker scoped to each iframe. The interceptor lives in the
// file's own page and goes away with it.
//
// Handlers are removed after each test, and interception stops after the file (setup.js).
// Requests no handler matches go to the real server.
import { BatchInterceptor } from '@mswjs/interceptors';
import browserInterceptors from '@mswjs/interceptors/presets/browser';
import { getResponse, http, HttpResponse } from 'msw';

export { http, HttpResponse };

let interceptor;
let handlers = [];

function start() {
    interceptor = new BatchInterceptor({ name: 'ignite-ui-test-remote', interceptors: browserInterceptors });
    interceptor.on('request', async ({ request, controller }) => {
        const response = await getResponse(handlers, request);
        if (response) {
            controller.respondWith(response);
        }
    });
    interceptor.apply();
}

/** Adds request handlers for the current test (and starts intercepting, once per file). */
export async function fakeRemote(...added) {
    if (!interceptor) {
        start();
    }
    handlers = [...added, ...handlers];
}

/** Removes the current test's handlers. Called by setup.js after each test. */
export function resetRemote() {
    handlers = [];
}

/** Stops intercepting. Called by setup.js after the file's tests. */
export async function stopRemote() {
    interceptor?.dispose();
    interceptor = undefined;
    handlers = [];
}

/**
 * Answers a JSONP request: wraps `data` in a call to the callback the request names.
 *
 *   http.get('/api/products', ({ request }) => jsonp(request, { d: … }))
 */
export function jsonp(request, data, { callbackParam = 'callback' } = {}) {
    const callback = new URL(request.url).searchParams.get(callbackParam);
    if (!callback) {
        return new HttpResponse(`No "${callbackParam}" parameter in ${request.url}`, { status: 400 });
    }
    return new HttpResponse(`${callback}(${JSON.stringify(data)});`, {
        headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
    });
}

/**
 * Applies the OData paging parameters igDataSource sends for remote paging (`$skip`, `$top`) to
 * `records`. Returns the page and the total, for the handler to shape into its response.
 */
export function odataPage(request, records) {
    const params = new URL(request.url).searchParams;
    const skip = Number(params.get('$skip') ?? 0);
    const top = params.has('$top') ? Number(params.get('$top')) : records.length;
    return { page: records.slice(skip, skip + top), total: records.length, skip, top };
}
