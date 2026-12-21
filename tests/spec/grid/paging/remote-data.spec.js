// igGridPaging with data from a server: remote paging, where the server returns one page at a time,
// and local paging of data that was loaded remotely. The server is faked with MSW (harness/remote.js);
// the grid talks to it through igDataSource's JSONP requests, as it would to a real one.
import { describe, expect, it } from 'vitest';
import {
    click, columnTexts, createGrid, dataRows, fakeRemote, http, jsonp, loadIgnite, odataPage, recordEvents, waitForEvent,
} from '#harness';
import { numberedProducts, productColumns } from '../../../data/northwind.js';
import { pager } from './pager.js';

const $ = await loadIgnite({ modules: ['igGridPaging'] });

const PRODUCTS = numberedProducts(77);

/**
 * Serves the 77 products at /api/products as JSONP, shaped `{ d: { results: { Results, Count } } }`,
 * honouring the OData paging parameters when the grid sends them. Returns the requests' URLs.
 */
async function productsEndpoint() {
    const requests = [];
    await fakeRemote(http.get('/api/products', ({ request }) => {
        requests.push(new URL(request.url));
        const { page, total } = odataPage(request, PRODUCTS);
        return jsonp(request, { d: { results: { Results: page, Count: total } } });
    }));
    return requests;
}

function jsonpSource() {
    return new $.ig.JSONPDataSource({ dataSource: '/api/products?callback=?', responseDataKey: 'd.results.Results' });
}

function remoteGrid(paging = {}) {
    return createGrid({
        autoGenerateColumns: false,
        columns: productColumns(),
        dataSource: jsonpSource(),
        responseTotalRecCountKey: 'd.results.Count',
        height: '400px',
        features: [{ name: 'Paging', pageSize: 20, ...paging }],
    });
}

describe('igGridPaging with remote data', () => {
    describe('remote paging', () => {
        it('requests only the first page and labels it with the total the server reports', async () => {
            const requests = await productsEndpoint();

            const $grid = await remoteGrid();
            const p = pager($grid);

            expect(requests).toHaveLength(1);
            expect(requests[0].searchParams.get('$skip')).toBe('0');
            expect(requests[0].searchParams.get('$top')).toBe('20');
            expect(dataRows($grid)).toHaveLength(20);
            expect(columnTexts($grid).slice(0, 1)).toEqual(['1']);
            expect(columnTexts($grid).slice(-1)).toEqual(['20']);
            expect(p.pages()).toHaveLength(4);
            expect(p.label().text()).toBe('1 - 20 of 77 records');
        });

        it('requests the page the user goes to', async () => {
            const requests = await productsEndpoint();
            const $grid = await remoteGrid();

            await click(pager($grid).button('last'));

            await expect.poll(() => columnTexts($grid)[0]).toBe('61');
            expect(requests).toHaveLength(2);
            expect(requests[1].searchParams.get('$skip')).toBe('60');
            expect(pager($grid).label().text()).toBe('61 - 77 of 77 records');
        });

        // IgniteUI/igniteui-jquery#71: the grid reuses the data source instance it was given, so destroy() has to switch its
        // paging off before rebinding.
        it('requests every record once when paging is destroyed', async () => {
            const requests = await productsEndpoint();
            const $grid = await remoteGrid();

            $grid.igGridPaging('destroy');

            await expect.poll(() => dataRows($grid).length).toBe(77);
            expect(requests).toHaveLength(2);
            expect(requests[1].searchParams.has('$skip')).toBe(false);
            expect(requests[1].searchParams.has('$top')).toBe(false);
        });
    });

    describe('local paging of remotely loaded data', () => {
        it('loads the data once and pages it in the browser', async () => {
            const requests = await productsEndpoint();
            const $grid = await remoteGrid({
                type: 'local',
                visiblePageCount: 3,
                locale: { pagerRecordsLabelTemplate: 'Showing ${startRecord} - ${endRecord} - ${recordCount} records' },
            });
            const p = pager($grid);
            const fired = recordEvents($grid, ['iggridpagingpageindexchanging', 'iggridpagingpageindexchanged']);
            expect(p.pages()).toHaveLength(3);

            await click(p.page(2).find('a'));

            expect(fired.map(({ type }) => type)).toEqual(['iggridpagingpageindexchanging', 'iggridpagingpageindexchanged']);
            expect(p.label().text()).toBe('Showing 21 - 40 - 77 records');
            expect(requests).toHaveLength(1);
            expect(requests[0].searchParams.has('$skip')).toBe(false);
        });

        // Work item 185831: with persist: false, binding again returns to the page index and page size
        // the grid was created with, discarding changes made since.
        it('returns to the initial page and page size on rebind when persist is false', async () => {
            await productsEndpoint();
            const $grid = await remoteGrid({ type: 'local', currentPageIndex: 1, persist: false });
            $grid.igGridPaging('pageSize', 25);
            expect($grid.igGridPaging('pageIndex')).toBe(0);

            const rebound = waitForEvent($grid, 'iggriddatarendered');
            $grid.igGrid('dataBind');
            await rebound;

            expect($grid.igGridPaging('pageIndex')).toBe(1);
            expect($grid.igGridPaging('pageSize')).toBe(20);
            expect(dataRows($grid)).toHaveLength(20);
            expect(pager($grid).currentPage().text().trim()).toBe('2');
        });
    });
});
