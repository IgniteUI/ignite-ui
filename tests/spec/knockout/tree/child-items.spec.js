// The igTree Knockout binding and child items: an item pushed to or removed from an observable array
// of children shows under each node that has the array, in every tree, and a child node added or
// removed with a tree's own addNode or removeAt is added to or removed from the array, and so from the
// other trees. In the view model of these specs the first and the sixth item have the same children;
// the reference list shows them.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { Item, itemsViewModel, namesOf } from './data.js';
import { DATA_TREES, bindOldView, boundIndexes, cleanViews, listNames, loadKnockoutTree, nodeTexts, sizes } from './tree.js';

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
});
