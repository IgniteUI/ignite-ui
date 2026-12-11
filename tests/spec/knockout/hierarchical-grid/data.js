// The view model of the igHierarchicalGrid Knockout specs and the grid binding they start from,
// after the old page: customers, their sales people and addresses, and each sales person's quota
// history, three levels deep, mapped with the Knockout mapping plugin the way a page maps the JSON
// it receives (`ko.mapping.fromJS`). The data of each child layout is an object whose `Records` hold
// the child records (the layouts' `responseDataKey`). Once mapped, every array is an observable
// array and every value an observable.
//
// Every key and value differs between records, levels and layouts, so a value that lands on the
// wrong record or in the wrong grid shows. Every function returns new objects: the grids and their
// Knockout data sources write into the records and the options.
//
// Also the steps the specs take in the grid that the shared page objects do not cover for a child
// grid: expanding a row with its expander, and the row edit dialog of a child grid.
import { clickExactly, waitForEvent } from '#harness';
import { clickExpander, parentRow } from '../../grid/hierarchical/hierarchy.js';
import { rowEditDialog, startEdit } from '../../grid/updating/updating.js';
import { bindGrid } from '../knockout.js';

const ko = () => window.ko;

const records = (list) => ({ Records: list });

/** A sales person: [SalesPersonID, SalesQuota, Bonus, quotas], a quota [QuotaID, SalesQuota]. */
const salesPerson = ([SalesPersonID, SalesQuota, Bonus, quotas]) => ({
    SalesPersonID,
    SalesQuota,
    Bonus,
    SalesPersonQuotaHistories: records(quotas.map(([QuotaID, quota]) => ({ QuotaID, SalesQuota: quota }))),
});

// [CustomerID, AccountNumber, GeneratedSales, sales people, addresses ([AddressID, AddressTypeID])]
const CUSTOMERS = [
    [1, 'AW-0001', 1100, [
        [275, 300000, 4100, [[2751, 28000], [2752, 31000]]],
        [276, 250000, 2000, [[2761, 26000]]],
        [277, 260000, 2500, [[2771, 27000]]],
    ], [[832, 3], [833, 5]]],
    [2, 'AW-0002', 2200, [
        [278, 150000, 500, [[2781, 18000]]],
        [279, 170000, 6700, [[2791, 19000]]],
    ], [[834, 3]]],
    [3, 'AW-0003', 3300, [
        [280, 210000, 5000, [[2801, 22000]]],
    ], [[835, 4]]],
];

/**
 * The old page's view model: `ko.mapping.fromJS` of the customers, with an observable array
 * `Records` of customers whose `SalesPersons.Records` and `CustomerAddresses.Records` are observable
 * arrays too.
 */
export function customerSalesViewModel() {
    return ko().mapping.fromJS(records(CUSTOMERS.map(([CustomerID, AccountNumber, GeneratedSales, people, addresses]) => ({
        CustomerID,
        AccountNumber,
        GeneratedSales,
        SalesPersons: records(people.map(salesPerson)),
        CustomerAddresses: records(addresses.map(([AddressID, AddressTypeID]) => ({ AddressID, AddressTypeID }))),
    }))));
}

/** A sales person to add to the view model, mapped like the others, without a quota history. */
export function newSalesPerson(SalesPersonID, SalesQuota, Bonus) {
    return ko().mapping.fromJS(salesPerson([SalesPersonID, SalesQuota, Bonus, []]));
}

/** The customer `customerId` of the view model. */
export function customerOf(model, customerId) {
    return model.Records().find((customer) => customer.CustomerID() === customerId);
}

/** The sales people of customer `customerId` in the view model: an observable array. */
export function salesPeopleOf(model, customerId) {
    return customerOf(model, customerId).SalesPersons.Records;
}

/** The sales person `id` of customer `customerId` in the view model. */
export function salesPersonOf(model, customerId, id) {
    return salesPeopleOf(model, customerId)().find((person) => person.SalesPersonID() === id);
}

