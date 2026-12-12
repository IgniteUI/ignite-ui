// igTree expanding and collapsing nodes: with their expanders, through the API, one branch at a time,
// down to a node, and the events of it.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, waitForEvent } from '#harness';
import { bigTreeMarkup, listItems } from './data.js';
import { createTree, nodeObject, recordSnapshots, treeParts } from './tree.js';

await loadIgnite({ modules: ['igTree'] });

const EVENTS = ['igtreenodeexpanding', 'igtreenodeexpanded', 'igtreenodecollapsing', 'igtreenodecollapsed'];

describe('igTree expanding and collapsing', () => {
    it('toggles, expands and collapses a node through the API, in its expander and in its data', () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        const $node = $tree.igTree('nodeByPath', '1');
        const data = $tree.igTree('nodeDataFor', '1');
        const { expandedKey } = $tree.igTree('option', 'bindings');
        const state = () => [t.expanded('1'), data[expandedKey]];
        expect(state()).toEqual([false, false]);

        $tree.igTree('toggle', $node);
        expect(state(), 'toggled').toEqual([true, true]);

        $tree.igTree('toggle', $node);
        expect(state(), 'toggled back').toEqual([false, false]);

        $tree.igTree('collapse', $node);
        expect(state(), 'collapsed while collapsed').toEqual([false, false]);

        $tree.igTree('expand', $node);
        expect(state(), 'expanded').toEqual([true, true]);

        $tree.igTree('expand', $node);
        expect(state(), 'expanded while expanded').toEqual([true, true]);
    });

    it('collapses the expanded node of a level when another node of it expands, once singleBranchExpand is set', () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        const { expandedKey } = $tree.igTree('option', 'bindings');
        $tree.igTree('expand', t.node('1'));

        $tree.igTree('option', 'singleBranchExpand', true);
        $tree.igTree('expand', t.node('2'));

        expect([t.expanded('1'), $tree.igTree('nodeDataFor', '1')[expandedKey]]).toEqual([false, false]);
        expect([t.expanded('2'), $tree.igTree('nodeDataFor', '2')[expandedKey]]).toEqual([true, true]);
    });

    it('expands the ancestors of a node with expandToNode, and selects the node when asked to', async () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        const { expandedKey } = $tree.igTree('option', 'bindings');

        $tree.igTree('expandToNode', '0_4_0');

        expect([t.expanded('0'), t.expanded('0_4')]).toEqual([true, true]);
        expect([$tree.igTree('nodeDataFor', '0')[expandedKey], $tree.igTree('nodeDataFor', '0_4')[expandedKey]]).toEqual([true, true]);
        // Without the animation.
        await expect.poll(() => t.node('0_4_0').is(':visible')).toBe(true);
        expect($tree.igTree('isSelected', t.node('0_4_0'))).toBe(false);

        $tree.igTree('expandToNode', '0_4_1', true);

        expect([t.expanded('0'), t.expanded('0_4')]).toEqual([true, true]);
        expect($tree.igTree('isSelected', t.node('0_4_1'))).toBe(true);
        expect(t.selectedPaths()).toEqual(['0_4_1']);
    });

    it('toggles a node when its expander is clicked', async () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);

        await click(t.expander('1'));
        expect(t.expanded('1')).toBe(true);
        await expect.poll(() => t.childrenShown('1')).toBe(true);

        await click(t.expander('1'));
        expect(t.expanded('1')).toBe(false);
        await expect.poll(() => t.childrenShown('1')).toBe(false);

        await click(t.expander('1'));
        expect(t.expanded('1')).toBe(true);
    });

    it('collapses the expanded node of a level when the expander of another one is clicked, once singleBranchExpand is set', async () => {
        const $tree = createTree({ animationDuration: 0 }, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        await click(t.expander('1'));

        $tree.igTree('option', 'singleBranchExpand', true);
        await click(t.expander('2'));

        expect([t.expanded('1'), t.expanded('2')]).toEqual([false, true]);
        await expect.poll(() => [t.childrenShown('1'), t.childrenShown('2')]).toEqual([false, true]);
    });

    it('fires nodeExpanding and nodeExpanded for a clicked expander, and nodeCollapsing and nodeCollapsed for the node singleBranchExpand collapses', async () => {
        const $tree = createTree({ singleBranchExpand: true, animationDuration: 0 }, { tag: 'ul', markup: listItems(bigTreeMarkup()) });
        const t = treeParts($tree);
        const fired = recordSnapshots($tree, EVENTS, (ui) => ({ owner: ui.owner, node: nodeObject(ui.node) }));
        const owner = $tree.igTree('instance');
        const bindings = $tree.igTree('option', 'bindings');
        const rootData = $tree.igTree('option', 'dataSource').root().data();
        const node = (path, index) => ({ path, element: t.node(path)[0], data: rootData[index], binding: bindings });

        // The "ed" events fire when jQuery's animation of the children ends: even without a duration,
        // that can be in the next frame while another animation of the page runs.
        await click(t.expander('1'));
        await expect.poll(() => fired.length).toBe(2);
        expect(fired).toEqual([
            { type: 'igtreenodeexpanding', owner, node: node('1', 1) },
            { type: 'igtreenodeexpanded', owner, node: node('1', 1) },
        ]);

        fired.length = 0;
        await click(t.expander('2'));
        await expect.poll(() => fired.length).toBe(4);
        const types = fired.map((event) => `${event.type} ${event.node.path}`);
        expect([...types].sort()).toEqual(['igtreenodecollapsed 1', 'igtreenodecollapsing 1', 'igtreenodeexpanded 2', 'igtreenodeexpanding 2']);
        expect(types.indexOf('igtreenodecollapsing 1')).toBeLessThan(types.indexOf('igtreenodecollapsed 1'));
        expect(types.indexOf('igtreenodecollapsing 1')).toBeLessThan(types.indexOf('igtreenodeexpanding 2'));
        expect(types.indexOf('igtreenodeexpanding 2')).toBeLessThan(types.indexOf('igtreenodeexpanded 2'));
        for (const event of fired) {
            expect(event).toEqual({ type: event.type, owner, node: event.node.path === '1' ? node('1', 1) : node('2', 2) });
        }
    });

    it('fires nodeExpanded and nodeCollapsed once the animation has shown or hidden the children', async () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);

        const expanded = waitForEvent($tree, 'igtreenodeexpanded');
        await click(t.expander('1'));
        await expanded;
        expect(t.childList('1').is(':animated')).toBe(false);
        expect(t.childrenShown('1')).toBe(true);

        const collapsed = waitForEvent($tree, 'igtreenodecollapsed');
        await click(t.expander('1'));
        await collapsed;
        expect(t.childList('1').is(':animated')).toBe(false);
        expect(t.childrenShown('1')).toBe(false);
    });

    it('does not expand a node whose nodeExpanding handler cancels it', async () => {
        const $tree = createTree({ animationDuration: 0, nodeExpanding: () => false }, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        const expanded = recordSnapshots($tree, ['igtreenodeexpanded'], () => ({}));

        await click(t.expander('1'));

        expect(t.expanded('1')).toBe(false);
        expect(t.childrenShown('1')).toBe(false);
        expect(expanded).toEqual([]);
    });
});
