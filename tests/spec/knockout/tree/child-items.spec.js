// The igTree Knockout binding and child items: an item pushed to or removed from an observable array
// of children shows under each node that has the array, in every tree, and a child node added or
// removed with a tree's own addNode or removeAt is added to or removed from the array, and so from the
// other trees. In the view model of these specs the first and the sixth item have the same children;
// the reference list shows them.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { Item, itemsViewModel, namesOf } from './data.js';
import { DATA_TREES, bindOldView, bindView, boundIndexes, cleanViews, listNames, loadKnockoutTree, nodeTexts, sizes } from './tree.js';

await loadKnockoutTree();

afterEach(cleanViews);

/** The trees of `data` and the list of the first item's children, as the old tests had them. */
const VIEW = [...DATA_TREES, 'reference2'];

/**
 * How many children the first and the sixth node of each tree of `data` in `view` have, and how many
 * items the list of the children shows: `{ 0: { tree1, tree2, tree7, reference2 }, 5: { … } }`.
 */
function childSizes(view) {
    return { 0: sizes(view, VIEW, '0'), 5: sizes(view, VIEW, '5') };
}

/** The same `count` everywhere `childSizes` looks. */
function everywhere(count) {
    const one = { tree1: count, tree2: count, tree7: count, reference2: count };
    return { 0: one, 5: one };
}

/**
 * Expects every tree of `data` in `view` to show the items of the shared children under both parents,
 * in order, each child node bound to its item, and the list of the children to show them too.
 */
function expectChildrenInStep(view, model) {
    const items = model.hierarchicalData();
    const names = namesOf(model.hierarchicalData);
    expect(listNames(view.reference2), 'reference2').toEqual(names);
    for (const path of ['0', '5']) {
        expect(nodeTexts(view.tree1, path), `tree1 ${path}`).toEqual(names);
        expect(nodeTexts(view.tree2, path), `tree2 ${path}`).toEqual(names);
        expect(nodeTexts(view.tree7, path), `tree7 ${path}`).toEqual(names.map((name) => `Name: ${name}`));
        for (const name of DATA_TREES) {
            expect(boundIndexes(view[name], items, path), `${name} ${path}`).toEqual(items.map((_, index) => index));
        }
    }
}

