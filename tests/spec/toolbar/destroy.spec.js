// igToolbar's destroy: it takes away what it rendered, its items' widgets and its handlers.
import { describe, expect, it } from 'vitest';
import { fixture, mount } from '#harness';
import { buttonItem, comboItem, loadToolbar, toolbar } from './toolbar.js';

const $ = await loadToolbar();

/** The number of handlers bound to `type` on `target`, with a namespace or without. */
function handlers(target, type) {
    return ($._data(target, 'events')?.[type] ?? []).length;
}

describe('igToolbar destroy', () => {
    it('takes away its collapse button, its items with their widgets, and its classes and handlers', () => {
        const before = [fixture(), ...$('body').children().get()];
        const $toolbar = mount('igToolbar', { items: [buttonItem('Bold'), comboItem('fontSize', ['8pt', '10pt'])] });
        const $holder = toolbar($toolbar).holder();

        $toolbar.igToolbar('destroy');

        expect($toolbar.children()).toHaveLength(0);
        expect($holder[0].isConnected).toBe(false);
        expect($toolbar.hasClass('ui-igtoolbar')).toBe(false);
        expect($toolbar.igToolbar('instance')).toBeUndefined();
        expect($._data($toolbar[0], 'events')).toBeUndefined();
        // The combo's drop-down list, which igCombo puts into <body>, goes with it.
        expect($('body').children().get().filter((element) => !before.includes(element))).toEqual([]);
    });

    // Known bug TOOLBAR-RESIZE-LEAK, #2339 (tests/README.md): destroy leaves the toolbar's resize handler
    // on window, which keeps the destroyed toolbar in memory.
    it('removes its window resize handler', () => {
        const before = handlers(window, 'resize');
        const $toolbar = mount('igToolbar', { items: [buttonItem('Bold')] });
        expect(handlers(window, 'resize')).toBeGreaterThan(before);

        $toolbar.igToolbar('destroy');

        expect(handlers(window, 'resize')).toBe(before);
    });
});
