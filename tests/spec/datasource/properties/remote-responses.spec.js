// What $.ig.DataSource makes of the response to its remote request: XML without a schema (one record
// per child of the root element), XML through a schema, and a failed request.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { collectUncaughtErrors, service, xmlResponse } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const ITEMS = '<Response><Item><Name>Item1</Name></Item><Item><Name>Item2</Name></Item><Item><Name>Item3</Name></Item></Response>';

const TRACKS = '<Response><Session>542235629</Session>' +
    '<Tracks start="1" count="10" total="98" errorCount="0" defaultSort="popularity+" description="Top 100 Tracks" name="Top 100 Tracks">' +
    '<Track id="59672468" rating="-1" title="I Kissed A Girl"> <Artist id="30326214" rating="-1">Katy Perry</Artist> </Track> ' +
    '</Tracks></Response>';

/** The `Name` of each record. Without a schema, a record of XML is an array with a property per child element. */
const names = (records) => records.map((record) => record.Name);

describe('$.ig.DataSource remote responses', () => {
    describe('of XML without a schema', () => {
        it.each([['application/xml'], ['text/xml'], ['text/plain']])('reads a record from each child of the root, sent as %s', async (contentType) => {
            await service('/api/items', { respond: () => xmlResponse(ITEMS, contentType) });

            const dataSource = await dataBound(new $.ig.DataSource({ dataSource: '/api/items' }));

            expect(names(dataSource.data())).toEqual(['Item1', 'Item2', 'Item3']);
            expect(names(dataSource.dataView())).toEqual(['Item1', 'Item2', 'Item3']);
        });

        const readsAppendedXml = async (contentType) => {
            const requests = await service('/api/items', { respond: () => xmlResponse(ITEMS, contentType) });
            const dataSource = new $.ig.DataSource({
                dataSource: '/api/items',
                summaries: {
                    type: 'remote',
                    columnSettings: [{ columnKey: 'Name', allowSummaries: true, summaryOperands: [{ type: 'count', active: true, order: 0 }] }],
                },
                paging: { type: 'remote', enabled: true, appendPage: true },
            });

            await dataBound(dataSource);

            expect(requests[0].searchParams.get('summaries(Name)')).toBe('count');
            expect(names(dataSource.data())).toEqual(['Item1', 'Item2', 'Item3']);
        };

        // Not planned, #2474: with paging.appendPage, the
        // records of XML that the server sends as XML (application/xml, text/xml) are lost. The
        // data source turns the response into records in the request's dataFilter, and jQuery then
        // parses those records as XML text, which gives null; without appendPage the data source
        // keeps the records it made, and for JSON it tells jQuery not to parse again. Sent as
        // text/plain (mockjax's default, which the old page's mock used), the records are kept.
        it.skip.each([['application/xml'], ['text/xml']])('with remote summaries and appendPage paging, reads the records sent as %s', readsAppendedXml);

        it('with remote summaries and appendPage paging, reads the records sent as text/plain', () => readsAppendedXml('text/plain'));
    });

    it('reads XML through a schema of XPaths', async () => {
        await service('/api/tracks', { respond: () => xmlResponse(TRACKS) });
        const dataSource = new $.ig.DataSource({
            dataSource: '/api/tracks',
            responseDataKey: 'Response',
            schema: { fields: [{ name: 'song', xpath: '@title' }, { name: 'artist', xpath: 'Artist' }], searchField: '//Track' },
        });

        await dataBound(dataSource);

        expect(dataSource.dataView()).toEqual([{ song: 'I Kissed A Girl', artist: 'Katy Perry' }]);
    });

    // The data source then calls its callback a second time, with success (noticed, not logged).
    it('reports a failed request to its callback with the status, and throws nothing', async () => {
        const errors = collectUncaughtErrors();
        const requests = await service('/api/missing', { respond: () => new HttpResponse('Not found', { status: 404 }) });
        const calls = [];
        const dataSource = new $.ig.DataSource({
            dataSource: '/api/missing',
            callback: (success, error) => calls.push([success, error]),
            schema: { fields: [{ name: 'song', xpath: '@title' }, { name: 'artist', xpath: 'Artist' }] },
        });

        dataSource.dataBind();
        await expect.poll(() => calls.length).toBeGreaterThan(0);
        await expect.poll(() => $.active).toBe(0);

        expect(requests).toHaveLength(1);
        expect(calls[0]).toEqual([false, `${$.ig.util.getLocaleValue('DataSourceLocale', 'errorRemoteRequest')} ( 404 Not Found ) `]);
        expect(errors).toEqual([]);
    });
});
