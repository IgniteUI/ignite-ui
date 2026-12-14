// $.ig.DataSource summaries: dataSummaries() returns the records local summaries are calculated from,
// as summaryExecution says, and the summaries a server returns for remote summaries, which the data
// source asks for in the URL of its request.
import { describe, expect, it } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { ids, productFields, products, productsDataSource, service } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource summaries', () => {
    describe('local', () => {
        /** The products filtered to IDs 1 and 2 and paged by one, on the second page, with local summaries. */
        function filteredAndPaged(summaries) {
            const dataSource = productsDataSource({
                summaries: { type: 'local', ...summaries },
                paging: { type: 'local', enabled: true, pageSize: 1 },
                filtering: { type: 'local' },
            });
            dataSource.filter([{ fieldName: 'ID', cond: 'greaterThan', expr: 0 }], 'AND', true);
            dataSource.pageIndex(1);
            return dataSource;
        }

        it('dataSummaries() returns the data view by default', () => {
            const dataSource = filteredAndPaged();

            expect(ids(dataSource.dataView())).toEqual([2]);
            expect(dataSource.dataSummaries()).toBe(dataSource.dataView());
        });

        it.each([
            ['afterfilteringandpaging', 'the records of the page', [2]],
            ['afterfilteringbeforepaging', 'the filtered records', [1, 2]],
            ['priortofilteringandpaging', 'every record', [0, 1, 2]],
        ])('with summaryExecution %s, dataSummaries() returns %s', (summaryExecution, _, expected) => {
            expect(ids(filteredAndPaged({ summaryExecution }).dataSummaries())).toEqual(expected);
        });
    });

    describe('remote', () => {
        it('asks for the active summaries of each column, and dataSummaries() returns those of the response', async () => {
            const requests = await service('/api/products', {
                respond: () => HttpResponse.json({ d: products(), summaries: { Price: { count: 3 } } }),
            });
            const dataSource = new $.ig.DataSource({
                dataSource: '/api/products',
                responseDataKey: 'd',
                schema: { fields: productFields(), searchField: 'd' },
                summaries: {
                    type: 'remote',
                    summaryExprUrlKey: 'summaries',
                    columnSettings: [{
                        columnKey: 'Price',
                        allowSummaries: true,
                        summaryOperands: [{ type: 'count', active: true, order: 0 }, { type: 'max', active: false, order: 1 }],
                    }],
                },
            });

            await dataBound(dataSource);

            expect(requests).toHaveLength(1);
            expect(requests[0].searchParams.get('summaries(Price)')).toBe('count');
            expect(dataSource.dataSummaries()).toEqual({ Price: { count: 3 } });
        });
    });
});
