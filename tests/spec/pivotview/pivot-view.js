// An igPivotView: an igPivotGrid and an igPivotDataSelector on one data source, in the two panels of an
// igSplitter. The helpers of the parts are in ../pivotgrid/pivot.js and ../splitter/splitter.js.
import { expect } from 'vitest';
import { mount } from '#harness';
import { COLLAPSED, pivotTable, salesDataSource } from '../pivotgrid/pivot.js';
import { BAR_SIZE, firstPanel, secondPanel } from '../splitter/splitter.js';

/** The size of the pivot view the specs create. */
export const WIDTH = 1000;
export const HEIGHT = 500;

/** The room the data selector's panel takes with the split bar: the default of `dataSelectorPanel.size`. */
export const DATA_SELECTOR_SIZE = 250;

/**
 * Creates an igPivotView of 1000 by 500 pixels with `options`. Without a data source it shows an empty grid
 * and an empty data selector, which is enough for its layout and works on every jQuery line.
 */
export function pivotView(options = {}, { parent } = {}) {
    return mount('igPivotView', { width: WIDTH, height: HEIGHT, ...options }, { parent });
}

/** Creates an igPivotView on `salesDataSource()` with `options` and resolves once its grid shows the result. */
export async function salesPivotView(options = {}) {
    const $view = pivotView({ dataSource: salesDataSource(), ...options });
    await expect.poll(() => pivotTable(gridOf($view))).toEqual(COLLAPSED);
    return $view;
}

/** The element of the pivot grid. */
export const gridOf = ($view) => $view.igPivotView('pivotGrid').element;

/** The element of the data selector. */
export const selectorOf = ($view) => $view.igPivotView('dataSelector').element;

/** The element of the splitter. */
export const splitterOf = ($view) => $view.igPivotView('splitter').element;

/** What an element takes of the page, relative to the pivot view, in whole pixels. */
function box($view, $element) {
    const view = $view[0].getBoundingClientRect();
    const { left, top, width, height } = $element[0].getBoundingClientRect();
    return { left: Math.round(left - view.left), top: Math.round(top - view.top), width: Math.round(width), height: Math.round(height) };
}

/**
 * The room the parts take in the pivot view, as `{ grid, dataSelector }`. Checks that each part fills its
 * panel, and that the panels and the bar between them fill the pivot view.
 */
export function layout($view) {
    const $splitter = splitterOf($view);
    const width = $view.width();
    const height = $view.height();
    const parts = { grid: box($view, gridOf($view).igPivotGrid('grid').container()), dataSelector: box($view, selectorOf($view)) };
    const panels = [firstPanel($splitter), secondPanel($splitter)].map(($panel) => box($view, $panel));
    const inOrder = Object.values(parts).sort((a, b) => a.left - b.left || a.width - b.width);

    expect(box($view, $splitter), 'the splitter').toEqual({ left: 0, top: 0, width, height });
    expect(inOrder, 'the parts and their panels').toEqual(panels);
    expect(panels[0].width + BAR_SIZE + panels[1].width, 'the panels and the bar').toBe(width);
    return parts;
}
