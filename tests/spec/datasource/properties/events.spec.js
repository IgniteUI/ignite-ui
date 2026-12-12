// The options $.ig.DataSource calls back: dataBinding before it binds and dataBound once the data is
// there; rowAdded, rowInserted, rowUpdated and rowDeleted after the row changes of those names, on
// the object of the callee option when one is set.
import { describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { dataBound } from '../datasource.js';
import { ids, products, productsDataSource, service } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

describe('$.ig.DataSource callbacks', () => {
    describe('dataBinding and dataBound', () => {
        it('calls dataBinding before it binds and dataBound after, each with the data source', () => {
            const calls = [];
            const dataSource = new $.ig.DataSource({
                dataSource: products(),
                dataBinding: (source, args) => calls.push({ name: 'dataBinding', source, args, records: source.dataView().length }),
                dataBound: (source) => calls.push({ name: 'dataBound', source, records: source.dataView().length }),
            });

            dataSource.dataBind();

            expect(calls.map(({ name, records }) => [name, records])).toEqual([['dataBinding', 0], ['dataBound', 3]]);
            expect(calls[0].source).toBe(dataSource);
            expect(calls[0].args).toEqual({ cancel: false });
            expect(calls[1].source).toBe(dataSource);
        });

        it('does not bind when dataBinding returns false', () => {
            const onDataBound = vi.fn();
            const dataSource = new $.ig.DataSource({ dataSource: products(), dataBinding: () => false, dataBound: onDataBound });

            dataSource.dataBind();

            expect(dataSource.dataView()).toEqual([]);
            expect(onDataBound).not.toHaveBeenCalled();
        });

        it('calls dataBound for remote data once the response is there', async () => {
            let respond;
            const requests = await service('/api/products', {
                respond: () => HttpResponse.json(products()),
                answer: new Promise((resolve) => (respond = resolve)),
            });
            const records = [];
            const dataSource = new $.ig.DataSource({ dataSource: '/api/products', dataBound: (source) => records.push(ids(source.dataView())) });

            const bound = dataBound(dataSource);
            await expect.poll(() => requests.length).toBe(1);

            expect(records).toEqual([]);

            respond();
            await bound;

            expect(records).toEqual([[0, 1, 2]]);
        });
    });

    describe.each([
        ['rowAdded', 'addRow', (source) => source.addRow(5, { ID: 5, Name: 'Tea', Price: 1 }, true),
            { rowId: 5, row: { ID: 5, Name: 'Tea', Price: 1 } }],
        ['rowInserted', 'insertRow', (source) => source.insertRow(5, { ID: 5, Name: 'Tea', Price: 1 }, 1, false),
            { rowId: 5, row: { ID: 5, Name: 'Tea', Price: 1 }, rowIndex: 1 }],
        ['rowUpdated', 'updateRow', (source) => source.updateRow(1, { Name: 'Tea' }, false),
            { rowIndex: 1, newRow: { Name: 'Tea' }, oldRow: { ID: 1, Name: 'Milk', Price: 3.5 } }],
        ['rowDeleted', 'deleteRow', (source) => source.deleteRow(1, true),
            { rowId: 1, row: { ID: 1, Name: 'Milk', Price: 3.5 }, rowIndex: 1 }],
    ])('%s', (option, method, change, expected) => {
        it(`is called after ${method} with the change and the data source`, () => {
            const callback = vi.fn();
            const dataSource = productsDataSource({ [option]: callback });

            change(dataSource);

            expect(callback).toHaveBeenCalledOnce();
            expect(callback).toHaveBeenCalledWith(expected, dataSource);
        });

        it('is called on the callee option when one is set', () => {
            const callee = { name: 'callee' };
            const thisValues = [];
            const dataSource = productsDataSource({ callee, [option]() { thisValues.push(this); } });

            change(dataSource);

            expect(thisValues).toHaveLength(1);
            expect(thisValues[0]).toBe(callee);
        });
    });
});
