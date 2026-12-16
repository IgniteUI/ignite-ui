// igTree adding and removing nodes through the API: where they go, how they render, what happens to the
// data, the paths and the checkboxes, and the transaction log.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite } from '#harness';
import { levelBindings, levels, nodeImage } from './data.js';
import { createTree, stayOnPage, treeParts } from './tree.js';

await loadIgnite({ modules: ['igTree'] });

/** An empty tree with three-state checkboxes and parent and leaf images. */
const emptyTree = () => createTree({
    checkboxMode: 'triState',
    parentNodeImageUrl: nodeImage('folder'),
    parentNodeImageTooltip: 'folder',
    leafNodeImageUrl: nodeImage('folder-images'),
    leafNodeImageTooltip: 'folder_image',
});

const rootData = ($tree) => $tree.igTree('option', 'dataSource').root().data();

describe('igTree adding and removing nodes', () => {
    it('adds root nodes to an empty tree, one and several at a time, to the data too', () => {
        const $tree = emptyTree();
        const t = treeParts($tree);
        expect(t.nodes()).toHaveLength(0);
        expect(rootData($tree)).toEqual([]);

        $tree.igTree('addNode', { Text: 'New Node', Value: 1 });

        expect(t.texts()).toEqual(['New Node']);
        expect(rootData($tree)).toEqual([expect.objectContaining({ Text: 'New Node', Value: 1 })]);
        expect(t.node('0').attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-igtree-node', 'ui-igtree-noderoot', 'ui-igtree-node-nochildren']));
        expect(t.checkbox('0')).toHaveLength(1);
        expect(t.leafImage('0').is('img')).toBe(true);
        expect(t.leafImage('0').attr('src')).toBe(nodeImage('folder-images'));
        expect(t.leafImage('0').attr('title')).toBe('folder_image');

        $tree.igTree('addNode', [{ Text: 'Second' }, { Text: 'Third' }, { Text: 'Fourth', Value: 1 }]);

        expect(t.texts()).toEqual(['New Node', 'Second', 'Third', 'Fourth']);
        expect(t.paths()).toEqual(['0', '1', '2', '3']);
        expect(rootData($tree).map((item) => item.Text)).toEqual(['New Node', 'Second', 'Third', 'Fourth']);
    });

    it('adds children to a node, which becomes a parent with an expander and the parent image', () => {
        const $tree = emptyTree();
        const t = treeParts($tree);
        $tree.igTree('addNode', { Text: 'Parent', Value: 1 });
        expect(t.children('0')).toHaveLength(0);

        $tree.igTree('addNode', { Text: 'Child 1' }, t.node('0'));

        expect(t.texts(t.children('0'))).toEqual(['Child 1']);
        expect($tree.igTree('nodeDataFor', '0').Nodes).toEqual([expect.objectContaining({ Text: 'Child 1' })]);
        expect(t.node('0').hasClass('ui-igtree-parentnode')).toBe(true);
        expect(t.node('0').hasClass('ui-igtree-node-nochildren')).toBe(false);
        expect(t.expanded('0')).toBe(false);
        expect(t.checkbox('0')).toHaveLength(1);
        expect(t.leafImage('0')).toHaveLength(0);
        expect(t.parentImage('0').attr('src')).toBe(nodeImage('folder'));
        expect(t.parentImage('0').attr('title')).toBe('folder');

        $tree.igTree('addNode', [{ Text: 'Child 2' }, { Text: 'Child 3' }, { Text: 'Child 4', Value: 1 }], t.node('0'));

        expect(t.paths(t.children('0'))).toEqual(['0_0', '0_1', '0_2', '0_3']);
        expect($tree.igTree('nodeDataFor', '0').Nodes.map((item) => item.Text)).toEqual(['Child 1', 'Child 2', 'Child 3', 'Child 4']);
        expect(t.checkbox('0_0')).toHaveLength(1);
        expect(t.leafImage('0_0').attr('src')).toBe(nodeImage('folder-images'));
        expect(t.leafImage('0_0').attr('title')).toBe('folder_image');
    });

    it('checks a node added under a checked node in triState mode', () => {
        const $tree = emptyTree();
        const t = treeParts($tree);
        $tree.igTree('addNode', { Text: 'Parent' });
        $tree.igTree('addNode', { Text: 'Child' }, t.node('0'));
        $tree.igTree('toggleCheckstate', t.node('0_0'));

        $tree.igTree('addNode', { Text: 'Grandchild' }, t.node('0_0'));

        expect($tree.igTree('isChecked', t.node('0_0_0'))).toBe(true);
        expect($tree.igTree('nodeDataFor', '0_0_0').__checked__).toBe('on');
    });

    it('removes a node with its children, from the data too, gives the nodes after it new paths and updates the parent\'s checkbox', () => {
        const $tree = emptyTree();
        const t = treeParts($tree);
        $tree.igTree('addNode', [{ Text: 'Root 1', Value: 1 }, { Text: 'Root 2' }, { Text: 'Root 3' }, { Text: 'Root 4', Value: 1 }]);
        $tree.igTree('addNode', [{ Text: 'Child 1' }, { Text: 'Child 2' }, { Text: 'Child 3' }, { Text: 'Child 4', Value: 1 }], t.node('0'));
        $tree.igTree('addNode', { Text: 'Grandchild' }, t.node('0_0'));
        expect(t.nodes()).toHaveLength(9);
        expect(rootData($tree)[0].Nodes).toHaveLength(4);
        for (const path of ['0_1', '0_2', '0_3']) {
            $tree.igTree('toggleCheckstate', t.node(path));
        }
        expect(t.checkState('0')).toBe('partial');

        $tree.igTree('removeAt', '0_0');

        expect(t.nodes()).toHaveLength(7);
        expect(rootData($tree)).toHaveLength(4);
        expect(rootData($tree)[0].Nodes.map((item) => item.Text)).toEqual(['Child 2', 'Child 3', 'Child 4']);
        expect($tree.igTree('children', t.node('0')).map((node) => [node.path, node.element.attr('data-path'), node.data.Text]))
            .toEqual([['0_0', '0_0', 'Child 2'], ['0_1', '0_1', 'Child 3'], ['0_2', '0_2', 'Child 4']]);
        // The children left are all checked.
        expect(t.checkState('0')).toBe('on');
    });

    it('gives every node after a removed root node a new path, down to the last level', () => {
        const $tree = createTree({ dataSource: levels(), bindings: levelBindings() });
        const t = treeParts($tree);

        $tree.igTree('removeAt', '0');

        expect($tree.igTree('nodeByPath', '4')).toHaveLength(0);
        expect($tree.igTree('nodeByPath', '1')).toHaveLength(1);
        expect(t.paths()).toEqual(['0', '1', '2', '3'].flatMap((root) => [
            root, `${root}_0`, `${root}_0_0`, `${root}_0_1`, `${root}_1`, `${root}_1_0`, `${root}_1_1`,
        ]));
        expect(rootData($tree)).toHaveLength(4);
        expect($tree.igTree('nodeDataFor', '0_0').Text1).toBe('Unit testing1');
    });

    it('inserts nodes at an index, among the root nodes or the children of a node', () => {
        const $tree = createTree();
        const t = treeParts($tree);
        $tree.igTree('addNode', [{ Text: 'Root 1', Value: 1 }, { Text: 'Root 2' }, { Text: 'Root 3' }, { Text: 'Root 4', Value: 1 }]);
        $tree.igTree('addNode', [{ Text: 'Child 1' }, { Text: 'Child 2' }, { Text: 'Child 3', Value: 1 }], t.node('0'));

        $tree.igTree('addNode', { Text: 'Node 1', Value: '0x0000' }, 1);
        expect(t.nodes()).toHaveLength(8);
        expect(t.node('1').attr('data-value')).toBe('0x0000');
        expect(t.paths($tree.igTree('nodesByValue', '0x0000'))).toEqual(['1']);
        expect($tree.igTree('nodeDataFor', '1')).toMatchObject({ Text: 'Node 1', Value: '0x0000' });
        expect(t.texts(t.children())).toEqual(['Root 1', 'Node 1', 'Root 2', 'Root 3', 'Root 4']);

        $tree.igTree('addNode', { Text: 'Node 2', Value: '0x0001' }, t.node('0'), 1);
        expect(t.nodes()).toHaveLength(9);
        expect(t.node('0_1').attr('data-value')).toBe('0x0001');
        expect(t.paths($tree.igTree('nodesByValue', '0x0001'))).toEqual(['0_1']);
        expect($tree.igTree('nodeDataFor', '0_1')).toMatchObject({ Text: 'Node 2', Value: '0x0001' });

        $tree.igTree('addNode', { Text: 'Node 3', Value: '0x0002' }, t.node('0'), 0);
        expect(t.nodes()).toHaveLength(10);
        expect(t.node('0_0').attr('data-value')).toBe('0x0002');
        expect(t.paths($tree.igTree('nodesByValue', '0x0002'))).toEqual(['0_0']);
        expect($tree.igTree('nodeDataFor', '0_0')).toMatchObject({ Text: 'Node 3', Value: '0x0002' });
        expect(t.texts(t.children('0'))).toEqual(['Node 3', 'Child 1', 'Node 2', 'Child 2', 'Child 3']);
        expect(t.paths(t.children('0'))).toEqual(['0_0', '0_1', '0_2', '0_3', '0_4']);
    });

    it('renders a node added to a level with the keys of that level\'s bindings, and selects it when it is clicked', async () => {
        const $tree = createTree({ dataSource: levels(), bindings: levelBindings() });
        const t = treeParts($tree);
        stayOnPage($tree);
        $tree.igTree('expand', t.node('0'));
        expect(t.nodes()).toHaveLength(36);
        expect(t.node('0').find('li[data-role=node]')).toHaveLength(7);
        const { bindings } = $tree.igTree('option', 'bindings');

        $tree.igTree('addNode', {
            [bindings.textKey]: 'New Node 1',
            [bindings.valueKey]: '0x00000000',
            [bindings.imageUrlKey]: nodeImage('coins'),
            [bindings.navigateUrlKey]: 'https://example.com/new',
        }, t.node('0'));

        expect(t.node('0').find('li[data-role=node]')).toHaveLength(8);
        expect(t.anchor('0_2').attr('href')).toBe('https://example.com/new');
        expect(t.nodeImage('0_2').attr('src')).toBe(nodeImage('coins'));
        expect(t.node('0_2').attr('data-value')).toBe('0x00000000');
        expect(t.text('0_2')).toBe('New Node 1');

        await click(t.anchor('0_2'));
        expect($tree.igTree('isSelected', t.node('0_2'))).toBe(true);
    });

    it('records added and removed nodes in the transaction log, and in its data source\'s', () => {
        const $tree = createTree({ dataSource: levels(), checkboxMode: 'biState', bindings: levelBindings({ templates: true, targetKey: 'Target' }) });
        const transactions = () => $tree.igTree('option', 'dataSource').root().allTransactions();
        expect($tree.igTree('transactionLog')).toEqual([]);
        expect(transactions()).toEqual([]);

        $tree.igTree('addNode', { Text: 'Added node' });

        for (const log of [$tree.igTree('transactionLog'), transactions()]) {
            expect(log).toHaveLength(1);
            expect(log[0].type).toBe('addnode');
            expect(log[0].tdata.data.Text).toBe('Added node');
        }

        $tree.igTree('removeAt', '0_0');

        for (const log of [$tree.igTree('transactionLog'), transactions()]) {
            expect(log).toHaveLength(2);
            expect(log[1].type).toBe('removenode');
            expect(log[1].tdata.data.Text1).toBe('Unit testing1');
        }
    });

    it('removes the nodes with a value, at every level', () => {
        const $tree = createTree();
        const t = treeParts($tree);
        $tree.igTree('addNode', [{ Text: 'Root Node 0' }, { Text: 'Root Node 1' }, { Text: 'Root Node 2', Value: 1 }, { Text: 'Root Node 3', Value: 1 }]);
        $tree.igTree('addNode', [
            { Text: 'Node 1.1' }, { Text: 'Node 1.2' }, { Text: 'Node 1.3', Value: 1 },
            { Text: 'Node 1.4', Value: '0x0000' }, { Text: 'Node 1.5', Value: '0x0001' }, { Text: 'Node 1.6', Value: '0x0002' },
        ], t.node('0'));
        expect(t.nodes()).toHaveLength(10);
        expect(rootData($tree)).toHaveLength(4);

        $tree.igTree('removeNodesByValue', 1);

        expect(t.texts()).toEqual(['Root Node 0', 'Node 1.1', 'Node 1.2', 'Node 1.4', 'Node 1.5', 'Node 1.6', 'Root Node 1']);
        expect(rootData($tree).map((item) => item.Text)).toEqual(['Root Node 0', 'Root Node 1']);
        expect($tree.igTree('nodeDataFor', '0').Nodes.map((item) => item.Text)).toEqual(['Node 1.1', 'Node 1.2', 'Node 1.4', 'Node 1.5', 'Node 1.6']);
    });

    // With a primaryKey, a node's path is made of the keys, apostrophes and backslashes included.
    it('finds, expands and removes a node by a path whose primary keys have an apostrophe or a backslash', () => {
        const $tree = createTree({
            dataSource: [{ Name: 'O\'Brien', Children: [{ Name: 'C:\\temp' }, { Name: 'Plain' }] }, { Name: 'Smith' }],
            bindings: {
                textKey: 'Name', primaryKey: 'Name', childDataProperty: 'Children',
                bindings: { textKey: 'Name', primaryKey: 'Name' },
            },
        });
        const t = treeParts($tree);
        const parentPath = 'O\'Brien';
        const childPath = 'O\'Brien_C:\\temp';
        expect(t.paths()).toEqual([parentPath, childPath, 'O\'Brien_Plain', 'Smith']);

        expect($tree.igTree('nodeByPath', parentPath)[0]).toBe(t.byText('O\'Brien')[0]);
        expect($tree.igTree('nodeByPath', childPath)[0]).toBe(t.byText('O\'Brien', 'C:\\temp')[0]);
        expect($tree.igTree('childrenByPath', parentPath).map((child) => child.data.Name)).toEqual(['C:\\temp', 'Plain']);
        expect(t.byText('O\'Brien', 'C:\\temp').is(':visible')).toBe(false);
        $tree.igTree('expandToNode', childPath);
        expect(t.byText('O\'Brien', 'C:\\temp').is(':visible')).toBe(true);

        $tree.igTree('removeAt', childPath);

        expect(t.paths()).toEqual([parentPath, 'O\'Brien_Plain', 'Smith']);
        expect(rootData($tree)[0].Children.map((item) => item.Name)).toEqual(['Plain']);
    });

    // A node's value is in its data-value attribute as text: null and undefined as "null" and "undefined",
    // which the lookups by value tell from an empty value.
    it('tells nodes whose value is null or undefined from a node with an empty value', () => {
        const $tree = createTree({
            dataSource: [{ Text: 'null', Value: null }, { Text: 'undefined', Value: undefined }, { Text: 'empty', Value: '' }, { Text: 'x', Value: 'x' }],
            bindings: { textKey: 'Text', valueKey: 'Value' },
        });
        const t = treeParts($tree);

        expect(t.texts($tree.igTree('nodesByValue', null))).toEqual(['null']);
        expect(t.texts($tree.igTree('nodesByValue', ''))).toEqual(['empty']);
        $tree.igTree('removeNodesByValue', '');

        expect(t.texts()).toEqual(['null', 'undefined', 'x']);
    });
});