/** The IDs of the sales people of customer `customerId` in the view model. */
export function salesPersonIds(model, customerId) {
    return salesPeopleOf(model, customerId)().map((person) => person.SalesPersonID());
}

/**
 * The old page's grid options, bound to `model.Records`: the customers with the layouts
 * SalesPersons (with SalesPersonQuotaHistories under it) and CustomerAddresses, igGridUpdating in row
 * mode and autoCommit on every level, and no expand animations. `salesPersons` replaces options of the
 * SalesPersons layout (its `features`), and `options` options of the root grid.
 */
export function customerSalesBinding(model, { salesPersons = {}, ...options } = {}) {
    const columns = (...list) => list.map(([key, headerText, dataType = 'number']) => ({ key, headerText, dataType }));
    const updating = () => [{ name: 'Updating', editMode: 'row' }];
    const layout = (key, primaryKey, layoutColumns, more) => ({
        key, primaryKey, responseDataKey: 'Records', autoCommit: true, autoGenerateColumns: false, columns: layoutColumns, features: updating(), ...more,
    });
    return {
        dataSource: model.Records,
        responseDataKey: 'Records',
        primaryKey: 'CustomerID',
        width: '700px',
        autoCommit: true,
        autoGenerateColumns: false,
        expandCollapseAnimations: false,
        columns: columns(['CustomerID', 'ID'], ['AccountNumber', 'Account Number', 'string'], ['GeneratedSales', 'Generated Sales']),
        features: updating(),
        columnLayouts: [
            layout('SalesPersons', 'SalesPersonID', columns(['SalesPersonID', 'ID'], ['SalesQuota', 'Sales Quota'], ['Bonus', 'Bonus']), {
                columnLayouts: [layout('SalesPersonQuotaHistories', 'QuotaID', columns(['QuotaID', 'Quota ID'], ['SalesQuota', 'Sales Quota']))],
                ...salesPersons,
            }),
            layout('CustomerAddresses', 'AddressID', columns(['AddressID', 'Address ID'], ['AddressTypeID', 'Address Type'])),
        ],
        ...options,
    };
}

/**
 * Binds a new igHierarchicalGrid to a new `customerSalesViewModel` with
 * `customerSalesBinding(model, options)`, the way the old page did, and resolves with both.
 */
export async function bindCustomerSales(options) {
    const model = customerSalesViewModel();
    const $grid = await bindGrid(model, customerSalesBinding(model, options), { widget: 'igHierarchicalGrid' });
    return { model, $grid };
}

/**
 * Expands the row of record `id` in `$parent` (the root grid or a child grid of `$grid`) with its
 * expander and resolves once it has expanded.
 */
export function expand($grid, $parent, id) {
    return clickExpander($grid, parentRow($parent, id));
}

/**
 * Resolves the next time the row edit dialog of the child grid `$child` triggers `name`
 * (`modalDialogOpened`, …). The dialog of a child grid is appended to the container of the root grid
 * `$grid`, outside the child grid's own container, where `waitForDialog` of updating.js waits; its
 * events bubble to the root grid's container instead.
 */
function dialogEvent($grid, $child, name) {
    const widget = $child.igGridUpdating('option', 'dialogWidget');
    return waitForEvent($grid.igGrid('container'), `${window.jQuery.ui[widget].prototype.widgetEventPrefix}${name}`.toLowerCase());
}

/**
 * Starts editing record `id` of the child grid `$child` from its cell in column `key` in dialog
 * mode, and resolves with the dialog's parts (see `rowEditDialog`) once it has faded in.
 */
export async function openChildRowEditDialog($grid, $child, id, key) {
    const opened = dialogEvent($grid, $child, 'modalDialogOpened');
    await startEdit($child, id, key);
    await opened;
    return rowEditDialog($child);
}

/** Clicks OK in the row edit dialog of the child grid `$child` and resolves once it has faded out. */
export async function acceptChildRowEditDialog($grid, $child) {
    const closed = dialogEvent($grid, $child, 'modalDialogClosed');
    await clickExactly(rowEditDialog($child).okButton());
    await closed;
}
