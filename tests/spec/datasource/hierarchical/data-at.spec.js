// $.ig.HierarchicalDataSource dataAt(path, keysPath): the child collection of a parent row and
// layout, which igHierarchicalGrid binds a child grid to. The path names the row by its key on each
// level, the keys path the property of the child collection on each level.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { categories, customerSales } from '../../grid/hierarchical/data.js';
import { tasks } from '../../treegrid/data.js';
import { customersDataSource, transactionsDataSource } from './hierarchical.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

const values = (records, key) => records.map((record) => record[key]);

/** customersDataSource(), bound. */
function boundCustomers() {
    const dataSource = customersDataSource();
    dataSource.dataBind();
    return dataSource;
}

describe('$.ig.HierarchicalDataSource dataAt', () => {
    it.each([
        ['txnId:84020000', [1, 2]],
        ['txnId:84020003', [31, 32]],
        ['txnId:84020001', []],
    ])('finds the child records of the parent row %s, whose numeric key the path gives as text', (path, noteIds) => {
        const dataSource = transactionsDataSource();
        dataSource.dataBind();

        const notes = dataSource.dataAt(path, 'notes');

        expect(values(notes, 'noteid')).toEqual(noteIds);
    });

    it('returns the child records as the data holds them', () => {
        const dataSource = transactionsDataSource();
        dataSource.dataBind();

        expect(dataSource.dataAt('txnId:84020003', 'notes')).toEqual([
            { noteid: 31, txnId: 84020003, text: 'Note 1', user: 'tester', timestamp: '2016-11-28T12:22:38' },
            { noteid: 32, txnId: 84020003, text: 'Note 2', user: 'tester', timestamp: '2016-11-28T12:22:38' },
        ]);
    });

    it('finds a parent row by a text key', () => {
        const dataSource = new $.ig.HierarchicalDataSource({
            dataSource: categories(),
            primaryKey: 'Name',
            schema: { fields: [{ name: 'Name', type: 'string' }, { name: 'Products' }] },
        });
        dataSource.dataBind();

        expect(dataSource.dataAt('Name:Beverages', 'Products')).toEqual([{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }]);
    });

    it('returns the child collection of each layout of the same parent row', () => {
        const dataSource = boundCustomers();

        expect(values(dataSource.dataAt('CustomerID:3', 'CustomerAddresses').Records, 'AddressID')).toEqual([559]);
        expect(values(dataSource.dataAt('CustomerID:3', 'SalesPersons').Records, 'SalesPersonID')).toEqual([276, 281]);
    });

    // The old test gave the layout the searchField of its wrapper ("d"): the child data source reads
    // the records out of it, dataAt returns the collection as it is.
    it('returns a child collection wrapped in an object as the data holds it', () => {
        const dataSource = boundCustomers();

        const addresses = dataSource.dataAt('CustomerID:2', 'CustomerAddresses');

        expect(addresses).toEqual(customerSales().Records[1].CustomerAddresses);
        expect(values(addresses.Records, 'AddressID')).toEqual([297, 833]);
    });

    it.each([
        ['CustomerID:3/AddressID:559', 'CustomerAddresses/StoreContacts', 'ContactID', [176, 916]],
        ['CustomerID:5/AddressID:988', 'CustomerAddresses/StoreContacts', 'ContactID', [368, 792]],
        ['CustomerID:3/AddressID:559/ContactID:176', 'CustomerAddresses/StoreContacts/ContactCreditCards', 'CreditCardID', [10176]],
        ['CustomerID:3/AddressID:559/ContactID:916', 'CustomerAddresses/StoreContacts/ContactCreditCards', 'CreditCardID', []],
        ['CustomerID:1/SalesPersonID:283', 'SalesPersons/SalesPersonQuotaHistories', 'rowguid', ['quota-283-2001-07-01', 'quota-283-2001-10-01']],
    ])('follows %s through %s, reading the wrapped collections on the way with the root\'s searchField', (path, keysPath, key, expected) => {
        const dataSource = boundCustomers();

        const children = dataSource.dataAt(path, keysPath);

        expect(values(children.Records, key)).toEqual(expected);
    });

    it('follows a path through child collections that are plain arrays', () => {
        const dataSource = new $.ig.HierarchicalDataSource({
            dataSource: tasks(),
            primaryKey: 'id',
            schema: { fields: [{ name: 'id', type: 'number' }, { name: 'tasks', type: 'string' }, { name: 'products' }] },
        });
        dataSource.dataBind();

        expect(values(dataSource.dataAt('id:0/id:5', 'products/products'), 'tasks')).toEqual(['Conceptual Design', 'Preliminary Design', 'Final Design']);
        expect(values(dataSource.dataAt('id:0/id:6', 'products/products'), 'id')).toEqual([11, 12, 13, 14]);
    });

    it('finds nothing for a parent row that is not in the data', () => {
        const dataSource = boundCustomers();

        expect(dataSource.dataAt('CustomerID:26', 'CustomerAddresses')).toBeNull();
    });
});
