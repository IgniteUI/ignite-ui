// A fake of the OData service the old igCombo pages answered with mockjax (tests/unit/combo, the
// `http://localhost/api/invoices` handler), for `fakeRemote`:
//
//   await fakeRemote(ordersService());
//   const $combo = await createCombo({
//       dataSource: `${ORDERS_URL}?callback=?`, responseDataKey: 'd.results', textKey: 'ProductName',
//   });
//
// It answers like the old handler:
//
// - `{ d: { results: [records] } }`, so `responseDataKey: 'd.results'`;
// - with remote paging (load on demand sends `$skip`, `$top` and `$inlinecount=allpages`)
//   `{ d: { results: { Results: [page], Count: n } } }`, so `responseDataKey: 'd.results.Results'` and
//   `responseTotalRecCountKey: 'd.results.Count'`. Count is the number of matching records; the old
//   handler always sent the unfiltered total.
// - `$filter` with the clauses remote filtering sends for contains, startsWith, endsWith and
//   doesNotContain (`indexof(tolower(ProductName),'pav') ge 0`, …), joined with `and` or `or`. Any other
//   filter is answered with 400 and the filter in the body, so a spec that needs more finds out.
// - JSONP when the URL has `callback=?` (jQuery sends same-origin JSONP over XHR), JSON otherwise.
import { http, HttpResponse, jsonp } from '#harness';
import { orders } from './data.js';

/** The URL `ordersService` answers by default. */
export const ORDERS_URL = '/api/combo/orders';

const CLAUSE = /^(indexof|startswith|endswith)\((?:tolower\((\w+)\)|(\w+)),'((?:[^']|'')*)'\) (ge 0|eq -1|eq true)/;

function clauseTest([, fn, loweredField, field, quoted, comparison]) {
    const lower = Boolean(loweredField);
    const name = loweredField || field;
    const text = quoted.replace(/''/g, "'");
    const valueOf = (record) => {
        const value = String(record[name] ?? '');
        return lower ? value.toLowerCase() : value;
    };
    if (fn === 'indexof') {
        return comparison === 'eq -1' ? (record) => !valueOf(record).includes(text) : (record) => valueOf(record).includes(text);
    }
    return fn === 'startswith' ? (record) => valueOf(record).startsWith(text) : (record) => valueOf(record).endsWith(text);
}

/**
 * Turns an OData `$filter` of the clauses above into a predicate, with `and` before `or` as in
 * OData. Returns null for anything else.
 */
export function odataFilter(filter) {
    const groups = [[]];
    let rest = filter.trim();
    while (rest) {
        const match = CLAUSE.exec(rest);
        if (!match) {
            return null;
        }
        groups[groups.length - 1].push(clauseTest(match));
        rest = rest.slice(match[0].length);
        const logic = /^ (and|or) /.exec(rest);
        if (logic) {
            if (logic[1] === 'or') {
                groups.push([]);
            }
            rest = rest.slice(logic[0].length);
        } else if (rest) {
            return null;
        }
    }
    return (record) => groups.some((tests) => tests.every((test) => test(record)));
}

/**
 * A request handler that serves `records` (2155 `orders()` by default) at `url`.
 *
 * @param {object} [settings]
 * @param {object[]} [settings.records] The records to serve.
 * @param {string} [settings.url] The path to answer, `ORDERS_URL` by default.
 * @param {URL[]} [settings.requests] Receives the URL of every request, to assert what the combo asked for.
 * @param {Promise} [settings.until] Answers only once this settles: lets a test act while a
 *   request is pending (resolve it to answer), instead of a response delay.
 */
export function ordersService({ records = orders(), url = ORDERS_URL, requests, until } = {}) {
    return http.get(url, async ({ request }) => {
        const params = new URL(request.url).searchParams;
        requests?.push(new URL(request.url));
        if (until) {
            await until;
        }
        let matching = records;
        if (params.get('$filter')) {
            const test = odataFilter(params.get('$filter'));
            if (!test) {
                return new HttpResponse(`ordersService does not understand $filter=${params.get('$filter')}`, { status: 400 });
            }
            matching = records.filter(test);
        }
        let results = matching;
        if (params.get('$inlinecount') === 'allpages') {
            const skip = Number(params.get('$skip') ?? 0);
            const top = params.has('$top') ? Number(params.get('$top')) : matching.length;
            results = { Results: matching.slice(skip, skip + top), Count: matching.length };
        }
        const body = { d: { results } };
        return params.has('callback') ? jsonp(request, body) : HttpResponse.json(body);
    });
}