describe('igTree Knockout binding: child items', () => {
    it('adds an item pushed to an array of children and child nodes added with addNode to that array and under both parents in every tree', () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);
        expect(childSizes(view)).toEqual(everywhere(6));

        model.hierarchicalData.push(new Item(1, 1));
        model.hierarchicalData.valueHasMutated();
        expect(childSizes(view)).toEqual(everywhere(7));
        expectChildrenInStep(view, model);

        // With the first tree's addNode, under its first node.
        view.tree1.igTree('addNode', new Item(1, 'New child'), treeParts(view.tree1).node('0'));
        expect(childSizes(view)).toEqual(everywhere(8));
        expect(namesOf(model.hierarchicalData)[7]).toBe('New child');
        expectChildrenInStep(view, model);

        // With the second tree's addNode, under its first node.
        view.tree2.igTree('addNode', new Item(1, 'New child'), treeParts(view.tree2).node('0'));
        expect(childSizes(view)).toEqual(everywhere(9));
        expect(namesOf(model.hierarchicalData)[8]).toBe('New child');
        expectChildrenInStep(view, model);
    });

    it('removes items removed from an array of children and child nodes removed with removeAt from that array and under both parents in every tree, and the expander with the last child', () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);

        // "One child", from the array.
        model.hierarchicalData.splice(0, 1);
        expect(childSizes(view)).toEqual(everywhere(5));
        expectChildrenInStep(view, model);

        // "Two child", with the first tree's removeAt.
        view.tree1.igTree('removeAt', '0_0');
        expect(childSizes(view)).toEqual(everywhere(4));
        expect(namesOf(model.hierarchicalData)).toEqual(['Three child', 'Four child', 'Five child', 'Six child']);
        expectChildrenInStep(view, model);

        // "Three child", with the second tree's removeAt.
        view.tree2.igTree('removeAt', '0_0');
        expect(childSizes(view)).toEqual(everywhere(3));
        expect(namesOf(model.hierarchicalData)).toEqual(['Four child', 'Five child', 'Six child']);
        expectChildrenInStep(view, model);

        // All the rest, from the array: the parents have no children and no expander any more.
        model.hierarchicalData.splice(0, 6);
        expect(childSizes(view)).toEqual(everywhere(0));
        for (const name of DATA_TREES) {
            for (const path of ['0', '5']) {
                expect(treeParts(view[name]).expander(path), `${name} ${path}`).toHaveLength(0);
            }
        }
    });

    it('binds the first child added with addNode to a child node without children, and the child added to it after', () => {
        const model = itemsViewModel();
        const leaf = new Item(7, 'Seven child', window.ko.observableArray([]));
        model.hierarchicalData.push(leaf);
        const view = bindOldView(model, ['tree1']);
        const t = treeParts(view.tree1);

        view.tree1.igTree('addNode', new Item(1, 'One grandchild'), t.node('0_6'));
        view.tree1.igTree('addNode', new Item(2, 'Two grandchild'), t.node('0_6'));
        expect(namesOf(leaf.children)).toEqual(['One grandchild', 'Two grandchild']);
        expect(nodeTexts(view.tree1, '0_6')).toEqual(['One grandchild', 'Two grandchild']);
        expect(boundIndexes(view.tree1, leaf.children(), '0_6')).toEqual([0, 1]);

        leaf.children()[0].name('Renamed');
        expect(nodeTexts(view.tree1, '0_6')).toEqual(['Renamed', 'Two grandchild']);
        leaf.children.push(new Item(3, 'Three grandchild'));
        expect(nodeTexts(view.tree1, '0_6')).toEqual(['Renamed', 'Two grandchild', 'Three grandchild']);
    });

    // The list of children that a root node gets with its first child is in no other bound list, which would bind
    // it. One root node has the array: the list of a second one would tell Knockout of the removed child. `names`
    // reads the array as a page's computed does.
    it.each([
        ['an index', 'tree1', 'data', 'hierarchicalData', '0', '0_0', '0_0'],
        ['a key', 'tree5', 'primaryData', 'hierarchicalData2', '1', '1_1', '1_11'],
    ])('binds the children added with addNode to a root node that lost its last child, and tells Knockout when one is removed by the path of %s', (_, name, roots, children, parent, last, added) => {
        const { ko } = window;
        const model = itemsViewModel();
        model[roots]().pop();
        model[children]().splice(1);
        const { [name]: $tree } = bindOldView(model, [name]);
        const t = treeParts($tree);
        const names = ko.computed(() => namesOf(model[children]));

        $tree.igTree('removeAt', last);
        $tree.igTree('addNode', new Item(11, 'One new'), t.node(parent));
        $tree.igTree('addNode', new Item(12, 'Two new'), t.node(parent));
        expect(nodeTexts($tree, parent)).toEqual(['One new', 'Two new']);
        expect(boundIndexes($tree, model[children](), parent)).toEqual([0, 1]);

        $tree.igTree('removeAt', added);
        expect(nodeTexts($tree, parent)).toEqual(['Two new']);
        expect(names()).toEqual(['Two new']);

        model[children]()[0].name('Renamed');
        model[children].push(new Item(13, 'Three new'));
        expect(nodeTexts($tree, parent)).toEqual(['Renamed', 'Three new']);
        names.dispose();
    });

    it.each([
        ['a root node without children', (item) => [item], () => {}],
        ['the first root node of an empty tree', () => [], ($tree, item) => $tree.igTree('addNode', item)],
    ])('binds the first children added with addNode to %s', (_, roots, add) => {
        const { ko } = window;
        const children = ko.observableArray([]);
        const item = new Item(1, 'Root', children);
        const { tree, list } = bindView({ children, data: ko.observableArray(roots(item)) }, `<div data-ref="tree" data-bind="igTree: { dataSource: data,
            bindings: { textKey: 'name', childDataProperty: 'children' } }"></div><ul data-ref="list" data-bind="foreach: children"><li data-bind="text: name"></li></ul>`);
        const t = treeParts(tree);
        add(tree, item);

        tree.igTree('addNode', new Item(1, 'One child'), t.node('0'));
        tree.igTree('addNode', new Item(2, 'Two child'), t.node('0'));
        tree.igTree('removeAt', '0_0');

        expect(boundIndexes(tree, children(), '0')).toEqual([0]);
        expect(nodeTexts(tree, '0')).toEqual(['Two child']);
        expect(list.children().text()).toBe('Two child');
    });

    // The tree gives such an item a plain array, which Knockout cannot follow.
    it.each([['a root node', '1'], ['a child node', '0_0']])('adds children with addNode to %s whose item has null for children', (_, path) => {
        const model = itemsViewModel();
        const { tree1 } = bindOldView(model, ['tree1']);
        const t = treeParts(tree1);

        tree1.igTree('addNode', new Item(1, 'One new'), t.node(path));
        tree1.igTree('addNode', new Item(2, 'Two new'), t.node(path));
        tree1.igTree('addNode', new Item(7, 'Seven description'));

        expect(nodeTexts(tree1, path)).toEqual(['One new', 'Two new']);
        expect(nodeTexts(tree1)).toEqual(namesOf(model.data));
    });

    it('follows only the new array of children once an item got another one and a node is added with addNode', () => {
        const { ko } = window;
        const model = itemsViewModel();
        const { tree1 } = bindOldView(model, ['tree1']);
        const first = model.data()[0];
        const old = model.hierarchicalData;

        // As many children as before, so that the tree keeps the nodes and only binds them to the new items.
        first.children = ko.observableArray(old().map((_, index) => new Item(index, `New ${index}`)));
        tree1.igTree('addNode', new Item(7, 'Seven description'));
        const names = () => namesOf(first.children);
        expect(nodeTexts(tree1, '0')).toEqual(['New 0', 'New 1', 'New 2', 'New 3', 'New 4', 'New 5']);
        expect(boundIndexes(tree1, first.children(), '0')).toEqual([0, 1, 2, 3, 4, 5]);

        // The old array is the sixth item's only now.
        old()[1].name('Old child');
        old.push(new Item(7, 'Seven child'));
        expect(nodeTexts(tree1, '0')).toEqual(names());
        expect(nodeTexts(tree1, '5')).toEqual(namesOf(old));

        first.children()[1].name('New child');
        first.children.push(new Item(7, 'Pushed'));
        tree1.igTree('addNode', new Item(8, 'Added'), treeParts(tree1).node('0'));
        expect(nodeTexts(tree1, '0')).toEqual(['New 0', 'New child', 'New 2', 'New 3', 'New 4', 'New 5', 'Pushed', 'Added']);
        expect(nodeTexts(tree1, '0')).toEqual(names());
        expect(nodeTexts(tree1, '5')).toEqual(namesOf(old));
    });

    // A node bound to another item keeps what jQuery has on it; cleaning it with Knockout would remove that too.
    it('keeps the nodes draggable when they are bound to the items of another array of children', () => {
        const { ko } = window;
        const model = itemsViewModel();
        const { tree } = bindView(model, `<div data-ref="tree" data-bind="igTree: { dataSource: data, dragAndDrop: true,
            bindings: { textKey: 'name', childDataProperty: 'children' } }"></div>`);
        const child = treeParts(tree).node('0_0');
        expect(child.hasClass('ui-draggable')).toBe(true);

        model.data()[0].children = ko.observableArray(model.hierarchicalData().map((_, index) => new Item(index, `New ${index}`)));
        tree.igTree('addNode', new Item(7, 'Seven description'));

        expect(treeParts(tree).node('0_0')[0]).toBe(child[0]);
        expect(nodeTexts(tree, '0')[0]).toBe('New 0');
        expect(child.hasClass('ui-draggable')).toBe(true);
        expect(() => tree.igTree('destroy')).not.toThrow();
    });

    // The tree takes the list of children out with the last child. One node of each tree has the array here: with
    // a second one, its list, which still shows the child, tells Knockout.
    it.each([
        ['an index', ['tree1', 'tree2', 'tree7', 'reference2'], 'data', 'hierarchicalData', '0', '0_0'],
        ['a key', ['tree5', 'tree6', 'reference5'], 'primaryData', 'hierarchicalData2', '1', '1_1'],
    ])('removes the last child, removed with removeAt by the path of %s, from every tree and list, and the expander', (_, names, roots, children, parent, path) => {
        const model = itemsViewModel();
        model[roots]().pop();
        model[children]().splice(1);
        const view = bindOldView(model, names);
        const trees = names.filter((name) => name.startsWith('tree'));
        const all = (count) => Object.fromEntries(names.map((name) => [name, count]));
        expect(sizes(view, names, parent)).toEqual(all(1));

        view[trees[0]].igTree('removeAt', path);

        expect(model[children]()).toEqual([]);
        expect(sizes(view, names, parent)).toEqual(all(0));
        for (const name of trees) {
            expect(treeParts(view[name]).expander(parent), name).toHaveLength(0);
        }
    });

    // A node whose array of children is empty has no list of them, whose binding shows the children of the others.
    // The first and the last node of each tree have the array.
    const INDEXES = { names: ['tree1', 'tree2', 'reference2'], children: 'hierarchicalData', nodes: ['0', '5'], child: '0_0' };
    const KEYS = { names: ['tree5', 'tree6', 'reference5'], children: 'hierarchicalData2', nodes: ['1', '3'], child: '1_1' };
    const removeLast = (array, $tree, { child }) => $tree.igTree('removeAt', child);
    const assign = (array, added) => array(added);
    const push = (array, added) => added.forEach((item) => array.push(item));
    const addNode = (array, added, $tree, node) => added.forEach((item) => $tree.igTree('addNode', item, treeParts($tree).node(node)));
    it.each([
        ['an array assigned after removeAt removed the last child', INDEXES, 1, removeLast, assign],
        ['items pushed after removeAt removed the last child', INDEXES, 1, removeLast, push],
        ['nodes added with addNode after removeAt removed the last child', INDEXES, 1, removeLast, addNode],
        ['an array assigned after removeAt removed the last child by its key', KEYS, 1, removeLast, assign],
        ['items pushed after removeAt removed the last child by its key', KEYS, 1, removeLast, push],
        ['nodes added with addNode after removeAt removed the last child by its key', KEYS, 1, removeLast, addNode],
        ['items pushed after the view model removed all the children', INDEXES, 6, (array) => array.removeAll(), push],
        ['items pushed to an array that was empty when the trees were bound', INDEXES, 0, () => {}, push],
    ])('shows %s in every tree and list, bound', (_, shared, count, empty, fill) => {
        const { names, nodes } = shared;
        const model = itemsViewModel();
        const array = model[shared.children];
        array().splice(count);
        const view = bindOldView(model, names);
        const trees = names.slice(0, 2);
        const expectInStep = () => {
            expect(listNames(view[names[2]])).toEqual(namesOf(array));
            for (const name of trees) {
                for (const node of nodes) {
                    expect(nodeTexts(view[name], node), `${name} ${node}`).toEqual(namesOf(array));
                    expect(boundIndexes(view[name], array(), node), `${name} ${node}`).toEqual(array().map((_, index) => index));
                    expect(treeParts(view[name]).expander(node), `${name} ${node}`).toHaveLength(array().length ? 1 : 0);
                }
            }
        };

        empty(array, view[trees[0]], shared);
        expect(array()).toEqual([]);
        expectInStep();

        fill(array, [new Item(21, 'One new'), new Item(22, 'Two new')], view[trees[0]], nodes[0]);
        expect(namesOf(array)).toEqual(['One new', 'Two new']);
        expectInStep();

        array()[0].name('Renamed');
        array.push(new Item(23, 'Three new'));
        expectInStep();

        array.removeAll();
        expectInStep();
        array([new Item(31, 'Again')]);
        expectInStep();
    });

    // Knockout applies the item to the node again when a child is removed, also the state of the checkbox it holds.
    const checkAndRemove = (checked, removed) => ($tree) => {
        $tree.igTree('checkNode', $tree.igTree('nodeFromElement', treeParts($tree).node(checked)));
        removed.forEach((path) => $tree.igTree('removeAt', path));
    };
    it.each([
        ['a checked node that loses its last child', 1, checkAndRemove('0', ['0_0']), { 0: 'off', 1: 'off' }],
        ['a node whose last child is moved to a checked node', 1, ($tree, model) => {
            $tree.igTree('checkNode', $tree.igTree('nodeFromElement', treeParts($tree).node('1')));
            $tree.igTree('addNode', model.data()[0].children()[0], treeParts($tree).node('1'));
            $tree.igTree('removeAt', '0_0');
        }, { 0: 'off', 1: 'on', '1_0': 'on', '1_1': 'on' }],
        ['a node that loses its only unchecked child', 2, checkAndRemove('0_0', ['0_1']), { 0: 'on', '0_0': 'on', 1: 'off' }],
        ['a node whose only child left is partially checked', 2, checkAndRemove('0_0_0', ['0_1']),
            { 0: 'partial', '0_0': 'partial', '0_0_0': 'on', '0_0_1': 'off', 1: 'off' }],
    ])('keeps the checkbox of %s right in triState mode, also when its item changes', (_, count, change, states) => {
        const { ko } = window;
        const item = (id, name, ...children) => new Item(id, name, ko.observableArray(children));
        const leaves = () => [item(111, 'One leaf'), item(112, 'Two leaf')];
        const children = [item(11, 'One child', ...(count > 1 ? leaves() : [])), item(12, 'Two child')].slice(0, count);
        const model = { data: ko.observableArray([item(1, 'One', ...children), item(2, 'Two', item(21, 'Other child'))]) };
        const { tree } = bindView(model, `<div data-ref="tree" data-bind="igTree: { dataSource: data, checkboxMode: 'triState',
            bindings: { textKey: 'name', childDataProperty: 'children' } }"></div>`);
        const shown = () => Object.fromEntries(Object.keys(states).map((path) => [path, treeParts(tree).checkState(path)]));

        change(tree, model);
        expect(shown()).toEqual(states);

        model.data()[0].name('Renamed');
        expect(nodeTexts(tree)).toEqual(['Renamed', 'Two']);
        expect(shown()).toEqual(states);
    });

    it('shows the items pushed to an empty array of children of a child node, and to those of the items pushed', () => {
        const { ko } = window;
        const model = itemsViewModel();
        const leaf = new Item(7, 'Seven child', ko.observableArray([]));
        model.hierarchicalData.push(leaf);
        const view = bindOldView(model, ['tree1', 'tree2']);

        const pushed = new Item(1, 'One grandchild', ko.observableArray([]));
        leaf.children.push(pushed);
        pushed.children.push(new Item(1, 'Below it'));

        for (const name of ['tree1', 'tree2']) {
            for (const parent of ['0', '5']) {
                expect(nodeTexts(view[name], `${parent}_6`), `${name} ${parent}`).toEqual(['One grandchild']);
                expect(nodeTexts(view[name], `${parent}_6_0`), `${name} ${parent}`).toEqual(['Below it']);
            }
        }
    });

    it('does not show the items pushed to the empty array of children an item had before it got another one, or none', () => {
        const { ko } = window;
        const model = itemsViewModel();
        model.hierarchicalData.removeAll();
        const old = model.hierarchicalData;
        const [first, , third] = model.data();
        third.children = old;
        const { tree1 } = bindOldView(model, ['tree1']);

        first.children = ko.observableArray([]);
        third.children = null;
        tree1.igTree('addNode', new Item(7, 'Seven description'));
        old.push(new Item(1, 'Old child'));
        first.children.push(new Item(1, 'New child'));

        expect(nodeTexts(tree1, '0')).toEqual(['New child']);
        expect(nodeTexts(tree1, '2')).toEqual([]);
        expect(nodeTexts(tree1, '5')).toEqual(['Old child']);
    });

    // The tree keeps its nodes in the old order then, so that a node's path leads to another item.
    it('adds no item pushed to an empty array of children to the array of another item once the items are in another order', () => {
        const { ko } = window;
        const model = itemsViewModel();
        const [first, second] = [new Item(1, 'One', ko.observableArray([])), new Item(2, 'Two', ko.observableArray([]))];
        model.data([first, second]);
        bindOldView(model, ['tree1']);

        model.data.reverse();
        first.children.push(new Item(1, 'One child'));

        expect(namesOf(first.children)).toEqual(['One child']);
        expect(second.children()).toEqual([]);
    });
});
