// The igTree Knockout binding when Knockout cleans the tree's node (`ko.cleanNode`, which Knockout
// runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the tree is
// destroyed: no subscription to the view model's observables and no handler may outlive the tree, or
// the view model keeps the removed tree's nodes in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { Item, itemsViewModel, namesOf } from './data.js';
import { FIELDS, bindOldView, cleanViews, handlersOn, loadKnockoutTree, subscriptionCounts } from './tree.js';

const { ko } = await loadKnockoutTree();

afterEach(cleanViews);

/** The subscriptions of all the observables of the items, or of their `fields`, summed up. */
function itemSubscriptions(items, fields = FIELDS) {
    return items.reduce((sum, item) => sum + fields.reduce((count, field) => count + item[field].getSubscriptionsCount(), 0), 0);
}

/**
 * How many subscriptions the view model's observables have: `data` (the tree's data source), the
 * children of its first and sixth item (`hierarchicalData`), the observables of the items of `data`
 * and those of the children.
 */
function modelSubscriptions(model) {
    return {
        ...subscriptionCounts({ data: model.data, children: model.hierarchicalData }),
        'the items': itemSubscriptions(model.data()),
        'the children\'s items': itemSubscriptions(model.hierarchicalData()),
    };
}

/** What the items of `model` and the tree on `$tree` hold: `modelSubscriptions` and the number of handlers on the tree. */
function held(model, $tree) {
    return { ...modelSubscriptions(model), 'handlers on the tree': handlersOn($tree[0]).length };
}

const NONE = { data: 0, children: 0, 'the items': 0, 'the children\'s items': 0 };

/** The first tree of the old page (`tree1`), bound to a new view model. */
function bindTree(settings) {
    const model = itemsViewModel();
    const view = bindOldView(model, ['tree1'], settings);
    return { model, $tree: view.tree1, $root: view.root };
}

describe('igTree Knockout binding cleanup', () => {
    it('destroys the tree and removes its nodes when Knockout cleans its node', () => {
        const { $tree, $root } = bindTree();
        expect(treeParts($tree).nodes()).toHaveLength(18);

        ko.cleanNode($root[0]);

        expect($tree.igTree('instance')).toBeUndefined();
        expect(treeParts($tree).nodes()).toHaveLength(0);
        expect(handlersOn($tree[0])).toEqual([]);
    });

    it('leaves no subscription to the view model when Knockout cleans its node', () => {
        const { model, $root } = bindTree();
        expect(modelSubscriptions(model)).not.toEqual(NONE);

        ko.cleanNode($root[0]);

        expect(modelSubscriptions(model)).toEqual(NONE);
    });

    it('leaves no subscription to the view model and no handler when the tree is destroyed', () => {
        const { model, $tree } = bindTree({ clean: false });

        $tree.igTree('destroy');

        expect(modelSubscriptions(model)).toEqual(NONE);
        expect(handlersOn($tree[0])).toEqual([]);
    });

    it('does not call the destroyed tree when the view model changes its items', () => {
        const { model, $tree } = bindTree({ clean: false });
        $tree.igTree('destroy');

        expect(() => model.data.push(new Item(7, 'Seven description'))).not.toThrow();
    });

    it('lets Knockout clean the node of a tree that was destroyed', () => {
        const { $tree, $root } = bindTree({ clean: false });
        $tree.igTree('destroy');

        expect(() => ko.cleanNode($root[0])).not.toThrow();
    });

    it('adds no subscription to the items and no handler to the tree each time the view model\'s items change, and leaves none after Knockout cleans its node', () => {
        const { model, $tree, $root } = bindTree();
        const items = model.data().slice();
        const held = () => ({
            'the items': itemSubscriptions(items),
            'the children\'s items': itemSubscriptions(model.hierarchicalData()),
            'handlers on the tree': handlersOn($tree[0]).length,
        });
        model.data.push(new Item(7, 'Seven description'));
        const afterOneChange = held();

        model.data.push(new Item(8, 'Eight description'));
        model.data.push(new Item(9, 'Nine description'));

        expect(held()).toEqual(afterOneChange);

        model.hierarchicalData.push(new Item(7, 'Seven child'));
        ko.cleanNode($root[0]);

        expect(modelSubscriptions(model)).toEqual(NONE);
    });

    // Trees bound to the same items hold the same, however the items came into them. The calls of addNode
    // come last: a change through the view model renders nodes anew, with the bindings they need.
    it('holds no more after items are added through the view model and with addNode than a tree bound to the same items anew', () => {
        const { model, $tree } = bindTree();
        const t = treeParts($tree);
        model.data.push(new Item(7, 'Seven description'));
        model.hierarchicalData.push(new Item(7, 'Seven child'));

        $tree.igTree('addNode', new Item(8, 'Eight description'));
        $tree.igTree('addNode', new Item(9, 'Nine description', model.hierarchicalData), 3);
        $tree.igTree('addNode', new Item(8, 'Eight child'), t.node('0'));
        $tree.igTree('addNode', new Item(9, 'Nine child'), t.node('0'));

        const anew = itemsViewModel();
        anew.hierarchicalData.push(new Item(7, 'Seven child'), new Item(8, 'Eight child'), new Item(9, 'Nine child'));
        anew.data.splice(3, 0, new Item(9, 'Nine description', anew.hierarchicalData));
        anew.data.push(new Item(7, 'Seven description'), new Item(8, 'Eight description'));
        const { tree1 } = bindOldView(anew, ['tree1']);
        expect(namesOf(model.data)).toEqual(namesOf(anew.data));
        expect(namesOf(model.hierarchicalData)).toEqual(namesOf(anew.hierarchicalData));
        expect(held(model, $tree)).toEqual(held(anew, tree1));
    });

    it('holds no item and no array of children that others took the place of, once a node is added with addNode', () => {
        const { model, $tree } = bindTree();
        const handlers = handlersOn($tree[0]).length;
        const children = model.hierarchicalData;
        const [first, second] = model.data();
        const another = () => ko.observableArray(children().map((_, index) => new Item(index, `New ${index}`)));

        first.children = another();
        model.data()[5].children = another();
        model.data.splice(1, 1, new Item(22, 'Replacement'));
        $tree.igTree('addNode', new Item(7, 'Seven description'));

        expect(subscriptionCounts({ children })).toEqual({ children: 0 });
        expect(itemSubscriptions(children())).toBe(0);
        expect(itemSubscriptions([second])).toBe(0);
        expect(handlersOn($tree[0])).toHaveLength(handlers);
    });
});

