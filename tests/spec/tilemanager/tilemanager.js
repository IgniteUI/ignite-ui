// igTileManager as the tile manager specs use it: created on tiles of its own markup or from a data
// source with templates, and driven by clicks and the pointer.
//
// The tile manager lays its tiles out in a grid (igLayoutManager in its left panel). A click on a
// tile maximizes it: the left panel shrinks to that tile, and the other tiles move, minimized, into
// the right panel, behind an igSplitter. A click on a tile of the right panel swaps it with the
// maximized one; the minimize button of the maximized tile puts every tile back in the grid. With
// maximizedTileIndex a tile is maximized in the grid itself, and a click swaps the places of two
// tiles. Each tile shows its minimized or maximized content: the elements of its markup that
// minimizedState and maximizedState select, or the templates.
//
// `walkThrough` and `walkThroughMaximizedTileIndex` go through all of that for a configuration and
// check every tile at each step; the specs give the configuration and what it should lay out.
import { expect } from 'vitest';
import { click, fixture, hover, loadIgnite, track, uniqueId } from '#harness';
import { outside } from '../editors/editors.js';

export const IMAGE = 'data:image/gif;base64,R0lGODlhAQABAIAAAP///wAAACH5BAEAAAAALAAAAAABAAEAAAICRAEAOw==';
export const LOREM = 'Contrary to popular belief, Lorem Ipsum is not simply random text. It has roots in a piece of classical Latin literature from 45 BC, making it over 2000 years old.';
export const MINIMIZED_TEMPLATE = '<h3>Minimized ${header}</h3>';
export const MAXIMIZED_TEMPLATE = '<h3>Maximized ${header}</h3><p>${text}</p>';
const MINIMIZE_BUTTON = '<span class="ig-button ig-tile-minimize-button"><span class="ig-tile-minimize-icon"></span></span>';
// A tile's border (1px a side) and padding (5px a side) around its inner container.
const TILE_PADDINGS = 12;

export function loadTileManager() {
    return loadIgnite({ modules: ['igTileManager'] });
}

/** What tile `i` of `tilesMarkup` shows minimized and maximized, and all of it. */
export const minimizedMarkup = (i) => `<p>Minimized state text ${i}</p>`;
export const maximizedMarkup = (i) => `<img src="${IMAGE}"><p>Maximized state text ${i}</p>`;
export const tileMarkup = (i) => `<div class="minimized">${minimizedMarkup(i)}</div><div class="maximized">${maximizedMarkup(i)}</div>`;

/** `count` tiles, each with a minimized and a maximized part. */
export function tilesMarkup(count = 9) {
    return Array.from({ length: count }, (_, i) => `<div>${tileMarkup(i)}</div>`).join('');
}

/** `count` records for the templates. */
export function dataSource(count = 13) {
    return Array.from({ length: count }, (_, i) => ({ header: `Header ${i}`, text: LOREM, image: IMAGE }));
}

/** What the templates render for record `i`. */
export const minimizedTemplate = (i) => `<h3>Minimized Header ${i}</h3>`;
export const maximizedTemplate = (i) => `<h3>Maximized Header ${i}</h3><p>${LOREM}</p>`;

/**
 * Creates igTileManager with `options` on a new <div> in the fixture, `width`×`height` pixels (when
 * given), with `markup` inside. The harness destroys it after the test.
 */
export function createTileManager(options, { markup = '', width, height } = {}) {
    const $ = window.jQuery;
    const $element = $(`<div>${markup}</div>`).attr('id', uniqueId('tilemanager')).appendTo(fixture());
    if (width !== undefined) {
        $element.width(width);
    }
    if (height !== undefined) {
        $element.height(height);
    }
    track($element, 'igTileManager');
    return $element.igTileManager(options);
}

/** The parts of the tile manager on `$element`. Each accessor queries the DOM afresh. */
export function partsOf($element) {
    return {
        leftPanel: () => $element.find('.ui-igtilemanager-left'),
        rightPanel: () => $element.find('.ui-igtilemanager-right'),
        splitbar: () => $element.find('.ui-igsplitter-splitbar-vertical'),
        /** The tiles in the order of their data-index. */
        tiles: () => window.jQuery($element.find('.ui-igtile').toArray().sort((a, b) => a.dataset.index - b.dataset.index)),
        tile: (index) => $element.find(`.ui-igtile[data-index="${index}"]`),
        minimizeButton: (tile) => tile.find('.ig-tile-minimize-button'),
    };
}

