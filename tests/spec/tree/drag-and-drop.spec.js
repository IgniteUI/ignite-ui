// igTree drag and drop with the mouse: moving and copying nodes within a tree and between trees, where a
// node may go, the tooltip that says so, and the events of it.
import { afterEach, describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { continentBindings, continents, foods, nodeImage } from './data.js';
import { createTree, dragNode, dropIndicator, dropPoint, dropValidity, nodeObject, recordSnapshots, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

const DRAG_EVENTS = ['igtreedragstart', 'igtreedrag', 'igtreenodedropping', 'igtreenodedropped', 'igtreedragstop'];

/** foods() with drag and drop and no revert animation: Food is expanded and shows its items. */
const foodTree = (settings = {}, options = {}) => createTree({
    dataSource: foods(),
    dragAndDrop: true,
    dragAndDropSettings: { revertDuration: 0, ...settings },
    ...options,
});

/** A tree with drag and drop that other trees may drop nodes into, empty unless `dataSource` is given. */
const targetTree = (settings = {}, options = {}) => createTree({
    height: 120,
    dragAndDrop: true,
    dragAndDropSettings: { revertDuration: 0, allowDrop: true, ...settings },
    ...options,
});

/** The texts of the tree's nodes, each with its path. */
const outline = ($tree) => treeParts($tree).nodes().map((_, li) => `${$(li).attr('data-path')} ${$(li).children('a').text()}`).get();

/** The text of the tooltip that follows the dragged node. */
const indicatorText = () => dropIndicator().text();

describe('igTree drag and drop', () => {
    it('makes the nodes draggable and the tree droppable with dragAndDrop, nodes added later too', () => {
        const $empty = createTree({ checkboxMode: 'triState', leafNodeImageUrl: nodeImage('folder-images'), dragAndDrop: true });
        expect($empty.droppable('instance')).toBeDefined();

        $empty.igTree('addNode', { Text: 'New Node' });
        expect(treeParts($empty).node('0').draggable('instance')).toBeDefined();

        const $tree = foodTree();
        const t = treeParts($tree);
        expect($tree.droppable('instance')).toBeDefined();
        expect(t.nodes().filter((_, li) => $(li).draggable('instance') === undefined)).toHaveLength(0);
    });

    it('fires dragStart and drag with the dragged node, nodeDropping and nodeDropped with the drop target, and dragStop', async () => {
        const $tree = foodTree();
        const t = treeParts($tree);
        const owner = $tree.igTree('instance');
        const binding = $tree.igTree('option', 'bindings');
        const $source = t.node('1');
        const $target = t.node('2');
        const sourceData = $tree.igTree('nodeDataFor', '1');
        const targetData = $tree.igTree('nodeDataFor', '2');
        const fired = recordSnapshots($tree, DRAG_EVENTS, (ui) => ({
            owner: ui.owner,
            ...(ui.path === undefined ? {} : { node: nodeObject(ui) }),
            ...(ui.sourceNode ? { sourceNode: { element: ui.sourceNode.element[0], data: { ...ui.sourceNode.data }, owner: ui.sourceNode.owner } } : {}),
            ...(ui.originalIndex === undefined ? {} : { originalIndex: ui.originalIndex, targetIndex: ui.targetIndex }),
        }));

        await dragNode($source, () => dropPoint($target, 'after'));

        const dragged = { path: '1', element: $source[0], data: sourceData, binding };
        const sourceNode = { element: $source[0], data: { ...sourceData }, owner };
        expect(fired[0]).toEqual({ type: 'igtreedragstart', owner, node: dragged });
        const drags = fired.filter((event) => event.type === 'igtreedrag');
        expect(drags.length).toBeGreaterThan(0);
        for (const drag of drags) {
            expect(drag).toEqual({ type: 'igtreedrag', owner, node: dragged });
        }
        expect(fired.filter((event) => event.type !== 'igtreedrag').slice(1)).toEqual([
            { type: 'igtreenodedropping', owner, node: { path: '2', element: $target[0], data: targetData, binding }, sourceNode, originalIndex: 1, targetIndex: 2 },
            // The target has moved up, to the place of the dragged node.
            { type: 'igtreenodedropped', owner, node: { path: '1', element: $target[0], data: targetData, binding }, sourceNode },
            { type: 'igtreedragstop', owner },
        ]);
        expect(t.texts(t.children())).toEqual(['Food', 'Tech', 'Beverages', 'Literature', 'Accessories']);
    });

    it('moves a node dropped before or after another one there, with its data, and says so while it is held there', async () => {
        const $tree = foodTree();
        const t = treeParts($tree);
        const data = () => $tree.igTree('option', 'dataSource').root().data().map((item) => item.Text);

        await dragNode(t.node('4'), () => dropPoint(t.node('1'), 'before'), {
            whileOver: async () => {
                await expect.poll(indicatorText).toBe('Move between Food and Beverages');
                expect(dropValidity()).toBe('valid');
                expect(t.insertLine()).toHaveLength(1);
            },
        });
        expect(t.texts(t.children())).toEqual(['Food', 'Accessories', 'Beverages', 'Tech', 'Literature']);
        expect(data()).toEqual(['Food', 'Accessories', 'Beverages', 'Tech', 'Literature']);
        expect(t.texts(t.children('1'))).toEqual(['Mouse', 'Keyboard', 'Microphone', 'Camera', 'Mousepad']);
        expect(t.insertLine()).toHaveLength(0);

        await dragNode(t.node('1'), () => dropPoint(t.node('4'), 'after'), {
            whileOver: () => expect.poll(indicatorText).toBe('Move after Literature'),
        });
        expect(t.texts(t.children())).toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
        expect(data()).toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
        expect(t.paths(t.children())).toEqual(['0', '1', '2', '3', '4']);
    });

    // With a primaryKey, a node's path is made of the keys: the tree removes the dragged node by its path.
    it('moves a node whose primary key has an apostrophe, with its data', async () => {
        const $tree = createTree({
            dataSource: [{ Name: 'O\'Brien' }, { Name: 'Smith' }, { Name: 'Jones' }],
            bindings: { textKey: 'Name', primaryKey: 'Name' },
            dragAndDrop: true,
            dragAndDropSettings: { revertDuration: 0 },
        });
        const t = treeParts($tree);
        const names = () => $tree.igTree('option', 'dataSource').root().data().map((item) => item.Name);

        await dragNode(t.byText('O\'Brien'), () => dropPoint(t.byText('Jones'), 'after'));

        expect(t.texts()).toEqual(['Smith', 'Jones', 'O\'Brien']);
        expect(names()).toEqual(['Smith', 'Jones', 'O\'Brien']);
        expect(t.paths()).toEqual(['Smith', 'Jones', 'O\'Brien']);
    });

    it('moves a node dropped on the anchor of another node to the end of its children', async () => {
        const $tree = foodTree();
        const t = treeParts($tree);

        await dragNode(t.node('0_4'), () => dropPoint(t.node('1'), 'into'), {
            whileOver: async () => {
                await expect.poll(indicatorText).toBe('Move to Beverages');
                expect(dropValidity()).toBe('valid');
            },
        });

        expect(t.texts(t.children('0'))).toEqual(['Sandwiches', 'Fish', 'Hamburgers', 'Sushi']);
        expect(t.texts(t.children('1'))).toEqual(['Coke', 'Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade', 'Steaks']);
        expect($tree.igTree('nodeDataFor', '1').Nodes.map((item) => item.Text)).toContain('Steaks');
        expect($tree.igTree('nodeDataFor', '0').Nodes.map((item) => item.Text)).not.toContain('Steaks');
    });

    it('copies a dragged node instead of moving it while Control is held', async () => {
        const $tree = foodTree();
        const t = treeParts($tree);

        await dragNode(t.node('0_4'), () => dropPoint(t.node('1'), 'into'), {
            ctrl: true,
            whileOver: () => expect.poll(indicatorText).toBe('Copy to Beverages'),
        });

        expect(t.texts(t.children('0'))).toEqual(['Sandwiches', 'Fish', 'Hamburgers', 'Sushi', 'Steaks']);
        expect(t.texts(t.children('1')).at(-1)).toBe('Steaks');
    });

    it.each([
        { mode: 'copy', indicator: 'Copy to Beverages', food: ['Sandwiches', 'Fish', 'Hamburgers', 'Sushi', 'Steaks'] },
        { mode: 'move', indicator: 'Move to Beverages', food: ['Sandwiches', 'Hamburgers', 'Sushi', 'Steaks'] },
    ])('drops a node in $mode mode as the mode says', async ({ mode, indicator, food }) => {
        const $tree = foodTree({ dragAndDropMode: mode });
        const t = treeParts($tree);

        await dragNode(t.node('0_1'), () => dropPoint(t.node('1'), 'into'), {
            whileOver: () => expect.poll(indicatorText).toBe(indicator),
        });

        expect(t.texts(t.children('0'))).toEqual(food);
        expect(t.texts(t.children('1')).at(-1)).toBe('Fish');
    });

    it.each([
        { onto: 'itself', target: '0' },
        { onto: 'one of its children', target: '0_0' },
        { onto: 'a node deeper under it', target: '0_0_0' },
    ])('refuses a node dropped onto $onto, and shows the tooltip as invalid while it is held there', async ({ target }) => {
        const $tree = foodTree();
        const t = treeParts($tree);
        const before = outline($tree);
        const dropping = recordSnapshots($tree, ['igtreenodedropping'], () => ({}));

        await dragNode(t.node('0'), () => dropPoint(t.node(target), 'into'), {
            whileOver: async () => {
                await expect.poll(dropValidity).toBe('invalid');
                expect(dropIndicator().hasClass('ui-state-error')).toBe(true);
                expect(indicatorText()).toBe('Food');
            },
        });

        expect(outline($tree)).toEqual(before);
        expect(dropping).toEqual([]);
    });

    it('refuses a drop where the bindings of the level differ from those of the dragged node', async () => {
        const data = continents();
        data[0].__expanded__ = true;
        const $tree = createTree({ dataSource: data, bindings: continentBindings(), dragAndDrop: true, dragAndDropSettings: { revertDuration: 0 } });
        const t = treeParts($tree);
        const before = outline($tree);

        // A continent among the countries.
        await dragNode(t.node('0'), () => dropPoint(t.node('1'), 'into'), {
            whileOver: () => expect.poll(dropValidity).toBe('invalid'),
        });
        expect(outline($tree)).toEqual(before);

        // A country among the continents.
        await dragNode(t.node('0_0'), () => dropPoint(t.node('1'), 'after'), {
            whileOver: () => expect.poll(dropValidity).toBe('invalid'),
        });
        expect(outline($tree)).toEqual(before);

        // A country among the countries of another continent.
        await dragNode(t.node('0_0'), () => dropPoint(t.node('1'), 'into'), {
            whileOver: () => expect.poll(dropValidity).toBe('valid'),
        });
        expect(t.texts(t.children('0'))).toEqual(['Spain', 'UK']);
        expect(t.texts(t.children('1'))).toEqual(['USA', 'Canada', 'Germany']);
    });

    it('cancels a drag whose drag handler returns false and leaves the tree as it was, and a later drag works', async () => {
        let cancel = true;
        const $tree = foodTree({}, { drag: () => !cancel });
        const t = treeParts($tree);
        const before = outline($tree);
        const fired = recordSnapshots($tree, ['igtreenodedropping', 'igtreedragstop'], () => ({}));

        await dragNode(t.node('2'), () => dropPoint(t.node('1'), 'into'));
        await expect.poll(() => fired.map((event) => event.type)).toEqual(['igtreedragstop']);
        expect(outline($tree)).toEqual(before);

        cancel = false;
        await dragNode(t.node('2'), () => dropPoint(t.node('1'), 'into'));
        expect(t.texts(t.children()).includes('Tech')).toBe(false);
        expect(t.texts(t.children('1')).at(-1)).toBe('Tech');
    });

    describe('between trees', () => {
        it('moves a node into another tree that allows drops, and refuses it into one that does not', async () => {
            const $tree = foodTree();
            const $closed = targetTree({ allowDrop: false }, { dataSource: [{ Text: 'Closed shelf' }] });
            const $shelf = targetTree({}, { dataSource: [{ Text: 'Shelf', Nodes: [{ Text: 'Box' }] }] });
            const t = treeParts($tree);

            await dragNode(t.node('0_1'), () => dropPoint(treeParts($closed).node('0'), 'into'), {
                whileOver: () => expect.poll(dropValidity).toBe('invalid'),
            });
            expect(treeParts($closed).texts()).toEqual(['Closed shelf']);
            expect(t.texts(t.children('0'))).toContain('Fish');

            await dragNode(t.node('0_1'), () => dropPoint(treeParts($shelf).node('0'), 'into'), {
                whileOver: () => expect.poll(indicatorText).toBe('Move to Shelf'),
            });
            expect(treeParts($shelf).texts()).toEqual(['Shelf', 'Box', 'Fish']);
            expect($shelf.igTree('nodeDataFor', '0').Nodes.map((item) => item.Text)).toEqual(['Box', 'Fish']);
            expect(t.texts(t.children('0'))).toEqual(['Sandwiches', 'Hamburgers', 'Sushi', 'Steaks']);
        });

        it('drops a node into another tree in the mode of the tree it comes from', async () => {
            const $copying = foodTree({ dragAndDropMode: 'copy', allowDrop: true });
            const $moving = targetTree({ dragAndDropMode: 'move' }, { dataSource: [{ Text: 'Shelf', __expanded__: true, Nodes: [{ Text: 'Box' }] }] });
            const copying = treeParts($copying);
            const moving = treeParts($moving);

            await dragNode(copying.node('0_1'), () => dropPoint(moving.node('0'), 'into'), {
                whileOver: () => expect.poll(indicatorText).toBe('Copy to Shelf'),
            });
            expect(copying.texts(copying.children('0'))).toContain('Fish');
            expect(moving.texts(moving.children('0'))).toEqual(['Box', 'Fish']);

            await dragNode(moving.node('0_0'), () => dropPoint(copying.node('1'), 'into'), {
                whileOver: () => expect.poll(indicatorText).toBe('Move to Beverages'),
            });
            expect(moving.texts(moving.children('0'))).toEqual(['Fish']);
            expect(copying.texts(copying.children('1')).at(-1)).toBe('Box');
        });

        it.each([
            { mode: 'copy', kept: true },
            { mode: 'move', kept: false },
            { mode: 'default', kept: false },
        ])('drops a node with all its descendants into an empty tree ($mode mode)', async ({ mode, kept }) => {
            const $tree = foodTree({ dragAndDropMode: mode });
            const $empty = targetTree();
            const t = treeParts($tree);
            const empty = treeParts($empty);

            await dragNode(t.node('0'), () => ({ x: Math.round($empty[0].getBoundingClientRect().left + 100), y: Math.round($empty[0].getBoundingClientRect().top + 60) }), {
                whileOver: () => expect.poll(dropValidity).toBe('valid'),
            });

            expect(empty.texts()).toEqual(['Food', 'Sandwiches', 'Ham & Cheese', 'Fish', 'Hamburgers', 'Sushi', 'Steaks']);
            expect(empty.paths()).toEqual(['0', '0_0', '0_0_0', '0_1', '0_2', '0_3', '0_4']);
            expect($empty.find('.ui-igtree-noderoot')).toHaveLength(1);
            expect($empty.find('.ui-igtree-parentnode')).toHaveLength(2);
            expect($empty.find('.ui-igtree-node-nochildren')).toHaveLength(5);
            expect(t.texts(t.children()).includes('Food')).toBe(kept);
        });

        // Not planned, #2430: the tree drops a shallow copy of the
        // dragged node's data (bug #155067 made it shallow), so the copy and the original share the array of
        // their children: removing a child of the copy removes it from the original's data too, which no
        // longer matches the original's nodes.
        it.skip('keeps the data of the original node when a child of a copy of it dropped into another tree is removed', async () => {
            const $tree = createTree({ dataSource: continents(), bindings: continentBindings(), dragAndDrop: true, dragAndDropSettings: { revertDuration: 0, dragAndDropMode: 'copy' } });
            const $other = targetTree({}, {
                dataSource: [{ Continent: 'South America', Contries: [{ Name: 'Brazil' }, { Name: 'Colombia' }] }],
                bindings: continentBindings(),
            });
            const t = treeParts($tree);
            const other = treeParts($other);
            await dragNode(t.node('0'), () => ({ x: Math.round($other[0].getBoundingClientRect().left + 300), y: Math.round($other[0].getBoundingClientRect().bottom - 10) }));
            expect(other.texts()).toEqual(['South America', 'Brazil', 'Colombia', 'Europe', 'Germany', 'Spain', 'UK']);

            $other.igTree('removeAt', '1_1');

            expect(other.texts(other.children('1'))).toEqual(['Germany', 'UK']);
            expect(t.texts(t.children('0'))).toEqual(['Germany', 'Spain', 'UK']);
            expect($tree.igTree('nodeDataFor', '0').Contries.map((item) => item.Name)).toEqual(['Germany', 'Spain', 'UK']);
        });

        // The workaround for #2430: a nodeDropping handler copies the data.
        it('drops a copy of a node with its children whose children can be removed without the original\'s, when nodeDropping copies its data', async () => {
            const $tree = createTree({ dataSource: continents(), bindings: continentBindings(), dragAndDrop: true, dragAndDropSettings: { revertDuration: 0, dragAndDropMode: 'copy' } });
            const $other = targetTree({ dragAndDropMode: 'copy' }, {
                dataSource: [{ Continent: 'South America', Contries: [{ Name: 'Brazil' }, { Name: 'Colombia' }] }],
                bindings: continentBindings(),
                nodeDropping: (event, ui) => {
                    ui.sourceNode.data = $.extend(true, {}, ui.sourceNode.data);
                },
            });
            const other = treeParts($other);

            await dragNode(treeParts($tree).node('0'), () => ({ x: Math.round($other[0].getBoundingClientRect().left + 300), y: Math.round($other[0].getBoundingClientRect().bottom - 10) }));
            expect(other.texts()).toEqual(['South America', 'Brazil', 'Colombia', 'Europe', 'Germany', 'Spain', 'UK']);

            $other.igTree('removeAt', '1_1');

            expect(other.texts()).toEqual(['South America', 'Brazil', 'Colombia', 'Europe', 'Germany', 'UK']);
            expect($tree.igTree('nodeDataFor', '0').Contries.map((item) => item.Name)).toEqual(['Germany', 'Spain', 'UK']);
        });
    });

    describe('customDropValidation', () => {
        afterEach(() => {
            delete window.treeDropValidation;
        });

        it.each([
            { verdict: true, validity: 'valid', beverages: ['Coke', 'Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade', 'Fish'] },
            { verdict: false, validity: 'invalid', beverages: ['Coke', 'Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade'] },
        ])('lets the function named by customDropValidation decide whether a node may be dropped ($validity)', async ({ verdict, validity, beverages }) => {
            const calls = [];
            // Called with the element under the mouse and the dragged node, both as jQuery objects.
            window.treeDropValidation = function (dragged) {
                calls.push({ target: this[0], dragged: dragged[0] });
                return verdict;
            };
            const $tree = foodTree({ customDropValidation: 'treeDropValidation' });
            const t = treeParts($tree);
            const $fish = t.node('0_1');

            await dragNode($fish, () => dropPoint(t.node('1'), 'into'), {
                whileOver: () => expect.poll(dropValidity).toBe(validity),
            });

            expect(calls.length).toBeGreaterThan(0);
            expect(calls.at(-1)).toEqual({ target: t.anchor('1')[0], dragged: $fish[0] });
            expect(t.texts(t.children('1'))).toEqual(beverages);
        });
    });

    it('shows markup in the text of a dragged node as text, without running it', async () => {
        window.treeDragScriptRuns = 0;
        const texts = [
            '<script>window.treeDragScriptRuns++;</script>',
            '&#x3C;script&#x3E;window.treeDragScriptRuns++;&#x3C;/script&#x3E;',
            '<img src="x" onerror="window.treeDragScriptRuns++">',
        ];
        const $tree = createTree({
            dataSource: [{ Text: 'Item1' }, { Text: 'Item2' }, ...texts.map((Text) => ({ Text }))],
            dragAndDrop: true,
            dragAndDropSettings: { revertDuration: 0 },
            bindings: { textKey: 'Text', valueKey: 'Value' },
        });
        const t = treeParts($tree);
        try {
            for (const [index, text] of texts.entries()) {
                const $node = t.node(String(index + 2));
                // Over itself, where it may not go, the tooltip shows the node's text.
                await dragNode($node, () => dropPoint($node, 'into'), {
                    whileOver: () => expect.poll(indicatorText).toBe(text),
                });
                await dragNode($node, () => dropPoint(t.byText('Item1'), 'before'), {
                    whileOver: () => expect.poll(indicatorText).toMatch(/^Move (before|between .* and) Item1$/),
                });
                const $dropped = t.byText('Item1').prev();
                expect(t.text($dropped)).toBe(text);
                expect(t.anchor($dropped).children()).toHaveLength(0);
            }
            expect(window.treeDragScriptRuns).toBe(0);
        } finally {
            delete window.treeDragScriptRuns;
        }
    });
});
