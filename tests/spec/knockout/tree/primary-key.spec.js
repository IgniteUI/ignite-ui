// The igTree Knockout binding with a primaryKey, whose nodes' paths are the items' keys: the trees
// follow the text the user enters for an item, items added to and removed from the view model, and
// nodes added and removed with a tree's own addNode and removeAt by such paths, among the root items
// and the children of an item. The reference lists show what the view model holds.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { ADDED_LINK, IMAGE, Item, itemsViewModel, namesOf } from './data.js';
import { bindOldView, boundIndexes, cleanViews, enterItem, fieldInput, listItems, listNames, loadKnockoutTree, nodeTexts, sizes } from './tree.js';

await loadKnockoutTree();

afterEach(cleanViews);

/** The text of the first root node of the tree on `$tree`. */
function firstRootText($tree) {
    return treeParts($tree).children().first().children('a').text();
}

describe('igTree Knockout binding: primaryKey', () => {
    it('keeps trees with a primaryKey in step with the view model: the text the user enters, root items and children of an item added and removed through the view model and with addNode and removeAt', async () => {
        const model = itemsViewModel();
        // The old test bound tree7, of `data`, here too; nothing here changes `data`.
        const view = bindOldView(model, ['tree5', 'tree6', 'tree7', 'reference4', 'reference5']);
        const nameOfFirst = () => fieldInput(listItems(view.reference4).first(), 'name');
        const roots = (count) => ({ tree5: count, tree6: count, reference4: count });

        // The name the user enters for the first item.
        expect(firstRootText(view.tree5)).toBe(nameOfFirst().val());
        expect(firstRootText(view.tree6)).toBe(nameOfFirst().val());
        await enterItem(listItems(view.reference4).first(), { name: 'New desc' });
        expect(nameOfFirst().val()).toBe('New desc');
        expect(model.primaryData()[0].name()).toBe('New desc');
        expect(firstRootText(view.tree5)).toBe('New desc');
        expect(firstRootText(view.tree6)).toBe('New desc');

        // A plain object pushed to the view model.
        model.primaryData.push({ name: 'd', id: 4, url: ADDED_LINK, image: IMAGE });
        expect(sizes(view, ['tree5', 'tree6', 'reference4'])).toEqual(roots(4));

        // The first item, removed from the view model's array, and Knockout is told.
        model.primaryData().splice(0, 1);
        model.primaryData.valueHasMutated();
        expect(sizes(view, ['tree5', 'tree6', 'reference4'])).toEqual(roots(3));

        // A root node added with the first tree's addNode.
        const added = new Item(5, 'abc');
        view.tree5.igTree('addNode', added);
        expect(sizes(view, ['tree5', 'tree6', 'reference4'])).toEqual(roots(4));
        expect(model.primaryData()[3]).toBe(added);

        // The root node with the key 2 ("Two description"), with the first tree's removeAt.
        view.tree5.igTree('removeAt', '2');
        expect(sizes(view, ['tree5', 'tree6', 'reference4'])).toEqual(roots(3));
        for (const name of ['tree5', 'tree6', 'reference4']) {
            const shown = name === 'reference4' ? listNames(view[name]) : nodeTexts(view[name]);
            expect(shown, name).toEqual(['Six description', 'd', 'abc']);
        }
        expect(treeParts(view.tree5).paths(treeParts(view.tree5).children())).toEqual(['3', '4', '5']);
        expect(sizes(view, ['tree7'])).toEqual({ tree7: 6 });

        // The name the user enters for the item that is first now.
        expect(firstRootText(view.tree5)).toBe(nameOfFirst().val());
        expect(firstRootText(view.tree6)).toBe(nameOfFirst().val());
        await enterItem(listItems(view.reference4).first(), { name: 'New desc' });
        expect(nameOfFirst().val()).toBe('New desc');
        expect(firstRootText(view.tree5)).toBe('New desc');
        expect(firstRootText(view.tree6)).toBe('New desc');

        // The children of the node with the key 3, that item's (and before, of the first item's).
        const children = (count) => ({ tree5: count, tree6: count, reference5: count });
        const childrenOf3 = () => sizes(view, ['tree5', 'tree6', 'reference5'], '3');
        const expectChildrenInStep = () => {
            const names = namesOf(model.hierarchicalData2);
            expect(nodeTexts(view.tree5, '3'), 'tree5').toEqual(names);
            expect(nodeTexts(view.tree6, '3'), 'tree6').toEqual(names);
            expect(listNames(view.reference5), 'reference5').toEqual(names);
            for (const name of ['tree5', 'tree6']) {
                const items = model.hierarchicalData2();
                expect(boundIndexes(view[name], items, '3'), name).toEqual(items.map((_, index) => index));
            }
        };
        expect(childrenOf3()).toEqual(children(6));

        // The children with the keys 1 and 2, with the first tree's removeAt.
        view.tree5.igTree('removeAt', '3_1');
        expect(childrenOf3()).toEqual(children(5));
        view.tree5.igTree('removeAt', '3_2');
        expect(childrenOf3()).toEqual(children(4));
        expect(namesOf(model.hierarchicalData2)).toEqual(['Three child', 'Four child', 'Five child', 'Six child']);
        expectChildrenInStep();

        // An item pushed to the array of children.
        model.hierarchicalData2.push(new Item(1, 1));
        model.hierarchicalData2.valueHasMutated();
        expect(childrenOf3()).toEqual(children(5));
        expectChildrenInStep();

        // A child node added with the first tree's addNode.
        view.tree5.igTree('addNode', new Item(2, 'New child'), treeParts(view.tree5).node('3'));
        expect(childrenOf3()).toEqual(children(6));
        expect(namesOf(model.hierarchicalData2)).toEqual(['Three child', 'Four child', 'Five child', 'Six child', '1', 'New child']);
        expectChildrenInStep();
    });
});