/** The layout items of the tile manager on `$element`, in its order: `{ colSpan, rowSpan, colIndex, rowIndex }`. */
export function layoutPlacements($element) {
    return $element.igTileManager('layoutManager').options.items
        .map(({ colSpan, rowSpan, colIndex, rowIndex }) => ({ colSpan, rowSpan, colIndex, rowIndex }));
}

/** The window resize handlers jQuery holds. */
export function windowResizeHandlers() {
    return (window.jQuery._data(window, 'events')?.resize ?? []).length;
}

const sum = (values, from, to) => values.slice(from, to).reduce((total, value) => total + value, 0);

/**
 * The box of a tile in the grid: `{ left, top, width, height }` of the item `{ colIndex, rowIndex,
 * colSpan, rowSpan }`, with column widths and heights (a number for all, or one per column or row)
 * and margins.
 */
export function gridBox({ colIndex, rowIndex, colSpan, rowSpan }, { colWidth, colHeight, marginLeft, marginTop }) {
    const widths = Array.isArray(colWidth) ? colWidth : null;
    const heights = Array.isArray(colHeight) ? colHeight : null;
    return {
        width: (widths ? sum(widths, colIndex, colIndex + colSpan) : colSpan * colWidth) + (colSpan - 1) * marginLeft,
        height: (heights ? sum(heights, rowIndex, rowIndex + rowSpan) : rowSpan * colHeight) + (rowSpan - 1) * marginTop,
        left: (widths ? sum(widths, 0, colIndex) : colIndex * colWidth) + (colIndex + 1) * marginLeft,
        top: (heights ? sum(heights, 0, rowIndex) : rowIndex * colHeight) + (rowIndex + 1) * marginTop,
    };
}

/** The layout item of tile `index`: from `items`, or the next cell of `cols` columns. */
const itemOf = (config, index) => config.items?.[index]
    ?? { rowIndex: Math.floor(index / config.cols), colIndex: index % config.cols, rowSpan: 1, colSpan: 1 };

/** The widths and heights of the layout, as its configuration has them. */
function expectLayoutConfig($element, config) {
    const layout = $element.igTileManager('layoutManager')._opt.gridLayout;
    expect([layout.rows, layout.cols], 'rows and cols').toEqual([config.rows, config.cols]);
    expect(layout.columnWidth, 'columnWidth').toEqual(config.colWidth);
    expect(layout.columnHeight, 'columnHeight').toEqual(config.colHeight);
    expect([layout.marginLeft, layout.marginTop], 'margins').toEqual([config.marginLeft, config.marginTop]);
}

/** Moves the pointer off the tile manager, onto a button fixed in the bottom right corner of the page. */
const pointerAway = () => hover(outside());

/** Hovers `tile` and checks whether it is highlighted; then moves the pointer off. */
async function expectHover(tile, highlighted, name) {
    await hover(tile);
    expect(tile.hasClass('ui-state-hover'), `${name} highlighted under the pointer`).toBe(highlighted);
    await pointerAway();
    expect(tile.hasClass('ui-state-hover'), `${name} highlighted after the pointer left`).toBe(false);
}

/** Checks which content tile `index` shows, minimized or maximized, and its minimize button. */
function expectContent(tile, index, state, config, { button }) {
    const $ = window.jQuery;
    const inner = tile.find('.ui-igtile-inner-container');
    const name = `tile ${index}`;
    if (!config.markup) {
        const html = state === 'maximized' ? maximizedTemplate(index) : minimizedTemplate(index);
        expect(inner.html(), `${name} ${state} template`).toBe((button && state === 'maximized' ? MINIMIZE_BUTTON : '') + html);
        return;
    }
    const minimizeButton = inner.find('.ig-tile-minimize-button');
    if (button) {
        expect(minimizeButton[0], `${name} minimize button`).toHaveClass('ig-button', 'ig-tile-minimize-button');
        expect(minimizeButton.children()[0], `${name} minimize icon`).toHaveClass('ig-tile-minimize-icon');
        expect(minimizeButton.css('display'), `${name} minimize button shown`).toBe(state === 'maximized' ? 'block' : 'none');
    } else {
        expect(minimizeButton, `${name} minimize button`).toHaveLength(0);
    }
    const selector = state === 'maximized' ? config.maximizedState : config.minimizedState;
    const content = inner.children().not(minimizeButton);
    if (selector) {
        expect(content.not(selector).toArray().every((child) => $(child).hasClass('ui-helper-hidden')), `${name} shows only its ${state} part`).toBe(true);
        expect(inner.find(selector).hasClass('ui-helper-hidden'), `${name} hides its ${state} part`).toBe(false);
        expect(inner.find(selector).html(), `${name} ${state} part`).toBe(state === 'maximized' ? maximizedMarkup(index) : minimizedMarkup(index));
    } else {
        expect(content.toArray().some((child) => $(child).hasClass('ui-helper-hidden')), `${name} hides part of its markup`).toBe(false);
        expect(inner.html(), `${name} markup`).toBe((button ? MINIMIZE_BUTTON : '') + tileMarkup(index));
    }
}

