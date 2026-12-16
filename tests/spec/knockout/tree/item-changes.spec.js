// The igTree Knockout binding when the user changes an item of the view model: what the user enters
// into the inputs of a reference list (Knockout's `value` binding of the item's observables) shows in
// every tree bound to the item, in its text (or node content template), value, link and image, also
// for a child item under each parent that has it.
import { afterEach, describe, expect, it } from 'vitest';
import { IMAGE, LINK, itemsViewModel } from './data.js';
import {
    bindOldView, cleanViews, dataTreesAt, enterItem, enteredFields, itemFields, listItems, loadKnockoutTree, shownByDataTrees,
} from './tree.js';

await loadKnockoutTree();

afterEach(cleanViews);

/** The trees of `data` and the lists of its items and of the first item's children, as the old test had them. */
const VIEW = ['tree1', 'tree2', 'tree7', 'reference', 'reference2'];

describe('igTree Knockout binding: changes of an item', () => {
    it('shows the text, value, link and image the user enters for a root item in every tree', async () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);
        expect(dataTreesAt(view, '0')).toEqual(shownByDataTrees({ name: 'One description', id: '1', url: LINK, image: IMAGE }));

        await enterItem(listItems(view.reference).first(), enteredFields(22));

        expect(itemFields(model.data()[0])).toEqual(enteredFields(22));
        expect(dataTreesAt(view, '0')).toEqual(shownByDataTrees(enteredFields(22)));
    });

    it('shows the text, value, link and image the user enters for a child item under both of its parents in every tree', async () => {
        const model = itemsViewModel();
        const view = bindOldView(model, VIEW);
        // The first and the sixth item have the same children.
        for (const path of ['0_0', '5_0']) {
            expect(dataTreesAt(view, path), path).toEqual(shownByDataTrees({ name: 'One child', id: '1', url: LINK, image: IMAGE }));
        }

        await enterItem(listItems(view.reference2).first(), enteredFields(33));

        expect(itemFields(model.hierarchicalData()[0])).toEqual(enteredFields(33));
        for (const path of ['0_0', '5_0']) {
            expect(dataTreesAt(view, path), path).toEqual(shownByDataTrees(enteredFields(33)));
        }
    });
});
