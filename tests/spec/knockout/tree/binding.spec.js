// The igTree Knockout binding: its binding handlers, trees declared with `data-bind` that render the
// items of the view model with the keys of their bindings, and the items Knockout gives their nodes.
import { afterEach, describe, expect, it } from 'vitest';
import { treeParts } from '../../tree/tree.js';
import { itemsViewModel, namesOf } from './data.js';
import { bindOldView, cleanViews, loadKnockoutTree, nodeShows, nodeTexts } from './tree.js';

const { ko } = await loadKnockoutTree();

afterEach(cleanViews);

describe('igTree Knockout binding', () => {
    it('registers the igTree, igTreeNode and igTreeNodeCollection binding handlers', () => {
        for (const name of ['igTree', 'igTreeNode', 'igTreeNodeCollection']) {
            expect(typeof ko.bindingHandlers[name], name).toBe('object');
        }
    });

    it('renders the items of the view model in each tree, with the value, path and text its bindings give a node', () => {
        const model = itemsViewModel();
        const view = bindOldView(model, ['tree1', 'tree2', 'tree5', 'tree6', 'tree7']);
        const data = namesOf(model.data);
        const primaryData = namesOf(model.primaryData);

        // The view model is the trees' Knockout data, and each tree has a node for each of its items.
        for (const name of ['tree1', 'tree2', 'tree5', 'tree6', 'tree7']) {
            expect(ko.dataFor(view[name][0]), name).toBe(model);
            expect(treeParts(view[name]).children(), name).toHaveLength(['tree5', 'tree6'].includes(name) ? 3 : 6);
        }
        expect(nodeTexts(view.tree1)).toEqual(data);
        expect(nodeTexts(view.tree2)).toEqual(data);
        expect(nodeTexts(view.tree7)).toEqual(data.map((name) => `Name: ${name}`));
        expect(nodeTexts(view.tree5)).toEqual(primaryData);
        expect(nodeTexts(view.tree6)).toEqual(primaryData);

        // With a valueKey, a node's value is the item's id; without one, its value is empty.
        expect(nodeShows(view.tree1, '0')).toMatchObject({ text: 'One description', value: '1' });
        expect(nodeShows(view.tree2, '0')).toMatchObject({ text: 'One description', value: '' });
        expect(nodeShows(view.tree7, '0')).toMatchObject({ text: 'Name: One description', value: '1' });
        // With a primaryKey, a node's path is the item's id.
        for (const name of ['tree5', 'tree6']) {
            const t = treeParts(view[name]);
            expect(t.paths(t.children()), name).toEqual(['1', '2', '3']);
            expect(nodeShows(view[name], '1'), name).toMatchObject({ text: 'One description', value: '' });
        }
        expect(treeParts(view.tree1).paths(treeParts(view.tree1).children())).toEqual(['0', '1', '2', '3', '4', '5']);
    });

    it('gives each node the item it renders as its Knockout data', () => {
        const model = itemsViewModel();
        const { tree1 } = bindOldView(model, ['tree1']);
        const t = treeParts(tree1);

        const first = ko.dataFor(t.node('0')[0]);
        expect(first).toBe(model.data()[0]);
        expect([first.name(), first.id(), first.children().length]).toEqual(['One description', 1, 6]);

        const second = ko.dataFor(t.node('1')[0]);
        expect(second).toBe(model.data()[1]);
        expect([second.name(), second.id(), second.children]).toEqual(['Two description', 2, null]);

        const child = ko.dataFor(t.node('0_0')[0]);
        expect(child).toBe(model.hierarchicalData()[0]);
        expect([child.name(), child.id(), child.children]).toEqual(['One child', 1, null]);
        // The sixth item has the same children.
        expect(ko.dataFor(t.node('5_0')[0])).toBe(child);
    });
});
