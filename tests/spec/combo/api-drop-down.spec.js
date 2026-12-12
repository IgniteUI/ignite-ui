// igCombo drop-down: which way it opens (dropDownOrientation, "auto" by the room in the window), and its
// header and footer templates, where they sit and what they show, also when changed at runtime.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { comboParts, createCombo, dropDownSettled } from './combo.js';
import { firstNames, loremItems, people } from './data.js';
import { members, placeAt, rectOf } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

// Item, header and footer heights follow the line height; whole pixels keep the sums exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

const BOTTOM = 'ui-igcombo-orientation-bottom';
const TOP = 'ui-igcombo-orientation-top';

async function open($combo) {
    $combo.igCombo('openDropDown');
    await dropDownSettled($combo, true);
}

async function close($combo) {
    $combo.igCombo('closeDropDown');
    await dropDownSettled($combo, false);
}

/** Expects the drop-down open below the box: its top edge at the box's bottom edge. */
function expectBelow(p) {
    expect(p.dropDown()[0]).toHaveClass(BOTTOM);
    expect(p.dropDown()[0]).not.toHaveClass(TOP);
    expect(rectOf(p.dropDown()).top).toBe(rectOf(p.box()).bottom);
}

/** Expects the drop-down open above the box: its bottom edge at the box's top edge. */
function expectAbove(p) {
    expect(p.dropDown()[0]).toHaveClass(TOP);
    expect(p.dropDown()[0]).not.toHaveClass(BOTTOM);
    expect(rectOf(p.dropDown()).bottom).toBe(rectOf(p.box()).top);
}

describe('igCombo dropDownOrientation', () => {
    // The old pages kept the drop-down in the combo; in <body> (the default) it is positioned on its own.
    describe.each([false, true])('auto, with dropDownAttachedToBody %s', (dropDownAttachedToBody) => {
        /** Nine names with a header and a footer: a drop-down of 11 lines (221 px). */
        function namesCombo() {
            return createCombo({
                dataSource: firstNames(), textKey: 'Name', valueKey: 'ID',
                headerTemplate: '<div><b>Header template</b></div>', footerTemplate: '<div><b>Footer template</b></div>',
                animationShowDuration: 0, animationHideDuration: 0, closeDropDownOnBlur: false, dropDownAttachedToBody,
            });
        }

        it('opens below a combo with room below it', async () => {
            const $combo = await namesCombo();
            placeAt($combo, 200);

            await open($combo);

            expectBelow(comboParts($combo));
        });

        it('opens above a combo with no room below it, and below again once there is room', async () => {
            const $combo = await namesCombo();
            const p = comboParts($combo);
            placeAt($combo, 200);
            await open($combo);
            const height = p.dropDown().outerHeight();
            await close($combo);

            placeAt($combo, window.innerHeight - p.box().outerHeight() - height + 20);
            await open($combo);
            expectAbove(p);
            expect(p.dropDown().outerHeight()).toBe(height);
            await close($combo);

            placeAt($combo, 200);
            await open($combo);
            expectBelow(p);
        });

        it('opens below a combo in the middle of the window, where it fits either way', async () => {
            const $combo = await namesCombo();
            placeAt($combo, 450);

            await open($combo);

            expectBelow(comboParts($combo));
            expect(rectOf(comboParts($combo).box()).top).toBeGreaterThan(comboParts($combo).dropDown().outerHeight());
        });
    });

    it('opens above with "top" though there is room below, and below once the option is set to "bottom"', async () => {
        const $combo = await createCombo({
            dataSource: people(), textKey: 'Name', valueKey: 'ID', animationShowDuration: 0, animationHideDuration: 0,
            dropDownAttachedToBody: false, dropDownOrientation: 'top',
        });
        const p = comboParts($combo);
        placeAt($combo, 300);

        await open($combo);
        expectAbove(p);

        $combo.igCombo('option', 'dropDownOrientation', 'bottom');
        await close($combo);
        await open($combo);

        expectBelow(p);
    });

    it('opens below a tall combo with virtualization at the top of the page', async () => {
        const $combo = await createCombo({
            dataSource: loremItems(), virtualization: true, textKey: 'name', valueKey: 'id', width: 200, height: 100,
            initialSelectedItems: [{ index: 0 }, { index: 1 }, { index: 2 }],
        });
        const p = comboParts($combo);

        await open($combo);

        expectBelow(p);
        expect(p.dropDown().parent()[0]).toBe(document.body);
        expect(rectOf(p.dropDown()).left).toBe(rectOf(p.box()).left);
    });
});

