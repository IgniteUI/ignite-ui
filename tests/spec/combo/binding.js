// What the igCombo binding specs read: the records and the schema the combo's igDataSource holds
// after binding, and the values of the items it rendered. The combo turns whatever it is given as
// dataSource (an array, a function, a URL, the options of a <select>) into an igDataSource, which
// option('dataSource') then returns.
import { comboParts } from './combo.js';

/** The records the combo is bound to (its igDataSource's data view), in order. */
export function boundRecords($combo) {
    return $combo.igCombo('option', 'dataSource').dataView();
}

/** The fields of the schema the combo's igDataSource holds. */
export function schemaFields($combo) {
    return $combo.igCombo('option', 'dataSource').schema().schema.fields;
}

/** The value (`data-value`) of every rendered item, as the attribute holds it. */
export function itemValues($combo) {
    return comboParts($combo).items().get().map((item) => item.getAttribute('data-value'));
}