/**
 * Every tile in the grid, minimized: classes, box, data-index, hover, inner size and content. The
 * pointer goes from tile to tile, so each check of a tile's highlight also checks that the tile the
 * pointer left lost it.
 */
async function expectGrid(parts, config, { styleSize = false } = {}) {
    const tiles = parts.tiles();
    expect(tiles, 'tiles').toHaveLength(config.count);
    const highlighted = (tile) => tile.hasClass('ui-state-hover');
    for (let index = 0; index < config.count; index++) {
        const tile = tiles.eq(index);
        const box = gridBox(itemOf(config, index), config);
        const name = `tile ${index}`;
        expect(tile[0], name).toHaveClass('ui-widget-content', 'ui-igtile', 'ig-layout-item', 'ig-layout-griditem-abs', 'ui-igtile-minimized');
        expect(tile[0], name).not.toHaveClass('ui-igtile-maximized');
        expect([tile.css('left'), tile.css('top')], `${name} position`).toEqual([`${box.left}px`, `${box.top}px`]);
        const size = styleSize ? [parseInt(tile[0].style.width, 10), parseInt(tile[0].style.height, 10)] : [tile.outerWidth(), tile.outerHeight()];
        expect(size, `${name} size`).toEqual([box.width, box.height]);
        expect(tile.children(), `${name} children`).toHaveLength(1);
        await hover(tile);
        expect(highlighted(tile), `${name} highlighted under the pointer`).toBe(!config.disabled);
        if (index > 0) {
            expect(highlighted(tiles.eq(index - 1)), `tile ${index - 1} highlighted after the pointer left`).toBe(false);
        }
        const inner = tile.find('.ui-igtile-inner-container');
        expect([inner.outerWidth(), inner.outerHeight()], `${name} inner size`).toEqual([box.width - TILE_PADDINGS, box.height - TILE_PADDINGS]);
        expectContent(tile, index, 'minimized', config, { button: config.markup });
    }
    await pointerAway();
    expect(highlighted(tiles.last()), `tile ${config.count - 1} highlighted after the pointer left`).toBe(false);
}

/** The panels and the splitter with every tile in the grid. */
function expectGridPanels($element, parts, config) {
    const left = parts.leftPanel();
    expect(left.children(), 'tiles in the left panel').toHaveLength(config.count);
    expect([left[0].offsetWidth, left[0].offsetHeight], 'left panel size').toEqual([config.width, config.height]);
    expect(parts.rightPanel().children(), 'tiles in the right panel').toHaveLength(0);
    expect(parts.rightPanel()[0], 'right panel').toHaveClass('ui-helper-hidden');
    expect(parts.splitbar()[0], 'split bar').toHaveClass('ui-helper-hidden');
    if (!config.splitterEnabled) {
        expect(parts.splitbar()[0], 'split bar').toHaveClass('ui-helper-visibility-hidden');
    }
}

/** The sizes of the panels and tiles while a tile is maximized. */
function maximizedSizes(parts, config) {
    const scrollWidth = window.jQuery.ig.util.getScrollWidth();
    const lastOf = (value) => (Array.isArray(value) ? value.at(-1) : value);
    const tileWidth = config.rightPanelTilesWidth ?? lastOf(config.colWidth);
    const tileHeight = config.rightPanelTilesHeight ?? lastOf(config.colHeight);
    let rightPanel = config.rightPanelCols * (tileWidth + config.marginLeft)
        + (config.showRightPanelScroll && config.rightPanelHasScroll ? scrollWidth : 0);
    let leftPanel = config.width - 2 * config.marginLeft - parts.splitbar().outerWidth() - rightPanel;
    if (config.splitterCollapsed) {
        leftPanel += rightPanel;
        rightPanel = 0;
    }
    return { rightPanel, leftPanel, maximized: { width: leftPanel, height: config.height - 2 * config.marginTop }, minimized: { width: tileWidth, height: tileHeight } };
}