describe('igCombo header and footer templates', () => {
    it('opens with the header above the list and the footer below it, and keeps them in place while the list scrolls', async () => {
        const $combo = await createCombo({
            dataSource: loremItems(), textKey: 'name', valueKey: 'id', headerTemplate: 'Header', footerTemplate: 'Footer',
            closeDropDownOnBlur: false, dropDownOrientation: 'bottom',
        });
        const p = comboParts($combo);
        await open($combo);

        const header = rectOf(p.header());
        const list = rectOf(p.list());
        const footer = rectOf(p.footer());
        // One line each; the drop-down has a bottom border only.
        expect(header.height).toBe(20);
        expect(footer.height).toBe(20);
        expect(header.top).toBe(rectOf(p.dropDown()).top);
        expect(list.top).toBe(header.bottom);
        expect(footer.top).toBe(list.bottom);
        expect(rectOf(p.dropDown()).bottom).toBe(footer.bottom + 1);

        p.list().scrollTop(200);

        expect(p.list().scrollTop()).toBe(200);
        expect(rectOf(p.header())).toEqual(header);
        expect(rectOf(p.list())).toEqual(list);
        expect(rectOf(p.footer())).toEqual(footer);
    });

    it('renders the templates it is created with as the first and the last part of the drop-down', async () => {
        const $combo = await createCombo({
            dataSource: members(), textKey: 'Name', valueKey: 'ID', headerTemplate: 'Initial Header', footerTemplate: 'Initial Footer',
        });
        const p = comboParts($combo);

        expect(p.dropDown().children().get()).toEqual([p.header()[0], p.list()[0], p.footer()[0]]);
        expect(p.header().text()).toBe('Initial Header');
        expect(p.footer().text()).toBe('Initial Footer');
    });

    it('renders none when created again on the same element without templates', async () => {
        const $combo = await createCombo({
            dataSource: members(), textKey: 'Name', valueKey: 'ID', headerTemplate: 'Initial Header', footerTemplate: 'Initial Footer',
        });
        $combo.igCombo('destroy');

        $combo.igCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID' });

        const p = comboParts($combo);
        expect(p.dropDown().children().get()).toEqual([p.list()[0]]);
        expect(document.querySelectorAll('.ui-igcombo-header, .ui-igcombo-footer')).toHaveLength(0);
    });

    it('adds the templates set at runtime, and replaces them when they are set again', async () => {
        const $combo = await createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID' });
        const p = comboParts($combo);

        $combo.igCombo('option', 'headerTemplate', 'Test Header');
        $combo.igCombo('option', 'footerTemplate', 'Test Footer');
        expect(p.dropDown().children().get()).toEqual([p.header()[0], p.list()[0], p.footer()[0]]);
        expect(p.header().text()).toBe('Test Header');
        expect(p.footer().text()).toBe('Test Footer');

        $combo.igCombo('option', 'headerTemplate', '<div>Changed Header</div>');
        $combo.igCombo('option', 'footerTemplate', '<div>Changed Footer</div>');
        expect(p.dropDown().children().get()).toEqual([p.header()[0], p.list()[0], p.footer()[0]]);
        expect(p.header().html()).toBe('<div>Changed Header</div>');
        expect(p.footer().html()).toBe('<div>Changed Footer</div>');
    });

    it('fills in the record counts of the footer, also after the data source changes', async () => {
        const $combo = await createCombo({ dataSource: members(), textKey: 'Name', valueKey: 'ID' });
        const p = comboParts($combo);

        $combo.igCombo('option', 'footerTemplate', '<div>Total: {0} out of {1}</div>');
        expect(p.footer().text()).toBe('Total: 7 out of 7');

        const more = members().concat([
            { ID: 7, Name: 'Sarah Sharp1', Age: 19, Country: 'UK', SEQ: 107 },
            { ID: 8, Name: 'Sarah Sharp2', Age: 19, Country: 'UK', SEQ: 108 },
        ]);
        $combo.igCombo('option', 'dataSource', more);

        expect(p.footer().text()).toBe('Total: 9 out of 9');
        expect(p.items()).toHaveLength(9);
    });
});
