// igTree data binding: the data sources it renders (objects, JSON, nested bindings, XML), what it keeps
// of them, node content templates, and the events of binding and rendering.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { bigTreeMarkup, folderXml, folderXmlBindings, foods, levelBindings, levels, listItems, nodeImage } from './data.js';
import { createTree, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

describe('igTree data binding', () => {
    it('renders a single object as a root node', () => {
        const $tree = createTree({
            dataSource: { text: 'Text', value: 'Value', children: [{ text: 'text', value: 'value1' }] },
            bindings: { textKey: 'text', valueKey: 'value', childDataProperty: 'children' },
        });
        const t = treeParts($tree);

        expect(t.texts()).toEqual(['Text', 'text']);
        expect($tree.igTree('option', 'dataSource').root().data()[0].text).toBe('Text');
        expect($tree.igTree('nodeDataFor', '0').value).toBe('Value');
        expect($tree.igTree('nodeDataFor', '0_0').value).toBe('value1');
    });

    it('renders JSON with the default bindings, and the expanded and checked states and targets of its items', () => {
        const data = foods();
        const $tree = createTree({ dataSource: data, checkboxMode: 'triState' });
        const t = treeParts($tree);

        expect(t.nodes()).toHaveLength(32);
        expect($tree.igTree('option', 'bindings')).toMatchObject({
            textKey: 'Text', valueKey: 'Value', imageUrlKey: 'ImageUrl', navigateUrlKey: 'NavigateUrl',
            childDataProperty: 'Nodes', targetKey: 'Target', expandedKey: '__expanded__', checkedKey: '__checked__',
        });
        expect($tree.igTree('option', 'dataSource').root().data().map((item) => item.Text))
            .toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
        expect(t.texts(t.children())).toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
        expect(t.texts(t.children('0_0'))).toEqual(['Ham & Cheese']);

        // Food is expanded and checked in the data, and opens in a new window.
        expect(t.expanded('0')).toBe(true);
        expect(t.childrenShown('0')).toBe(true);
        expect($tree.igTree('isExpanded', t.node('0'))).toBe(true);
        expect($tree.igTree('nodeDataFor', '0')).toMatchObject({ __expanded__: true, __checked__: 'on' });
        expect($tree.igTree('checkState', t.node('0'))).toBe('on');
        expect(t.anchor('0').attr('target')).toBe('_blank');
        // Sandwiches is expanded too; the other categories are not.
        expect(t.expanded('0_0')).toBe(true);
        expect(['1', '2', '3', '4'].map((path) => t.expanded(path))).toEqual([false, false, false, false]);
        expect(t.anchor('1').attr('target')).toBe('_self');
    });

    it('keeps nested bindings and uses each level\'s keys for the nodes on that level', () => {
        const $tree = createTree({ dataSource: levels(), bindings: levelBindings() }, { tag: 'ul' });
        const t = treeParts($tree);

        expect(t.nodes()).toHaveLength(36);
        const bindings = $tree.igTree('option', 'bindings');
        expect(bindings).toMatchObject(levelBindings());
        expect(bindings.bindings.bindings.bindings.childDataProperty).toBeUndefined();

        expect(['0', '0_0', '0_0_0', '0_0_0_0'].map((path) => t.text(path)))
            .toEqual(['Unit testing', 'Unit testing1', 'Unit testing2', 'Unit testing3']);
        const bindingOf = (path) => $tree.igTree('nodeFromElement', t.node(path)).binding;
        expect(bindingOf('0')).toBe(bindings);
        expect(bindingOf('1')).toBe(bindings);
        expect(bindingOf('0_0')).toBe(bindings.bindings);
        expect(bindingOf('0_0_0')).toBe(bindings.bindings.bindings);
        expect(bindingOf('0_0_0_0')).toBe(bindings.bindings.bindings.bindings);
    });

    it('takes the text, value, image and link of each node from the keys of its level', () => {
        const $tree = createTree({ dataSource: levels(), bindings: levelBindings() }, { tag: 'ul' });
        const t = treeParts($tree);

        expect($tree.igTree('nodeDataFor', '0')).toMatchObject({
            Text: 'Unit testing', Value: 0, ImageUrl: nodeImage('book'), URL: 'https://example.com/0', Children: expect.any(Array),
        });
        expect(t.node('0').attr('data-value')).toBe('0');
        expect(t.nodeImage('0').attr('src')).toBe(nodeImage('book'));
        expect(t.anchor('0').attr('href')).toBe('https://example.com/0');

        expect($tree.igTree('nodeDataFor', '0_0')).toMatchObject({
            Text1: 'Unit testing1', Value1: 1, ImageUrl1: nodeImage('book-add'), URL1: 'https://example.com/0_0', Children1: expect.any(Array),
        });
        expect(t.node('0_0').attr('data-value')).toBe('1');
        expect(t.nodeImage('0_0').attr('src')).toBe(nodeImage('book-add'));
        expect(t.anchor('0_0').attr('href')).toBe('https://example.com/0_0');

        // An empty link renders as "#".
        expect($tree.igTree('nodeDataFor', '0_0_0')).toMatchObject({
            Text2: 'Unit testing2', Value2: 2, ImageUrl2: nodeImage('coins'), URL2: '', Children2: expect.any(Array),
        });
        expect(t.nodeImage('0_0_0').attr('src')).toBe(nodeImage('coins'));
        expect(t.anchor('0_0_0').attr('href')).toBe('#');

        expect($tree.igTree('nodeDataFor', '0_0_0_0')).toEqual({ Text3: 'Unit testing3', Value3: 3 });
        expect(t.node('0_0_0_0').attr('data-value')).toBe('3');
        expect(t.nodeImage('0_0_0_0')).toHaveLength(0);
        expect(t.anchor('0_0_0_0').attr('href')).toBe('#');

        expect($tree.igTree('nodeDataFor', '1')).toMatchObject({ Text: 'Unit testing', Children: expect.any(Array) });
    });

    describe('node content templates', () => {
        function templatedTree() {
            return createTree({
                dataSource: levels(),
                checkboxMode: 'biState',
                bindings: levelBindings({ templates: true, targetKey: 'Target' }),
            });
        }

        it('renders a template into the anchor, with the link and target of the data', () => {
            const t = treeParts(templatedTree());

            expect(t.anchor('0').attr('href')).toBe('https://example.com/0');
            expect(t.anchor('0').attr('target')).toBe('_blank');
            expect(t.anchor('0').html()).toBe('<span>Unit testing: </span>0');
        });

        it('keeps the link and target of an anchor the template renders', () => {
            const t = treeParts(templatedTree());

            expect(t.anchor('0_0').attr('href')).toBe('https://example.com/template');
            expect(t.anchor('0_0').attr('target')).toBe('template-target');
            expect(t.anchor('0_0').children('font').html()).toBe('Unit testing1: ');
        });

        it('gives an anchor the template renders without a link the link of the data and the default target', () => {
            const t = treeParts(templatedTree());

            expect(t.anchor('0_0_0').attr('href')).toBe('#');
            expect(t.anchor('0_0_0').attr('target')).toBe('_self');
            expect(t.anchor('0_0_0').children('font').map((_, font) => $(font).html()).get()).toEqual(['Unit testing2: ', '2']);
        });

        it('renders the text of a level without a template', () => {
            const t = treeParts(templatedTree());

            expect(t.anchor('0_0_0_0').html()).toBe('Unit testing3');
        });

        it('renders the template again for changes applied to a node, and applies its expanded and checked states', () => {
            const $tree = templatedTree();
            const t = treeParts($tree);

            $tree.igTree('applyChangesToNode', t.node('0'), { Text: 'Changed', __expanded__: true });
            expect(t.anchor('0').children('span').html()).toBe('Changed: ');
            expect($tree.igTree('isExpanded', t.node('0'))).toBe(true);

            $tree.igTree('applyChangesToNode', t.node('0_0'), { Text1: 'Changed1', __checked__: 'on' });
            expect(t.anchor('0_0').children('font').html()).toBe('Changed1: ');
            expect($tree.igTree('checkState', t.node('0_0'))).toBe('on');

            $tree.igTree('applyChangesToNode', t.node('0_0_0'), { Text2: 'Changed2', Value2: 22 });
            expect(t.anchor('0_0_0').children('font').map((_, font) => $(font).html()).get()).toEqual(['Changed2: ', '22']);
            expect(t.node('0_0_0').attr('data-value')).toBe('22');

            $tree.igTree('applyChangesToNode', t.node('0_0_0_0'), { Text3: 'Changed3' });
            expect(t.anchor('0_0_0_0').html()).toBe('Changed3');
        });
    });

    it('renders XML through the XPaths of its bindings, with initialExpandDepth and a custom pathSeparator', () => {
        const $tree = createTree({
            checkboxMode: 'triState',
            singleBranchExpand: true,
            dataSource: folderXml(),
            dataSourceType: 'xml',
            initialExpandDepth: 1,
            pathSeparator: '.',
            bindings: folderXmlBindings(),
        });
        const t = treeParts($tree);

        // The root <Folders> element and its 23 <Folder> elements.
        expect(t.nodes()).toHaveLength(24);
        expect(t.text('0')).toBe('Computer');
        expect(t.texts(t.children('0'))).toEqual(['Music', 'My Documents', 'Pictures', 'Network', 'Deleted']);
        expect(t.texts(t.children('0.0.0'))).toEqual(['Song 1', 'Song 2', 'Song 3']);
        expect(t.node('0.0').attr('data-value')).toBe('Folder');
        expect(t.nodeImage('0.0').attr('src')).toBe(nodeImage('book'));
        expect(t.anchor('0.0').attr('href')).toBe('https://example.com/1');

        // Expanded down to the second level.
        expect(t.expanded('0')).toBe(true);
        expect(t.expanded('0.0')).toBe(true);
        expect(t.expanded('0.1')).toBe(true);
        expect(t.expanded('0.0.0')).toBe(false);

        const bindings = $tree.igTree('option', 'bindings');
        expect(bindings).toMatchObject({ childDataXPath: 'Folder', searchFieldXPath: 'Folders' });
    });

    it('finds and removes nodes by a value and a text with an apostrophe, escaped with a backslash', () => {
        const data = [{
            caption: 'All Products\'',
            uniqueName: '[Product].[Product].[AllProducts].&[All Products\']',
            children: [],
        }];
        const $tree = createTree({ dataSource: data, checkboxMode: 'triState', bindings: { textKey: 'caption', valueKey: 'uniqueName', childDataProperty: 'children' } });
        // The tree puts them into selectors, so the apostrophe is escaped.
        const value = '[Product].[Product].[AllProducts].&[All Products\\\']';
        const text = 'All Products\\\'';

        expect($tree.igTree('nodesByValue', value)).toHaveLength(1);
        // jQuery 1.9's selector engine does not unescape the argument of :contains, so with it
        // findNodesByText cannot find a text with an apostrophe at all.
        if (!$.fn.jquery.startsWith('1.')) {
            expect($tree.igTree('findNodesByText', text)).toHaveLength(1);
        }

        $tree.igTree('removeNodesByValue', value);

        expect($tree.igTree('nodesByValue', value)).toHaveLength(0);
        expect(treeParts($tree).nodes()).toHaveLength(0);
        // Removed from the array the tree is bound to.
        expect(data).toEqual([]);
    });

    it('fires dataBinding before it binds and dataBound after, both before it renders', () => {
        const fired = [];
        const $tree = createTree({
            dataBinding: (event, ui) => fired.push({ type: event.type, owner: ui.owner, nodes: $(event.target).find('li[data-role=node]').length }),
            dataBound: (event, ui) => fired.push({ type: event.type, owner: ui.owner, dataView: ui.dataView, nodes: $(event.target).find('li[data-role=node]').length }),
            rendering: (event) => fired.push({ type: event.type }),
        }, { markup: bigTreeMarkup() });
        const owner = $tree.igTree('instance');

        expect(fired).toEqual([
            { type: 'igtreedatabinding', owner, nodes: 0 },
            { type: 'igtreedatabound', owner, dataView: $tree.igTree('option', 'dataSource').root().data(), nodes: 0 },
            { type: 'igtreerendering' },
        ]);
        expect(fired[1].dataView).toBe($tree.igTree('option', 'dataSource').root().data());
    });

    it('fires rendering before it renders the nodes and rendered after', () => {
        const fired = [];
        const $tree = createTree({
            rendering: (event, ui) => fired.push({ type: event.type, owner: ui.owner, dataView: ui.dataView, nodes: $(event.target).find('li[data-role=node]').length }),
            rendered: (event, ui) => fired.push({ type: event.type, owner: ui.owner, nodes: $(event.target).find('li[data-role=node]').length }),
        }, { tag: 'ul', markup: listItems(bigTreeMarkup()) });
        const owner = $tree.igTree('instance');

        expect(fired).toEqual([
            { type: 'igtreerendering', owner, dataView: $tree.igTree('option', 'dataSource').root().data(), nodes: 0 },
            { type: 'igtreerendered', owner, nodes: 76 },
        ]);
        expect(fired[0].dataView).toBe($tree.igTree('option', 'dataSource').root().data());
    });
});
