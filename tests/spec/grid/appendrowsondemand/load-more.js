// What the igGridAppendRowsOnDemand specs look at and act on: the "Load more data" button, the chunk
// index, scrolling to the end of the rows, and the grids and fake server they use. Keeping the
// markup knowledge here lets the specs read as behaviour.
import { userEvent } from 'vitest/browser';
import { click, createGrid, fakeRemote, http, HttpResponse, odataPage, waitForEvent } from '#harness';
import { numberedProducts, productColumns } from '../../../data/northwind.js';

/** Records per chunk in every spec. */
export const CHUNK = 5;

/** The local data: 200 products with ids 1…200; every seventh (1, 8, 15, …) is discontinued. */
export const LOCAL_COUNT = 200;

/** The data on the fake server: 77 products with ids 1…77; 1, 8, 15, … 71 are discontinued. */
export const REMOTE_COUNT = 77;

/** The ids `first`…`last` as the grid shows them, for comparing with `columnTexts`. */
export function ids(first, last) {
    return Array.from({ length: last - first + 1 }, (_, index) => String(first + index));
}

/** The `<input>` of the "Load more data" button (an igButton). */
export function loadMoreButton($grid) {
    return window.jQuery(`#${$grid.attr('id')}_loadMoreButton`);
}

/**
 * Clicks "Load more data". With remote data, resolves once the chunk has arrived and been rendered
 * (`rowsRequested`); with local data the rows are appended during the click.
 */
export async function loadMore($grid) {
    const remote = $grid.igGridAppendRowsOnDemand('option', 'type') === 'remote';
    const requested = remote ? waitForEvent($grid, 'iggridappendrowsondemandrowsrequested') : null;
    await click(loadMoreButton($grid));
    await requested;
}

/** The igGridAppendRowsOnDemand `currentChunkIndex`. */
export function chunkIndex($grid) {
    return $grid.igGridAppendRowsOnDemand('option', 'currentChunkIndex');
}

/** The product columns, wide enough that no cell wraps: every row is one line high. */
export function columns() {
    return productColumns().map((column) => ({ ...column, width: '150px' }));
}

/**
 * A grid with local data that loads `CHUNK` rows at a time.
 *
 * Rows are 33px high and 450px leaves about 410px for them (about 385px under a filter row), so
 * with `loadTrigger: 'auto'` the grid loads three chunks (495px) to fill itself: two (330px) do not.
 */
export function localGrid({ appendRows = {}, features = [], data = numberedProducts(LOCAL_COUNT), ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: data,
        width: '800px',
        height: '450px',
        features: [{ name: 'AppendRowsOnDemand', type: 'local', loadTrigger: 'button', chunkSize: CHUNK, ...appendRows }, ...features],
        ...options,
    });
}

/** The same grid bound to the fake server (see `productsServer`); resolves after the first response. */
export function remoteGrid({ appendRows = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: columns(),
        dataSource: '/api/products',
        responseDataKey: 'd.results',
        responseTotalRecCountKey: 'd.Count',
        width: '800px',
        height: '450px',
        features: [{ name: 'AppendRowsOnDemand', type: 'remote', loadTrigger: 'button', chunkSize: CHUNK, ...appendRows }, ...features],
        ...options,
    });
}

/**
 * Serves `REMOTE_COUNT` products at /api/products the way an OData service would: it applies the
 * `$filter` (`Field eq value`, joined by `and`), `$orderby`, `$skip` and `$top` the data source sends
 * and answers `{ d: { results, Count } }`, Count being the number of records that match the filter.
 * Returns the query of every request, in order.
 */
export async function productsServer(records = numberedProducts(REMOTE_COUNT)) {
    const requests = [];
    await fakeRemote(http.get('/api/products', ({ request }) => {
        const query = new URL(request.url).searchParams;
        requests.push(query);
        let matching = records;
        if (query.has('$filter')) {
            matching = matching.filter(odataFilter(query.get('$filter')));
        }
        if (query.has('$orderby')) {
            const [field, direction] = query.get('$orderby').split(' ');
            const sign = direction === 'desc' ? -1 : 1;
            matching = [...matching].sort((a, b) => sign * (a[field] < b[field] ? -1 : a[field] > b[field] ? 1 : 0));
        }
        const { page, total } = odataPage(request, matching);
        return HttpResponse.json({ d: { results: page, Count: total } });
    }));
    return requests;
}

function odataFilter(filter) {
    const conditions = filter.split(' and ').map((condition) => {
        const match = /^(\w+) eq (.+)$/.exec(condition);
        if (!match) {
            throw new Error(`The fake server does not understand the filter "${condition}".`);
        }
        return { field: match[1], value: match[2].replace(/^'(.*)'$/, '$1') };
    });
    return (record) => conditions.every(({ field, value }) => String(record[field]) === value);
}

/**
 * Turns the mouse wheel over the grid's rows, a notch at a time, until the grid asks for the next
 * chunk (or gives up after 30 notches): the way a user scrolls to the end of the rows. Resolves
 * once that chunk's `rowsRequesting` has fired; for remote data, wait for `rowsRequested` too.
 */
export async function scrollToNextChunk($grid) {
    const scrollContainer = $grid.igGrid('scrollContainer')[0];
    let requested = false;
    const onRequesting = () => {
        requested = true;
    };
    $grid.on('iggridappendrowsondemandrowsrequesting', onRequesting);
    try {
        for (let notch = 0; notch < 30 && !requested; notch++) {
            await userEvent.wheel(scrollContainer, { delta: { y: 100 } });
        }
    } finally {
        $grid.off('iggridappendrowsondemandrowsrequesting', onRequesting);
    }
}

/**
 * Clicks `element` with real input. Vitest finds the element again through a locator it builds from
 * the element's role and text, and for the header checkbox of igGridRowSelectors (an empty cell with
 * an empty span) that locator matches a different element. A test id makes it unambiguous.
 */
export async function clickExactly(element, testId) {
    const $element = window.jQuery(element);
    $element.attr('data-testid', testId);
    try {
        await userEvent.click($element[0]);
    } finally {
        $element.removeAttr('data-testid');
    }
}