/** The tile manager with tile `index` maximized (or, disabled, still in the grid). */
async function expectMaximized($element, parts, config, index, step) {
    const sizes = maximizedSizes(parts, config);
    const left = parts.leftPanel();
    const right = parts.rightPanel();
    const tile = parts.tile(index);
    const leftWidth = step === 'swap' && !left[0].style.width.includes('%') ? parseInt(left[0].style.width, 10) : left[0].offsetWidth;
    expect(leftWidth, `${step}: left panel width`).toBe(config.disabled ? config.width : sizes.leftPanel);
    expect(left[0].offsetHeight, `${step}: left panel height`).toBe(config.height);
    expect([left.css('margin-left'), left.css('margin-right')], `${step}: left panel margins`).toEqual([`${config.marginLeft}px`, `${config.marginLeft}px`]);
    expect(left.children(), `${step}: tiles in the left panel`).toHaveLength(config.disabled ? config.count : 1);
    if (config.disabled) {
        expect(right[0], `${step}: right panel`).toHaveClass('ui-helper-hidden');
        expect(right.children(), `${step}: tiles in the right panel`).toHaveLength(0);
        expect(parts.splitbar()[0], `${step}: split bar`).toHaveClass('ui-helper-hidden');
    } else {
        expect(right.children(), `${step}: tiles in the right panel`).toHaveLength(config.count - 1);
        expect(right[0], `${step}: right panel`).not.toHaveClass('ui-helper-hidden');
        const rightWidth = step === 'swap' ? right[0].style.width : right[0].offsetWidth;
        expect(rightWidth, `${step}: right panel width`).toBe(step === 'swap' ? `${sizes.rightPanel}px` : sizes.rightPanel);
        expect(right.height(), `${step}: right panel height`).toBe(config.height);
        expect(parts.splitbar()[0], `${step}: split bar`).not.toHaveClass('ui-helper-hidden');
    }
    if (!config.showRightPanelScroll) {
        expect(right[0], `${step}: right panel`).toHaveClass('ui-helper-overflow-hidden');
    }
    if (!config.splitterEnabled) {
        expect(parts.splitbar()[0], `${step}: split bar`).toHaveClass('ui-helper-visibility-hidden');
    }

    if (config.disabled) {
        expect(tile[0], `${step}: tile ${index}`).not.toHaveClass('ui-igtile-maximized');
        expectContent(tile, index, 'minimized', config, { button: config.markup });
        return;
    }
    const inner = tile.find('.ui-igtile-inner-container');
    expect(tile[0], `${step}: tile ${index}`).toHaveClass('ui-igtile-maximized');
    expect([tile.css('left'), tile.css('top')], `${step}: maximized tile position`).toEqual(['0px', `${config.marginTop}px`]);
    expect([tile.outerWidth(), tile.outerHeight()], `${step}: maximized tile size`).toEqual([sizes.maximized.width, sizes.maximized.height]);
    expect([inner.outerWidth(), inner.outerHeight()], `${step}: maximized tile inner size`)
        .toEqual([sizes.maximized.width - TILE_PADDINGS, sizes.maximized.height - TILE_PADDINGS]);
    const button = parts.minimizeButton(tile);
    await hover(button);
    expect(button.children()[0], `${step}: minimize icon under the pointer`).toHaveClass('ui-state-hover');
    await pointerAway();
    expect(button.children()[0], `${step}: minimize icon after the pointer left`).not.toHaveClass('ui-state-hover');
    expectContent(tile, index, 'maximized', config, { button: true });

    // The other tiles, minimized in the right panel in their order.
    const others = parts.tiles().not(tile);
    for (let k = 0; k < others.length; k++) {
        const other = others.eq(k);
        const otherIndex = Number(other.attr('data-index'));
        const name = `${step}: tile ${otherIndex} in the right panel`;
        const top = Math.floor(k / config.rightPanelCols) * (sizes.minimized.height + config.marginTop) + config.marginTop;
        const leftPosition = (k % config.rightPanelCols) * (sizes.minimized.width + config.marginLeft) + config.marginLeft / 2;
        expect(otherIndex, `${step}: order in the right panel`).toBe(k < index ? k : k + 1);
        expect([other[0].style.top || '0px', other[0].style.left || '0px'], `${name} position`).toEqual([`${top}px`, `${leftPosition}px`]);
        expect([parseInt(other[0].style.width, 10), parseInt(other[0].style.height, 10)], `${name} size`).toEqual([sizes.minimized.width, sizes.minimized.height]);
        expect(other[0], name).toHaveClass('ui-igtile-minimized');
        expect(other[0], name).not.toHaveClass('ui-igtile-maximized');
        const otherInner = other.find('.ui-igtile-inner-container');
        expect([otherInner.outerWidth(), otherInner.outerHeight()], `${name} inner size`)
            .toEqual([sizes.minimized.width - TILE_PADDINGS, sizes.minimized.height - TILE_PADDINGS]);
        expectContent(other, otherIndex, 'minimized', config, { button: config.markup });
    }
}

