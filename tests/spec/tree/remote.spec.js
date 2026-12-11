// igTree with remote data and loadOnDemand: the requests it makes for the children of a node, the
// responses it understands (a response data key, OData's deferred children over JSONP) and a failed
// request.
import { describe, expect, it, onTestFinished } from 'vitest';
import { click, fakeRemote, http, HttpResponse, jsonp, loadIgnite, waitForEvent } from '#harness';
import { createRenderedTree, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

const BINDINGS = { textKey: 'Name', valueKey: 'Id', childDataProperty: 'Children' };

/** An item of the responses: `{ Id, Name, Description, Links }`, with `Children` when given. */
const item = (Id, Name, children) => ({
    Id, Name, Description: '', Links: { Self: `/api/items/${Id}` }, ...(children === undefined ? {} : { Children: children }),
});

/**
 * Collects the errors thrown outside the test until it ends (an exception in a callback of a request)
 * into the array it returns, so that the test can assert on them instead of Vitest reporting them as
 * unhandled errors of the whole file.
 */
function collectUncaughtErrors() {
    const errors = [];
    const onError = (event) => {
        errors.push(event.error ?? event.message);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    onTestFinished(() => window.removeEventListener('error', onError));
    return errors;
}

describe('igTree with remote data on demand', () => {
    // Bug 217440: the children loaded on demand ignored the responseDataKey.
    it('requests the children of a node from the dataSourceUrl and takes them from the responseDataKey', async () => {
        const requests = [];
        await fakeRemote(http.get('/api/items', ({ request }) => {
            const params = new URL(request.url).searchParams;
            requests.push(params);
            return HttpResponse.json({ Items: params.has('path') ? [item('1', 'Child1'), item('3', 'Child3')] : [item('1', 'PARENT', [])] });
        }));
        const $tree = await createRenderedTree({
            dataSourceUrl: '/api/items', dataSourceType: 'remoteUrl', loadOnDemand: true, responseDataKey: 'Items', bindings: BINDINGS,
        });
        const t = treeParts($tree);
        expect(t.texts()).toEqual(['PARENT']);
        expect(requests).toHaveLength(1);

        const populated = waitForEvent($tree, 'igtreenodepopulated');
        await click(t.expander('0'));
        const { ui } = await populated;

        expect(ui.data.Children.map((child) => child.Name)).toEqual(['Child1', 'Child3']);
        expect(requests).toHaveLength(2);
        expect(requests[1].get('path')).toBe('0/@Children');
        expect(requests[1].get('depth')).toBe('0');
        expect(requests[1].get('binding')).toContain('textKey:Name');
        expect(t.texts(t.children('0'))).toEqual(['Child1', 'Child3']);
        expect(t.expanded('0')).toBe(true);
        expect(t.childList('0').attr('data-populated')).toBe('true');
        expect(t.childList('0').children('li[data-role=loading]')).toHaveLength(0);
    });

    it('requests the deferred children of OData over JSONP, checked in triState mode when their parent is', async () => {
        const requests = [];
        await fakeRemote(http.get('/api/jsonpitems', ({ request }) => {
            const params = new URL(request.url).searchParams;
            requests.push(params);
            if (params.has('$callback')) {
                return jsonp(request, { Items: [item('1', 'Child1'), item('3', 'Child3')] }, { callbackParam: '$callback' });
            }
            return HttpResponse.json({ Items: [item('1', 'PARENT', { __deferred: { uri: '/api/jsonpitems' } })] });
        }));
        const $tree = await createRenderedTree({
            dataSourceUrl: '/api/jsonpitems', dataSourceType: 'remoteUrl', loadOnDemand: true, dragAndDrop: true,
            checkboxMode: 'triState', responseDataKey: 'Items', bindings: BINDINGS,
        });
        const t = treeParts($tree);
        expect(t.texts()).toEqual(['PARENT']);
        expect(t.expander('0')).toHaveLength(1);

        await click(t.checkboxIcon('0'));
        const populated = waitForEvent($tree, 'igtreenodepopulated');
        await click(t.expander('0'));
        const { ui } = await populated;

        expect(requests[1].get('$format')).toBe('json');
        expect(ui.data.Children.map((child) => child.Name)).toEqual(['Child1', 'Child3']);
        expect(t.texts(t.children('0'))).toEqual(['Child1', 'Child3']);
        expect([t.checkState('0_0'), t.checkState('0_1')]).toEqual(['on', 'on']);
        // Drag and drop reaches the loaded nodes.
        expect(t.node('0_0').draggable('instance')).toBeDefined();
    });

    // Known bug TREE-LOD-FAILED-REQUEST, #2427 (tests/README.md): when a request for the children of a
    // node fails, the tree throws the error from the response's callback and never clears the node it was
    // loading, so it ignores every later request: no other node loads its children again.
    it('still loads the children of other nodes after a request for the children of a node failed', async () => {
        const errors = collectUncaughtErrors();
        await fakeRemote(http.get('/api/items', ({ request }) => {
            const params = new URL(request.url).searchParams;
            if (!params.has('path')) {
                return HttpResponse.json({ Items: [item('1', 'Broken', []), item('2', 'Working', [])] });
            }
            return params.get('path').startsWith('0')
                ? new HttpResponse('Server error', { status: 500 })
                : HttpResponse.json({ Items: [item('21', 'Child')] });
        }));
        const $tree = await createRenderedTree({
            dataSourceUrl: '/api/items', dataSourceType: 'remoteUrl', loadOnDemand: true, responseDataKey: 'Items', bindings: BINDINGS,
        });
        const t = treeParts($tree);

        await click(t.expander('0'));
        await expect.poll(() => errors.length).toBe(1);
        expect(String(errors[0])).toContain($.ig.Tree.locale.errorOnRequest);

        await click(t.expander('1'));
        await expect.poll(() => t.texts(t.children('1'))).toEqual(['Child']);
    });
});
