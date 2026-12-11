// igGridMultiColumnHeaders: collapsible multi-column headers (groupOptions), which show some of their
// columns when expanded and others when collapsed, and the methods that expand and collapse them.
import { describe, expect, it } from 'vitest';
import { createGrid, loadIgnite, recordEvents } from '#harness';
import { customers } from './data.js';
import { callGroupMethod, isGroupExpanded, shownColumnKeys } from './headers.js';

const $ = await loadIgnite({ modules: ['igGridMultiColumnHeaders'] });

const GROUP_EVENTS = ['groupcollapsing', 'groupcollapsed', 'groupexpanding', 'groupexpanded']
    .map((name) => `iggridmulticolumnheaders${name}`);

function customersGrid(columns) {
    return createGrid({
        width: '100%',
        height: '500px',
        autoGenerateColumns: false,
        dataSource: customers(),
        columns,
        features: [{ name: 'MultiColumnHeaders' }],
    });
}

/**
 * Address Information (expanded) over Local Address and Postal Code. Local Address (collapsed) is
 * hidden while Address Information is collapsed; it shows Address and City when expanded and Full
 * Local Addr, an unbound column, when collapsed.
 */
function addressColumns() {
    return [{
        headerText: 'Address Information', key: 'AddressInfo',
        groupOptions: { expanded: true, allowGroupCollapsing: true },
        group: [
            {
                headerText: 'Local Address', key: 'LocalAddress',
                groupOptions: { expanded: false, allowGroupCollapsing: true, hidden: 'parentcollapsed' },
                group: [
                    { headerText: 'Address', key: 'Address', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    { headerText: 'City', key: 'City', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    {
                        headerText: 'Full Local Addr', key: 'FullLocalAddr', dataType: 'string', unbound: true,
                        formula: (record) => `${record.Address}, ${record.City}`,
                        groupOptions: { hidden: 'parentexpanded' },
                    },
                ],
            },
            { headerText: 'Postal Code', key: 'PostalCode', dataType: 'string', width: '100px' },
        ],
    }];
}

/** Company Information (expanded) over Company Name, which it hides when collapsed, and Contact Name. */
function companyColumns() {
    return [{
        headerText: 'Company Information', key: 'CompanyInfo',
        groupOptions: { expanded: true, allowGroupCollapsing: true },
        group: [
            { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
            { headerText: 'Contact Name', key: 'ContactName', dataType: 'string' },
        ],
    }];
}

/** The keys of the columns the grid's `columns` option marks hidden. */
function hiddenColumnKeys($grid) {
    return $grid.igGrid('option', 'columns').filter((column) => column.hidden).map(({ key }) => key);
}

describe('igGridMultiColumnHeaders collapsible groups', () => {
    describe('refuse a group that would show no column', () => {
        const message = () => $.ig.igGridMultiColumnHeaders.locale.atLeastOneColumnShouldBeShownWhenCollapseOrExpand;

        it('when expanded', async () => {
            await expect(customersGrid([{
                headerText: 'Company Information',
                groupOptions: { expanded: false, allowGroupCollapsing: true },
                group: [
                    { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', groupOptions: { hidden: 'parentexpanded' } },
                    { headerText: 'Contact Name', key: 'ContactName', dataType: 'string', groupOptions: { hidden: 'parentexpanded' } },
                ],
            }])).rejects.toThrow(message());
        });

        it('when collapsed', async () => {
            await expect(customersGrid([{
                headerText: 'Company Information',
                groupOptions: { expanded: true, allowGroupCollapsing: true },
                group: [
                    { headerText: 'Company Name', key: 'CompanyName', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    { headerText: 'Contact Name', key: 'ContactName', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                ],
            }])).rejects.toThrow(message());
        });

        it('when collapsed, on the second level', async () => {
            await expect(customersGrid([{
                headerText: 'Address Information',
                group: [{
                    headerText: 'Local Address',
                    groupOptions: { expanded: true, allowGroupCollapsing: true },
                    group: [
                        { headerText: 'Address', key: 'Address', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                        { headerText: 'City', key: 'City', dataType: 'string', groupOptions: { hidden: 'parentcollapsed' } },
                    ],
                }],
            }])).rejects.toThrow(message());
        });
    });

    it('shows and hides the columns of nested groups as they expand and collapse', async () => {
        const $grid = await customersGrid(addressColumns());
        const expectShown = (keys) => {
            expect(shownColumnKeys($grid)).toEqual(keys);
            expect(hiddenColumnKeys($grid)).toEqual(['Address', 'City', 'FullLocalAddr', 'PostalCode'].filter((key) => !keys.includes(key)));
        };
        expectShown(['FullLocalAddr', 'PostalCode']);

        await callGroupMethod($grid, 'expandGroup', 'LocalAddress');
        expectShown(['Address', 'City', 'PostalCode']);

        await callGroupMethod($grid, 'collapseGroup', 'AddressInfo');
        expectShown(['PostalCode']);
        expect(isGroupExpanded($grid, 'LocalAddress')).toBe(true);

        await callGroupMethod($grid, 'expandGroup', 'AddressInfo');
        // Local Address comes back as it was before its parent collapsed: expanded.
        expectShown(['Address', 'City', 'PostalCode']);
        expect(isGroupExpanded($grid, 'LocalAddress')).toBe(true);
    });

    it('expands, collapses and toggles a group with its methods, without firing the group events', async () => {
        const $grid = await customersGrid(companyColumns());
        const fired = recordEvents($grid, GROUP_EVENTS);

        await callGroupMethod($grid, 'collapseGroup', 'CompanyInfo');
        expect(isGroupExpanded($grid, 'CompanyInfo')).toBe(false);
        expect(shownColumnKeys($grid)).toEqual(['ContactName']);

        await callGroupMethod($grid, 'expandGroup', 'CompanyInfo');
        expect(isGroupExpanded($grid, 'CompanyInfo')).toBe(true);
        expect(shownColumnKeys($grid)).toEqual(['CompanyName', 'ContactName']);

        await callGroupMethod($grid, 'toggleGroup', 'CompanyInfo');
        expect(isGroupExpanded($grid, 'CompanyInfo')).toBe(false);
        expect(shownColumnKeys($grid)).toEqual(['ContactName']);

        await callGroupMethod($grid, 'toggleGroup', 'CompanyInfo');
        expect(isGroupExpanded($grid, 'CompanyInfo')).toBe(true);
        expect(shownColumnKeys($grid)).toEqual(['CompanyName', 'ContactName']);

        // Events are for what the user does; the methods change the group on a timer.
        expect(fired.map(({ type }) => type)).toEqual([]);
    });
});
