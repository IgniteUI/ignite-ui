// igTreeGridFiltering as the treegrid specs see it. While a filter is applied, the tree grid shows the
// records that match it and the rows on the way to them (`displayMode: 'showWithAncestors'`, the
// default), or also the records under a match (`'showWithAncestorsAndDescendants'`), only levels
// `fromLevel` to `toLevel` being filtered. It marks the rows it renders: those of matching records with
// the class `ig-igtreegrid-filter-matching-row`, the others with
// `ui-igtreegrid-record-not-matchfiltering`, and it sets the flag named by its `matchFiltering` option
// (`__matchFiltering`) on the records of the data view that match. The number of matching records
// shows in the footer (`filterSummary` of grid/filtering/filter-row.js), or in the pager label with
// igTreeGridPaging.
import { filterSummary } from '../grid/filtering/filter-row.js';
import { isShown, rows } from './treegrid.js';

const jq = () => window.jQuery;

/** The classes igTreeGridFiltering gives the rows of matching records and of the others. */
function rowClasses() {
    const { recordMatchFiltering, recordNotMatchFiltering } = jq().ui.igTreeGridFiltering.prototype.css;
    return { match: recordMatchFiltering, other: recordNotMatchFiltering };
}

/** What a row shows of the filter: `'match'`, `'no match'`, or null when it is not marked. */
export function matchOf($row) {
    const { match, other } = rowClasses();
    if ($row.hasClass(match)) {
        return 'match';
    }
    return $row.hasClass(other) ? 'no match' : null;
}

/** The rows that are shown, in order, as `[record id, matchOf(row)]`. */
export function shownMatches($grid) {
    return rows($grid).get().filter((tr) => isShown(jq()(tr))).map((tr) => [Number(tr.getAttribute('data-id')), matchOf(jq()(tr))]);
}

/** The record ids of the shown rows that match the filter, in order. */
export function matchingIds($grid) {
    return shownMatches($grid).filter(([, match]) => match === 'match').map(([id]) => id);
}

/** The text of the filter summary ("3 matching records") while it is shown, or null when it is not. */
export function shownSummary($grid) {
    const $summary = filterSummary($grid);
    return $summary.is(':visible') ? $summary.text() : null;
}

/**
 * The records of the grid's data view (hierarchical: the roots, with their child records in
 * `childDataKey`), flattened in the order of the tree, as `[primary key, matches]`, `matches` being
 * the flag igTreeGridFiltering sets on the records that match.
 */
export function dataViewRecords($grid) {
    const grid = $grid.data('igTreeGrid');
    const { primaryKey, childDataKey } = grid.options;
    const flag = $grid.igTreeGridFiltering('option', 'matchFiltering');
    const flatten = (records) => records.flatMap((record) => [[record[primaryKey], !!record[flag]], ...flatten(record[childDataKey] ?? [])]);
    return flatten(grid.dataSource.dataView());
}
