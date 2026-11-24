// igOlapXmlaDataSource ($.ig.OlapXmlaDataSource) against a fake XMLA server that needs an
// Authorization header (xmla.js): what `requestOptions` (`withCredentials`, `beforeSend`) make its
// requests carry, and how it initializes when the server refuses them or lets them in.
//
// A request without the header is refused with a SOAP fault, as Analysis Services refuses a user
// without access. A server behind HTTP authentication would answer 401 instead; on an HTTP error
// the data source (25.1.86) throws an uncaught exception and never settles, a defect of the
// xplatform package (Infragistics-Developer-Tools/dev-tools#4241), so that answer is not used here.
import { describe, expect, it, vi } from 'vitest';
import { initialized, loadXmlaDataSource } from '../olap.js';
import { CATALOG, CUBE, soapFault, xmlaServer, xmlResponse } from './xmla.js';

const $ = await loadXmlaDataSource();

/** The value of the Authorization header the server lets in (not a real credential). */
const AUTHORIZATION = 'Basic fake-credentials-for-tests';
const REFUSED = 'Either the user does not have access to the server, or the server does not exist.';

/** A server that refuses every request without `AUTHORIZATION` with a fault. */
const securedServer = () => xmlaServer({
    answer: (request) => (request.headers.authorization === AUTHORIZATION ? null : xmlResponse(soapFault(REFUSED))),
});

describe('igOlapXmlaDataSource: requestOptions and a server that needs an Authorization header', () => {
    it.each([
        { options: 'no requestOptions', requestOptions: () => undefined, credentials: 'same-origin' },
        { options: 'withCredentials: false and a beforeSend that sets no header', requestOptions: () => ({ withCredentials: false, beforeSend() {} }), credentials: 'same-origin' },
        { options: 'withCredentials: true', requestOptions: () => ({ withCredentials: true }), credentials: 'include' },
        { options: 'withCredentials: true and a beforeSend that sets no header', requestOptions: () => ({ withCredentials: true, beforeSend() {} }), credentials: 'include' },
    ])('sends no Authorization header with $options, and fails to initialize when the server refuses it', async ({ requestOptions, credentials }) => {
        const server = await securedServer();
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', requestOptions: requestOptions() });

        await expect(initialized(dataSource)).rejects.toThrow(REFUSED);

        expect(dataSource.isInitialized()).toBe(false);
        expect(server.requests).toHaveLength(1);
        expect(server.requests[0].headers.authorization).toBeUndefined();
        expect(server.requests[0].credentials, 'with credentials').toBe(credentials);
    });

    it('sends the Authorization header beforeSend sets with every request, and initializes', async () => {
        const server = await securedServer();
        const beforeSend = vi.fn((xhr) => xhr.setRequestHeader('Authorization', AUTHORIZATION));
        const requestOptions = { withCredentials: true, beforeSend };
        const dataSource = new $.ig.OlapXmlaDataSource({ serverUrl: '/xmla', catalog: CATALOG, cube: CUBE, requestOptions });

        const tree = await initialized(dataSource);

        expect(tree.caption()).toBe(CUBE);
        expect(dataSource.isInitialized()).toBe(true);
        expect(server.requests).toHaveLength(9);
        expect(server.requests.map((request) => request.headers.authorization)).toEqual(Array(9).fill(AUTHORIZATION));
        expect(server.requests.map((request) => request.credentials)).toEqual(Array(9).fill('include'));
        expect(beforeSend, 'once for each request').toHaveBeenCalledTimes(9);
        // It gets the jqXHR, the settings of the request and the request options.
        const [xhr, settings, options] = beforeSend.mock.calls[0];
        expect(typeof xhr.setRequestHeader).toBe('function');
        expect([settings.url, settings.type]).toEqual(['/xmla', 'POST']);
        expect(options).toBe(requestOptions);
    });
});
