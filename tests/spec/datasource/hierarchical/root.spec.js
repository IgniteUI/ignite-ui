// $.ig.HierarchicalDataSource and its root: the flat data source it binds the parent records through
// (a $.ig.DataSource, one it is given, or a $.ig.RESTDataSource with restSettings), the records the
// root holds, typed by the schema, with the child collections left in them as they are, and the
// child layouts it hands to the root.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { customerSales } from '../../grid/hierarchical/data.js';
import { customerFields, customersDataSource, gridLayouts, transactionFields, transactionsDataSource } from './hierarchical.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** The ids of the sales people dataAt finds for customer 3: 276 and 281 in customerSales(). */
const salesPeopleOfCustomer3 = (dataSource) => dataSource.dataAt('CustomerID:3', 'SalesPersons').Records.map((person) => person.SalesPersonID);

/** The first customer of customerSales() the way a root with the schema of customerFields() holds it. */
function firstCustomerTyped() {
    const [customer] = customerSales().Records;
    return {
        CustomerID: 1,
        AccountNumber: 'AW00000001',
        ModifiedDate: new Date('2004-10-13T11:15:07.263'),
        GeneratedSales: customer.GeneratedSales,
        CustomerAddresses: customer.CustomerAddresses,
        SalesPersons: customer.SalesPersons,
    };
}

describe('$.ig.HierarchicalDataSource root data source', () => {
    it('binds the parent records through a $.ig.DataSource, typed by its schema, with their child collections as they are', () => {
        const dataSource = customersDataSource();

        dataSource.dataBind();

        const root = dataSource.root();
        expect(root).toBeInstanceOf($.ig.DataSource);
        expect(root).not.toBeInstanceOf($.ig.RESTDataSource);
        expect(root.dataView()).toHaveLength(25);
        expect(root.dataView()[0]).toEqual(firstCustomerTyped());
        expect(salesPeopleOfCustomer3(dataSource)).toEqual([276, 281]);
    });

    it('binds a $.ig.DataSource it is given as its root, with the records typed by that one\'s schema', () => {
        const given = new $.ig.DataSource({
            dataSource: customerSales(),
            responseDataKey: 'Records',
            schema: { fields: customerFields(), searchField: 'Records' },
        });
        const dataSource = customersDataSource({ dataSource: given });

        dataSource.dataBind();

        expect(dataSource.root()).toBe(given);
        expect(given.dataView()).toHaveLength(25);
        expect(given.dataView()[0]).toEqual(firstCustomerTyped());
        expect(salesPeopleOfCustomer3(dataSource)).toEqual([276, 281]);
    });

    it('binds a $.ig.DataSource without a schema it is given as its root, with the records as they are', () => {
        const given = new $.ig.DataSource({ dataSource: customerSales(), responseDataKey: 'Records' });
        const dataSource = customersDataSource({ dataSource: given });

        dataSource.dataBind();

        expect(dataSource.root()).toBe(given);
        expect(given.dataView()).toEqual(customerSales().Records);
        expect(salesPeopleOfCustomer3(dataSource)).toEqual([276, 281]);
    });

    it('binds the parent records through a $.ig.RESTDataSource when it has restSettings', () => {
        const dataSource = customersDataSource({
            restSettings: {
                create: { url: '/api/customers/create' },
                update: { url: '/api/customers/update' },
                remove: { url: '/api/customers/remove' },
            },
        });

        dataSource.dataBind();

        const root = dataSource.root();
        expect(root).toBeInstanceOf($.ig.RESTDataSource);
        expect(root.settings.restSettings).toMatchObject({
            create: { url: '/api/customers/create' },
            update: { url: '/api/customers/update' },
            remove: { url: '/api/customers/remove' },
        });
        expect(root.dataView()[0]).toEqual(firstCustomerTyped());
        expect(salesPeopleOfCustomer3(dataSource)).toEqual([276, 281]);
    });

    it('has its root data source before it is bound, and binds that one', () => {
        const dataSource = customersDataSource();
        const root = dataSource.root();
        expect(root).toBeInstanceOf($.ig.DataSource);
        expect(root.dataView()).toEqual([]);

        dataSource.dataBind();

        expect(dataSource.root()).toBe(root);
        expect(root.dataView()).toHaveLength(25);
    });

    // The old test meant to take the root away (it cleared a property of the test instead): root()
    // then creates one from the options the data source was created with.
    it('creates a root data source from its options when it has none', () => {
        const dataSource = customersDataSource();
        const first = dataSource.root();
        dataSource._rootds = null;

        const root = dataSource.root();
        dataSource.dataBind();

        expect(root).toBeInstanceOf($.ig.DataSource);
        expect(root).not.toBe(first);
        expect(dataSource.root()).toBe(root);
        expect(root.dataView()[0]).toEqual(firstCustomerTyped());
        expect(salesPeopleOfCustomer3(dataSource)).toEqual([276, 281]);
    });
});

describe('$.ig.HierarchicalDataSource child layouts', () => {
    // The root adds the collections when the record is added (_addRow), for the layouts of the
    // first level only, wrapped in an object when the layout has a responseDataKey.
    it('gives a parent record added to its root an empty collection for each child layout', () => {
        const dataSource = customersDataSource({
            schema: {
                fields: customerFields(),
                searchField: 'Records',
                layouts: gridLayouts({
                    '/CustomerAddresses:AddressID': { key: 'CustomerAddresses', primaryKey: 'AddressID', responseDataKey: 'Records' },
                    '/CustomerAddresses:AddressID/StoreContacts:ContactID': { key: 'StoreContacts', primaryKey: 'ContactID', responseDataKey: 'Records' },
                    '/SalesPersons:SalesPersonID': { key: 'SalesPersons', primaryKey: 'SalesPersonID' },
                }),
            },
        });
        dataSource.dataBind();

        dataSource.root().addRow(26, { CustomerID: 26, AccountNumber: 'AW00000026' }, true);

        expect(dataSource.root().dataView()[25]).toEqual({ CustomerID: 26, AccountNumber: 'AW00000026', CustomerAddresses: { Records: [] }, SalesPersons: [] });
        expect(dataSource.dataAt('CustomerID:26', 'CustomerAddresses')).toEqual({ Records: [] });
    });

    it('hands its child layouts to a $.ig.DataSource it is given', () => {
        const given = new $.ig.DataSource({
            dataSource: { Records: [] },
            responseDataKey: 'Records',
            schema: { fields: transactionFields(), searchField: 'Records' },
        });
        const dataSource = transactionsDataSource({
            dataSource: given,
            schema: { layouts: gridLayouts({ '/notes:noteid': { key: 'notes', primaryKey: 'noteid' } }) },
        });
        dataSource.dataBind();

        given.addRow(84020099, { txnId: 84020099, amount: 10 }, true);

        expect(dataSource.dataAt('txnId:84020099', 'notes')).toEqual([]);
    });
});
