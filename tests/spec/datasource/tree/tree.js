// Data, data sources and helpers of the $.ig.TreeHierarchicalDataSource specs (the old QUnit page
// tests/unit/dataSource/treeHierarchicalDataSource). They call `window.jQuery`, so a spec loads the
// data source with loadIgnite (see ../datasource.js) before it uses them.
//
// A tree data source is bound either to flat records that point to their parent (employees(), with
// `treeDS.foreignKey`) or to records that hold their children (products(), with
// `treeDS.childDataKey`). Bound, its data is a tree in both cases: each record has its children in
// the `childDataKey` property, its level in the hierarchy (0 for the root records) in the
// `dataLevelKey` property and whether it is expanded in the `expandedKey` property. flatDataView()
// lists the records the tree shows, depth first, and leaves out the children of collapsed records.
import { HttpResponse } from '#harness';
import { employees } from '../../treegrid/data.js';

export { employees };

/**
 * employees() (tests/spec/treegrid/data.js: `employeeID`, `PID`, -1 for the four roots, `firstName`,
 * `lastName`, `reportsTo`), each with a `Date`: the employee with the ID n has the (n + 1)th of
 * January 2011, at midnight in the time zone of the test run.
 */
export function datedEmployees() {
    return employees().map((employee) => ({ ...employee, Date: new Date(2011, 0, employee.employeeID + 1) }));
}

/** Typed schema fields of employees(), with the `Date` of datedEmployees() if `dates` is true. */
export function employeeFields({ dates = false } = {}) {
    return [
        { name: 'employeeID', type: 'number' },
        { name: 'PID', type: 'number' },
        { name: 'firstName', type: 'string' },
        { name: 'lastName', type: 'string' },
        { name: 'reportsTo', type: 'string' },
        ...(dates ? [{ name: 'Date', type: 'date' }] : []),
    ];
}

/**
 * The tree options of the old page for the flat employees: the parent in `PID`, -1 at the root, the
 * children in `childData`, the level in `dataLevel` and the expansion in `expanded` (through the
 * deprecated `propertyDataLevel` and `propertyExpanded`), and three levels expanded: Bernard Jarvis
 * (20) and Declan Lester (19), on level 3, are collapsed, so Jeremy Donaldson (21), on level 4 under
 * Bernard, is the one record the tree does not show. `options` add to these or replace them.
 */
export function employeeTree(options = {}) {
    return {
        foreignKey: 'PID',
        foreignKeyRootValue: -1,
        childDataKey: 'childData',
        propertyDataLevel: 'dataLevel',
        propertyExpanded: 'expanded',
        initialExpandDepth: 3,
        ...options,
    };
}

/**
 * A tree data source (not bound) of employees(), with `employeeID` as its primary key, the schema of
 * employeeFields() (a tree grid always gives its data source a schema) and the tree options of
 * employeeTree(). `options` add to these or replace them; their `treeDS` adds to employeeTree().
 */
export function employeesDataSource({ treeDS, ...options } = {}) {
    return new window.jQuery.ig.TreeHierarchicalDataSource({
        dataSource: employees(),
        primaryKey: 'employeeID',
        schema: { fields: employeeFields() },
        treeDS: employeeTree(treeDS),
        ...options,
    });
}

/** The IDs of the employees in the order the tree shows them when bound, Jeremy Donaldson (21) left out. */
export const EMPLOYEES_SHOWN = [0, 4, 8, 9, 10, 5, 6, 7, 1, 2, 11, 12, 13, 3, 14, 15, 16, 17, 18, 19, 20];

/**
 * Three product categories with their products nested in `Products`, three levels deep:
 *
 *   0 Food            17 Accessories    19 Toys
 *   └ 15 Sandwich                       └ 20 Action Figures
 *     └ 16 Club sandwich
 */
export function products() {
    return [
        {
            ID: 0, Name: 'Food', Price: '-', Products: [
                { ID: 15, Name: 'Sandwich', Price: '-', Products: [{ ID: 16, Name: 'Club sandwich', Price: '3.5' }] },
            ],
        },
        { ID: 17, Name: 'Accessories', Price: '-' },
        { ID: 19, Name: 'Toys', Price: '-', Products: [{ ID: 20, Name: 'Action Figures', Price: '3.5' }] },
    ];
}

/**
 * A tree data source (not bound) of products(), without a schema, with `ID` as its primary key, the
 * children in `Products` and the level and expansion in `dataLevel` and `expanded`, every level
 * expanded. `options` add to these or replace them; their `treeDS` adds to the tree options.
 */
export function productsDataSource({ treeDS, ...options } = {}) {
    return new window.jQuery.ig.TreeHierarchicalDataSource({
        dataSource: products(),
        primaryKey: 'ID',
        treeDS: {
            childDataKey: 'Products',
            propertyDataLevel: 'dataLevel',
            propertyExpanded: 'expanded',
            initialExpandDepth: 3,
            ...treeDS,
        },
        ...options,
    });
}

/** Binds `dataSource`, which must have local data, and returns it. */
export function bound(dataSource) {
    dataSource.dataBind();
    return dataSource;
}

/** The values of `key` (`employeeID` by default) of `records`, in their order. */
export function ids(records, key = 'employeeID') {
    return records.map((record) => record[key]);
}

/**
 * A response of a tree grid's service, the shape the old page's services had: the records in
 * `data.results`, which the schema's `searchField` names, and whatever `extra` adds next to them
 * (`totalRecCount`, `Metadata`).
 */
export function treeResponse(records, extra = {}) {
    return HttpResponse.json({ status: 'success', data: { results: records }, ...extra });
}

/**
 * employeesDataSource() bound to the service at /api/employees: the schema reads the records from
 * `data.results` and the total from `totalRecCount` (see treeResponse()).
 */
export function remoteEmployees(options = {}) {
    return employeesDataSource({
        dataSource: '/api/employees',
        responseTotalRecCountKey: 'totalRecCount',
        schema: { fields: employeeFields(), searchField: 'data.results' },
        ...options,
    });
}

/**
 * Calls `toggleRow(rowId)` and resolves once the data source reports the record toggled, with what
 * it reports: `{ record, expanded, toggled }`. That is at once for records it has the children of,
 * and after the response when it loads them on demand.
 */
export function toggled(dataSource, rowId) {
    return new Promise((resolve) => {
        dataSource.toggleRow(rowId, { callback: (record, expanded, toggled) => resolve({ record, expanded, toggled }) });
    });
}

/**
 * Resolves the next time `dataSource` calls its `callback` option, which it does at the end of a
 * bind it starts by itself (toggleRow with `persistExpansionStates` binds again).
 */
export function nextBind(dataSource) {
    return new Promise((resolve) => {
        dataSource.settings.callback = resolve;
    });
}
