// igCombo: binding to remote data, a URL as dataSource answered with JSONP or JSON. Local data is in
// binding-local.spec.js.
import { describe, expect, it } from 'vitest';
import { fakeRemote, loadIgnite } from '#harness';
import { comboParts, createCombo } from './combo.js';
import { orders } from './data.js';
import { ORDERS_URL, ordersService } from './remote.js';
import { boundRecords, schemaFields } from './binding.js';

await loadIgnite({ modules: ['igCombo'] });

// The ways to give the combo a URL. Without dataSourceType the combo binds a URL with "callback=?" through
// its JSONP data source, and any other URL as JSON. With dataSourceType it binds the URL as it is, and
// asks for JSONP only with responseDataType "jsonp".
describe.each([
    { label: 'a JSONP URL', url: `${ORDERS_URL}?callback=?`, callback: expect.stringMatching(/^jQuery\d+_\d+$/) },
    { label: 'a JSON URL', url: ORDERS_URL, callback: null },
    { label: 'a JSON URL with dataSourceType "json"', url: ORDERS_URL, dataSourceType: 'json', callback: null },
])('igCombo bound to $label', ({ url, dataSourceType, callback }) => {
    /** The combo on the URL, rendered once the response has arrived, and the requests it sent. */
    async function remoteCombo() {
        const requests = [];
        await fakeRemote(ordersService({ requests }));
        const options = { dataSource: url, responseDataKey: 'd.results', textKey: 'ProductName' };
        if (dataSourceType) {
            options.dataSourceType = dataSourceType;
        }
        const $combo = await createCombo(options);
        return { $combo, requests };
    }

    it('requests the data once', async () => {
        const { requests } = await remoteCombo();

        expect(requests).toHaveLength(1);
        expect(requests[0].pathname).toBe(ORDERS_URL);
        // jQuery puts the name of its JSONP callback in place of the "?".
        expect(requests[0].searchParams.get('callback')).toEqual(callback);
    });

    it('binds to every record of the response, with a schema of the first record\'s fields and types', async () => {
        const { $combo } = await remoteCombo();

        expect(boundRecords($combo)).toEqual(orders());
        expect(schemaFields($combo)).toEqual(Object.entries(orders(1)[0]).map(([name, value]) => ({ name, type: typeof value })));
    });

    it('renders an item for every record, with its text', async () => {
        const { $combo } = await remoteCombo();

        expect(comboParts($combo).itemTexts()).toEqual(orders().map((record) => record.ProductName));
    });
});
