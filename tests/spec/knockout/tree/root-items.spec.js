// The igTree Knockout binding and the root items: an item pushed to or removed from the view model's
// observable array shows in every tree bound to it, and a root node added or removed with a tree's own
// addNode or removeAt is added to or removed from the view model, and so from the other trees. The
// reference lists show what the view model holds.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { ADDED_LINK, IMAGE, Item, itemsViewModel, namesOf } from './data.js';
import {
    DATA_TREES, bindOldView, boundIndexes, cleanViews, dataTreesAt, enterItem, enteredFields, listItems, listNames, loadKnockoutTree, nodeShows,
    nodeTexts, shownByDataTrees, sizes,
} from './tree.js';

await loadKnockoutTree();

afterEach(cleanViews);

/** The trees of `data` and the list of its items, as the old tests had them. */
const VIEW = [...DATA_TREES, 'reference'];

/**
 * Expects the trees of `data` in `view` to show the items of the view model's `data`, in its order,
 * each root node bound to its item, and the reference list to show them too.
 */
function expectRootsInStep(view, model) {
    const names = namesOf(model.data);
    expect(nodeTexts(view.tree1), 'tree1').toEqual(names);
    expect(nodeTexts(view.tree2), 'tree2').toEqual(names);
    expect(nodeTexts(view.tree7), 'tree7').toEqual(names.map((name) => `Name: ${name}`));
    for (const name of DATA_TREES) {
        expect(boundIndexes(view[name], model.data()), name).toEqual(model.data().map((_, index) => index));
    }
    expect(listNames(view.reference), 'reference').toEqual(names);
}

/** Expects every tree of `data` in `view` to show the first item's children under the node at `path`. */
function expectSharedChildrenAt(view, model, path) {
    const names = namesOf(model.hierarchicalData);
    expect(nodeTexts(view.tree1, path), 'tree1').toEqual(names);
    expect(nodeTexts(view.tree2, path), 'tree2').toEqual(names);
    expect(nodeTexts(view.tree7, path), 'tree7').toEqual(names.map((name) => `Name: ${name}`));
}

