// igTree options changed at runtime: the ones it applies, the ones it refuses, and what destroy leaves.
import { describe, expect, it } from 'vitest';
import { fixture, hover, loadIgnite } from '#harness';
import { foods, nodeImage, smallTreeMarkup } from './data.js';
import { createTree, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

const REFUSED = [
    { option: 'pathSeparator', value: '.' },
    { option: 'loadOnDemand', value: true },
    { option: 'initialExpandDepth', value: 2 },
    { option: 'bindings', value: { textKey: 'Name' } },
    { option: 'defaultNodeTarget', value: '_blank' },
];

const IMAGE_OPTIONS = ['parentNodeImageUrl', 'parentNodeImageTooltip', 'parentNodeImageClass', 'leafNodeImageUrl', 'leafNodeImageTooltip', 'leafNodeImageClass'];

/** The message of the error `action` throws. */
function thrownMessage(action) {
    try {
        action();
    } catch (error) {
        return error.message;
    }
    return undefined;
}

/** Moves the mouse onto an element outside the tree. */
async function moveMouseAway() {
    await hover($('<div style="height: 20px"></div>').appendTo(fixture()));
}

describe('igTree width and height', () => {
    it('sets the width and height it is created with on its element', () => {
        const $tree = createTree({ width: 800, height: 600, dataSource: [{ Text: 'a', Value: 0 }] });

        expect($tree[0].style.width).toBe('800px');
        expect($tree[0].style.height).toBe('600px');
    });
});

describe('igTree created again', () => {
    it('renders its data again, with drag and drop, when it is destroyed and created again on the same element', () => {
        const $tree = createTree({ dataSource: foods() });
        const t = treeParts($tree);
        const texts = t.texts();
        expect(texts.length).toBeGreaterThan(1);
        $tree.igTree('destroy');

        $tree.igTree({ dataSource: foods(), dragAndDrop: true });

        expect(t.texts()).toEqual(texts);
        expect($tree.droppable('instance')).toBeDefined();
        expect(t.node('0').draggable('instance')).toBeDefined();
    });
});

describe('igTree options at runtime', () => {
    it.each(REFUSED)('refuses a change of $option at runtime with an error', ({ option, value }) => {
        const $tree = createTree();

        expect(thrownMessage(() => $tree.igTree('option', option, value))).toBe(`Runtime changes are not allowed for the following option: ${option}`);
        expect($.ig.Tree.locale.setOptionError).toBe('Runtime changes are not allowed for the following option: ');
    });

    // Not planned, #2428: igTree applies a new option value
    // before it checks it, and keeps a value it refuses with an error.
    it.skip.each(REFUSED)('keeps its $option when a change of it is refused', ({ option, value }) => {
        const $tree = createTree({ dataSource: foods() });
        const before = $.extend(true, {}, { value: $tree.igTree('option', option) }).value;

        thrownMessage(() => $tree.igTree('option', option, value));

        expect($tree.igTree('option', option)).toEqual(before);
    });

    // Not planned, #2428: with the refused pathSeparator, removeAt
    // reads the path "1_0" as the index 1 and removes the data of the root node "1" instead.
    it.skip('removes the data of the node it removes after a change of pathSeparator was refused', () => {
        const $tree = createTree({ dataSource: foods() });
        const t = treeParts($tree);
        thrownMessage(() => $tree.igTree('option', 'pathSeparator', '.'));

        $tree.igTree('removeAt', '1_0');

        expect(t.texts(t.children('1'))).toEqual(['Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade']);
        expect($tree.igTree('option', 'dataSource').root().data().map((item) => item.Text))
            .toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
        expect($tree.igTree('option', 'dataSource').root().data()[1].Nodes.map((item) => item.Text))
            .toEqual(['Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade']);
    });

    it('applies a width and a height set at runtime to its element', () => {
        const $tree = createTree();

        $tree.igTree('option', 'width', 123);
        $tree.igTree('option', 'height', 234);

        expect($tree.css('width')).toBe('123px');
        expect($tree[0].style.height).toBe('234px');
    });

    it('applies the image URLs and tooltips of parent and leaf nodes set at runtime', () => {
        const $tree = createTree({
            checkboxMode: 'biState',
            parentNodeImageUrl: nodeImage('folder'),
            parentNodeImageTooltip: 'folder',
            leafNodeImageUrl: nodeImage('folder-images'),
            leafNodeImageTooltip: 'folder_image',
        }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'parentNodeImageUrl', nodeImage('new-folder'));
        $tree.igTree('option', 'leafNodeImageUrl', nodeImage('new-leaf'));
        $tree.igTree('option', 'parentNodeImageTooltip', 'new folder');
        $tree.igTree('option', 'leafNodeImageTooltip', 'new leaf');

        for (const path of ['0', '0_0']) {
            expect([t.parentImage(path).attr('src'), t.parentImage(path).attr('title')], path).toEqual([nodeImage('new-folder'), 'new folder']);
        }
        for (const path of ['0_0_0', '0_0_1', '0_1', '0_2']) {
            expect([t.leafImage(path).attr('src'), t.leafImage(path).attr('title')], path).toEqual([nodeImage('new-leaf'), 'new leaf']);
        }
    });

    it('replaces the image classes of parent and leaf nodes set at runtime, and applies their tooltips', () => {
        const $tree = createTree({
            parentNodeImageClass: 'css-sprite ui-icon-carat-1-n',
            parentNodeImageTooltip: 'folder',
            leafNodeImageClass: 'css-sprite ui-icon-carat-1-ne',
            leafNodeImageTooltip: 'folder_image',
        }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'parentNodeImageClass', 'css-sprite ui-icon-carat-1-ne');
        $tree.igTree('option', 'parentNodeImageTooltip', 'new folder');
        $tree.igTree('option', 'leafNodeImageClass', 'css-sprite ui-icon-carat-1-n');
        $tree.igTree('option', 'leafNodeImageTooltip', 'new leaf');

        expect(t.parentImage('0').attr('class')).toBe('css-sprite ui-icon-carat-1-ne');
        expect(t.parentImage('0').attr('title')).toBe('new folder');
        expect(t.leafImage('0_1').attr('class')).toBe('css-sprite ui-icon-carat-1-n');
        expect(t.leafImage('0_1').attr('title')).toBe('new leaf');
    });

    it.each(IMAGE_OPTIONS)('refuses %s at runtime with an error when the tree renders no such images', (option) => {
        const $tree = createTree({ width: 800, height: 600, hotTracking: false, dataSource: [{ Text: 'a', Value: 0 }] });

        expect(thrownMessage(() => $tree.igTree('option', option, ''))).toBe(`${$.ig.Tree.locale.setOptionError}${option}`);
    });

    it('removes the checkboxes when checkboxMode changes to off, and renders them again when it changes back', () => {
        const $tree = createTree({ checkboxMode: 'biState' }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'checkboxMode', 'off');
        expect(t.nodes().children('span[data-role=checkbox]')).toHaveLength(0);

        $tree.igTree('option', 'checkboxMode', 'biState');
        expect(t.nodes().children('span[data-role=checkbox]')).toHaveLength(6);
        expect(t.node('0').children().map((_, child) => $(child).attr('data-role') ?? child.tagName.toLowerCase()).get())
            .toEqual(['expander', 'checkbox', 'a', 'ul']);
        expect(t.node('0_1').children().map((_, child) => $(child).attr('data-role') ?? child.tagName.toLowerCase()).get())
            .toEqual(['checkbox', 'a']);
    });

    it('binds and renders a dataSource set at runtime', () => {
        const $tree = createTree({ checkboxMode: 'biState' }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'dataSource', foods());

        expect(t.nodes()).toHaveLength(32);
        expect(t.texts(t.children())).toEqual(['Food', 'Beverages', 'Tech', 'Literature', 'Accessories']);
    });

    it('turns drag and drop on and off at runtime', () => {
        const $tree = createTree({}, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'dragAndDrop', true);
        expect(t.node('0').draggable('instance')).toBeDefined();
        expect($tree.droppable('instance')).toBeDefined();

        $tree.igTree('option', 'dragAndDrop', false);
        expect(t.node('0').draggable('instance')).toBeUndefined();
        expect($tree.droppable('instance')).toBeUndefined();
    });

    // Not planned, #2429: turning drag and drop off destroys the
    // draggables of the nodes without checking that there are any, and jQuery UI throws for each.
    it.skip('turns drag and drop off without an error when it is not on', () => {
        const $tree = createTree({}, { markup: smallTreeMarkup() });

        expect(thrownMessage(() => $tree.igTree('option', 'dragAndDrop', false))).toBeUndefined();
        expect(treeParts($tree).node('0').draggable('instance')).toBeUndefined();
    });

    it('passes an updateUrl set at runtime to its data source', () => {
        const $tree = createTree({ dataSource: foods() });

        $tree.igTree('option', 'updateUrl', '/api/update');

        expect($tree.igTree('option', 'dataSource').root().settings.updateUrl).toBe('/api/update');
    });

    it('stops and starts highlighting the anchor under the mouse when hotTracking changes at runtime', async () => {
        const $tree = createTree({}, { markup: smallTreeMarkup() });
        const t = treeParts($tree);

        $tree.igTree('option', 'hotTracking', false);
        await hover(t.anchor('0'));
        expect(t.hoveredTexts()).toEqual([]);

        await moveMouseAway();
        $tree.igTree('option', 'hotTracking', true);
        await hover(t.anchor('0'));
        expect(t.hoveredTexts()).toEqual(['Root Node']);
        await moveMouseAway();
        expect(t.hoveredTexts()).toEqual([]);
    });

    it('leaves its element empty, without its classes, sizes, droppable or event handlers, when it is destroyed', () => {
        const $tree = createTree({ width: 800, height: 600, checkboxMode: 'triState', dataSource: foods() });
        $tree.igTree('option', 'dragAndDrop', true);
        expect($._data($tree[0], 'events')).toBeDefined();

        $tree.igTree('destroy');

        expect($tree.children()).toHaveLength(0);
        expect($tree.attr('class') ?? '').toBe('');
        expect($tree[0].style.width).toBe('');
        expect($tree[0].style.height).toBe('');
        expect($tree.attr('data-scroll')).toBeUndefined();
        expect($tree.droppable('instance')).toBeUndefined();
        expect($._data($tree[0], 'events')).toBeUndefined();
        expect($tree.igTree('instance')).toBeUndefined();
    });
});
