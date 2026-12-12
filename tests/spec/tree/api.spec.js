// igTree methods that find nodes: by path, value, text and index, their parents and children, and the
// errors of the methods that need a node.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { foods, levelBindings, levels } from './data.js';
import { createTree, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

const foodTree = () => createTree({ dataSource: foods(), checkboxMode: 'triState', hotTracking: false });
const levelTree = () => createTree({ dataSource: levels(), bindings: levelBindings() }, { tag: 'ul' });
const pathsOf = (nodes) => nodes.map((node) => node.path);

describe('igTree node API', () => {
    it('returns the parent node element of a node, and null for a root node', () => {
        const $tree = foodTree();
        const t = treeParts($tree);

        expect($tree.igTree('parentNode', t.node('0_0')).attr('data-path')).toBe('0');
        expect($tree.igTree('parentNode', t.node('0_0_0')).attr('data-path')).toBe('0_0');
        expect($tree.igTree('parentNode', t.node('0'))).toBeNull();
    });

    it('returns an empty set for a path no node has, whose parent is null', () => {
        const $tree = foodTree();

        // Fish has no children.
        const $missing = $tree.igTree('nodeByPath', '0_1_0');

        expect($missing).toHaveLength(0);
        expect($tree.igTree('parentNode', $missing)).toBeNull();
    });

    it('finds the node elements with a value', () => {
        const $tree = levelTree();

        expect(treeParts($tree).paths($tree.igTree('nodesByValue', 0))).toEqual(['0']);
        expect(treeParts($tree).paths($tree.igTree('nodesByValue', 1))).toEqual(['0_0', '4_0']);
    });

    it('finds the nodes whose text contains a text, case sensitively, in the tree or under a node', () => {
        const $tree = levelTree();
        const first = treeParts($tree).node('0');

        const all = $tree.igTree('findNodesByText', 'Unit testing');
        expect(all).toHaveLength(36);
        expect(all[0].path).toBe('0');
        expect(pathsOf($tree.igTree('findNodesByText', 'Unit testing1'))).toEqual(['0_0', '0_1', '1_0']);
        expect(pathsOf($tree.igTree('findNodesByText', 'Unit testing2'))).toEqual(['0_0_0', '0_0_1', '0_1_0', '0_1_1', '1_0_0', '1_0_1']);
        expect(pathsOf($tree.igTree('findNodesByText', 'Unit testing1', first))).toEqual(['0_0', '0_1']);
        expect(pathsOf($tree.igTree('findNodesByText', 'Unit testing2', first))).toEqual(['0_0_0', '0_0_1', '0_1_0', '0_1_1']);
        expect($tree.igTree('findNodesByText', 'Unit Testing')).toEqual([]);
    });

    it('finds the immediate children of a node, or the root nodes, whose text contains a text', () => {
        const $tree = levelTree();
        const t = treeParts($tree);

        expect(pathsOf($tree.igTree('findImmediateNodesByText', 'Unit testing1', t.node('0')))).toEqual(['0_0', '0_1']);
        expect($tree.igTree('findImmediateNodesByText', 'Unit testing3', t.node('0'))).toEqual([]);
        expect(pathsOf($tree.igTree('findImmediateNodesByText', 'Unit testing'))).toEqual(['0', '1', '2', '3', '4']);
        expect($tree.igTree('findImmediateNodesByText', 'Unit testing1', t.node('0_0'))).toEqual([]);
        expect(pathsOf($tree.igTree('findImmediateNodesByText', 'Unit testing2', t.node('0_0')))).toEqual(['0_0_0', '0_0_1']);
    });

    it.each([
        { tree: 'on a <ul>', create: levelTree, children: 2 },
        { tree: 'on a <div>', create: foodTree, children: 5 },
    ])('returns the node element at an index among the children of a node or the root nodes ($tree)', ({ create, children }) => {
        const $tree = create();
        const t = treeParts($tree);

        expect(t.paths($tree.igTree('nodeByIndex', 0, t.node('0')))).toEqual(['0_0']);
        expect($tree.igTree('nodeByIndex', children, t.node('0'))).toHaveLength(0);
        expect(t.paths($tree.igTree('nodeByIndex', 1))).toEqual(['1']);
    });

    it('returns the node object of a node element: its path, element, data and binding', () => {
        const $tree = levelTree();
        const $element = $tree.find('li[data-path=0]');

        const node = $tree.igTree('nodeFromElement', $element);

        expect(Object.keys(node).sort()).toEqual(['binding', 'data', 'element', 'path']);
        expect(node.path).toBe('0');
        expect(node.element[0]).toBe($element[0]);
        expect(node.binding).toBe($tree.igTree('option', 'bindings'));
        expect(node.data).toBe($tree.igTree('option', 'dataSource').root().data()[0]);
    });

    it('returns the node objects of the children of a node, by its element or its path', () => {
        const $tree = levelTree();
        const t = treeParts($tree);

        expect(pathsOf($tree.igTree('children', t.node('0')))).toEqual(['0_0', '0_1']);
        expect(pathsOf($tree.igTree('children', t.node('0_0')))).toEqual(['0_0_0', '0_0_1']);
        expect(pathsOf($tree.igTree('childrenByPath', '0'))).toEqual(['0_0', '0_1']);
        expect(pathsOf($tree.igTree('childrenByPath', '0_0'))).toEqual(['0_0_0', '0_0_1']);
        expect($tree.igTree('childrenByPath', '0_0')[1].data).toBe($tree.igTree('nodeDataFor', '0_0_1'));
    });

    it.each([
        'toggleCheckstate', 'toggle', 'expand', 'collapse', 'parentNode', 'select', 'deselect', 'children',
        'isSelected', 'isExpanded', 'isChecked', 'checkState',
    ])('throws that the argument is not a node element when %s is called without one', (method) => {
        const $tree = createTree({ dataSource: levels(), loadOnDemand: true, checkboxMode: 'triState', dragAndDrop: true, bindings: levelBindings() });

        expect(() => $tree.igTree(method)).toThrow(new Error($.ig.Tree.locale.incorrectNodeObject));
    });

    it('throws that no node has the path when childrenByPath is called without one', () => {
        const $tree = createTree({ dataSource: levels(), loadOnDemand: true, bindings: levelBindings() });

        expect(() => $tree.igTree('childrenByPath')).toThrow(new Error(`${$.ig.Tree.locale.incorrectPath}undefined`));
    });
});
