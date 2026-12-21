// igTree checkboxes: how they render, two-state and three-state checking through the API and with the
// mouse, and the events of it.
import { describe, expect, it } from 'vitest';
import { click, fixture, hover, loadIgnite } from '#harness';
import { bigTreeMarkup, smallTreeMarkup } from './data.js';
import { createTree, nodeObject, recordSnapshots, treeParts } from './tree.js';

const $ = await loadIgnite({ modules: ['igTree'] });

const CHECKBOX = ['ui-state-default', 'ui-corner-all', 'ui-igcheckbox-normal'];
const ICON_OFF = ['ui-icon', 'ui-icon-check', 'ui-igcheckbox-normal-off'];
const ICON_ON = ['ui-icon', 'ui-icon-check', 'ui-igcheckbox-normal-on'];
const ICON_PARTIAL = ['ui-icon', 'ui-icon-check', 'ui-igcheckbox-normal-on', 'ui-state-disabled'];
const ALL = ['0', '0_0', '0_0_0', '0_0_1', '0_1', '0_2'];

const classes = ($element) => ($element.attr('class') ?? '').split(' ').filter(Boolean).sort();

/** The small tree with checkboxes; with `expanded`, its nodes are expanded, so that all show. */
const smallTree = (checkboxMode, { expanded = false } = {}) => createTree(
    { checkboxMode, initialExpandDepth: expanded ? 1 : -1 },
    { markup: smallTreeMarkup() },
);

/** The paths of the nodes the tree reports as checked, unchecked and partially checked. */
const reported = ($tree) => ({
    checked: $tree.igTree('checkedNodes').map((node) => node.path),
    unchecked: $tree.igTree('uncheckedNodes').map((node) => node.path),
    partial: $tree.igTree('partiallyCheckedNodes').map((node) => node.path),
});

/** Moves the mouse onto an element outside the tree. */
async function moveMouseAway() {
    await hover($('<div style="height: 20px"></div>').appendTo(fixture()));
}

