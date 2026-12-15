// The igTree Knockout binding when Knockout cleans the tree's node (`ko.cleanNode`, which Knockout
// runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the tree is
// destroyed: no subscription to the view model's observables and no handler may outlive the tree, or
// the view model keeps the removed tree's nodes in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { Item, itemsViewModel } from './data.js';
import { FIELDS, bindOldView, cleanViews, handlersOn, loadKnockoutTree, subscriptionCounts } from './tree.js';

const { ko } = await loadKnockoutTree();

afterEach(cleanViews);

/** The subscriptions of all the observables of the items, summed up. */
function itemSubscriptions(items) {
    return items.reduce((sum, item) => sum + FIELDS.reduce((count, field) => count + item[field].getSubscriptionsCount(), 0), 0);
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

    // Known bug KO-TREE-BINDING-LEAK, #2537 (tests/README.md): the binding's dispose callback destroys
    // the tree, which removes its nodes, before Knockout cleans the element's descendants, so the
    // bindings on the nodes (igTreeNode) and on their lists of children (igTreeNodeCollection) are never
    // disposed and stay subscribed to the items and the arrays of children.
    it('leaves no subscription to the view model when Knockout cleans its node', () => {
        const { model, $root } = bindTree();
        expect(modelSubscriptions(model)).not.toEqual(NONE);

        ko.cleanNode($root[0]);

        expect(modelSubscriptions(model)).toEqual(NONE);
    });

    // Known bug KO-TREE-BINDING-LEAK, #2537 (tests/README.md): nothing disposes the bindings when the
    // tree is destroyed, so the igTree binding stays subscribed to the data source and the node bindings
    // to the items and the arrays of children.
    it('leaves no subscription to the view model and no handler when the tree is destroyed', () => {
        const { model, $tree } = bindTree({ clean: false });

        $tree.igTree('destroy');

        expect(modelSubscriptions(model)).toEqual(NONE);
        expect(handlersOn($tree[0])).toEqual([]);
    });

    // Known bug KO-TREE-BINDING-LEAK, #2537 (tests/README.md): the binding outlives the destroyed tree
    // and sets its dataSource option when the data source changes, which throws.
    it('does not call the destroyed tree when the view model changes its items', () => {
        const { model, $tree } = bindTree({ clean: false });
        $tree.igTree('destroy');

        expect(() => model.data.push(new Item(7, 'Seven description'))).not.toThrow();
    });

    // Known bug KO-TREE-BINDING-LEAK, #2537 (tests/README.md): the binding's dispose callback destroys
    // the tree again, which throws.
    it('lets Knockout clean the node of a tree that was destroyed', () => {
        const { $tree, $root } = bindTree({ clean: false });
        $tree.igTree('destroy');

        expect(() => ko.cleanNode($root[0])).not.toThrow();
    });

    // Known bug KO-TREE-REPLACED-NODES-LEAK, #2538 (tests/README.md): when the data source changes, the
    // binding binds the tree to it again, which renders new nodes, and binds the new nodes; nothing
    // disposes the bindings of the nodes it replaced, which stay subscribed to the items (until each of
    // them changes) and keep their handlers on the tree. The same for the children when an array of
    // children changes. The part after ko.cleanNode also needs the fix of KO-TREE-BINDING-LEAK.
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
});
