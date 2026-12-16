// igTree rendering: the markup it renders for its nodes, their images and texts, and the paths it gives
// them.
import { describe, expect, it } from 'vitest';
import { click, fixture, hover, loadIgnite } from '#harness';
import { bigTreeMarkup, listItems, nodeImage, smallTreeMarkup } from './data.js';
import { createTree, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

/** Moves the mouse onto an element outside the tree. */
async function moveMouseAway() {
    const $away = $('<div style="height: 20px"></div>').appendTo(fixture());
    await hover($away);
}

describe('igTree rendering', () => {
    it('is defined by its module and initializes on an empty element with an empty list of nodes', () => {
        expect(typeof $.fn.igTree).toBe('function');

        const $tree = createTree();

        expect($tree.igTree('instance')).toBeDefined();
        expect(treeParts($tree).rootList()).toHaveLength(1);
        expect(treeParts($tree).nodes()).toHaveLength(0);
    });

    it('marks a <div> with the tree classes and renders a root list of nodes into it', () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const $list = $tree.children().first();

        expect($tree.hasClass('ui-widget')).toBe(true);
        expect($tree.hasClass('ui-igtree')).toBe(true);
        expect($list.is('ul')).toBe(true);
        expect($list.attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-igtree-collection', 'ui-igtree-root', 'ui-widget-content']));
        expect($list.attr('data-depth')).toBe('0');
    });

    it('makes a <ul> the root list of nodes itself', () => {
        const $tree = createTree({}, { tag: 'ul' });

        expect($tree.attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-widget', 'ui-igtree', 'ui-igtree-collection', 'ui-igtree-root', 'ui-widget-content']));
        expect($tree.attr('data-depth')).toBe('0');
    });

    it.each([
        { on: 'a <div>', settings: { markup: bigTreeMarkup() } },
        { on: 'a <ul>', settings: { tag: 'ul', markup: listItems(bigTreeMarkup()) } },
    ])('renders the nodes of the markup in it with their expanders, images, anchors and child lists (on $on)', ({ settings }) => {
        const $tree = createTree({}, settings);
        const t = treeParts($tree);

        expect(t.nodes()).toHaveLength(76);
        const $first = t.node('0');
        expect($first.attr('data-role')).toBe('node');
        expect($first.attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-igtree-node', 'ui-igtree-noderoot', 'ui-igtree-parentnode']));
        expect(t.expander('0').attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-icon', 'ui-icon-triangle-1-e', 'ui-igtree-expander']));
        expect(t.expander('0').attr('data-exp')).toBe('false');
        expect(t.anchor('0').hasClass('ui-corner-all')).toBe(true);
        expect(t.anchor('0').attr('href')).toBe('#');
        expect(t.text('0')).toBe('node 1');
        expect(t.nodeImage('0').attr('src')).toBe(nodeImage('folder'));
        expect(t.childList('0').attr('data-depth')).toBe('1');
        expect(t.childrenShown('0')).toBe(false);

        // A child's image and link come from its own markup.
        expect(t.nodeImage('0_0').attr('src')).toBe(nodeImage('folder-images'));
        expect(t.anchor('0_0').attr('href')).toBe('https://example.com/child-1');
        expect(t.node('0_0').hasClass('ui-igtree-noderoot')).toBe(false);
        expect(t.childList('0_4').attr('data-depth')).toBe('2');

        // The last root node has no children.
        const $last = t.node('5');
        expect(t.text('5')).toBe('node 6');
        expect($last.attr('class').split(' ')).toEqual(expect.arrayContaining(['ui-igtree-node', 'ui-igtree-noderoot', 'ui-igtree-node-nochildren']));
        expect($last.hasClass('ui-igtree-parentnode')).toBe(false);
        expect(t.expander('5')).toHaveLength(0);
    });

    it.each([
        { on: 'a <div>', settings: { markup: bigTreeMarkup() } },
        { on: 'a <ul>', settings: { tag: 'ul', markup: listItems(bigTreeMarkup()) } },
    ])('turns the expander of an expanded node down and shows its children (on $on)', async ({ settings }) => {
        const $tree = createTree({}, settings);
        const t = treeParts($tree);

        await click(t.expander('0'));

        expect(t.expander('0').attr('data-exp')).toBe('true');
        expect(t.expander('0').hasClass('ui-icon-triangle-1-s')).toBe(true);
        expect(t.expander('0').hasClass('ui-icon-triangle-1-e')).toBe(false);
        await expect.poll(() => t.childrenShown('0')).toBe(true);
    });

    // #2431: until it was fixed, the tree collapsed a node with .attr("data-exp", false), which
    // jQuery 4 turned into removing the attribute.
    it('marks the expander of a node collapsed again with data-exp="false"', async () => {
        const $tree = createTree({ animationDuration: 0 }, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        await click(t.expander('0'));
        expect(t.expander('0').attr('data-exp')).toBe('true');

        await click(t.expander('0'));

        expect(t.expander('0').attr('data-exp')).toBe('false');
        expect(t.expander('0').hasClass('ui-icon-triangle-1-e')).toBe(true);
        expect($tree.igTree('isExpanded', t.node('0'))).toBe(false);
    });

    it('gives parent and leaf nodes the images and tooltips of parentNodeImageUrl and leafNodeImageUrl', () => {
        const $tree = createTree({
            parentNodeImageUrl: nodeImage('folder'),
            parentNodeImageTooltip: 'folder',
            leafNodeImageUrl: nodeImage('folder-images'),
            leafNodeImageTooltip: 'folder_image',
        }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        for (const path of ['0', '0_0']) {
            expect(t.parentImage(path).is('img'), path).toBe(true);
            expect(t.parentImage(path).attr('src'), path).toBe(nodeImage('folder'));
            expect(t.parentImage(path).attr('title'), path).toBe('folder');
            expect(t.leafImage(path), path).toHaveLength(0);
        }
        for (const path of ['0_0_0', '0_0_1', '0_1', '0_2']) {
            expect(t.leafImage(path).is('img'), path).toBe(true);
            expect(t.leafImage(path).attr('src'), path).toBe(nodeImage('folder-images'));
            expect(t.leafImage(path).attr('title'), path).toBe('folder_image');
            expect(t.parentImage(path), path).toHaveLength(0);
        }
    });

    it('gives parent and leaf nodes the image classes and tooltips of parentNodeImageClass and leafNodeImageClass', () => {
        const $tree = createTree({
            parentNodeImageClass: 'css-sprite ui-icon-carat-1-n',
            parentNodeImageTooltip: 'folder',
            leafNodeImageClass: 'css-sprite ui-icon-carat-1-ne',
            leafNodeImageTooltip: 'folder_image',
        }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        for (const path of ['0', '0_0']) {
            expect(t.parentImage(path).is('span'), path).toBe(true);
            expect(t.parentImage(path).attr('class'), path).toBe('css-sprite ui-icon-carat-1-n');
            expect(t.parentImage(path).attr('title'), path).toBe('folder');
        }
        for (const path of ['0_0_0', '0_0_1', '0_1', '0_2']) {
            expect(t.leafImage(path).is('span'), path).toBe(true);
            expect(t.leafImage(path).attr('class'), path).toBe('css-sprite ui-icon-carat-1-ne');
            expect(t.leafImage(path).attr('title'), path).toBe('folder_image');
        }
    });

    it.each([
        { separator: '.', path: '0.0', text: 'Child Node 1', paths: ['0', '0.0', '0.0.0', '0.0.1', '0.1', '0.2'] },
        { separator: '//', path: '0//0//0', text: 'Leaf Node 1', paths: ['0', '0//0', '0//0//0', '0//0//1', '0//1', '0//2'] },
    ])('joins the indices of a node path with the pathSeparator "$separator"', ({ separator, path, text, paths }) => {
        const $tree = createTree({ pathSeparator: separator }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        expect(t.paths()).toEqual(paths);
        const $node = $tree.igTree('nodeByPath', path);
        expect($node).toHaveLength(1);
        expect(t.text($node)).toBe(text);
        expect($tree.igTree('nodeDataFor', path).Text).toBe(text);
    });

    it('highlights the anchor under the mouse, and no other', async () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        expect(t.hoveredTexts()).toEqual([]);

        await hover(t.anchor('0'));
        expect(t.hoveredTexts()).toEqual(['node 1']);

        await hover(t.anchor('1'));
        expect(t.hoveredTexts()).toEqual(['node 2']);

        await moveMouseAway();
        expect(t.hoveredTexts()).toEqual([]);
    });

    // Bug #2033: "&lt;" could not be used in a node's text.
    it('shows the texts of its data as text, markup and entities included', () => {
        const names = ['<All employees', '&lt;All employees', 'Good&Bad All employees', '<b>bold</b>'];
        const $tree = createTree({ dataSource: names.map((Name) => ({ Name })), bindings: { textKey: 'Name', valueKey: 'Name' } });
        const t = treeParts($tree);

        expect(t.nodes().map((_, li) => $(li).children('a')[0].textContent).get()).toEqual(names);
        expect(t.anchor('3').children()).toHaveLength(0);
    });

    // Bug #2033, in XML: an attribute with "&lt;".
    it('shows "&lt;" in an attribute of XML data as "<"', () => {
        const schema = new $.ig.DataSchema('xml', { searchField: 'OrgChart', fields: [{ name: 'Name', xpath: '@Name' }] });
        const dataSource = new $.ig.DataSource({ type: 'xml', dataSource: '<OrgChart Name="&lt;All employees"></OrgChart>', schema });

        const $tree = createTree({ dataSource, dataSourceType: 'xml', bindings: { textKey: 'Name' } });
        const anchor = treeParts($tree).anchor('0')[0];

        expect(anchor.textContent).toBe('<All employees');
        expect(anchor.innerHTML).toBe('&lt;All employees');
    });

    // A quote in a primary key or a value ended the node's data-path or data-value attribute, and the
    // rest of it became markup.
    it('keeps the quotes, ampersands and angle brackets of primary keys and values in data-path and data-value', () => {
        const $tree = createTree({
            dataSource: [{ Name: 'O\'Brien', Value: 'say "hi" & <go>', Children: [{ Name: 'R&D "lab"', Value: '\'' }] }],
            bindings: {
                textKey: 'Name', valueKey: 'Value', primaryKey: 'Name', childDataProperty: 'Children',
                bindings: { textKey: 'Name', valueKey: 'Value', primaryKey: 'Name' },
            },
        });
        const t = treeParts($tree);

        expect(t.nodes().map((_, li) => [[$(li).attr('data-path'), $(li).attr('data-value')]]).get()).toEqual([
            ['O\'Brien', 'say "hi" & <go>'],
            ['O\'Brien_R&D "lab"', '\''],
        ]);
        expect(t.nodes().map((_, li) => $(li).children('a')[0].textContent).get()).toEqual(['O\'Brien', 'R&D "lab"']);
    });
});
