// igLayoutManager flow and vertical layouts: items from the items option (with their sizes), from
// itemCount, or the element's own children; setting items and itemCount; and destroy.
import { describe, expect, it } from 'vitest';
import { createLayoutManager, loadLayoutManager } from './layoutmanager.js';

const $ = await loadLayoutManager();

const ITEMS = [
    { width: '10%', height: '150px' },
    { width: '40%', height: '250px' },
    { width: '40%', height: '150px' },
    { width: '20%', height: '150px' },
    { width: '50%', height: '150px' },
];

// A flow item has a border outside the height it is given; a vertical item has it inside.
describe.each([['flow', 'height'], ['vertical', 'outerHeight']])('igLayoutManager %s layout', (layoutMode, measure) => {
    const item = `ig-layout-${layoutMode}-item`;
    const classes = ($layout) => [$layout.hasClass('ig-layout'), $layout.hasClass(`ig-layout-${layoutMode}`)];

    it('renders an item for each of its items, with their width and height', () => {
        const $layout = createLayoutManager({ layoutMode, items: ITEMS });

        expect(classes($layout)).toEqual([true, true]);
        expect($layout.children().toArray().map((child) => [child.classList.contains(item), child.style.width, child.style.height]))
            .toEqual(ITEMS.map(({ width, height }) => [true, width, height]));
    });

    it('takes away its items and its classes on destroy', () => {
        const $layout = createLayoutManager({ layoutMode, items: ITEMS });

        $layout.igLayoutManager('destroy');

        expect(classes($layout)).toEqual([false, false]);
        expect($layout.children()).toHaveLength(0);
    });

    it('renders itemCount items, and renders them again when itemCount is set', () => {
        const $layout = createLayoutManager({ layoutMode, itemCount: 10 });
        expect($layout.children(`.${item}`)).toHaveLength(10);

        $layout.igLayoutManager('option', 'itemCount', 8);
        expect($layout.children(`.${item}`)).toHaveLength(8);

        $layout.igLayoutManager('destroy');
        expect($layout.children()).toHaveLength(0);
    });

    it('lays out the children of its element, and leaves them on destroy', () => {
        const $layout = createLayoutManager({ layoutMode }, { markup: '<div></div>'.repeat(6) });

        expect($layout.children(`.${item}`)).toHaveLength(6);
        $layout.igLayoutManager('destroy');

        expect(classes($layout)).toEqual([false, false]);
        expect($layout.children()).toHaveLength(6);
    });

    it('renders its items in place of the children of its element, and other items when items is set', () => {
        const $layout = createLayoutManager({ layoutMode, items: Array(5).fill({ width: '15%', height: '100px' }) }, { markup: '<div></div>'.repeat(6) });
        expect($layout.children()).toHaveLength(5);

        $layout.igLayoutManager('option', 'items', [
            { width: '20%', height: '150px' }, { width: '20%', height: '100px' }, { width: '15%', height: '80px' }, { width: '20%', height: '100px' },
        ]);

        expect($layout.children()).toHaveLength(4);
        expect($layout.children().toArray().slice(0, 3).map((child) => $(child)[measure]())).toEqual([150, 100, 80]);
        $layout.igLayoutManager('destroy');
        expect($layout.children()).toHaveLength(0);
    });
});
