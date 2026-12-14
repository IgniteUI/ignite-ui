// igTree selection: selecting nodes through the API and with the mouse, what it reports as selected,
// and the events of it.
import { describe, expect, it } from 'vitest';
import { click, dblClickExactly, loadIgnite } from '#harness';
import { bigTreeMarkup, foods, levelBindings, listItems, nodeImage } from './data.js';
import { createTree, nodeObject, recordSnapshots, treeParts } from './tree.js';

await loadIgnite({ modules: ['igTree'] });

const NOTHING = { path: null, element: null, data: null, binding: null };

const bigTree = () => createTree({}, { markup: bigTreeMarkup() });

describe('igTree selection', () => {
    it('reports no selected node before one is selected, and ignores deselecting a node that is not', () => {
        const $tree = bigTree();
        const t = treeParts($tree);

        expect($tree.igTree('selectedNode')).toEqual(NOTHING);
        expect($tree.igTree('isSelected', t.node('0'))).toBe(false);

        $tree.igTree('deselect', t.node('0'));
        $tree.igTree('clearSelection');

        expect($tree.igTree('isSelected', t.node('0'))).toBe(false);
        expect($tree.igTree('selectedNode')).toEqual(NOTHING);
    });

    it('selects a node through the API and reports it as the selected node, with its path, element, data and binding', () => {
        const $tree = bigTree();
        const t = treeParts($tree);

        $tree.igTree('select', t.node('0'));

        expect($tree.igTree('isSelected', t.node('0'))).toBe(true);
        expect(t.selectedPaths()).toEqual(['0']);
        const selected = $tree.igTree('selectedNode');
        expect(selected.path).toBe('0');
        expect(selected.element[0]).toBe(t.node('0')[0]);
        expect(selected.binding).toBe($tree.igTree('option', 'bindings'));
        expect(selected.data).toMatchObject({ Text: 'node 1', ImageUrl: nodeImage('folder'), Nodes: expect.any(Array) });
        expect(selected.data).toBe($tree.igTree('nodeDataFor', '0'));
    });

    it('moves the selection to the node selected next, and keeps it when that node is selected again', () => {
        const $tree = bigTree();
        const t = treeParts($tree);
        $tree.igTree('select', t.node('0'));
        expect($tree.igTree('isSelected', t.node('1'))).toBe(false);

        $tree.igTree('select', t.node('1'));
        expect(t.selectedPaths()).toEqual(['1']);
        expect($tree.igTree('isSelected', t.node('0'))).toBe(false);
        expect($tree.igTree('isSelected', t.node('1'))).toBe(true);
        expect($tree.igTree('selectedNode').element[0]).toBe(t.node('1')[0]);

        $tree.igTree('select', t.node('1'));
        expect(t.selectedPaths()).toEqual(['1']);
        expect($tree.igTree('selectedNode').path).toBe('1');
    });

    it('deselects the selected node, and clears the selection', () => {
        const $tree = bigTree();
        const t = treeParts($tree);
        $tree.igTree('select', t.node('1'));

        $tree.igTree('deselect', t.node('1'));
        expect($tree.igTree('isSelected', t.node('1'))).toBe(false);
        expect(t.selectedPaths()).toEqual([]);
        expect($tree.igTree('selectedNode')).toEqual(NOTHING);

        $tree.igTree('select', t.node('1'));
        expect($tree.igTree('isSelected', t.node('1'))).toBe(true);

        $tree.igTree('clearSelection');
        expect($tree.igTree('isSelected', t.node('1'))).toBe(false);
        expect(t.selectedPaths()).toEqual([]);
        expect($tree.igTree('selectedNode')).toEqual(NOTHING);
    });

    it('selects a clicked node, moves the selection to the next node clicked, and keeps it when that one is clicked again', async () => {
        const $tree = bigTree();
        const t = treeParts($tree);

        await click(t.anchor('0'));
        expect($tree.igTree('isSelected', t.node('0'))).toBe(true);
        expect(t.selectedPaths()).toEqual(['0']);
        expect($tree.igTree('selectedNode')).toMatchObject({ path: '0', binding: $tree.igTree('option', 'bindings'), data: { Text: 'node 1' } });

        await click(t.anchor('1'));
        expect(t.selectedPaths()).toEqual(['1']);
        expect($tree.igTree('selectedNode').path).toBe('1');

        await click(t.anchor('1'));
        expect(t.selectedPaths()).toEqual(['1']);
        expect($tree.igTree('isSelected', t.node('1'))).toBe(true);

        $tree.igTree('deselect', t.node('1'));
        expect($tree.igTree('selectedNode')).toEqual(NOTHING);
        expect(t.selectedPaths()).toEqual([]);
    });

    it('fires nodeClick, then selectionChanging and selectionChanged, when a node is clicked', async () => {
        const $tree = createTree({}, { tag: 'ul', markup: listItems(bigTreeMarkup()) });
        const t = treeParts($tree);
        const fired = recordSnapshots($tree, ['igtreenodeclick', 'igtreeselectionchanging', 'igtreeselectionchanged'], (ui) => ({
            owner: ui.owner,
            ...(ui.node ? { node: nodeObject(ui.node) } : {}),
            ...(ui.selectedNodes ? { selectedNodes: ui.selectedNodes.map(nodeObject) } : {}),
            ...(ui.newNodes ? { newNodes: ui.newNodes.map(nodeObject) } : {}),
        }));
        const owner = $tree.igTree('instance');
        const node = { path: '0', element: t.node('0')[0], data: $tree.igTree('option', 'dataSource').root().data()[0], binding: $tree.igTree('option', 'bindings') };

        await click(t.anchor('0'));

        expect(fired).toEqual([
            { type: 'igtreenodeclick', owner, node },
            { type: 'igtreeselectionchanging', owner, selectedNodes: [NOTHING], newNodes: [node] },
            { type: 'igtreeselectionchanged', owner, selectedNodes: [node], newNodes: [node] },
        ]);
    });

    it('fires nodeDoubleClick with the node when it is double-clicked', async () => {
        const $tree = createTree({}, { tag: 'ul', markup: listItems(bigTreeMarkup()) });
        const t = treeParts($tree);
        const fired = recordSnapshots($tree, ['igtreenodedoubleclick', 'igtreeselectionchanged'], (ui) => ({ node: nodeObject(ui.path === undefined ? ui.newNodes[0] : ui) }));
        const node = { path: '0', element: t.node('0')[0], data: $tree.igTree('option', 'dataSource').root().data()[0], binding: $tree.igTree('option', 'bindings') };

        await dblClickExactly(t.anchor('0'));

        // The first click selects the node; the second, on the selected node, changes nothing.
        expect(fired).toEqual([
            { type: 'igtreeselectionchanged', node },
            { type: 'igtreenodedoubleclick', node },
        ]);
    });

    // Bug #203489: with a node content template, applyChangesToNode lost the selection and the focus.
    it('keeps a node selected and focused when changes are applied to it with a node content template', async () => {
        const $tree = createTree({ dataSource: foods(), checkboxMode: 'biState', bindings: levelBindings({ templates: true, targetKey: 'Target' }) });
        const t = treeParts($tree);
        await click(t.anchor('0'));
        expect($tree.igTree('isSelected', t.node('0'))).toBe(true);
        expect(t.focusedPath()).toBe('0');

        $tree.igTree('applyChangesToNode', t.node('0'), { Text: 'New Text', Value: 123 });

        expect(t.anchor('0').html()).toBe('<span>New Text: </span>123');
        expect($tree.igTree('isSelected', t.node('0'))).toBe(true);
        expect(t.selectedPaths()).toEqual(['0']);
        expect(t.focusedPath()).toBe('0');
        expect(document.activeElement).toBe(t.anchor('0')[0]);
    });
});