describe('igTree Knockout binding: root items', () => {
    it('adds an item pushed to the view model and root nodes added with addNode, at the end and at an index, to every tree and to the view model, and shows what the user enters for them', async () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);
        const all = (count) => ({ tree1: count, tree2: count, tree7: count, reference: count });

        // An item pushed to the view model, with the children of the first item.
        model.data.push(new Item(10, 'View Model Data', model.hierarchicalData, ADDED_LINK, IMAGE));
        expect(sizes(view, VIEW)).toEqual(all(7));
        expectSharedChildrenAt(view, model, '6');

        await enterItem(listItems(view.reference).last(), enteredFields(55));
        expect(dataTreesAt(view, '6')).toEqual(shownByDataTrees(enteredFields(55)));

        // A root node added with the first tree's addNode, with the same children.
        const added = new Item(5, 'Tree Added Data', model.hierarchicalData, ADDED_LINK, IMAGE);
        view.tree1.igTree('addNode', added);
        expect(model.data()).toHaveLength(8);
        expect(model.data()[7]).toBe(added);
        expect(sizes(view, VIEW)).toEqual(all(8));
        expectSharedChildrenAt(view, model, '7');
        expectRootsInStep(view, model);

        await enterItem(listItems(view.reference).last(), enteredFields(56));
        expect(dataTreesAt(view, '7')).toEqual(shownByDataTrees(enteredFields(56)));

        // A root node added with the first tree's addNode at the index 3.
        const inserted = new Item(5, 'Added at index', model.hierarchicalData, ADDED_LINK, IMAGE);
        view.tree1.igTree('addNode', inserted, 3);
        expect(model.data()).toHaveLength(9);
        expect(model.data()[3]).toBe(inserted);
        expect(sizes(view, VIEW)).toEqual(all(9));
        expect(nodeShows(view.tree1, '3').text).toBe('Added at index');
        expect(nodeShows(view.tree2, '3').text).toBe('Added at index');
        expect(nodeShows(view.tree7, '3').text).toBe('Name: Added at index');
        expectSharedChildrenAt(view, model, '3');
        expectRootsInStep(view, model);
    });

    it('removes a root node removed with removeAt from the view model and the other trees, and an item removed from the view model from every tree', () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);
        const all = (count) => ({ tree1: count, tree2: count, tree7: count, reference: count });
        expect(sizes(view, VIEW)).toEqual(all(6));

        // "Two description", with the second tree's removeAt.
        view.tree2.igTree('removeAt', '1');
        expect(sizes(view, VIEW)).toEqual(all(5));
        expect(namesOf(model.data)).toEqual(['One description', 'Three description', 'Four description', 'Five description', 'Six description']);
        expectRootsInStep(view, model);

        // "Three description", from the view model's array, and Knockout is told.
        model.data().splice(1, 1);
        model.data.valueHasMutated();
        expect(sizes(view, VIEW)).toEqual(all(4));
        expectRootsInStep(view, model);

        // "Four description", with the first tree's removeAt.
        view.tree1.igTree('removeAt', '1');
        expect(sizes(view, VIEW)).toEqual(all(3));
        expect(namesOf(model.data)).toEqual(['One description', 'Five description', 'Six description']);
        expectRootsInStep(view, model);
    });

    it('shows plain objects pushed to and removed from the view model in every tree', () => {
        const model = itemsViewModel();
        const view = bindOldView(model, ['tree3', 'tree4']);
        expect(sizes(view, ['tree3', 'tree4'])).toEqual({ tree3: 3, tree4: 3 });

        model.nonObservable.push({ name: 'd', id: 4, url: ADDED_LINK, image: IMAGE });
        expect(sizes(view, ['tree3', 'tree4'])).toEqual({ tree3: 4, tree4: 4 });
        for (const name of ['tree3', 'tree4']) {
            expect(nodeTexts(view[name]), name).toEqual(['a', 'b', 'c', 'd']);
            expect(nodeShows(view[name], '3'), name).toEqual({ text: 'd', value: '4', link: ADDED_LINK, image: IMAGE });
        }

        model.nonObservable.splice(0, 1);
        model.nonObservable.valueHasMutated();
        expect(sizes(view, ['tree3', 'tree4'])).toEqual({ tree3: 3, tree4: 3 });
        for (const name of ['tree3', 'tree4']) {
            expect(nodeTexts(view[name]), name).toEqual(['b', 'c', 'd']);
        }
    });

    it('shows what changed in plain objects and arrays without Knockout being told when a root node is added with addNode', () => {
        const { ko } = window;
        const grandchild = { name: 'c', id: 3 };
        const child = { name: 'b', id: 2, children: ko.observableArray([grandchild, { name: 'd', id: 4 }, { name: 'e', id: 5 }]) };
        const root = { name: 'a', id: 1, children: ko.observableArray([child]) };
        const { tree1 } = bindOldView({ data: ko.observableArray([root]) }, ['tree1']);

        root.name = 'A';
        grandchild.name = 'C';
        child.children().splice(1, 1);
        tree1.igTree('addNode', { name: 'f', id: 6 });

        expect(nodeTexts(tree1)).toEqual(['A', 'f']);
        expect(nodeTexts(tree1, '0')).toEqual(['b']);
        expect(nodeTexts(tree1, '0_0')).toEqual(['C', 'e']);

        grandchild.name = 'C again';
        tree1.igTree('addNode', { name: 'g', id: 7 });
        expect(nodeTexts(tree1, '0_0')).toEqual(['C again', 'e']);
    });

    it('follows only the new item once an item took the place of another and a root node is added with addNode', () => {
        const model = itemsViewModel();
        const { tree1 } = bindOldView(model, ['tree1']);
        const old = model.data()[1];

        model.data.splice(1, 1, new Item(22, 'Replacement'));
        tree1.igTree('addNode', new Item(7, 'Seven description'));
        expect(nodeTexts(tree1)[1]).toBe('Replacement');

        old.name('Old item');
        expect(nodeTexts(tree1)[1]).toBe('Replacement');
        model.data()[1].name('New item');
        expect(nodeTexts(tree1)[1]).toBe('New item');
    });

    it.each([
        ['root', () => undefined],
        ['child', ($tree) => treeParts($tree).node('0')],
    ])('does not subscribe a computed that adds a %s node with addNode to the items the tree shows', (_, parentIn) => {
        const { ko } = window;
        const model = itemsViewModel();
        const { tree1 } = bindOldView(model, ['tree1']);
        const add = ko.observable(false);
        let runs = 0;
        const computed = ko.computed(() => {
            if (add()) {
                runs++;
                tree1.igTree('addNode', new Item(7, 'Added'), parentIn(tree1));
            }
        });
        add(true);
        expect(runs).toBe(1);

        model.data()[2].name('Renamed description');
        model.hierarchicalData()[2].name('Renamed child');

        expect(runs).toBe(1);
        expect(nodeTexts(tree1)[2]).toBe('Renamed description');
        expect(nodeTexts(tree1, '0')[2]).toBe('Renamed child');
        computed.dispose();
    });
});
