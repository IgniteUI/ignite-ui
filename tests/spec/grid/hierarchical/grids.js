// The igHierarchicalGrid configurations several specs start from, after the grids of the old
// QUnit page.
import { customerSales } from './data.js';
import { createHierarchicalGrid } from './hierarchy.js';

/**
 * The AdventureWorks customers (see data.js) with their layouts and columns generated from the
 * data: CustomerAddresses (StoreContacts, ContactCreditCards) and SalesPersons
 * (SalesPersonQuotaHistories). Rows expand with the default slide animation, shortened to keep
 * the run quick.
 */
export function customersGrid(options = {}) {
    return createHierarchicalGrid({
        autoGenerateLayouts: true,
        autoGenerateColumns: true,
        dataSource: customerSales(),
        responseDataKey: 'Records',
        dataSourceType: 'json',
        primaryKey: 'CustomerID',
        width: 800,
        height: 500,
        animationDuration: 100,
        ...options,
    });
}

/**
 * The customers with declared layouts and generated columns: CustomerAddresses with StoreContacts
 * under it, and SalesPersons.
 */
export function customersWithLayouts(options = {}) {
    return customersGrid({
        autoGenerateLayouts: false,
        columnLayouts: [
            {
                key: 'CustomerAddresses',
                responseDataKey: 'Records',
                primaryKey: 'AddressID',
                foreignKey: 'CustomerID',
                columnLayouts: [{ key: 'StoreContacts', responseDataKey: 'Records', primaryKey: 'ContactID', foreignKey: 'CustomerID' }],
            },
            { key: 'SalesPersons', responseDataKey: 'Records', primaryKey: 'SalesPersonID' },
        ],
        ...options,
    });
}
