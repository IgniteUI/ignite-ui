// igCombo: filtering remote data. On the server (filteringType "remote"), with load on demand and
// either filtering type, locally with virtualization, while a response is still loading, and on a
// combo bound through dataSourceUrl. The service is ordersService (remote.js), with orders() as its
// records; every expected count is worked out from them.
import { describe, expect, it } from 'vitest';
import { click, fakeRemote, fixture, loadIgnite, nextFrame, recordEvents, waitForEvent } from '#harness';
import { closeWithButton, comboParts, createCombo, dropDownSettled, typeText } from './combo.js';
import { orders } from './data.js';
import { filterParams, heldOrdersService } from './filtering.js';
import { ORDERS_URL, ordersService } from './remote.js';

const $ = await loadIgnite({ modules: ['igCombo'] });

const JSONP_URL = `${ORDERS_URL}?callback=?`;
const PAVLOVA_FILTER = "indexof(tolower(ProductName),'pavlova') ge 0";

/** The product names of orders() that contain `text` (lower case), in their order. */
function productsContaining(text) {
    return orders().map((record) => record.ProductName).filter((name) => name.toLowerCase().includes(text));
}

/** A combo of the orders' product names, loaded from ordersService at once, filtered on the server. */
function remoteFilteringCombo(options = {}) {
    return createCombo({ dataSource: JSONP_URL, responseDataKey: 'd.results', textKey: 'ProductName', filteringType: 'remote', ...options });
}

/** A combo that loads the orders' product names a page (16) at a time. */
function loadOnDemandCombo(options = {}) {
    return createCombo({
        dataSource: JSONP_URL, responseDataKey: 'd.results.Results', responseTotalRecCountKey: 'd.results.Count',
        textKey: 'ProductName', loadOnDemandSettings: { enabled: true }, dropDownAttachedToBody: false, ...options,
    });
}

async function openDropDown($combo) {
    $combo.igCombo('openDropDown');
    await dropDownSettled($combo, true);
}

describe('igCombo filtering on the server', () => {
    it('asks the service for the matches of a text and shows them', async () => {
        const requests = [];
        await fakeRemote(ordersService({ requests }));
        const $combo = await remoteFilteringCombo();
        expect(comboParts($combo).items()).toHaveLength(orders().length);

        const rendered = waitForEvent($combo, 'igcomboitemsrendered');
        $combo.igCombo('filter', 'pavlova');
        await rendered;

        expect(comboParts($combo).itemTexts()).toEqual(productsContaining('pavlova'));
        expect(requests.map(filterParams)).toEqual([
            { filter: null, skip: null, top: null },
            { filter: PAVLOVA_FILTER, skip: null, top: null },
        ]);
    });

    // Bug 200569: with multiple selection, a text that ends with part of the item separator (", ")
    // stayed in the field when the drop-down closed.
    it('clears a text that ends with part of the item separator when the drop-down closes, with multiSelection', async () => {
        await fakeRemote(ordersService());
        const $combo = await remoteFilteringCombo({ textKey: 'Salesperson', multiSelection: { enabled: true } });

        const filtered = waitForEvent($combo, 'igcombofiltered');
        await typeText($combo, 'v,');
        await filtered;
        await dropDownSettled($combo, true);
        expect(comboParts($combo).text()).toBe('v,');

        await closeWithButton($combo);

        expect($combo.igCombo('dropDownOpened')).toBe(false);
        expect(comboParts($combo).text()).toBe('');
    });

    describe('when it loses focus while the matches of a typed text load', () => {
        /**
         * Types a text no product contains into `$combo`, with the answer held back, and moves the
         * focus to an input outside the combo while it is pending. Resolves once the drop-down has
         * closed, with what is needed to answer.
         */
        async function blurWhileLoading($combo) {
            const $outside = $('<input>').appendTo(fixture());
            const requests = [];
            const held = heldOrdersService({ requests });
            await fakeRemote(held.handler);

            await typeText($combo, 'qwerty');
            await expect.poll(() => requests.map(filterParams)).toEqual([
                { filter: "indexof(tolower(ProductName),'qwerty') ge 0", skip: null, top: null },
            ]);
            await dropDownSettled($combo, true);
            const loading = comboParts($combo).dropDown().find('.ui-igcombo-loading').length > 0;

            await click($outside);
            await dropDownSettled($combo, false);
            // Closing clears the filter, which asks for every item again.
            await expect.poll(() => requests).toHaveLength(2);
            return { held, loading };
        }

        /**
         * Answers the held requests and expects the drop-down to stay closed and the field empty when
         * the matches arrive (filtered). Resolves once the combo has rendered both answers.
         */
        async function answerAndExpectCleared($combo, held) {
            const rendered = recordEvents($combo, ['igcomboitemsrendered']);
            const filtered = waitForEvent($combo, 'igcombofiltered');
            held.release();
            await filtered;

            expect($combo.igCombo('dropDownOpened')).toBe(false);
            expect(comboParts($combo).text()).toBe('');
            await expect.poll(() => rendered).toHaveLength(2);
        }

        it('clears the text and closes the drop-down that typing opened', async () => {
            await fakeRemote(ordersService());
            const $combo = await remoteFilteringCombo();

            const { held } = await blurWhileLoading($combo);

            expect(comboParts($combo).text()).toBe('');
            await answerAndExpectCleared($combo, held);
        });

        it('clears the text and closes the drop-down that was open and showed it was loading', async () => {
            await fakeRemote(ordersService());
            const $combo = await remoteFilteringCombo();
            await openDropDown($combo);

            const { held, loading } = await blurWhileLoading($combo);

            expect(loading).toBe(true);
            expect(comboParts($combo).text()).toBe('');
            await answerAndExpectCleared($combo, held);
        });
    });
});

