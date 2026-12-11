// igTree with the keyboard: moving the selection and the focus between nodes, expanding and collapsing
// them, and checking them.
import { describe, expect, it } from 'vitest';
import { click, loadIgnite, press } from '#harness';
import { bigTreeMarkup, smallTreeMarkup } from './data.js';
import { createTree, treeParts } from './tree.js';

await loadIgnite({ modules: ['igTree'] });

/** The big tree with the nodes `expand` expanded, and the node `path` selected and focused by a click on it. */
async function focusedTree(expand = [], path = '0') {
    const $tree = createTree({ animationDuration: 0 }, { markup: bigTreeMarkup() });
    const t = treeParts($tree);
    for (const path of expand) {
        $tree.igTree('expand', t.node(path));
    }
    await click(t.anchor(path));
    return { $tree, t, selected: () => $tree.igTree('selectedNode').path };
}

describe('igTree with the keyboard', () => {
    it('expands a collapsed node with the right arrow key, and selects its first child with the next', async () => {
        const { t, selected } = await focusedTree();
        expect([selected(), t.focusedPath()]).toEqual(['0', '0']);

        await press('{ArrowRight}');
        expect(t.expanded('0')).toBe(true);
        expect(selected()).toBe('0');

        await press('{ArrowRight}');
        expect([selected(), t.focusedPath(), t.selectedPaths()]).toEqual(['0_0', '0_0', ['0_0']]);
    });

    it('selects the parent of a child with the left arrow key, and collapses an expanded node with the next', async () => {
        const { t, selected } = await focusedTree();
        await press('{ArrowRight}');
        await press('{ArrowRight}');

        await press('{ArrowLeft}');
        expect([selected(), t.focusedPath()]).toEqual(['0', '0']);
        expect(t.expanded('0')).toBe(true);

        await press('{ArrowLeft}');
        expect(t.expanded('0')).toBe(false);
        expect(selected()).toBe('0');
    });

    it('selects the next visible node with the down arrow key, going into expanded nodes and past collapsed ones', async () => {
        const { t, selected } = await focusedTree(['0']);
        const visited = [];

        for (let i = 0; i < 6; i += 1) {
            await press('{ArrowDown}');
            visited.push(selected());
        }

        expect(visited).toEqual(['0_0', '0_1', '0_2', '0_3', '0_4', '1']);
        expect(t.focusedPath()).toBe('1');
    });

    it('selects the last visible node of an expanded previous sibling with the up arrow key, and collapses it with the left one', async () => {
        const { t, selected } = await focusedTree(['0', '0_4', '0_4_4'], '1');
        const visited = [];

        for (let i = 0; i < 6; i += 1) {
            await press('{ArrowUp}');
            visited.push(selected());
        }
        expect(visited).toEqual(['0_4_4_4', '0_4_4_3', '0_4_4_2', '0_4_4_1', '0_4_4_0', '0_4_4']);

        await press('{ArrowLeft}');
        expect(t.expanded('0_4_4')).toBe(false);
        expect(selected()).toBe('0_4_4');
    });

    it('selects the first node with Home and the last visible one with End, and stays there with the arrow keys', async () => {
        const { t, selected } = await focusedTree(['0']);

        await press('{End}');
        expect([selected(), t.focusedPath(), t.text('5')]).toEqual(['5', '5', 'node 6']);

        await press('{ArrowDown}');
        expect(selected()).toBe('5');

        await press('{Home}');
        expect([selected(), t.focusedPath()]).toEqual(['0', '0']);

        await press('{ArrowUp}');
        expect(selected()).toBe('0');
    });

    it('moves only the focus, not the selection, with the arrow keys and Control', async () => {
        const { t, selected } = await focusedTree(['0', '0_4']);
        const focused = [];
        const step = async (key) => {
            await press(`{Control>}{${key}}{/Control}`);
            focused.push(t.focusedPath());
        };

        await step('ArrowDown');
        await step('ArrowLeft');
        await step('ArrowRight');
        for (let i = 0; i < 10; i += 1) {
            await step('ArrowDown');
        }
        await step('ArrowUp');

        expect(focused).toEqual(['0_0', '0', '0_0', '0_1', '0_2', '0_3', '0_4', '0_4_0', '0_4_1', '0_4_2', '0_4_3', '0_4_4', '1', '0_4_4']);
        expect(selected()).toBe('0');
        expect(t.selectedPaths()).toEqual(['0']);
        expect(t.nodes().children('a.ui-state-focus')).toHaveLength(1);
    });

    it('expands the focused node with the numpad plus key and collapses it with the numpad minus key', async () => {
        const { t } = await focusedTree(['0', '0_4'], '0_4_4');

        await press('{NumpadAdd}');
        expect(t.expanded('0_4_4')).toBe(true);
        await press('{NumpadAdd}');
        expect(t.expanded('0_4_4')).toBe(true);

        await press('{NumpadSubtract}');
        expect(t.expanded('0_4_4')).toBe(false);
    });

    it('toggles the checkbox of the focused node with the space key, cascading after checkboxMode changes to triState', async () => {
        const $tree = createTree({ checkboxMode: 'biState', initialExpandDepth: 1 }, { markup: smallTreeMarkup() });
        const t = treeParts($tree);
        $tree.igTree('option', 'checkboxMode', 'triState');
        await click(t.anchor('0'));
        const checked = (path) => $tree.igTree('isChecked', t.node(path));
        const partial = () => $tree.igTree('partiallyCheckedNodes').map((node) => node.path);

        await press(' ');
        expect(checked('0')).toBe(true);
        expect($tree.igTree('checkedNodes')).toHaveLength(6);

        await press('{ArrowDown}');
        await press(' ');
        expect([checked('0_0'), checked('0_0_0'), checked('0_0_1')]).toEqual([false, false, false]);
        expect(partial()).toEqual(['0']);

        await press('{ArrowDown}');
        await press(' ');
        expect(checked('0_0_0')).toBe(true);
        expect(checked('0_0')).toBe(false);
        expect(partial()).toEqual(['0', '0_0']);
    });
});
