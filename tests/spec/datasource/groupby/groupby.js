// Data and helpers of the $.ig.DataSource group-by specs (the old QUnit page
// tests/unit/dataSource/groupby). They call `window.jQuery`, so a spec loads the data source with
// loadIgnite (see ../datasource.js) before it uses them.
//
// Grouping is part of sorting: a sorting expression with `isGroupBy: true` groups the records by its
// field, and the grouped expressions come first. Next to its data the data source then keeps the
// group-by data, groupByData(): for each group a group record (`__gbRecord: true`, with the group's
// value in `val`, its `level`, 0 for the outermost groups, its `id` and its records in `recs`),
// followed by its records or its subgroups and, with `groupby.summaries`, a summary record
// (`__gbSummaryRecord: true`, with the group's `id`, the group's value in `groupValue` and the values
// in `summaries`) at the bottom of the group, at the top or at both. visibleGroupByData() leaves out
// what collapsed groups hold, and groupByDataView() is the part of it on the current page.

/**
 * The product with the Id `id`, a record of the old page: it is called "product name <id>", has the
 * description "description 0" or "description 1" (id % 2), the Price 1, a Promotion when the Id is
 * odd, the Date `id` milliseconds after the epoch and the Category id % 3.
 */
export function product(id) {
    return {
        Id: id,
        ProductName: `product name ${id}`,
        ProductDescription: `description ${id % 2}`,
        Price: 1,
        Promotion: id % 2 === 1,
        Date: new Date(id),
        Category: { Id: id % 3, Name: `Category ${id % 3}` },
    };
}

/** The products of the Ids 0 to `count` - 1 (4 by default). */
export function products(count = 4) {
    return Array.from({ length: count }, (_, id) => product(id));
}

const FIELDS = ['Id', 'ProductName', 'ProductDescription', 'Price', 'Promotion', 'Date'];

/** Every field of products() but the category typed: the schema of most of the old page's summary tests. */
export const TYPED = { Id: 'number', ProductName: 'string', ProductDescription: 'string', Price: 'number', Promotion: 'bool', Date: 'date' };

/**
 * The types of the old page's first data source: the description and the price untyped, the date of
 * "datetime", which is not a type of the data source.
 */
export const BASIC = { Id: 'number', ProductName: 'string', Promotion: 'bool', Date: 'datetime' };

/** Only the Id typed. */
export const ID_TYPED = { Id: 'number' };

/** No field typed. */
export const UNTYPED = {};

/** Schema fields of products() (the category left out), with the type `types` gives each, if any. */
export function productFields(types = TYPED) {
    return FIELDS.map((name) => (types[name] ? { name, type: types[name] } : { name }));
}

/**
 * A data source (not bound) of products(), local sorting and filtering and the schema fields of
 * productFields(BASIC): the data source of the old page's first tests. `options` add to these or
 * replace them. With `grouped`, sorting expressions, it groups by them when it is bound: they are
 * set as its expressions and its default fields, one array for both, as the old page and the grid
 * set them. (Given as options, they would be two copies, and dataBind would then sort after it has
 * applied a default filter.)
 */
export function productsDataSource({ grouped, ...options } = {}) {
    const dataSource = new window.jQuery.ig.DataSource({
        schema: { fields: productFields(BASIC) },
        filtering: { type: 'local' },
        sorting: { type: 'local' },
        dataSource: products(),
        ...options,
    });
    if (grouped) {
        dataSource.settings.sorting.expressions = grouped;
        dataSource.settings.sorting.defaultFields = grouped;
    }
    return dataSource;
}

/**
 * A data source (not bound) of products(5) with the typed schema fields of productFields() and local
 * sorting, whose groups have the summaries of allSummaries(): the data source of the old page's
 * summary tests. `options` add to these or replace them; their `groupby` adds to these summaries.
 */
export function summarizedProducts({ groupby, ...options } = {}) {
    return new window.jQuery.ig.DataSource({
        schema: { fields: productFields() },
        sorting: { type: 'local' },
        dataSource: products(5),
        ...options,
        groupby: { summaries: allSummaries(), ...groupby },
    });
}

/**
 * The summaries of most of the old page's summary tests: each default summary of the Price, the
 * count of the name and of the Promotion, and the count, the earliest and the latest of the Date.
 */
export function allSummaries() {
    return [
        { field: 'Price', summaryFunctions: ['count', 'min', 'max', 'sum', 'avg'] },
        { field: 'ProductName', summaryFunctions: ['count'] },
        { field: 'Promotion', summaryFunctions: ['count'] },
        { field: 'Date', summaryFunctions: ['count', 'min', 'max'] },
    ];
}

/** Sorting expressions that group by each field in turn, in direction `dir`. */
export function groupedBy(fields, dir = 'asc') {
    return fields.map((fieldName) => ({ fieldName, isGroupBy: true, dir }));
}

/**
 * Sorting options that group by `expressions` when the data source is bound: as its expressions and
 * as its default fields, which dataBind sorts by (two copies; see productsDataSource()).
 */
export function boundGrouped(expressions) {
    return { type: 'local', expressions, defaultFields: expressions };
}

/**
 * What a list of group-by records (groupByDataView(), visibleGroupByData(), groupByData()) shows, one
 * entry per record: `<field>: <value>` for a group record (`Promotion: false`), `summary: <value>`
 * for a summary record of the group of that value and the Id of a data record. `groupKey` and
 * `summaryKey` name the properties that mark group and summary records, if the data source was given
 * other ones.
 */
export function layout(records, { groupKey = '__gbRecord', summaryKey = '__gbSummaryRecord' } = {}) {
    return records.map((record) => {
        if (record[groupKey]) {
            return `${record.fieldName}: ${record.val}`;
        }
        if (record[summaryKey]) {
            return `summary: ${record.groupValue}`;
        }
        return record.Id;
    });
}

/** The values of each summary record of `records`, by field, in their order. */
export function summaryValues(records) {
    return kinds(records).summaries.map((summary) => summary.summaries);
}

/** The group records, the summary records and the data records of `records`, each in their order. */
export function kinds(records, { groupKey = '__gbRecord', summaryKey = '__gbSummaryRecord' } = {}) {
    return {
        groups: records.filter((record) => record[groupKey]),
        summaries: records.filter((record) => !record[groupKey] && record[summaryKey]),
        records: records.filter((record) => !record[groupKey] && !record[summaryKey]),
    };
}

/** The id of the first group record of `fieldName` with the value `value` in the group-by data of `dataSource`. */
export function groupId(dataSource, fieldName, value) {
    return dataSource.groupByData().find((record) => record.__gbRecord && record.fieldName === fieldName && record.val === value).id;
}
