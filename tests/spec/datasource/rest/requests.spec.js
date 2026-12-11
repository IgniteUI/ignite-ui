// $.ig.RESTDataSource requests: saveChanges sends each change since the last save with a request of
// its own, a new record (addRow) as a POST of the record, a changed one (updateRow) as a PUT of the
// fields given and a changed cell (setCellValue) as a PUT of the whole record, a removed one
// (deleteRow) as a DELETE without a body; with `batch`, each verb sends one request for all its
// records. Bodies are JSON unless a contentSerializer is given.
import { beforeEach, describe, expect, it, onTestFinished } from 'vitest';
import { loadIgnite } from '#harness';
import { JSON_TYPE, newProduct, product, requestsSettled, restDataSource, restoreRestDefaults, restService, saved } from './rest.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

beforeEach(restoreRestDefaults);

/** A URL of its own for each verb. */
function urls({ batch = false } = {}) {
    return {
        create: { url: '/api/create/', batch },
        update: { url: '/api/update/', batch },
        remove: { url: '/api/remove/', batch },
    };
}

/** What `action` throws, or undefined. */
function thrownBy(action) {
    try {
        action();
    } catch (error) {
        return error;
    }
    return undefined;
}

/** Binds a REST data source with `restSettings`, makes the changes `edit` makes, and saves them. */
async function savedChanges(restSettings, edit) {
    const service = await restService();
    const dataSource = restDataSource(restSettings);
    edit(dataSource);
    const calls = await saved(dataSource);
    return { requests: service.requests, calls, dataSource };
}

/** A change of each kind, committed at once or not, and the request that saves it. */
const ONE_CHANGE = [
    ['addRow', (ds, commit) => ds.addRow(1001, newProduct(), commit), { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: newProduct() }],
    ['updateRow', (ds, commit) => ds.updateRow(2, { Name: 'Changed' }, commit), { method: 'PUT', url: '/api/update/2', type: JSON_TYPE, body: { Name: 'Changed' } }],
    ['setCellValue', (ds, commit) => ds.setCellValue(3, 'Name', 'Changed', commit), { method: 'PUT', url: '/api/update/3', type: JSON_TYPE, body: { ...product(3), Name: 'Changed' } }],
    ['deleteRow', (ds, commit) => ds.deleteRow(4, commit), { method: 'DELETE', url: '/api/remove/4', type: 'text/plain', body: '' }],
];

