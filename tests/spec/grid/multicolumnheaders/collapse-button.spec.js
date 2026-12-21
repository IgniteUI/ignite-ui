// igGridMultiColumnHeaders: the button in a collapsible multi-column header that collapses and
// expands it, and the events a click on it fires.
import { describe, expect, it } from 'vitest';
import { createGrid, delay, loadIgnite, recordEvents, waitForEvent } from '#harness';
import { customers } from './data.js';
import {
    clickCollapseButton, collapseButton, groupHeader, isGroupExpanded, shownColumnKeys,
} from './headers.js';

await loadIgnite({ modules: ['igGridMultiColumnHeaders'] });

const event = (name) => `iggridmulticolumnheaders${name}`;
const GROUP_EVENTS = ['groupcollapsing', 'groupcollapsed', 'groupexpanding', 'groupexpanded'].map(event);

/**
 * Company Information (expanded) over Company Name, which it hides when collapsed, and Contact
 * Name; Local Address (collapsed) over Address, which it hides when collapsed, and City.
 */
function customersGrid(multiColumnHeaders = {}) {
    return createGrid({
        width: '100%',
        height: '500px',
        autoGenerateColumns: false,
        dataSource: customers(),
        columns: [
            {
                headerText: 'Company Information', key: 'CompanyInfo',
                groupOptions: { expanded: true, allowGroupCollapsing: true },
                group: [
                    { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    { headerText: 'Contact Name', key: 'ContactName', dataType: 'string' },
                ],
            },
            {
                headerText: 'Local Address', key: 'LocalAddress',
                groupOptions: { expanded: false, allowGroupCollapsing: true },
                group: [
                    { headerText: 'Address', key: 'Address', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    { headerText: 'City', key: 'City', dataType: 'string' },
                ],
            },
        ],
        features: [{ name: 'MultiColumnHeaders', ...multiColumnHeaders }],
    });
}

/** Clicks the collapse button of a group and resolves once the group has collapsed or expanded. */
async function toggleWithButton($grid, groupKey) {
    const done = waitForEvent($grid, event(isGroupExpanded($grid, groupKey) ? 'groupcollapsed' : 'groupexpanded'));
    await clickCollapseButton($grid, groupKey);
    await done;
}

/** Whether a group is expanded, and the class of its collapse button. */
function buttonState($grid, groupKey) {
    return { expanded: isGroupExpanded($grid, groupKey), buttonClass: collapseButton($grid, groupKey).attr('class') };
}

describe('igGridMultiColumnHeaders collapse button', () => {
    it('collapses and expands its group and shows whether it is expanded', async () => {
        const $grid = await customersGrid();
        const expanded = { expanded: true, buttonClass: 'ui-iggrid-multiheader-expanded' };
        const collapsed = { expanded: false, buttonClass: 'ui-iggrid-multiheader-collapsed' };
        expect(buttonState($grid, 'CompanyInfo')).toEqual(expanded);
        expect(buttonState($grid, 'LocalAddress')).toEqual(collapsed);

        await toggleWithButton($grid, 'CompanyInfo');

        expect(buttonState($grid, 'CompanyInfo')).toEqual(collapsed);
        expect(shownColumnKeys($grid)).toEqual(['ContactName', 'City']);

        await toggleWithButton($grid, 'CompanyInfo');

        expect(buttonState($grid, 'CompanyInfo')).toEqual(expanded);
        expect(shownColumnKeys($grid)).toEqual(['CompanyName', 'ContactName', 'City']);
    });

    it('fires the collapsing, collapsed, expanding and expanded events with the group, its cell and the feature', async () => {
        const $grid = await customersGrid();
        const fired = recordEvents($grid, GROUP_EVENTS);

        for (let click = 0; click < 4; click += 1) {
            await toggleWithButton($grid, 'CompanyInfo');
        }

        expect(fired.map(({ type }) => type)).toEqual([...GROUP_EVENTS, ...GROUP_EVENTS]);
        const th = groupHeader($grid, 'CompanyInfo')[0];
        for (const { type, ui } of fired) {
            expect({ grid: ui.owner.grid.id(), column: ui.column.key, cells: ui.element.length }, type)
                .toEqual({ grid: $grid.attr('id'), column: 'CompanyInfo', cells: 1 });
            expect(ui.element[0], type).toBe(th);
        }
    });

    it.each([
        ['collapsing', 'groupCollapsing', 'CompanyInfo', true],
        ['expanding', 'groupExpanding', 'LocalAddress', false],
    ])('leaves the group as it is when %s is canceled', async (_, option, groupKey, expanded) => {
        const $grid = await customersGrid({ [option]: () => false });
        const fired = recordEvents($grid, GROUP_EVENTS);

        await clickCollapseButton($grid, groupKey);
        // The change would happen on a timer of 0 ms.
        await delay(50);

        expect(fired.map(({ type }) => type)).toEqual([event(option.toLowerCase())]);
        expect(isGroupExpanded($grid, groupKey)).toBe(expanded);
        expect(collapseButton($grid, groupKey).attr('class'))
            .toBe(expanded ? 'ui-iggrid-multiheader-expanded' : 'ui-iggrid-multiheader-collapsed');
        expect(shownColumnKeys($grid)).toEqual(['CompanyName', 'ContactName', 'City']);
    });

    // IgniteUI/igniteui-jquery#133, a jQuery 4 regression: the buttons are found by their
    // data-expanded-state attribute, which jQuery 4's .attr(name, false) removes, so a collapsed
    // group's button kept the "Expand" tooltip after it was expanded again.
    it('says what a click will do in its tooltip, also after the group is collapsed and expanded', async () => {
        const $grid = await customersGrid();
        const tooltips = () => ['CompanyInfo', 'LocalAddress'].map((key) => collapseButton($grid, key).parent('a').attr('title'));
        expect(tooltips()).toEqual(['Collapse', 'Expand']);

        await toggleWithButton($grid, 'CompanyInfo');
        await toggleWithButton($grid, 'LocalAddress');
        expect(tooltips()).toEqual(['Expand', 'Collapse']);

        await toggleWithButton($grid, 'CompanyInfo');
        await toggleWithButton($grid, 'LocalAddress');
        expect(tooltips()).toEqual(['Collapse', 'Expand']);
    });

    // IgniteUI/igniteui-jquery#133: changeLocale finds the buttons the same way, so on jQuery 4 it skipped
    // the button of a collapsed group.
    it('takes new tooltips from changeLocale, also on the button of a collapsed group', async () => {
        const $grid = await customersGrid();

        $grid.igGridMultiColumnHeaders('option', 'locale', { collapsedColumnIconTooltip: 'Open', expandedColumnIconTooltip: 'Close' });
        $grid.igGridMultiColumnHeaders('changeLocale');

        expect(['CompanyInfo', 'LocalAddress'].map((key) => collapseButton($grid, key).parent('a').attr('title')))
            .toEqual(['Close', 'Open']);
    });
});
