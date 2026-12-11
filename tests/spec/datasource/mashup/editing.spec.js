// $.ig.MashupDataSource editing records joined through a foreign key: setCellValue, updateRow,
// insertRow and addRow look up the related record of the new foreign key value and put its fields in
// the record and in the transaction; and the rowUpdated, rowInserted and rowAdded options.
//
// The categories' primary keys (CatID 0, 1, 2) are also their positions in their source here.
import { describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';
import { products, productsAndCategories, productsInManyCategories } from './mashup.js';

await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** A new product in category `CategoryID`, in the shape of products(). */
const corn = (ID, CategoryID) => ({
    ID, Name: 'Corn', Description: '', ReleaseDate: '', DiscontinuedDate: null, Rating: 4, Price: '2.5', CategoryID,
});

describe('$.ig.MashupDataSource editing a foreign key', () => {
    it('setCellValue puts the fields of the new related record in the record', () => {
        const mashup = productsAndCategories().dataBind();

        mashup.setCellValue(0, 'CategoryID', 1, true);

        expect(mashup.data()[0]).toEqual({ ...products()[0], CategoryID: 1, CatID: 1, CategoryName: 'Beverages' });
    });

    it('updateRow puts the fields of the new related record in the record and in the transaction', () => {
        const mashup = productsAndCategories().dataBind();

        const transaction = mashup.updateRow(1, { CategoryID: 2 }, true);

        expect(mashup.data()[1]).toEqual({ ...products()[1], CategoryID: 2, CatID: 2, CategoryName: 'Electronics' });
        expect(transaction.row).toEqual({ CategoryID: 2, CatID: 2, CategoryName: 'Electronics' });
    });

    it('insertRow adds the fields of the related record to the new record and to the transaction', () => {
        const mashup = productsAndCategories().dataBind();

        const transaction = mashup.insertRow(100, corn(100, 0), 0, true);

        const expected = { ...corn(100, 0), CatID: 0, CategoryName: 'Food' };
        expect(mashup.data()[0]).toEqual(expected);
        expect(transaction.row).toEqual(expected);
    });

    it('addRow adds the fields of the related record to the new record and to the transaction', () => {
        const mashup = productsAndCategories().dataBind();

        const transaction = mashup.addRow(1000, corn(1000, 2), true);

        const expected = { ...corn(1000, 2), CatID: 2, CategoryName: 'Electronics' };
        expect(mashup.data().at(-1)).toEqual(expected);
        expect(transaction.row).toEqual(expected);
    });
});

describe('$.ig.MashupDataSource editing a foreign key that is an array', () => {
    const boundMashup = () => productsAndCategories({ productsSource: productsInManyCategories() }).dataBind();

    it('setCellValue puts the fields of the new related records in the record as arrays', () => {
        const mashup = boundMashup();

        mashup.setCellValue(1, 'CategoryID', [1], true); // Milk, in category 2

        expect(mashup.data()[1]).toEqual({ ...productsInManyCategories()[1], CategoryID: [1], CatID: [1], CategoryName: ['Beverages'] });
    });

    it('updateRow puts the fields of the new related records in the record and in the transaction as arrays', () => {
        const mashup = boundMashup();

        const transaction = mashup.updateRow(1, { CategoryID: [0, 1, 2] }, true);

        const related = { CategoryID: [0, 1, 2], CatID: [0, 1, 2], CategoryName: ['Food', 'Beverages', 'Electronics'] };
        expect(mashup.data()[1]).toEqual({ ...productsInManyCategories()[1], ...related });
        expect(transaction.row).toEqual(related);
    });

    it('insertRow adds the fields of the related records to the new record and to the transaction as arrays', () => {
        const mashup = boundMashup();

        const transaction = mashup.insertRow(100, corn(100, [1, 0]), 0, true);

        const expected = { ...corn(100, [1, 0]), CatID: [1, 0], CategoryName: ['Beverages', 'Food'] };
        expect(mashup.data()[0]).toEqual(expected);
        expect(transaction.row).toEqual(expected);
    });

    it('addRow adds the fields of the related records to the new record and to the transaction as arrays', () => {
        const mashup = boundMashup();

        const transaction = mashup.addRow(1000, corn(1000, [2]), true);

        const expected = { ...corn(1000, [2]), CatID: [2], CategoryName: ['Electronics'] };
        expect(mashup.data().at(-1)).toEqual(expected);
        expect(transaction.row).toEqual(expected);
    });
});

describe('$.ig.MashupDataSource row options', () => {
    const bread = { ID: 100, Name: 'Bread', Price: 2.5, CategoryID: 1 };
    const breadInBeverages = { ...bread, CatID: 1, CategoryName: 'Beverages' };

    const EDITS = [
        ['addRow', 'rowAdded', (mashup) => mashup.addRow(100, bread, true), { rowId: 100, row: breadInBeverages }],
        ['insertRow', 'rowInserted', (mashup) => mashup.insertRow(100, bread, 2, false), { rowId: 100, row: breadInBeverages, rowIndex: 2 }],
        ['updateRow', 'rowUpdated', (mashup) => mashup.updateRow(0, { ID: 0, Name: 'Update', Price: 2.5, CategoryID: 1 }, false), {
            rowIndex: 0,
            newRow: { ID: 0, Name: 'Update', Price: 2.5, CategoryID: 1, CatID: 1, CategoryName: 'Beverages' },
            oldRow: { ...products()[0], CatID: 0, CategoryName: 'Food' },
        }],
    ];

    it.each(EDITS)('%s calls %s on the callee', (_, option, edit, args) => {
        const callee = {};
        const handler = vi.fn();
        const mashup = productsAndCategories({ [option]: handler }).dataBind();
        // Set here, as the old test did, rather than as an option: a mashup copies its options
        // again after $.ig.DataSource's init has taken the callee out of them, and loses it.
        mashup.settings.callee = callee;

        edit(mashup);

        expect(handler).toHaveBeenCalledExactlyOnceWith(args, mashup);
        expect(handler.mock.contexts[0]).toBe(callee);
    });

    it.each(EDITS)('%s calls %s without a callee', (_, option, edit, args) => {
        const handler = vi.fn();
        const mashup = productsAndCategories({ [option]: handler }).dataBind();

        edit(mashup);

        expect(handler).toHaveBeenCalledExactlyOnceWith(args, mashup);
    });
});
