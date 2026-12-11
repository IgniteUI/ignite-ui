// $.ig.RemoteDataSource when the remote data does not come: a request the server fails, and a
// response that is not the JSON the data source asked for. Either way the data source reports the
// failure through its callback and keeps no records.
import { describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { collectUncaughtErrors, remoteService } from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A JSON data source of /api/products, bound with `callback`; the callback's calls are its mock's. */
function bindProducts(callback) {
    const dataSource = new $.ig.RemoteDataSource({ responseDataType: 'json', dataSource: '/api/products', callback });
    dataSource.dataBind();
    return dataSource;
}

describe('$.ig.RemoteDataSource failing to get its data', () => {
    // The data source then calls back a second time, with success; that is listed in the pull
    // request, not checked here.
    it.each([
        { status: 500, statusText: 'Internal Server Error' },
        { status: 404, statusText: 'Not Found' },
    ])('calls back with the status of a request the server fails with $status', async ({ status, statusText }) => {
        const errors = collectUncaughtErrors();
        const requests = await remoteService('/api/products', () => new HttpResponse('The request failed', { status, statusText }));
        const callback = vi.fn();

        const dataSource = bindProducts(callback);
        await expect.poll(() => callback.mock.calls.length).toBeGreaterThan(0);

        expect(requests).toHaveLength(1);
        expect(errors.map(String)).toEqual([]);
        const [success, message, request, calledFor] = callback.mock.calls[0];
        expect(success).toBe(false);
        expect(message).toBe(`${$.ig.util.getLocaleValue('DataSourceLocale', 'errorRemoteRequest')} ( ${status} ${statusText} ) `);
        expect(request.status).toBe(status);
        expect(calledFor).toBe(dataSource);
        expect(dataSource.dataView()).toEqual([]);
    });

    // Known bug REMOTE-INVALID-JSON, #2469 (tests/README.md): the data source parses the text of
    // the response itself, before jQuery does, and the SyntaxError of JSON.parse escapes jQuery's
    // handler of the response: the callback is never called. The errors are collected here, so
    // that only this test fails, not the file.
    it.each([
        { what: 'JSON that is cut short', body: '{ "d": [{ "ID": 1 }, { "ID":', contentType: 'application/json' },
        { what: 'an HTML page', body: '<!DOCTYPE html><html><body><h1>Sign in</h1></body></html>', contentType: 'text/html' },
    ])('calls back with an error, and throws nothing, when a response with responseDataType "json" is $what', async ({ body, contentType }) => {
        const errors = collectUncaughtErrors();
        const requests = await remoteService('/api/products', () => new HttpResponse(body, { headers: { 'Content-Type': contentType } }));
        const callback = vi.fn();

        const dataSource = bindProducts(callback);
        await expect.poll(() => callback.mock.calls.length + errors.length).toBeGreaterThan(0);

        expect(requests).toHaveLength(1);
        expect(errors.map(String)).toEqual([]);
        expect(callback.mock.calls[0].slice(0, 2)).toEqual([false, expect.any(String)]);
        expect(dataSource.dataView()).toEqual([]);
    });
});