describe('$.ig.RESTDataSource requests, one per change', () => {
    // igGrid leaves its changes pending until they are saved (autoCommit is false by default).
    it.each([
        ...ONE_CHANGE.map(([name, edit, request]) => [name, 'committed', (ds) => edit(ds, true), request]),
        ...ONE_CHANGE.map(([name, edit, request]) => [name, 'pending', (ds) => edit(ds, false), request]),
    ])('sends a change made with %s (%s) with its verb, to its URL, with its body', async (name, state, edit, request) => {
        const { requests } = await savedChanges(urls(), edit);

        expect(requests).toEqual([request]);
    });

    it.each([
        ['new records', (ds) => {
            ds.addRow(1001, newProduct(1001), true);
            ds.addRow(1002, newProduct(1002), true);
        }, [
            { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: newProduct(1001) },
            { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: newProduct(1002) },
        ]],
        ['updated records', (ds) => {
            ds.updateRow(4, { Name: 'Changed' }, true);
            ds.updateRow(316, { ProductNumber: 'BL-0001' }, true);
        }, [
            { method: 'PUT', url: '/api/update/4', type: JSON_TYPE, body: { Name: 'Changed' } },
            { method: 'PUT', url: '/api/update/316', type: JSON_TYPE, body: { ProductNumber: 'BL-0001' } },
        ]],
        ['records with changed cells', (ds) => {
            ds.setCellValue(316, 'Name', 'Changed', true);
            ds.setCellValue(316, 'ProductNumber', 'BL-0001', true);
            ds.setCellValue(317, 'Name', 'Changed', true);
        }, [
            { method: 'PUT', url: '/api/update/316', type: JSON_TYPE, body: { ProductID: 316, Name: 'Changed', ProductNumber: 'BL-0001' } },
            { method: 'PUT', url: '/api/update/317', type: JSON_TYPE, body: { ...product(317), Name: 'Changed' } },
        ]],
        ['removed records', (ds) => {
            ds.deleteRow(4, true);
            ds.deleteRow(316, true);
        }, [
            { method: 'DELETE', url: '/api/remove/4', type: 'text/plain', body: '' },
            { method: 'DELETE', url: '/api/remove/316', type: 'text/plain', body: '' },
        ]],
    ])('sends each of several %s with a request of its own', async (kind, edit, expected) => {
        const { requests } = await savedChanges(urls(), edit);

        expect(requests).toHaveLength(expected.length);
        expect(requests).toEqual(expect.arrayContaining(expected));
    });

    it('sends each change of a save with the verb of its kind, and completes the save once all are answered', async () => {
        const { requests, calls, dataSource } = await savedChanges(urls(), (ds) => {
            ds.addRow(1001, newProduct(), true);
            ds.updateRow(2, { Name: 'Changed' }, true);
            ds.deleteRow(4, true);
        });

        expect(requests).toHaveLength(3);
        expect(requests).toEqual(expect.arrayContaining([
            { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: newProduct() },
            { method: 'PUT', url: '/api/update/2', type: JSON_TYPE, body: { Name: 'Changed' } },
            { method: 'DELETE', url: '/api/remove/4', type: 'text/plain', body: '' },
        ]));
        expect(calls.errors).toBe(0);
        expect(dataSource.allTransactions()).toEqual([]);
    });

    // Known bug REST-INSERTROW, #2414 (tests/README.md): saveChanges has no verb for the
    // "insertrow" transactions of insertRow, and throws a TypeError instead of sending anything.
    it('sends a record added with insertRow as a POST of the record', async () => {
        const service = await restService();
        const dataSource = restDataSource(urls());
        dataSource.insertRow(1001, newProduct(), 0, true);

        const thrown = thrownBy(() => dataSource.saveChanges());
        await requestsSettled();

        expect(thrown).toBeUndefined();

        expect(service.requests).toEqual([{ method: 'POST', url: '/api/create/', type: JSON_TYPE, body: newProduct() }]);
    });

    // Known bug REST-CELL-RECORD, #2415 (tests/README.md): saveChanges builds the PUT of changed
    // cells from the record in the data, which is no longer there once the deletion is committed
    // (a TypeError), and sends that PUT after the DELETE while the deletion is pending.
    it.each([
        ['committed', true],
        ['pending', false],
    ])('sends only the DELETE of a record whose cell was changed before it was deleted (changes %s)', async (state, autoCommit) => {
        const service = await restService();
        const dataSource = restDataSource(urls());
        dataSource.setCellValue(4, 'Name', 'Changed', autoCommit);
        dataSource.deleteRow(4, autoCommit);

        const thrown = thrownBy(() => dataSource.saveChanges());
        await requestsSettled();

        expect(thrown).toBeUndefined();

        expect(service.requests).toEqual([{ method: 'DELETE', url: '/api/remove/4', type: 'text/plain', body: '' }]);
    });
});

