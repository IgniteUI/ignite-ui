// igCombo load on demand: the combo asks the service for a page of records at a time and appends
// the next page when the list nears its end, by scrolling or by the keyboard. Without virtualization
// with the default page (visibleItemsCount + 1 = 16), and with virtualization and a page size below
// the minimum of 5. The service is ordersService (remote.js); every expected record comes from
// orders().
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { click, fakeRemote, loadIgnite, press, waitForEvent } from '#harness';
import { comboParts, createCombo, dropDownSettled } from './combo.js';
import { orders } from './data.js';
import { ORDERS_URL, ordersService } from './remote.js';
import { orderLines, wheelList } from './virtualization.js';

await loadIgnite({ modules: ['igCombo'] });

// Item heights follow the line height; a whole number of pixels keeps the sizes exact.
beforeAll(() => {
    document.documentElement.style.fontSize = '16px';
    document.documentElement.style.lineHeight = '20px';
});

afterAll(() => {
    document.documentElement.style.fontSize = '';
    document.documentElement.style.lineHeight = '';
});

const JSONP_URL = `${ORDERS_URL}?callback=?`;

/** `$skip`/`$top` of each request. */
function pages(requests) {
    return requests.map((url) => `${url.searchParams.get('$skip')}/${url.searchParams.get('$top')}`);
}

async function openDropDown($combo) {
    $combo.igCombo('openDropDown');
    await dropDownSettled($combo, true);
}

describe('igCombo load on demand', () => {
    const NAMES = orders(80).map((record) => record.ProductName);

    /** The orders' product names, a page of 16 at a time, the drop-down in the combo. */
    async function loadOnDemandCombo(requests) {
        await fakeRemote(ordersService({ requests }));
        return createCombo({
            width: 200, height: 30, textKey: 'ProductName', dataSource: JSONP_URL,
            responseDataKey: 'd.results.Results', responseTotalRecCountKey: 'd.results.Count',
            animationShowDuration: 0, animationHideDuration: 0, dropDownAttachedToBody: false,
            loadOnDemandSettings: { enabled: true },
        });
    }

    it('shows 15 items of the first page of 16, the last below the edge of a list that scrolls', async () => {
        const $combo = await loadOnDemandCombo([]);
        const p = comboParts($combo);

        await openDropDown($combo);

        expect(p.itemTexts()).toEqual(NAMES.slice(0, 16));
        const itemHeight = p.items().last().outerHeight();
        expect(p.list().prop('clientHeight')).toBe(15 * itemHeight);
        expect(p.list().prop('scrollHeight')).toBe(16 * itemHeight);
    });

    it('appends the next page of 16 each time the list is scrolled to its end', async () => {
        const requests = [];
        const $combo = await loadOnDemandCombo(requests);
        const p = comboParts($combo);
        await openDropDown($combo);

        for (const count of [32, 48, 64, 80]) {
            const rendered = waitForEvent($combo, 'igcomboitemsrendered');
            $combo.igCombo('listScrollTop', p.list().prop('scrollHeight'));
            await rendered;

            expect(p.itemTexts()).toEqual(NAMES.slice(0, count));
        }
        expect(pages(requests)).toEqual(['0/16', '16/16', '32/16', '48/16', '64/16']);
    });
});

// R.K. 22nd of February #830: with a page size not above visibleItemsCount, the items of the first
// page fit and the list had nothing to scroll, so the next page never loaded.
describe('igCombo load on demand with virtualization and a small page size', () => {
    const LINES = orderLines(20);
    const ITEMS = LINES.map((record) => `${record.ProductName} (${record.QuantityPerUnit})`);

    /** The order lines, a page of 3 (raised to 5) at a time, with the templates of the old page. */
    async function smallPageCombo(requests) {
        await fakeRemote(ordersService({ records: orderLines(), requests }));
        return createCombo({
            animationShowDuration: 0, animationHideDuration: 0, loadOnDemandSettings: { enabled: true, pageSize: 3 },
            dataSource: JSONP_URL, valueKey: 'Line', textKey: 'Salesperson',
            responseDataKey: 'd.results.Results', responseTotalRecCountKey: 'd.results.Count',
            width: '400px', virtualization: true, autoComplete: true,
            headerTemplate: "<div class='dropDownHeaderFooter'>Available Products</div>",
            footerTemplate: "<div class='dropDownHeaderFooter'>Product Count: {0} / {3}</div>",
            itemTemplate: '<div>${ProductName} (${QuantityPerUnit})</div>',
            placeHolder: 'Please, select a product', highlightMatchesMode: 'startsWith', filteringCondition: 'startsWith',
        });
    }

    it('loads pages of 5 and shows a scrollbar for the 5 items, one item taller than they are', async () => {
        const requests = [];
        const $combo = await smallPageCombo(requests);
        const p = comboParts($combo);

        await openDropDown($combo);

        expect($combo.igCombo('option', 'loadOnDemandSettings').pageSize).toBe(5);
        expect(p.itemTexts()).toEqual(ITEMS.slice(0, 5));
        expect(p.footer().text()).toBe('Product Count: 5 / 2155');
        expect(p.scrollHolder().is(':visible')).toBe(true);
        const itemHeight = p.items().first().outerHeight();
        expect(p.scrollHolder().prop('clientHeight')).toBe(5 * itemHeight);
        expect(p.scroll().height()).toBe(6 * itemHeight);
        expect(pages(requests)).toEqual(['0/5']);
    });

    it('calls the callback given to openDropDown once the list is open', async () => {
        const $combo = await smallPageCombo([]);
        const p = comboParts($combo);
        const calls = [];

        $combo.igCombo('openDropDown', () => calls.push({ open: p.dropDown().is(':visible'), items: p.itemTexts() }));

        await expect.poll(() => calls).toHaveLength(1);
        expect(calls[0]).toEqual({ open: true, items: ITEMS.slice(0, 5) });
    });

    it('loads the next page when the mouse wheel turns over the items, and scrolls into it', async () => {
        const requests = [];
        const $combo = await smallPageCombo(requests);
        const p = comboParts($combo);
        await openDropDown($combo);

        await wheelList($combo, 1);

        await expect.poll(() => p.footer().text()).toBe('Product Count: 10 / 2155');
        expect(pages(requests)).toEqual(['0/5', '5/5']);

        // Two items down of the ten: the list shows the 3rd to the 7th, and asks for the third page.
        await wheelList($combo, 1);

        await expect.poll(() => p.itemTexts()).toEqual(ITEMS.slice(2, 7));
        await expect.poll(() => pages(requests)).toEqual(['0/5', '5/5', '10/5']);
    });

    it('loads the next page when Down Arrow reaches the last of the 5 items, and goes on into it', async () => {
        const requests = [];
        const $combo = await smallPageCombo(requests);
        const p = comboParts($combo);
        await click(p.input());
        await press('{ArrowDown}');
        await dropDownSettled($combo, true);

        await press('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}{ArrowDown}');

        expect($combo.igCombo('value')).toBe(5);
        await expect.poll(() => p.itemTexts()).toEqual(ITEMS.slice(0, 10));
        expect(pages(requests)).toEqual(['0/5', '5/5']);

        await press('{ArrowDown}');

        expect($combo.igCombo('activeIndex')).toBe(5);
        expect($combo.igCombo('value')).toBe(6);
        expect(p.text()).toBe(LINES[5].Salesperson);
    });
});
