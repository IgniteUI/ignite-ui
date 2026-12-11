// igTree with loadOnDemand on local data: it renders the children of a node when the node expands for
// the first time. Adding, removing and checking nodes that have not been rendered yet, and the events of
// rendering on demand.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { levelBindings, levels, smallTreeMarkup } from './data.js';
import { createTree, nodeObject, recordSnapshots, treeParts } from './tree.js';

await loadIgnite({ modules: ['igTree'] });

/** The 36 nodes of levels(), rendered on demand, with three-state checkboxes and drag and drop. */
const onDemandTree = () => createTree({
    dataSource: levels(),
    loadOnDemand: true,
    checkboxMode: 'triState',
    dragAndDrop: true,
    animationDuration: 0,
    bindings: levelBindings(),
});

describe('igTree loading on demand', () => {
    it('renders only the root nodes at first, and the children of a node when it expands', () => {
        const $tree = onDemandTree();
        const t = treeParts($tree);

        expect(t.paths()).toEqual(['0', '1', '2', '3', '4']);
        expect(t.childList('0').attr('data-populated')).toBe('false');
        expect(t.expanded('0')).toBe(false);
        expect($tree.igTree('isExpanded', t.node('0'))).toBe(false);

        $tree.igTree('toggle', t.node('0'));

        expect(t.expanded('0')).toBe(true);
        expect(t.childList('0').attr('data-populated')).toBe('true');
        expect(t.paths()).toEqual(['0', '0_0', '0_1', '1', '2', '3', '4']);
        expect(t.texts(t.children('0'))).toEqual(['Unit testing1', 'Unit testing1']);
        expect(t.childList('0_0').attr('data-populated')).toBe('false');

        $tree.igTree('expand', t.node('0_0'));
        expect(t.paths(t.children('0_0'))).toEqual(['0_0_0', '0_0_1']);
        expect(t.nodes()).toHaveLength(9);
    });

    it('loads the ancestors of a node in turn with expandToNode, and selects the node when asked to', () => {
        const $tree = onDemandTree();
        const t = treeParts($tree);

        $tree.igTree('expandToNode', '0_0');
        expect(t.expanded('0')).toBe(true);
        expect(t.expanded('0_0')).toBe(false);
        expect(t.nodes()).toHaveLength(7);

        $tree.igTree('expandToNode', '3_0_1', true);
        expect([t.expanded('3'), t.expanded('3_0')]).toEqual([true, true]);
        expect($tree.igTree('isSelected', t.node('3_0_1'))).toBe(true);
        expect(t.nodes()).toHaveLength(11);
    });

    it('renders the children of a checked node checked in triState mode', () => {
        const $tree = onDemandTree();
        const t = treeParts($tree);
        $tree.igTree('toggleCheckstate', t.node('0'));
        expect($tree.igTree('isChecked', t.node('0'))).toBe(true);

        $tree.igTree('expand', t.node('0'));
        expect([t.checkState('0_0'), t.checkState('0_1')]).toEqual(['on', 'on']);

        $tree.igTree('toggle', t.node('0_0'));
        expect([t.checkState('0_0_0'), t.checkState('0_0_1')]).toEqual(['on', 'on']);
        expect(t.checkState('1'), 'another root node').toBe('off');
    });

    // #1725: expanding a node after rendering its children on demand did not raise the events.
    it('fires nodeExpanding and nodeExpanded each time it renders the children of a node, also when the API expands it', () => {
        const $tree = onDemandTree();
        const t = treeParts($tree);
        const fired = recordSnapshots($tree, ['igtreenodeexpanding', 'igtreenodeexpanded'], (ui) => ({ path: ui.node.path }));

        $tree.igTree('expand', t.node('0'));
        $tree.igTree('toggle', t.node('0_0'));
        $tree.igTree('expandToNode', '3_0_1', true);

        expect(fired).toEqual(['0', '0_0', '3', '3_0'].flatMap((path) => [
            { type: 'igtreenodeexpanding', path },
            { type: 'igtreenodeexpanded', path },
        ]));

        // Expanding a node whose children are there through the API fires nothing.
        fired.length = 0;
        $tree.igTree('collapse', t.node('0'));
        $tree.igTree('expand', t.node('0'));
        expect(fired).toEqual([]);
        expect(t.expanded('0')).toBe(true);
    });

    it('fires nodePopulating and nodePopulated, then rendering and rendered, when it renders the children of a node', () => {
        const fired = [];
        const record = (event, ui) => fired.push({
            type: event.type,
            ...(ui.path === undefined ? {} : { node: nodeObject(ui) }),
            ...(ui.dataView ? { dataView: ui.dataView } : {}),
        });
        const $tree = createTree({
            loadOnDemand: true,
            nodePopulating: record,
            nodePopulated: record,
            rendering: record,
            rendered: record,
        }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);
        const rootData = $tree.igTree('option', 'dataSource').root().data();
        expect(fired).toEqual([
            { type: 'igtreerendering', dataView: rootData },
            { type: 'igtreerendered' },
        ]);
        expect(t.paths()).toEqual(['0']);

        fired.length = 0;
        $tree.igTree('toggle', t.node('0'));

        const node = { path: '0', element: t.node('0')[0], data: rootData[0], binding: $tree.igTree('option', 'bindings') };
        expect(fired).toEqual([
            { type: 'igtreenodepopulating', node },
            { type: 'igtreenodepopulated', node },
            { type: 'igtreerendering', dataView: rootData[0].Nodes },
            { type: 'igtreerendered' },
        ]);
        expect(fired[2].dataView).toBe(rootData[0].Nodes);
        expect(t.paths()).toEqual(['0', '0_0', '0_1', '0_2']);
    });

    describe('adding and removing nodes', () => {
        /** One node with one child, rendered on demand, with three-state checkboxes and drag and drop. */
        const smallOnDemandTree = () => createTree({
            dataSource: [{ Text: 'a', Children: [{ Text: 'b' }] }],
            loadOnDemand: true,
            dragAndDrop: true,
            checkboxMode: 'triState',
            animationDuration: 0,
            bindings: { textKey: 'Text', childDataProperty: 'Children' },
        });

        it('renders a node added to a node whose children are not rendered yet, and all its children when they are', () => {
            const $tree = smallOnDemandTree();
            const t = treeParts($tree);
            expect(t.paths()).toEqual(['0']);
            expect(t.childList('0').attr('data-populated')).toBe('false');

            $tree.igTree('addNode', { Text: 'c' }, t.node('0'));
            expect(t.texts()).toEqual(['a', 'c']);

            $tree.igTree('expand', t.node('0'));
            expect(t.childList('0').attr('data-populated')).toBe('true');
            expect(t.texts()).toEqual(['a', 'b', 'c']);
            expect(t.paths()).toEqual(['0', '0_0', '0_1']);
        });

        it('checks nodes added under a checked node, and updates the checkboxes of the parents when a node is removed', () => {
            const $tree = smallOnDemandTree();
            const t = treeParts($tree);
            $tree.igTree('toggleCheckstate', t.node('0'));
            $tree.igTree('addNode', { Text: 'c' }, t.node('0'));
            $tree.igTree('expand', t.node('0'));
            $tree.igTree('addNode', { Text: 'b1' }, t.node('0_0'));
            $tree.igTree('addNode', { Text: 'b2' }, t.node('0_0'));
            expect($tree.igTree('checkedNodes').map((node) => node.path)).toEqual(['0', '0_0', '0_0_0', '0_0_1', '0_1']);

            $tree.igTree('toggleCheckstate', t.node('0_0_0'));
            $tree.igTree('removeAt', '0_0_1');
            expect($tree.igTree('isChecked', t.node('0'))).toBe(false);
            expect($tree.igTree('partiallyCheckedNodes').map((node) => node.path)).toEqual(['0']);
            expect(t.checkState('0_0')).toBe('off');

            $tree.igTree('addNode', { Text: 'b3' }, t.node('0_0'));
            // Nothing to add: changes nothing.
            $tree.igTree('addNode', null, t.node('0_0'));
            expect(t.texts(t.children('0_0'))).toEqual(['b1', 'b3']);
            $tree.igTree('toggleCheckstate', t.node('0_0_0'));
            $tree.igTree('removeAt', '0_0_1');
            expect($tree.igTree('isChecked', t.node('0'))).toBe(true);
            expect($tree.igTree('isChecked', t.node('0_0'))).toBe(true);
        });

        it('removes the children of a node rendered on demand one by one, until the node is a leaf', () => {
            const $tree = onDemandTree();
            const t = treeParts($tree);
            $tree.igTree('expand', t.node('0'));

            $tree.igTree('removeAt', '0_0');
            expect(t.texts(t.children('0'))).toEqual(['Unit testing1']);
            $tree.igTree('removeAt', '0_0');

            expect($tree.igTree('children', t.node('0'))).toEqual([]);
            expect(t.expander('0')).toHaveLength(0);
            expect(t.childList('0')).toHaveLength(0);
            expect(t.node('0').hasClass('ui-igtree-node-nochildren')).toBe(true);
            expect($tree.igTree('nodeDataFor', '0')).not.toHaveProperty('Children');
        });
    });
});