/** What destroy leaves: no classes on the element; the tiles of the markup as they were, or no tiles. */
function expectDestroyed($element, config) {
    expect($element[0].className, 'classes after destroy').not.toMatch(/ui-widget|ui-igtilemanager|ui-igsplitter/);
    const children = $element.children();
    if (!config.markup) {
        expect(children, 'tiles after destroy').toHaveLength(0);
        return;
    }
    expect(children, 'tiles after destroy').toHaveLength(config.count);
    expect($element.find('.ui-igtilemanager-left, .ui-igtilemanager-right, .ui-igsplitter-splitbar-vertical'), 'panels after destroy').toHaveLength(0);
    children.each((index, child) => {
        expect(child.className, `tile ${index} classes after destroy`).toBe('');
        expect(child.getAttribute('data-index'), `tile ${index} data-index after destroy`).toBeNull();
        expect(child.innerHTML, `tile ${index} markup after destroy`).toBe(tileMarkup(index));
    });
}

/**
 * Lays out, maximizes, swaps, minimizes and destroys the tile manager on `$element` the way a user
 * does (clicks, the pointer), or with the API (`config.api`), and checks every tile at each step.
 *
 * `config`: `width`, `height` (of the element), `cols`, `rows`, `colWidth`, `colHeight` (numbers, or
 * one per column or row), `marginLeft`, `marginTop`, `count` (tiles), `items` (the layout items the
 * tiles end up with; `'layout'` for the items the layout manager has; or null for one cell each in
 * order), `rightPanelCols`, `rightPanelTilesWidth`,
 * `rightPanelTilesHeight` (null for the last column's), `rightPanelHasScroll`,
 * `showRightPanelScroll`, `splitterEnabled`, `splitterCollapsed`, `disabled`, `maximize` and `swap`
 * (tile indexes), `minimizedState`, `maximizedState`, `markup` (tiles of the markup, or of a data
 * source with the templates), `api`.
 */
export async function walkThrough($element, given) {
    const parts = partsOf($element);
    const config = given.items === 'layout' ? { ...given, items: layoutPlacements($element) } : given;
    expectLayoutConfig($element, config);
    expect($element.igTileManager('layoutManager').options.items, 'layout items').toHaveLength(config.count);
    const left = parts.leftPanel();
    expect(left[0], 'left panel').toHaveClass('ui-igtilemanager-left', 'ig-layout', 'ui-igsplitter-panel-vertical', 'ui-widget-content');
    expect(parts.rightPanel()[0], 'right panel').toHaveClass('ui-igtilemanager-right', 'ui-igsplitter-panel-vertical', 'ui-widget-content');
    expect(parts.splitbar()[0], 'split bar').toHaveClass('ui-igsplitter-splitbar-vertical', 'ui-igsplitter-splitbar-default', 'ui-state-default');
    expect($element[0], 'element').toHaveClass('ui-widget', 'ui-igtilemanager', 'ui-widget-content', 'ui-igsplitter');
    if (config.disabled) {
        expect($element[0], 'element').toHaveClass('ui-igTileManager-disabled');
    }
    expectGridPanels($element, parts, config);
    await expectGrid(parts, config);
    if (config.api) {
        expect($element.igTileManager('widget')[0]).toBe($element[0]);
        expect($element.igTileManager('maximizedTile')).toBeNull();
        expect($element.igTileManager('minimizedTiles')).toHaveLength(config.count);
    }

    for (const [step, index] of [['maximize', config.maximize], ['swap', config.swap]]) {
        const tile = parts.tile(index);
        if (config.api) {
            $element.igTileManager('maximize', tile);
            expect($element.igTileManager('maximizedTile').attr('data-index'), `${step}: maximizedTile`).toBe(String(index));
            expect($element.igTileManager('minimizedTiles'), `${step}: minimizedTiles`).toHaveLength(config.count - 1);
        } else {
            await click(tile);
        }
        await expectMaximized($element, parts, config, index, step);
    }

    if (config.api) {
        $element.igTileManager('minimize');
    } else if (!config.disabled) {
        await click(parts.minimizeButton(parts.tile(config.swap)));
    }
    expectGridPanels($element, parts, config);
    expect([left.css('margin-left'), left.css('margin-right')], 'left panel margins').toEqual(['0px', '0px']);
    await expectGrid(parts, config, { styleSize: true });

    $element.igTileManager('destroy');
    expectDestroyed($element, config);
}

