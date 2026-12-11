// $.ig.RESTDataSource responses: a save is complete when every request it sent has been answered with
// a success status (201 Created for a POST; 200 OK, 201 Created or 204 No Content for a PUT; 200 OK
// or 204 No Content for a DELETE). The data source then commits the changes and empties its
// transaction log. A request that fails calls the error callback, and the changes stay in the log
// for the next save.
import { beforeEach, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { JSON_TYPE, newProduct, product, products, requestsSettled, restDataSource, restoreRestDefaults, restService, saved } from './rest.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

beforeEach(restoreRestDefaults);

/** A URL of its own for each verb. */
function urls({ batch = false } = {}) {
    return {
        create: { url: '/api/create/', batch },
        update: { url: '/api/update/', batch },
        remove: { url: '/api/remove/', batch },
    };
}

/** The changes, not committed, that the specs save, with the data the data source has once they are committed. */
const PENDING = {
    'a new record': {
        edit: (ds) => ds.addRow(1001, newProduct()),
        committed: () => [...products(), newProduct()],
    },
    'a changed record': {
        edit: (ds) => ds.updateRow(2, { Name: 'Changed' }),
        committed: () => products().map((record) => (record.ProductID === 2 ? { ...record, Name: 'Changed' } : record)),
    },
    'a removed record': {
        edit: (ds) => ds.deleteRow(4),
        committed: () => products().filter((record) => record.ProductID !== 4),
    },
};

describe('$.ig.RESTDataSource responses', () => {
    it.each([
        ['a new record', 'POST', 201],
        ['a changed record', 'PUT', 200],
        ['a changed record', 'PUT', 201],
        ['a changed record', 'PUT', 204],
        ['a removed record', 'DELETE', 200],
        ['a removed record', 'DELETE', 204],
    ])('commits %s, and empties its transaction logs, when the server answers its %s with %i', async (change, method, status) => {
        await restService({ status: { [method]: status } });
        const dataSource = restDataSource(urls());
        PENDING[change].edit(dataSource);

        const calls = await saved(dataSource);

        expect(calls).toEqual({ successes: 1, errors: 0 });
        expect(dataSource.data()).toEqual(PENDING[change].committed());
        expect(dataSource.pendingTransactions()).toEqual([]);
        expect(dataSource.allTransactions()).toEqual([]);
    });

    // Known bug REST-SAVED-AGAIN, #2416 (tests/README.md): only 201 Created completes a POST, so
    // a create the server answers with another success status stays in the transaction log, and the
    // next saveChanges sends it again.
    it.each([200, 204])('commits a new record, and empties its transaction logs, when the server answers its POST with %i', async (status) => {
        const service = await restService({ status: { POST: status } });
        const dataSource = restDataSource(urls());
        dataSource.addRow(1001, newProduct());

        const calls = await saved(dataSource);

        expect(calls).toEqual({ successes: 1, errors: 0 });
        expect(dataSource.data()).toEqual([...products(), newProduct()]);
        expect(dataSource.allTransactions()).toEqual([]);

        await saved(dataSource);
        expect(service.requests).toHaveLength(1);
    });

    // Each verb's response is answered last once, as each verb has a handler of its own.
    it.each([
        ['a request for each change', 'POST', false],
        ['a request for each change', 'PUT', false],
        ['a request for each change', 'DELETE', false],
        ['a request for each verb', 'POST', true],
        ['a request for each verb', 'PUT', true],
        ['a request for each verb', 'DELETE', true],
    ])('commits the changes only once the last request of the save has been answered, with %s, the %s answered last', async (requests, last, batch) => {
        const service = await restService({ hold: true });
        const dataSource = restDataSource(urls({ batch }));
        Object.values(PENDING).forEach(({ edit }) => edit(dataSource));
        let errors = 0;

        dataSource.saveChanges(null, () => errors++);
        await expect.poll(() => service.held.length).toBe(3);
        ['POST', 'PUT', 'DELETE'].filter((method) => method !== last).forEach((method) => service.release(method));
        await expect.poll(() => $.active).toBe(1);

        expect(dataSource.pendingTransactions()).toHaveLength(3);
        expect(dataSource.allTransactions()).toHaveLength(3);
        expect(dataSource.data()).toEqual(products());

        service.release();
        await requestsSettled();

        expect(errors).toBe(0);
        expect(dataSource.allTransactions()).toEqual([]);
        expect(dataSource.data()).toEqual([
            product(1), { ...product(2), Name: 'Changed' }, product(3), product(316), product(317), newProduct(),
        ]);
    });

    it('calls the error callback, and keeps the change, when the request fails, and saves the change with the next saveChanges', async () => {
        const service = await restService({ status: { PUT: 500 } });
        const dataSource = restDataSource(urls());
        dataSource.setCellValue(1, 'Name', 'Changed', true);

        expect(await saved(dataSource)).toEqual({ successes: 0, errors: 1 });
        expect(dataSource.allTransactions()).toHaveLength(1);

        service.status.PUT = 200;

        expect(await saved(dataSource)).toEqual({ successes: 1, errors: 0 });
        expect(dataSource.allTransactions()).toEqual([]);
        const put = { method: 'PUT', url: '/api/update/1', type: JSON_TYPE, body: { ...product(1), Name: 'Changed' } };
        expect(service.requests).toEqual([put, put]);
    });

    // Known bug REST-SAVED-AGAIN, #2416 (tests/README.md): the data source commits the changes of
    // a save only when every request has succeeded, so when one fails, the changes the server accepted
    // stay in the transaction log and the next saveChanges sends them again.
    it('sends with the next saveChanges only the change that failed, and not those the server accepted', async () => {
        const service = await restService({ status: { PUT: 500 } });
        const dataSource = restDataSource(urls());
        dataSource.addRow(1001, newProduct(), true);
        dataSource.updateRow(2, { Name: 'Changed' }, true);
        expect(await saved(dataSource)).toMatchObject({ errors: 1 });

        service.status.PUT = 200;
        service.requests.length = 0;
        await saved(dataSource);

        expect(service.requests).toEqual([{ method: 'PUT', url: '/api/update/2', type: JSON_TYPE, body: { Name: 'Changed' } }]);
    });

    // Known bug REST-CELL-RECORD, #2415 (tests/README.md): saveChanges writes the changed cells
    // into the record itself to build the PUT, so a pending change is in the record before the server
    // has accepted it, and rollback, which only drops the transaction, leaves it there.
    it('leaves a record as it was when its pending cell change is rolled back after the save failed', async () => {
        await restService({ status: { PUT: 500 } });
        const dataSource = restDataSource(urls());
        dataSource.setCellValue(3, 'Name', 'Changed');
        expect(await saved(dataSource)).toMatchObject({ errors: 1 });

        dataSource.rollback();

        expect(dataSource.pendingTransactions()).toEqual([]);
        expect(dataSource.findRecordByKey(3)).toEqual(product(3));
    });
});