describe('igTree checkboxes', () => {
    it('renders an unchecked checkbox in front of every node in biState mode', () => {
        const $tree = smallTree('biState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');

        expect(t.nodes().children('span[data-role=checkbox]')).toHaveLength(6);
        expect(classes(t.checkbox('0'))).toEqual([...CHECKBOX].sort());
        expect(t.checkState('0')).toBe('off');
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_OFF].sort());
        expect($tree.igTree('nodeDataFor', '0')[checkedKey]).toBe('off');
        // Between the expander and the anchor.
        expect(t.node('0').children().map((_, child) => $(child).attr('data-role') ?? child.tagName.toLowerCase()).get())
            .toEqual(['expander', 'checkbox', 'a', 'ul']);
    });

    it('checks and unchecks only the node itself through the API in biState mode', () => {
        const $tree = smallTree('biState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');
        const data = (path) => $tree.igTree('nodeDataFor', path)[checkedKey];

        $tree.igTree('toggleCheckstate', t.node('0'));
        expect([t.checkState('0'), data('0')]).toEqual(['on', 'on']);
        expect(classes(t.checkbox('0'))).toEqual([...CHECKBOX].sort());
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_ON].sort());
        expect([t.checkState('0_0'), data('0_0')], 'the child').toEqual(['off', 'off']);

        $tree.igTree('toggleCheckstate', t.node('0_0'));
        expect([t.checkState('0_0'), data('0_0')]).toEqual(['on', 'on']);
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_ON].sort());

        $tree.igTree('toggleCheckstate', t.node('0_0'));
        expect([t.checkState('0_0'), data('0_0')]).toEqual(['off', 'off']);
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_OFF].sort());
        expect(t.checkState('0'), 'the parent').toBe('on');

        $tree.igTree('toggleCheckstate', t.node('0'));
        expect([t.checkState('0'), data('0')]).toEqual(['off', 'off']);
    });

    it('checks a node and all its descendants after checkboxMode changes to triState', () => {
        const $tree = smallTree('biState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');

        $tree.igTree('option', 'checkboxMode', 'triState');
        expect(reported($tree)).toEqual({ checked: [], unchecked: ALL, partial: [] });

        $tree.igTree('toggleCheckstate', t.node('0'));

        expect(reported($tree)).toEqual({ checked: ALL, unchecked: [], partial: [] });
        expect(ALL.map((path) => $tree.igTree('nodeDataFor', path)[checkedKey])).toEqual(ALL.map(() => 'on'));
        expect(classes(t.checkboxIcon('0_1'))).toEqual([...ICON_ON].sort());
    });

    it('partially checks the ancestors of a node unchecked in triState mode', () => {
        const $tree = smallTree('triState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');
        $tree.igTree('toggleCheckstate', t.node('0'));

        $tree.igTree('toggleCheckstate', t.node('0_1'));

        expect(reported($tree)).toEqual({ checked: ['0_0', '0_0_0', '0_0_1', '0_2'], unchecked: ['0_1'], partial: ['0'] });
        expect($tree.igTree('nodeDataFor', '0_1')[checkedKey]).toBe('off');
        expect($tree.igTree('nodeDataFor', '0')[checkedKey]).toBe('partial');
        expect(t.checkState('0')).toBe('partial');
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_PARTIAL].sort());
    });

    it('unchecks a partially checked node and all its descendants in triState mode', () => {
        const $tree = smallTree('triState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');
        $tree.igTree('toggleCheckstate', t.node('0'));
        $tree.igTree('toggleCheckstate', t.node('0_1'));

        $tree.igTree('toggleCheckstate', t.node('0'));

        expect(reported($tree)).toEqual({ checked: [], unchecked: ALL, partial: [] });
        expect(ALL.map((path) => $tree.igTree('nodeDataFor', path)[checkedKey])).toEqual(ALL.map(() => 'off'));
    });

    it('unchecks, partially checks and checks the ancestors of a node in triState mode as its siblings are checked', () => {
        const $tree = smallTree('triState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');
        $tree.igTree('toggleCheckstate', t.node('0'));

        $tree.igTree('toggleCheckstate', t.node('0_0_0'));
        expect(reported($tree), 'one leaf unchecked').toEqual({ checked: ['0_0_1', '0_1', '0_2'], unchecked: ['0_0_0'], partial: ['0', '0_0'] });
        expect($tree.igTree('nodeDataFor', '0_0')[checkedKey]).toBe('partial');

        $tree.igTree('toggleCheckstate', t.node('0_0_1'));
        expect(reported($tree), 'both leaves unchecked').toEqual({ checked: ['0_1', '0_2'], unchecked: ['0_0', '0_0_0', '0_0_1'], partial: ['0'] });

        $tree.igTree('toggleCheckstate', t.node('0_0_1'));
        expect(reported($tree), 'one leaf checked again').toEqual({ checked: ['0_0_1', '0_1', '0_2'], unchecked: ['0_0_0'], partial: ['0', '0_0'] });
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_PARTIAL].sort());

        $tree.igTree('toggleCheckstate', t.node('0_0_0'));
        expect(reported($tree), 'both leaves checked again').toEqual({ checked: ALL, unchecked: [], partial: [] });
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_ON].sort());
        expect($tree.igTree('nodeDataFor', '0')[checkedKey]).toBe('on');
    });

    it.each([
        ['unchecks a checked node that loses its last child', '0', ['0_0_1', '0_0_0'],
            { 0: 'partial', '0_0': 'off', '0_1': 'on', '0_2': 'on' }],
        ['checks a partially checked node that loses its only unchecked child', '0_0_0', ['0_0_1'],
            { 0: 'partial', '0_0': 'on', '0_0_0': 'on', '0_1': 'off', '0_2': 'off' }],
        ['unchecks a partially checked node that loses its only checked child', '0_0_0', ['0_0_0'],
            { 0: 'off', '0_0': 'off', '0_0_0': 'off', '0_1': 'off', '0_2': 'off' }],
        ['keeps a node partially checked whose only child left is partially checked', '0_0_0', ['0_2', '0_1'],
            { 0: 'partial', '0_0': 'partial', '0_0_0': 'on', '0_0_1': 'off' }],
    ])('%s with removeAt in triState mode, and its data', (_, checked, removed, states) => {
        const $tree = smallTree('triState');
        const t = treeParts($tree);
        const { checkedKey } = $tree.igTree('option', 'bindings');
        const paths = Object.keys(states);
        $tree.igTree('checkNode', $tree.igTree('nodeFromElement', t.node(checked)));

        removed.forEach((path) => $tree.igTree('removeAt', path));

        expect(t.nodes()).toHaveLength(paths.length);
        expect(Object.fromEntries(paths.map((path) => [path, t.checkState(path)]))).toEqual(states);
        expect(Object.fromEntries(paths.map((path) => [path, $tree.igTree('nodeDataFor', path)[checkedKey]]))).toEqual(states);
    });

    it('checks a node that lost its last child with one click in triState mode', async () => {
        const $tree = smallTree('triState', { expanded: true });
        const t = treeParts($tree);
        $tree.igTree('checkNode', $tree.igTree('nodeFromElement', t.node('0_0')));
        ['0_0_1', '0_0_0'].forEach((path) => $tree.igTree('removeAt', path));
        expect(t.checkState('0_0')).toBe('off');

        await click(t.checkboxIcon('0_0'));

        expect(t.checkState('0_0')).toBe('on');
    });

    it('toggles a checkbox that is clicked, and only that one, in biState mode, and highlights it under the mouse', async () => {
        const $tree = smallTree('biState', { expanded: true });
        const t = treeParts($tree);

        await click(t.checkboxIcon('0'));
        expect(t.checkState('0')).toBe('on');
        expect(classes(t.checkbox('0'))).toEqual([...CHECKBOX, 'ui-state-hover'].sort());
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_ON].sort());

        await moveMouseAway();
        expect(t.checkbox('0').hasClass('ui-state-hover')).toBe(false);
        await hover(t.checkboxIcon('0'));
        expect(t.checkbox('0').hasClass('ui-state-hover')).toBe(true);
        expect(t.checkState('0_0')).toBe('off');

        await click(t.checkboxIcon('0_0'));
        expect(t.checkState('0_0')).toBe('on');
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_ON].sort());

        await click(t.checkboxIcon('0_0'));
        expect(t.checkState('0_0')).toBe('off');
        expect(classes(t.checkboxIcon('0_0'))).toEqual([...ICON_OFF].sort());

        await click(t.checkboxIcon('0'));
        expect(t.checkState('0')).toBe('off');
    });

    it('checks the descendants and the ancestors of a clicked checkbox in triState mode', async () => {
        const $tree = smallTree('biState', { expanded: true });
        const t = treeParts($tree);
        $tree.igTree('option', 'checkboxMode', 'triState');

        await click(t.checkboxIcon('0'));
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_ON].sort());
        expect(reported($tree).checked).toEqual(ALL);

        await click(t.checkboxIcon('0_1'));
        expect(reported($tree)).toEqual({ checked: ['0_0', '0_0_0', '0_0_1', '0_2'], unchecked: ['0_1'], partial: ['0'] });
        expect(classes(t.checkboxIcon('0'))).toEqual([...ICON_PARTIAL].sort());

        await click(t.checkboxIcon('0'));
        expect(reported($tree)).toEqual({ checked: [], unchecked: ALL, partial: [] });

        await click(t.checkboxIcon('0'));
        await click(t.checkboxIcon('0_0_0'));
        expect(reported($tree)).toEqual({ checked: ['0_0_1', '0_1', '0_2'], unchecked: ['0_0_0'], partial: ['0', '0_0'] });
    });

    it('fires nodeCheckstateChanging before and nodeCheckstateChanged after a clicked checkbox changes', async () => {
        const $tree = smallTree('triState', { expanded: true });
        const t = treeParts($tree);
        const owner = $tree.igTree('instance');
        const binding = $tree.igTree('option', 'bindings');
        const root = $tree.igTree('option', 'dataSource').root().data()[0];
        const fired = recordSnapshots($tree, ['igtreenodecheckstatechanging', 'igtreenodecheckstatechanged'], (ui) => ({
            owner: ui.owner,
            node: nodeObject(ui.node),
            ...(ui.currentState === undefined ? {} : { currentState: ui.currentState }),
            newState: ui.newState,
            ...(ui.currentCheckedNodes ? { currentChecked: ui.currentCheckedNodes.map((node) => node.path) } : {}),
            ...(ui.newCheckedNodes ? { newChecked: ui.newCheckedNodes.map((node) => node.path) } : {}),
            ...(ui.newPartiallyCheckedNodes ? { newPartial: ui.newPartiallyCheckedNodes.map((node) => node.path) } : {}),
        }));
        const node = (path, data) => ({ path, element: t.node(path)[0], data, binding });

        await click(t.checkboxIcon('0'));
        expect(fired).toEqual([
            { type: 'igtreenodecheckstatechanging', owner, node: node('0', root), currentState: 'off', newState: 'on', currentChecked: [] },
            { type: 'igtreenodecheckstatechanged', owner, node: node('0', root), newState: 'on', newChecked: ALL, newPartial: [] },
        ]);

        fired.length = 0;
        await click(t.checkboxIcon('0_0'));
        expect(fired).toEqual([
            { type: 'igtreenodecheckstatechanging', owner, node: node('0_0', root.Nodes[0]), currentState: 'on', newState: 'off', currentChecked: ALL },
            { type: 'igtreenodecheckstatechanged', owner, node: node('0_0', root.Nodes[0]), newState: 'off', newChecked: ['0_1', '0_2'], newPartial: ['0'] },
        ]);
    });

    it('keeps the state of a checkbox whose nodeCheckstateChanging handler cancels the change', async () => {
        const $tree = createTree({ checkboxMode: 'triState', nodeCheckstateChanging: () => false }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);
        const changed = recordSnapshots($tree, ['igtreenodecheckstatechanged'], () => ({}));

        await click(t.checkboxIcon('0'));

        expect(reported($tree).checked).toEqual([]);
        expect(changed).toEqual([]);
    });

    it('ignores the checkbox methods, without an error, when checkboxMode is off', () => {
        const $tree = createTree({}, { markup: bigTreeMarkup() });
        const t = treeParts($tree);
        const $node = t.node('2');
        const node = $tree.igTree('nodeFromElement', $node);

        $tree.igTree('toggleCheckstate', $node);
        $tree.igTree('checkNode', node);
        $tree.igTree('uncheckNode', node);
        $tree.igTree('partiallyCheckNode', node);

        expect(t.nodes().children('span[data-role=checkbox]')).toHaveLength(0);
        expect($tree.igTree('nodeDataFor', '2')).not.toHaveProperty('__checked__');
        expect($tree.igTree('isChecked', $node)).toBe(false);
    });
});