/**
 * Checks the tile manager on `$element` with `config.maximizedTileIndex` maximized in the grid,
 * maximizes `config.maximize` (a click, or the API with `config.api`), which takes the place of the
 * maximized tile, and destroys it. `config` as for `walkThrough`, with `colWidth` and `colHeight`
 * numbers.
 */
export async function walkThroughMaximizedTileIndex($element, given) {
    const parts = partsOf($element);
    const config = given.items === 'layout' ? { ...given, items: layoutPlacements($element) } : given;
    const maximizedIndex = config.maximizedTileIndex;
    expectLayoutConfig($element, config);
    expect($element.igTileManager('layoutManager').options.items, 'layout items').toHaveLength(config.count);
    expect(parts.tiles(), 'tiles').toHaveLength(config.count);
    // Inside its scroll bars (jQuery 1.9's width() counts them).
    expect([$element[0].clientWidth, $element[0].clientHeight], 'element size').toEqual([config.width, config.height]);
    expect($element[0], 'element').toHaveClass('ui-widget', 'ui-igtilemanager', 'ui-widget-content');

    const boxOf = (index) => gridBox(itemOf(config, index), config);
    const expectTile = async (index, box, state) => {
        const tile = parts.tile(index);
        const name = `tile ${index}`;
        expect(tile[0], name).toHaveClass('ui-widget-content', 'ui-igtile', 'ig-layout-item', 'ig-layout-griditem-abs', `ui-igtile-${state}`);
        expect(tile[0], name).not.toHaveClass(state === 'maximized' ? 'ui-igtile-minimized' : 'ui-igtile-maximized');
        expect([tile.css('left'), tile.css('top')], `${name} position`).toEqual([`${box.left}px`, `${box.top}px`]);
        expect([tile.outerWidth(), tile.outerHeight()], `${name} size`).toEqual([box.width, box.height]);
        expect(tile.children(), `${name} children`).toHaveLength(1);
        await expectHover(tile, state === 'minimized', name);
        const inner = tile.find('.ui-igtile-inner-container');
        expect([inner.outerWidth(), inner.outerHeight()], `${name} inner size`).toEqual([box.width - TILE_PADDINGS, box.height - TILE_PADDINGS]);
        expectContent(tile, index, state, config, { button: false });
    };

    for (let index = 0; index < config.count; index++) {
        await expectTile(index, boxOf(index), index === maximizedIndex ? 'maximized' : 'minimized');
    }
    if (config.api) {
        expect($element.igTileManager('widget')[0]).toBe($element[0]);
        expect($element.igTileManager('maximizedTile').attr('data-index')).toBe(String(maximizedIndex));
        expect($element.igTileManager('minimizedTiles')).toHaveLength(config.count - 1);
    }

    const tile = parts.tile(config.maximize);
    if (config.api) {
        $element.igTileManager('maximize', tile);
        expect($element.igTileManager('maximizedTile').attr('data-index')).toBe(String(config.maximize));
        expect($element.igTileManager('minimizedTiles')).toHaveLength(config.count - 1);
    } else {
        await click(tile);
    }
    // The two tiles swap their places.
    await expectTile(config.maximize, boxOf(maximizedIndex), 'maximized');
    await expectTile(maximizedIndex, boxOf(config.maximize), 'minimized');
    for (let index = 0; index < config.count; index++) {
        if (index !== maximizedIndex && index !== config.maximize) {
            await expectTile(index, boxOf(index), 'minimized');
        }
    }

    $element.igTileManager('destroy');
    expectDestroyed($element, config);
}