/**
 * Ways to take nodes out of a tree: what, the tree of the old page, how (`remove`), and the same done to
 * the arrays of a view model that no tree is bound to yet (`take`). tree1 shows `data`, whose first and
 * sixth item have the same children, and tree5 `primaryData`, whose first and third have, by keys.
 */
const REMOVALS = [
    ['a root node with children', 'tree1', ($tree) => $tree.igTree('removeAt', '0'), (roots) => roots.splice(0, 1)],
    ['a root node without children', 'tree1', ($tree) => $tree.igTree('removeAt', '2'), (roots) => roots.splice(2, 1)],
    ['a child node', 'tree1', ($tree) => $tree.igTree('removeAt', '0_1'), (_, children) => children.splice(1, 1)],
    ['every child node, one by one', 'tree1', ($tree, model) => {
        while (model.hierarchicalData().length) {
            $tree.igTree('removeAt', '0_0');
        }
    }, (_, children) => children.splice(0)],
    ['every child node, one by one, before new ones are added with addNode', 'tree1', ($tree, model) => {
        // The sixth item has the same children.
        $tree.igTree('removeAt', '5');
        while (model.hierarchicalData().length) {
            $tree.igTree('removeAt', '0_0');
        }
        ['One new', 'Two new'].forEach((name, index) => $tree.igTree('addNode', new Item(index, name), treeParts($tree).node('0')));
    }, (roots, children) => [roots.splice(5, 1), children.splice(0, 6, new Item(0, 'One new'), new Item(1, 'Two new'))]],
    ['every child node, through the view model', 'tree1', (_, model) => model.hierarchicalData.removeAll(), (_, children) => children.splice(0)],
    ['every child node, through the view model, before new ones are pushed', 'tree1', (_, model) => {
        model.hierarchicalData.removeAll();
        ['One new', 'Two new'].forEach((name, index) => model.hierarchicalData.push(new Item(index, name)));
    }, (_, children) => children.splice(0, 6, new Item(0, 'One new'), new Item(1, 'Two new'))],
    ['nodes by their value', 'tree1', ($tree) => $tree.igTree('removeNodesByValue', '2'), (roots, children) => [roots, children].forEach((items) => items.splice(1, 1))],
    ['a root node by its key', 'tree5', ($tree) => $tree.igTree('removeAt', '2'), (roots) => roots.splice(1, 1)],
    ['a root node with children by its key', 'tree5', ($tree) => $tree.igTree('removeAt', '3'), (roots) => roots.splice(2, 1)],
    ['a child node by its key', 'tree5', ($tree) => $tree.igTree('removeAt', '3_2'), (_, children) => children.splice(1, 1)],
];

describe('igTree Knockout binding cleanup of removed nodes', () => {
    it.each(REMOVALS)('keeps no binding of %s that is removed', (_, name, remove, take) => {
        const [roots, children] = name === 'tree5' ? ['primaryData', 'hierarchicalData2'] : ['data', 'hierarchicalData'];
        const holds = (model, $tree) => ({
            ...subscriptionCounts({ roots: model[roots], children: model[children] }),
            'the root items': itemSubscriptions(model[roots]()),
            'the child items': itemSubscriptions(model[children]()),
            'handlers on the tree': handlersOn($tree[0]).length,
        });
        const model = itemsViewModel();
        const items = [...model[roots](), ...model[children]()];
        const view = bindOldView(model, [name]);

        remove(view[name], model);

        const anew = itemsViewModel();
        take(anew[roots](), anew[children]());
        const { [name]: $anew } = bindOldView(anew, [name]);
        const left = [...model[roots](), ...model[children]()];
        expect(left.map((item) => item.name())).toEqual([...anew[roots](), ...anew[children]()].map((item) => item.name()));
        expect(holds(model, view[name])).toEqual(holds(anew, $anew));
        // The nodes after a removed one read its key to find their own item, and stay subscribed to it; they are
        // in the tree. The removed node was subscribed to the other fields too.
        const removed = items.filter((item) => !left.includes(item));
        expect(itemSubscriptions(removed, name === 'tree5' ? ['name', 'url', 'image'] : FIELDS)).toBe(0);

        ko.cleanNode(view.root[0]);
        expect(subscriptionCounts({ roots: model[roots], children: model[children] })).toEqual({ roots: 0, children: 0 });
        expect(itemSubscriptions(items)).toBe(0);
    });
});