describe('$.ig.RESTDataSource requests, batch', () => {
    it('sends every new record in one POST to the create URL', async () => {
        const { requests } = await savedChanges(urls({ batch: true }), (ds) => {
            ds.addRow(1001, newProduct(1001), true);
            ds.addRow(1002, newProduct(1002), true);
        });

        expect(requests).toEqual([{ method: 'POST', url: '/api/create/', type: JSON_TYPE, body: [newProduct(1001), newProduct(1002)] }]);
    });

    it('sends every updated record in one PUT, with their keys in the query', async () => {
        const { requests } = await savedChanges(urls({ batch: true }), (ds) => {
            ds.updateRow(4, { Name: 'Changed' }, true);
            ds.updateRow(316, { ProductNumber: 'BL-0001' }, true);
        });

        expect(requests).toEqual([{
            method: 'PUT', url: '/api/update/?index=4&index=316', type: JSON_TYPE, body: [{ Name: 'Changed' }, { ProductNumber: 'BL-0001' }],
        }]);
    });

    it('sends the changed cells of each record as the whole record, in one PUT with their keys in the query', async () => {
        const { requests } = await savedChanges(urls({ batch: true }), (ds) => {
            ds.setCellValue(316, 'Name', 'Changed', true);
            ds.setCellValue(316, 'ProductNumber', 'BL-0001', true);
            ds.setCellValue(317, 'Name', 'Changed', true);
        });

        expect(requests).toEqual([{
            method: 'PUT',
            url: '/api/update/?index=316&index=317',
            type: JSON_TYPE,
            body: [{ ProductID: 316, Name: 'Changed', ProductNumber: 'BL-0001' }, { ...product(317), Name: 'Changed' }],
        }]);
    });

    it('sends the keys of every removed record in the query of one DELETE without a body', async () => {
        const { requests } = await savedChanges(urls({ batch: true }), (ds) => {
            ds.deleteRow(4, true);
            ds.deleteRow(316, true);
        });

        expect(requests).toEqual([{ method: 'DELETE', url: '/api/remove/?index=4&index=316', type: 'text/plain', body: '' }]);
    });

    it('sends the keys of every removed record as a JSON array in the body of one DELETE with encodeRemoveInRequestUri false', async () => {
        const { requests } = await savedChanges({ ...urls({ batch: true }), encodeRemoveInRequestUri: false }, (ds) => {
            ds.deleteRow(4, true);
            ds.deleteRow(316, true);
        });

        expect(requests).toEqual([{ method: 'DELETE', url: '/api/remove/', type: JSON_TYPE, body: [4, 316] }]);
    });

    it('sends one request for each verb of a save, and completes the save once all are answered', async () => {
        const { requests, calls, dataSource } = await savedChanges(urls({ batch: true }), (ds) => {
            ds.addRow(1001, newProduct(), true);
            ds.updateRow(2, { Name: 'Changed' }, true);
            ds.deleteRow(4, true);
        });

        expect(requests).toHaveLength(3);
        expect(requests).toEqual(expect.arrayContaining([
            { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: [newProduct()] },
            { method: 'PUT', url: '/api/update/?index=2', type: JSON_TYPE, body: [{ Name: 'Changed' }] },
            { method: 'DELETE', url: '/api/remove/?index=4', type: 'text/plain', body: '' },
        ]));
        expect(calls.errors).toBe(0);
        expect(dataSource.allTransactions()).toEqual([]);
    });
});

describe('$.ig.RESTDataSource request content', () => {
    it('sends the contentType it is given, with a body and without one', async () => {
        const { requests } = await savedChanges({ ...urls(), contentType: 'application/vnd.products+json' }, (ds) => {
            ds.updateRow(2, { Name: 'Changed' }, true);
            ds.deleteRow(4, true);
        });

        expect(requests).toHaveLength(2);
        expect(requests).toEqual(expect.arrayContaining([
            { method: 'PUT', url: '/api/update/2', type: 'application/vnd.products+json', body: { Name: 'Changed' } },
            { method: 'DELETE', url: '/api/remove/4', type: 'application/vnd.products+json', body: '' },
        ]));
    });

    // The MVC wrappers give the serializer as the name of a global function.
    it.each([
        ['a function', (serializer) => serializer],
        ['the name of a global function', (serializer) => {
            window.restSpecSerializer = serializer;
            onTestFinished(() => delete window.restSpecSerializer);
            return 'restSpecSerializer';
        }],
    ])('serializes the bodies with the contentSerializer it is given as %s', async (form, contentSerializer) => {
        const serialized = [];
        const serializer = (data) => {
            serialized.push(data);
            return `body ${serialized.length}`;
        };
        const { requests } = await savedChanges({ ...urls(), contentSerializer: contentSerializer(serializer) }, (ds) => {
            ds.addRow(1001, newProduct(), true);
            ds.deleteRow(4, true);
        });

        expect(serialized).toEqual([newProduct()]);
        expect(requests).toHaveLength(2);
        expect(requests).toEqual(expect.arrayContaining([
            { method: 'POST', url: '/api/create/', type: JSON_TYPE, body: 'body 1' },
            { method: 'DELETE', url: '/api/remove/4', type: 'text/plain', body: '' },
        ]));
    });

    it('gives the contentSerializer every record of a batch request at once', async () => {
        const serialized = [];
        const contentSerializer = (data) => {
            serialized.push(data);
            return 'the records';
        };
        const { requests } = await savedChanges({ ...urls({ batch: true }), contentSerializer }, (ds) => {
            ds.addRow(1001, newProduct(1001), true);
            ds.addRow(1002, newProduct(1002), true);
        });

        expect(serialized).toEqual([[newProduct(1001), newProduct(1002)]]);
        expect(requests).toEqual([{ method: 'POST', url: '/api/create/', type: JSON_TYPE, body: 'the records' }]);
    });
});
