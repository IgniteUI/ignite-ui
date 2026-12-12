// $.ig.DataSource saveChanges: it posts the changes to its updateUrl, commits them when the server
// answers { Success: true }, and keeps them when the server answers anything else or the request
// fails. It calls its own callbacks and the handlers that controls register with
// _addChangesSuccessHandler and _addChangesErrorHandler (igGrid's updating feature does).
import { describe, expect, it, vi } from 'vitest';
import { HttpResponse, loadIgnite } from '#harness';
import { productsDataSource, saved, saveService } from './properties.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const NEW_RECORD = { ID: 999, Name: 'Tea', Price: 1.5 };

/** The products of ./properties.js that save to /api/save, with NEW_RECORD added and not committed. */
function changedProducts() {
    const dataSource = productsDataSource({ updateUrl: '/api/save' });
    dataSource.addRow(NEW_RECORD.ID, { ...NEW_RECORD }, false);
    return dataSource;
}

describe('$.ig.DataSource saveChanges', () => {
    it('posts the changes, and commits them and calls back when the server saved them', async () => {
        const server = await saveService();
        const dataSource = changedProducts();
        const handler = vi.fn();
        dataSource._addChangesSuccessHandler(handler);

        const result = await saved(dataSource);

        expect(server.posts).toEqual([[{ type: 'newrow', tid: expect.any(String), row: NEW_RECORD, rowId: NEW_RECORD.ID }]]);
        expect(result.success).toBe(true);
        expect(result.args.slice(0, 2)).toEqual([{ Success: true }, 'success']);
        expect(handler).toHaveBeenCalledOnce();
        expect(handler.mock.calls[0].slice(0, 2)).toEqual([{ Success: true }, 'success']);
        expect(dataSource.allTransactions()).toEqual([]);
        expect(dataSource.pendingTransactions()).toEqual([]);
        expect(dataSource.findRecordByKey(NEW_RECORD.ID)).toEqual(NEW_RECORD);
    });

    it('posts a change committed at once, keeps it when the save fails, and clears it when the server saved it', async () => {
        const server = await saveService(() => HttpResponse.json({ Success: false }));
        const dataSource = productsDataSource({ updateUrl: '/api/save' });
        dataSource.addRow(NEW_RECORD.ID, { ...NEW_RECORD }, true);
        expect(dataSource.allTransactions()).toHaveLength(1);
        expect(dataSource.pendingTransactions()).toEqual([]);

        expect((await saved(dataSource)).success).toBe(false);
        expect(dataSource.allTransactions()).toHaveLength(1);

        server.answer = () => HttpResponse.json({ Success: true });
        expect((await saved(dataSource)).success).toBe(true);

        const posted = [{ type: 'newrow', tid: expect.any(String), row: NEW_RECORD, rowId: NEW_RECORD.ID }];
        expect(server.posts).toEqual([posted, posted]);
        expect(dataSource.allTransactions()).toEqual([]);
        expect(dataSource.findRecordByKey(NEW_RECORD.ID)).toEqual(NEW_RECORD);
    });

    it('saves without callbacks', async () => {
        const server = await saveService();
        const dataSource = productsDataSource({ updateUrl: '/api/save' });
        dataSource.addRow(NEW_RECORD.ID, { ...NEW_RECORD }, true);

        dataSource.saveChanges();

        await expect.poll(() => dataSource.allTransactions()).toEqual([]);
        expect(server.posts).toHaveLength(1);
    });

    it('stops calling a success handler removed with _removeChangesSuccessHandler', async () => {
        await saveService();
        const dataSource = changedProducts();
        const handler = vi.fn();
        dataSource._addChangesSuccessHandler(handler);
        dataSource._removeChangesSuccessHandler(handler);

        const result = await saved(dataSource);

        expect(result.success).toBe(true);
        expect(handler).not.toHaveBeenCalled();
    });

    it.each([
        ['answers Success: false', () => HttpResponse.json({ Success: false }), () => $.ig.util.getLocaleValue('DataSourceLocale', 'noSaveChanges')],
        ['answers 404 Not Found', () => new HttpResponse('Not found', { status: 404 }), () => 'Not Found'],
        ['answers 500 Internal Server Error', () => new HttpResponse('Failed', { status: 500 }), () => 'Internal Server Error'],
    ])('keeps the changes and calls back with the error when the server %s', async (_, answer, error) => {
        const server = await saveService(answer);
        const dataSource = changedProducts();
        const handler = vi.fn();
        dataSource._addChangesErrorHandler(handler);

        const result = await saved(dataSource);

        expect(server.posts).toHaveLength(1);
        expect(result.success).toBe(false);
        expect(result.args[2]).toBe(error());
        expect(handler).toHaveBeenCalledOnce();
        expect(handler.mock.calls[0][2]).toBe(error());
        expect(dataSource.allTransactions()).toHaveLength(1);
        expect(dataSource.pendingTransactions()).toHaveLength(1);
        expect(dataSource.findRecordByKey(NEW_RECORD.ID)).toBeNull();
    });

    it('stops calling an error handler removed with _removeChangesErrorHandler', async () => {
        await saveService(() => HttpResponse.json({ Success: false }));
        const dataSource = changedProducts();
        const handler = vi.fn();
        dataSource._addChangesErrorHandler(handler);
        expect((await saved(dataSource)).success).toBe(false);
        expect(handler).toHaveBeenCalledOnce();

        dataSource._removeChangesErrorHandler(handler);
        const result = await saved(dataSource);

        expect(result.success).toBe(false);
        expect(handler).toHaveBeenCalledOnce();
    });
});
