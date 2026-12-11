// $.ig.MashupDataSource with a remote source: it waits for the response before it merges the
// sources and calls its callback, and reports a failed request through its callback.
import { describe, expect, it, vi } from 'vitest';
import { fakeRemote, http, HttpResponse, loadIgnite } from '#harness';
import { odataProducts } from '../data.js';
import { collectUncaughtErrors, mashupBound, orders } from './mashup.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/**
 * An OData service at /api/odata/Products that answers with `products` (the nine products of
 * ../data.js, ID 0 to 8, by default) in the shape `{ status, data: { d: [...] } }`, once `answer`
 * (a promise) settles. Returns the requests.
 */
async function productsService({ products = odataProducts(), answer } = {}) {
    const requests = [];
    await fakeRemote(http.get('/api/odata/Products', async ({ request }) => {
        requests.push(request);
        await answer;
        return HttpResponse.json({ status: 'success', data: { d: products } });
    }));
    return requests;
}

/** The products from productsService(), read through a schema that keeps their price, name and ID. */
const remoteProducts = (options) => ({
    dataSource: '/api/odata/Products?$format=json',
    responseDataType: 'json',
    schema: { fields: [{ name: 'Price' }, { name: 'Name' }, { name: 'ID' }], searchField: 'data.d' },
    ...options,
});

describe('$.ig.MashupDataSource with a remote source', () => {
    it('merges the sources once the remote one has answered, and then calls back', async () => {
        let respond;
        const requests = await productsService({ answer: new Promise((resolve) => (respond = resolve)) });
        const callback = vi.fn();
        const mashup = new $.ig.MashupDataSource({ dataSource: [{ dataSource: orders() }, remoteProducts()], callback });

        mashup.dataBind();
        await expect.poll(() => requests.length).toBe(1);

        expect(callback).not.toHaveBeenCalled();
        expect(mashup.dataView()).toEqual([]);

        respond();
        await expect.poll(() => callback.mock.calls.length).toBe(1);

        expect(callback).toHaveBeenCalledWith(true, '', mashup);
        const view = mashup.dataView();
        expect(view).toHaveLength(9);
        expect(view[0]).toEqual({ ProductID: 0, OrderedBy: 'Angel', NutritionRank: '1', ID: 0, Name: 'Bread', Price: '2.5' });
        expect(view[8]).toEqual({ ID: 8, Name: 'LCD HDTV', Price: '1088.8' });
    });

    // The service answers with the products in reverse order, so that merging by position would
    // give other records.
    it('merges by primary key and leaves out the records that are not in every source with ignorePartialRecords', async () => {
        await productsService({ products: odataProducts().reverse() });

        const mashup = await mashupBound({
            ignorePartialRecords: true,
            dataSource: [{ dataSource: orders(), primaryKey: 'ProductID' }, remoteProducts({ primaryKey: 'ID' })],
        });

        expect(mashup.dataView()).toEqual([
            { ProductID: 0, OrderedBy: 'Angel', NutritionRank: '1', ID: 0, Name: 'Bread', Price: '2.5' },
            { ProductID: 1, OrderedBy: 'John', NutritionRank: '10', ID: 1, Name: 'Milk', Price: '3.5' },
            { ProductID: 2, OrderedBy: 'Jason', NutritionRank: '5', ID: 2, Name: 'Vint Soda', Price: '20.9' },
        ]);
    });

    // Known bug MASHUP-REMOTE-ERROR, #2386 (tests/README.md): when the request of a source fails,
    // the source calls the mashup's handler without the mashup as `this`, which throws a TypeError
    // in jQuery's handler of the response, and the mashup's callback is never called. The errors
    // are collected here, so that only this test fails, not the file.
    it('calls back with the error, and throws nothing, when the request of a remote source fails', async () => {
        const errors = collectUncaughtErrors();
        const requests = [];
        await fakeRemote(http.get('/api/odata/Products', ({ request }) => {
            requests.push(request);
            return new HttpResponse('Not found', { status: 404, statusText: 'Not Found' });
        }));
        const callback = vi.fn();
        const mashup = new $.ig.MashupDataSource({ dataSource: [{ dataSource: orders() }, remoteProducts()], callback });

        mashup.dataBind();
        await expect.poll(() => callback.mock.calls.length + errors.length).toBeGreaterThan(0);

        expect(requests).toHaveLength(1);
        expect(errors.map(String)).toEqual([]);
        expect(callback).toHaveBeenCalledOnce();
        expect(callback.mock.calls[0].slice(0, 2)).toEqual([false, expect.stringContaining('404')]);
    });
});
