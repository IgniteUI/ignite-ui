// igToolbar collapsing and expanding: with its collapse button, through the isExpanded option, and
// not at all when allowCollapsing is false.
import { describe, expect, it } from 'vitest';
import { clickExactly, mount, recordEvents, waitForEvent } from '#harness';
import { buttonItem, clickCollapseButton, loadToolbar, toolbar } from './toolbar.js';

await loadToolbar();

const EVENTS = ['igtoolbarcollapsing', 'igtoolbarcollapsed', 'igtoolbarexpanding', 'igtoolbarexpanded'];

/** A toolbar with two buttons, named "Text" (the collapse button's title says so). */
function textToolbar(options) {
    return mount('igToolbar', { displayName: 'Text', items: [buttonItem('Bold'), buttonItem('Italic')], ...options });
}

describe('igToolbar collapsing', () => {
    it('collapses when its collapse button is clicked', async () => {
        const $toolbar = textToolbar();
        const t = toolbar($toolbar);
        const fired = recordEvents($toolbar, EVENTS);

        await clickCollapseButton($toolbar);

        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(false);
        expect(t.expanded()).toBe(false);
        expect(t.iconClasses()).toEqual(['ui-igbutton-expanded']);
        expect(t.collapseButton().attr('title')).toBe('Expand Text');
        expect(fired.map((e) => e.type)).toEqual(['igtoolbarcollapsing', 'igtoolbarcollapsed']);
    });

    it('expands again when its collapse button is clicked twice', async () => {
        const $toolbar = textToolbar();
        const t = toolbar($toolbar);
        const expanded = waitForEvent($toolbar, 'igtoolbarexpanded');

        // The second click comes while the first one still animates, as a quick user's does.
        await clickExactly(t.collapseButton());
        await clickExactly(t.collapseButton());
        await expanded;

        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(true);
        expect(t.expanded()).toBe(true);
        expect(t.iconClasses()).toEqual(['ui-igbutton-collapsed']);
        expect(t.collapseButton().attr('title')).toBe('Collapse Text');
    });

    it('stays expanded when its collapse button is clicked and allowCollapsing is false', async () => {
        const $toolbar = textToolbar();
        const t = toolbar($toolbar);
        const fired = recordEvents($toolbar, EVENTS);

        $toolbar.igToolbar('option', 'allowCollapsing', false);
        expect($toolbar.igToolbar('option', 'allowCollapsing')).toBe(false);
        await clickExactly(t.collapseButton());

        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(true);
        expect(t.expanded()).toBe(true);
        expect(t.iconClasses()).toEqual(['ui-igbutton-collapsed']);
        expect(fired).toHaveLength(0);
    });

    it('starts collapsed when it is created with isExpanded false', () => {
        const t = toolbar(textToolbar({ isExpanded: false }));

        expect(t.expanded()).toBe(false);
        expect(t.iconClasses()).toEqual(['ui-igbutton-expanded']);
    });

    it('collapses and expands through the isExpanded option', () => {
        const $toolbar = textToolbar();
        const t = toolbar($toolbar);

        $toolbar.igToolbar('option', 'isExpanded', false);
        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(false);
        expect(t.expanded()).toBe(false);
        expect(t.iconClasses()).toEqual(['ui-igbutton-expanded']);
        expect(t.collapseButton().attr('title')).toBe('Expand Text');

        $toolbar.igToolbar('option', 'isExpanded', true);
        expect($toolbar.igToolbar('option', 'isExpanded')).toBe(true);
        expect(t.expanded()).toBe(true);
        expect(t.iconClasses()).toEqual(['ui-igbutton-collapsed']);
        expect(t.collapseButton().attr('title')).toBe('Collapse Text');
    });

    it('shows the icons set through collapseButtonIcon and expandButtonIcon', () => {
        const $toolbar = textToolbar({ isExpanded: false });
        const t = toolbar($toolbar);

        $toolbar.igToolbar('option', 'collapseButtonIcon', 'test-collapse-icon');
        expect($toolbar.igToolbar('option', 'collapseButtonIcon')).toBe('test-collapse-icon');
        $toolbar.igToolbar('option', 'isExpanded', true);
        expect(t.iconClasses()).toEqual(['test-collapse-icon']);

        $toolbar.igToolbar('option', 'expandButtonIcon', 'test-expand-icon');
        expect($toolbar.igToolbar('option', 'expandButtonIcon')).toBe('test-expand-icon');
        $toolbar.igToolbar('option', 'isExpanded', false);
        expect(t.iconClasses()).toEqual(['test-expand-icon']);
    });
});
