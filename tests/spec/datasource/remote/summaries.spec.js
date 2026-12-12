// $.ig.RemoteDataSource with remote summaries (the default type of summaries): what the request asks
// the server to calculate, and the summaries the data source reads from the response
// (summariesResponse), with the date summaries of date fields as dates.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { asked, remoteService, wcfProducts } from './remote.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Summaries of products the way a server sends them, a date summary as an ISO string. */
const releaseSummaries = () => ({
    ID: { count: 1, min: 0, max: 0 },
    ReleaseDate: { count: 1, min: '1992-01-01T00:00:00.000Z', max: '1992-01-01T00:00:00.000Z' },
});

/** The schema fields of the products in these tests: an ID and a release date, a date field. */
const releaseFields = () => [{ name: 'ID', type: 'number' }, { name: 'ReleaseDate', type: 'date' }];

describe('$.ig.RemoteDataSource remote summaries', () => {
    it('asks for every summary of every field with calculateAll, and reads the summaries of the response', async () => {
        const summaries = { UnitPrice: { min: 10, max: 22, sum: 90.35 } };
        const requests = await remoteService('/api/products', () => HttpResponse.json({ d: { results: wcfProducts(), __count: '5' }, summaries }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/products',
            paging: { enabled: true },
            summaries: { calculateAll: true },
            schema: { searchField: 'd.results', fields: [{ name: 'ProductID' }, { name: 'UnitPrice' }] },
        });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{
            method: 'GET',
            path: '/api/products',
            query: { $skip: '0', $top: '5', $inlinecount: 'allpages', 'summaries(all)': '*' },
        }]);
        expect(dataSource.dataSummaries()).toEqual(summaries);
    });

    it.each([
        { label: 'an untyped field', fields: [{ name: 'UnitPrice' }], key: 'summaries(UnitPrice)' },
        { label: 'a typed field', fields: [{ name: 'UnitPrice', type: 'number' }], key: 'summaries(UnitPrice:number)' },
    ])('asks for the active summaries of each column of columnSettings, naming the type of $label', async ({ fields, key }) => {
        const requests = await remoteService('/api/products', () => HttpResponse.json({ d: wcfProducts() }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/products',
            summaries: {
                columnSettings: [
                    { columnKey: 'UnitPrice', summaryOperands: [{ type: 'min', active: true }, { type: 'max', active: false }, { type: 'sum', active: true }] },
                    { columnKey: 'ProductName', summaryOperands: [{ type: 'count', active: false }] },
                ],
            },
            schema: { searchField: 'd', fields },
        });

        await dataBound(dataSource);

        expect(asked(requests)).toEqual([{ method: 'GET', path: '/api/products', query: { [key]: 'min,sum' } }]);
    });

    // The data source also keeps the server's offsets of the date summaries with them
    // (_serverOffsetsSummaries), hence toMatchObject.
    it('reads the summaries of the response from summariesResponseKey, with the date summaries of date fields as dates', async () => {
        await remoteService('/api/products', () => HttpResponse.json({
            d: [{ ID: 0, ReleaseDate: '1992-01-01T00:00:00.000Z' }],
            Metadata: { Summaries: releaseSummaries(), timezoneOffset: 0, timezoneOffsetsSummaries: { ReleaseDate: { min: 0, max: 0 } } },
        }));
        const dataSource = new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/products',
            summaries: { summariesResponseKey: 'Metadata.Summaries' },
            schema: { searchField: 'd', fields: releaseFields() },
        });

        await dataBound(dataSource);

        const released = new Date('1992-01-01T00:00:00.000Z');
        expect(dataSource.dataSummaries()).toMatchObject({ ID: { count: 1, min: 0, max: 0 }, ReleaseDate: { count: 1, min: released, max: released } });
    });

    describe('summariesResponse', () => {
        /** A data source of products with releaseFields(), not bound. */
        const releasesDataSource = () => new $.ig.RemoteDataSource({
            responseDataType: 'json',
            dataSource: '/api/products',
            schema: { searchField: 'd', fields: releaseFields() },
        });

        it('returns no summaries before any are read', () => {
            expect(releasesDataSource().summariesResponse()).toEqual([]);
        });

        it('reads the summaries at a path of the object it is given, with the date summaries of date fields as dates', () => {
            const dataSource = releasesDataSource();
            const response = {
                d: [{ ID: 0, ReleaseDate: '1992-01-01T00:00:00.000Z' }],
                Metadata: { Summaries: releaseSummaries(), timezoneOffset: 0, timezoneOffsetsSummaries: { ReleaseDate: { max: 0, min: 0 } } },
            };

            const summaries = dataSource.summariesResponse('Metadata.Summaries', response);

            const released = new Date('1992-01-01T00:00:00.000Z');
            expect(summaries).toMatchObject({ ID: { count: 1, min: 0, max: 0 }, ReleaseDate: { count: 1, min: released, max: released } });
            expect(dataSource.dataSummaries()).toBe(summaries);
        });
    });
});
