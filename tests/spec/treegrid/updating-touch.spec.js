// igTreeGridUpdating in a touch environment: the container of Done and Cancel also holds a button that
// adds a child to the edited row, disabled while a child that is not committed yet is edited, and it
// spans the width of the grid up to its vertical scrollbar.
//
// The tests fake a touch environment the way the product detects one: igGridUpdating reads
// `$.ig.util.isTouch` when the tree grid creates the feature, so it is true while each grid is created,
// and set back after each test.
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { tasksTreeGrid, treeGridOf } from './treegrid.js';
import { buttonContainer, touchAddChildButton } from './updating.js';

const $ = await loadIgnite({ modules: ['igTreeGridUpdating'] });

/** Whether a button of the Done and Cancel container is disabled, as igGridUpdating marks it. */
const isDisabled = ($button) => $button.hasClass('ui-state-disabled') && $button.hasClass('ui-iggrid-buttondisabled');

describe('igTreeGridUpdating in a touch environment', () => {
    let isTouch;

    beforeEach(() => {
        isTouch = $.ig.util.isTouch;
        $.ig.util.isTouch = true;
    });

    afterEach(() => {
        $.ig.util.isTouch = isTouch;
    });

    // Bug 217502.
    it('disables the add child button while a child that is not committed yet is edited, and enables it for a committed record', async () => {
        const $grid = await tasksTreeGrid({ width: '800px', autoCommit: false, features: [{ name: 'Updating', enableAddRow: true, enableAddChild: true }] });
        $grid.igTreeGridUpdating('addChild', { id: 100, tasks: 'Project Plan', start: '6/2/2014', finish: '8/22/2014', duration: '60d', progress: '32%' }, 1);

        $grid.igTreeGridUpdating('startEdit', 100);

        expect(touchAddChildButton($grid).is(':visible'), 'add child button').toBe(true);
        expect(isDisabled(touchAddChildButton($grid)), 'add child button disabled for record 100').toBe(true);

        $grid.igTreeGridUpdating('endEdit');
        $grid.igTreeGridUpdating('startEdit', 1);

        expect(isDisabled(touchAddChildButton($grid)), 'add child button disabled for record 1').toBe(false);
    });

    // Bug 217521: the container of Done and Cancel was cut off by the vertical scrollbar.
    it('spans the container of Done and Cancel over the width of the grid up to its vertical scrollbar', async () => {
        const $grid = await tasksTreeGrid({
            width: '800px', height: '300px', autoCommit: false, features: [{ name: 'Updating', enableAddRow: true, enableAddChild: true }],
        });
        const scroll = treeGridOf($grid).scrollContainer()[0];
        expect(scroll.offsetWidth - scroll.clientWidth, 'width of the vertical scrollbar').toBe($.ig.util.getScrollWidth());

        $grid.igTreeGridUpdating('startEdit', 0);

        const box = buttonContainer($grid)[0].getBoundingClientRect();
        const visible = scroll.getBoundingClientRect();
        expect(buttonContainer($grid).is(':visible'), 'Done and Cancel').toBe(true);
        expect(box.left, 'left edge').toBeCloseTo(visible.left, 0);
        expect(box.right, 'right edge').toBeCloseTo(visible.left + scroll.clientWidth, 0);
    });
});
