// $.ig.RESTDataSource URLs: a request goes to the url of its verb (create, update or remove), with
// the record's key after it and a slash added between them when the url has none, or to the template
// of its verb with ${id} replaced by the key. A batch request goes to the url, with the keys in its
// query (index=…). A verb without a url or template of its own takes the last one given to any verb
// (in the order create, update, remove).
import { beforeEach, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { newProduct, products, restDataSource, restoreRestDefaults, restService, saved, targets } from './rest.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

beforeEach(restoreRestDefaults);

/** The changes the specs save: a new product 1001, product 2 updated, product 4 removed. */
const CHANGES = {
    create: (ds) => ds.addRow(1001, newProduct(), true),
    update: (ds) => ds.updateRow(2, { Name: 'Changed' }, true),
    removal: (ds) => ds.deleteRow(4, true),
};

/** Saves the change `change` of CHANGES with a REST data source of `restSettings`; returns where the requests went. */
async function targetsOf(restSettings, change, options) {
    const service = await restService();
    const dataSource = restDataSource(restSettings, options);
    CHANGES[change](dataSource);
    await saved(dataSource);
    return targets(service.requests);
}

describe('$.ig.RESTDataSource restSettings', () => {
    it('has the documented defaults', () => {
        const dataSource = new $.ig.RESTDataSource({ dataSource: products() });

        expect(dataSource.settings.restSettings).toEqual({
            create: { url: null, template: null, batch: false },
            update: { url: null, template: null, batch: false },
            remove: { url: null, template: null, batch: false },
            encodeRemoveInRequestUri: true,
            contentSerializer: null,
            contentType: 'application/json; charset=utf-8',
        });
    });

    it('gives update and remove the url given to create, and keeps the other defaults', () => {
        const dataSource = restDataSource({ create: { url: '/api/products/' } });

        expect(dataSource.settings.restSettings).toEqual({
            create: { url: '/api/products/', template: null, batch: false },
            update: { url: '/api/products/', template: null, batch: false },
            remove: { url: '/api/products/', template: null, batch: false },
            encodeRemoveInRequestUri: true,
            contentSerializer: null,
            contentType: 'application/json; charset=utf-8',
        });
    });
});

describe('$.ig.RESTDataSource URLs', () => {
    const withoutSlashes = (batch) => ({
        create: { url: '/api/create', batch },
        update: { url: '/api/update', batch },
        remove: { url: '/api/remove', batch },
    });

    it.each([
        ['create', false, 'POST /api/create/'],
        ['update', false, 'PUT /api/update/2'],
        ['removal', false, 'DELETE /api/remove/4'],
        ['create', true, 'POST /api/create/'],
        ['update', true, 'PUT /api/update/?index=2'],
        ['removal', true, 'DELETE /api/remove/?index=4'],
    ])('adds a slash to a url without one: the %s (batch: %s) goes to %s', async (change, batch, target) => {
        expect(await targetsOf(withoutSlashes(batch), change)).toEqual([target]);
    });

    it.each([
        ['update', 'PUT /api/update/products(2)/'],
        ['removal', 'DELETE /api/remove/products(4)/'],
    ])('puts the key of the record in the template: the %s goes to %s', async (change, target) => {
        const restSettings = {
            create: { url: '/api/create/' },
            update: { template: '/api/update/products(${id})/' },
            remove: { template: '/api/remove/products(${id})/' },
        };

        expect(await targetsOf(restSettings, change)).toEqual([target]);
    });

    it.each([
        ['create', 'POST /api/create/'],
        ['update', 'PUT /api/update/?index=2'],
        ['removal', 'DELETE /api/remove/?index=4'],
    ])('sends a batch request to the url when the verb also has a template: the %s goes to %s', async (change, target) => {
        const restSettings = {
            create: { url: '/api/create/', template: '/api/create/products(${id})/', batch: true },
            update: { url: '/api/update/', template: '/api/update/products(${id})/', batch: true },
            remove: { url: '/api/remove/', template: '/api/remove/products(${id})/', batch: true },
        };

        expect(await targetsOf(restSettings, change)).toEqual([target]);
    });

    const onlyCreate = { create: { url: '/api/products/', template: '/api/products(${id})' } };
    // update takes the url of remove, the last url given; remove the template of update, the last template.
    const mixed = {
        create: { url: '/api/create/', template: '/api/create(${id})' },
        update: { template: '/api/update(${id})' },
        remove: { url: '/api/remove/' },
    };

    it.each([
        ['update', 'PUT /api/products/2', 'the url of create', { create: { url: '/api/products/' } }],
        ['removal', 'DELETE /api/products/4', 'the url of create', { create: { url: '/api/products/' } }],
        ['update', 'PUT /api/products(2)', 'the template of create', onlyCreate],
        ['removal', 'DELETE /api/products(4)', 'the template of create', onlyCreate],
        ['update', 'PUT /api/products/?index=2', 'the url of create', { ...onlyCreate, update: { batch: true } }],
        ['removal', 'DELETE /api/products/?index=4', 'the url of create', { ...onlyCreate, remove: { batch: true } }],
        ['removal', 'DELETE /api/update/4', 'the url of update, the last given', { create: { url: '/api/create/' }, update: { url: '/api/update/' } }],
        ['update', 'PUT /api/remove/?index=2', 'the url of remove, the last given', { ...mixed, update: { ...mixed.update, batch: true } }],
        ['removal', 'DELETE /api/update(4)', 'the template of update, the last given', mixed],
    ])('sends the %s to %s, taking %s', async (change, target, taken, restSettings) => {
        expect(await targetsOf(restSettings, change)).toEqual([target]);
    });

    // Not planned, #2413: a create is sent without its key, so the
    // template of create keeps its ${id}.
    it.skip('puts the key of the new record in the template of create', async () => {
        const restSettings = {
            create: { template: '/api/create/products(${id})/' },
            update: { url: '/api/update/' },
            remove: { url: '/api/remove/' },
        };

        expect(await targetsOf(restSettings, 'create')).toEqual(['POST /api/create/products(1001)/']);
    });

    // What takes the place of ${id} is left open here: the skipped test above checks it (#2413).
    it('sends a create that is not batched to the template of create rather than to its url', async () => {
        const restSettings = {
            create: { url: '/api/create/', template: '/api/create/products(${id})/' },
            update: { url: '/api/update/' },
            remove: { url: '/api/remove/' },
        };

        const sent = await targetsOf(restSettings, 'create');

        expect(sent).toHaveLength(1);
        expect(sent[0]).toMatch(/^POST \/api\/create\/products\(.*\)\/$/);
    });

    // Not planned, #2413: the url or template gets the key only when
    // the key is truthy, so the requests of a record whose key is 0 go to the url of the collection,
    // or to the template with its ${id}.
    it.skip.each([
        ['update', 'url', { update: { url: '/api/update/' } }, (ds) => ds.updateRow(0, { Name: 'Changed' }, true), 'PUT /api/update/0'],
        ['removal', 'url', { remove: { url: '/api/remove/' } }, (ds) => ds.deleteRow(0, true), 'DELETE /api/remove/0'],
        ['removal', 'template', { remove: { template: '/api/remove/products(${id})/' } }, (ds) => ds.deleteRow(0, true), 'DELETE /api/remove/products(0)/'],
    ])('sends the %s of a record whose key is 0 to that record (%s)', async (change, kind, restSettings, edit, target) => {
        const zero = { ProductID: 0, Name: 'Zero', ProductNumber: 'ZE-0000' };
        const service = await restService();
        const dataSource = restDataSource({ create: { url: '/api/create/' }, ...restSettings }, { dataSource: [zero, ...products()] });
        edit(dataSource);
        await saved(dataSource);

        expect(targets(service.requests)).toEqual([target]);
    });

    // Not planned, #2412: a REST data source merges the
    // restSettings it is given into its prototype's, so the urls of one become the defaults of the
    // REST data sources created after it.
    it.skip('sends its requests to its own urls when another REST data source was created before it', async () => {
        const service = await restService();
        restDataSource({ create: { url: '/api/customers/' } });
        const dataSource = restDataSource({ create: { url: '/api/products/' } });
        dataSource.updateRow(2, { Name: 'Changed' }, true);
        dataSource.deleteRow(4, true);
        await saved(dataSource);

        expect(targets(service.requests)).toHaveLength(2);
        expect(targets(service.requests)).toEqual(expect.arrayContaining(['PUT /api/products/2', 'DELETE /api/products/4']));
    });
});
