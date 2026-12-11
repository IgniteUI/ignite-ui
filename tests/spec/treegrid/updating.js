// igTreeGridUpdating as the specs see it, on top of what igGridUpdating renders (grid/updating/updating.js,
// whose helpers work on a tree grid too): the add child button, the row in which a child record is
// added, the Done and Cancel buttons' container, and the names of the feature's events.
//
// What igTreeGridUpdating renders for a tree grid `<id>` (the grid's id: the `<table>`'s, also when the
// grid was created on a `<div>`):
// - With `enableAddChild` (the default), the add child button `<id>_updating_add_child_hover`: a `<span>`
//   with a plus icon, hidden until a row is hovered (or `showAddChildButtonFor` shows it), then at the
//   right edge of that row; a click starts adding a child record to the row. It is in the grid's
//   container, or with a height in the scroll container.
// - While a child record is added, a row of editors (`tr[data-new-row][data-child-row]`, without
//   `data-id`) at its level below the rows under its parent, with the Done and Cancel buttons below it.
// - In a touch environment (`$.ig.util.isTouch` when the grid is created), the Done and Cancel
//   buttons' container also holds a button that adds a child to the edited row,
//   `<id>_updating_add_child_touch` (and igGridUpdating's delete button), and spans the width of the
//   grid. A disabled button has `ui-state-disabled` and `ui-iggrid-buttondisabled`.
// - Its events fire as `igtreegridupdating<event>` (igGridUpdating's own as `iggridupdating<event>`).
import { treeGridOf } from './treegrid.js';

const jq = () => window.jQuery;

/** The type of an igTreeGridUpdating event as jQuery triggers it: `updatingEvent('rowAdded')`. */
export function updatingEvent(name) {
    return `igtreegridupdating${name.toLowerCase()}`;
}

/** The add child button that shows over the hovered row. */
export function addChildButton($grid) {
    return jq()(`#${treeGridOf($grid).id()}_updating_add_child_hover`);
}

/** The add child button next to Done and Cancel in a touch environment. */
export function touchAddChildButton($grid) {
    return jq()(`#${treeGridOf($grid).id()}_updating_add_child_touch`);
}

/** The row of editors shown while a child record is added; empty while none is. */
export function newChildRow($grid) {
    return treeGridOf($grid).element.children('tbody').children('tr[data-child-row]');
}

/** The container of the Done and Cancel buttons of row edit mode. */
export function buttonContainer($grid) {
    return treeGridOf($grid).container().find('.ui-iggrid-buttoncontainer');
}
