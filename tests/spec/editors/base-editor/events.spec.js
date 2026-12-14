// igBaseEditor: the mouse, focus and keyboard events every editor fires, for real user input.
import { describe, expect, it } from 'vitest';
import { recordEvents } from '#harness';
import { createEditor, loadEditors } from '../editors.js';

await loadEditors();

/** Records the igTextEditor events `names` (`'mousedown'`, …) on the editor's element. */
function record(editor, names) {
    const fired = recordEvents(editor.element, names.map((name) => `igtexteditor${name}`));
    return { types: () => fired.map((event) => event.type.replace('igtexteditor', '')), fired };
}

describe('igBaseEditor events', () => {
    it('fires mouseover and mousemove when the pointer moves over it, and mouseout when it leaves', async () => {
        const editor = createEditor('igTextEditor');
        const events = record(editor, ['mouseover', 'mousemove', 'mouseout']);

        await editor.hover();

        expect(events.types()).toContain('mouseover');
        expect(events.types()).toContain('mousemove');
        expect(events.types()).not.toContain('mouseout');

        await editor.unhover();

        expect(events.types().at(-1)).toBe('mouseout');
    });

    it('fires mousedown, focus and mouseup, in that order, when it is clicked', async () => {
        const editor = createEditor('igTextEditor');
        const events = record(editor, ['mousedown', 'focus', 'mouseup', 'blur']);

        await editor.focus();

        expect(events.types()).toEqual(['mousedown', 'focus', 'mouseup']);
        expect(editor.focused()).toBe(true);
    });

    it('fires keydown, keypress and keyup for a typed key, then textChanged with the old and the new text', async () => {
        const editor = createEditor('igTextEditor');
        await editor.focus();
        const events = record(editor, ['keydown', 'keypress', 'keyup', 'textchanged']);

        await editor.type('1');

        expect(events.types()).toEqual(['keydown', 'keypress', 'keyup', 'textchanged']);
        expect(events.fired.slice(0, 3).map((event) => event.ui.key)).toEqual([49, 49, 49]);
        expect(events.fired[3].ui).toMatchObject({ oldText: '', text: '1' });
    });

    it('fires blur when focus leaves it', async () => {
        const editor = createEditor('igTextEditor');
        await editor.focus();
        const events = record(editor, ['blur']);

        await editor.blur();

        expect(events.types()).toEqual(['blur']);
        expect(editor.focused()).toBe(false);
    });
});