describe('igCombo filtering with load on demand', () => {
    it('filters only the page it loaded with filteringType "local", without asking the service', async () => {
        const requests = [];
        await fakeRemote(ordersService({ requests }));
        const $combo = await loadOnDemandCombo({ filteringType: 'local' });
        const p = comboParts($combo);
        await openDropDown($combo);
        const page = orders(16).map((record) => record.ProductName);
        expect(p.itemTexts()).toEqual(page);
        expect(p.list().prop('scrollHeight')).toBeGreaterThan(p.list().prop('clientHeight'));

        const filtered = waitForEvent($combo, 'igcombofiltered');
        await typeText($combo, 'an');
        await filtered;
        await nextFrame();

        expect(p.itemTexts()).toEqual(page.filter((name) => name.toLowerCase().includes('an')));
        // Every shown item fits: the list does not scroll.
        expect(p.list().prop('scrollHeight')).toBe(p.list().prop('clientHeight'));
        expect(requests).toHaveLength(1);
    });

    it('asks the service for the matches a page at a time with filteringType "remote"', async () => {
        const requests = [];
        await fakeRemote(ordersService({ requests }));
        const $combo = await loadOnDemandCombo({ filteringType: 'remote' });
        const p = comboParts($combo);
        await openDropDown($combo);
        const matches = productsContaining('pavlova');

        const filtered = waitForEvent($combo, 'igcombofiltered');
        $combo.igCombo('filter', 'pavlova', true);
        const { ui } = await filtered;

        expect(ui.elements).toHaveLength(16);
        expect(p.itemTexts()).toEqual(matches.slice(0, 16));

        // Scrolling to the end of the list loads the next page of matches.
        for (const count of [32, 48]) {
            $combo.igCombo('listScrollTop', p.list().prop('scrollHeight'));
            await expect.poll(() => p.itemTexts()).toEqual(matches.slice(0, count));
        }
        expect(requests.map(filterParams)).toEqual([
            { filter: null, skip: '0', top: '16' },
            { filter: PAVLOVA_FILTER, skip: '0', top: '16' },
            { filter: PAVLOVA_FILTER, skip: '16', top: '16' },
            { filter: PAVLOVA_FILTER, skip: '32', top: '16' },
        ]);
    });
});

describe('igCombo local filtering of remote data with virtualization', () => {
    it('filters every record it loaded, not only the rendered items, without asking the service', async () => {
        const requests = [];
        await fakeRemote(ordersService({ requests }));
        const $combo = await createCombo({
            dataSource: JSONP_URL, responseDataKey: 'd.results', textKey: 'ProductName', valueKey: 'ProductID',
            filteringType: 'local', virtualization: true,
        });

        $combo.igCombo('filter', 'pavlova');

        expect($combo.igCombo('filteredItems').map((item) => item.data.ProductName)).toEqual(productsContaining('pavlova'));
        expect($combo.igCombo('items')).toHaveLength(orders().length);
        expect(requests).toHaveLength(1);
    });
});

// Bug 189514: a combo with dataSourceUrl and no dataSource did not load its data. The combo requests
// dataSourceUrl as JSON (its data source type is "remoteUrl"), so the URL has no JSONP callback.
describe('igCombo bound through dataSourceUrl', () => {
    /** Orders by OrderID, loaded from dataSourceUrl, with virtualization. */
    async function urlCombo(requests) {
        await fakeRemote(ordersService({ requests }));
        return createCombo({ dataSourceUrl: ORDERS_URL, responseDataKey: 'd.results', textKey: 'ProductName', valueKey: 'OrderID', virtualization: true });
    }

    it('loads its items from dataSourceUrl and filters them where they are', async () => {
        const requests = [];
        const $combo = await urlCombo(requests);
        expect($combo.igCombo('option', 'dataSourceUrl')).toBe(ORDERS_URL);
        expect($combo.igCombo('option', 'dataSource')).not.toBeNull();
        expect($combo.igCombo('items')).toHaveLength(orders().length);

        await typeText($combo, 'pavlova');

        expect($combo.igCombo('filteredItems').map((item) => item.data.ProductName)).toEqual(productsContaining('pavlova'));
        expect(requests).toHaveLength(1);
    });

    it('takes validatorOptions after it is created', async () => {
        const $combo = await urlCombo([]);
        expect($combo.igCombo('option', 'validatorOptions')).toBeNull();
        expect($combo.igCombo('validator')).toBeFalsy();

        $combo.igCombo('option', 'validatorOptions', { required: true });

        expect($combo.igCombo('option', 'validatorOptions').required).toBe(true);
        expect($combo.igCombo('validator').isValid()).toBe(false);
    });

    // Bug 189915: an itemTemplate set after the combo was created did not change the items.
    it('renders its items with an itemTemplate set after it is created', async () => {
        const $combo = await urlCombo([]);

        $combo.igCombo('option', 'itemTemplate', '<span>Item text is ${ProductName}</span>');
        await openDropDown($combo);

        expect($combo.igCombo('items')[0].element.html()).toBe(`<span>Item text is ${orders(1)[0].ProductName}</span>`);
    });
});
