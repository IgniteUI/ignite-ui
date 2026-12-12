// igTileManager events: data binding and rendering as it is created; maximizing and minimizing on
// clicks, with the tile that goes the other way; and what destroy leaves of its handlers.
import { describe, expect, it } from 'vitest';
import { click, recordEvents } from '#harness';
import {
    MAXIMIZED_TEMPLATE, MINIMIZED_TEMPLATE, createTileManager, dataSource, loadTileManager, partsOf, tilesMarkup, windowResizeHandlers,
} from './tilemanager.js';

const $ = await loadTileManager();

const TEMPLATES = { minimizedState: MINIMIZED_TEMPLATE, maximizedState: MAXIMIZED_TEMPLATE };
const TILE_EVENTS = ['tilemaximizing', 'tilemaximized', 'tileminimizing', 'tileminimized'].map((name) => `igtilemanager${name}`);
const index = (tile) => (tile ? tile.attr('data-index') : null);

describe('igTileManager events', () => {
    it('fires dataBinding, dataBound, rendering and rendered as it is created, with their arguments', () => {
        const calls = [];
        const record = (event, ui) => calls.push({ type: event.type, ui });
        const $element = createTileManager({
            columnWidth: 200, columnHeight: 200, dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0,
            dataBinding: record, dataBound: record, rendering: record, rendered: record,
        });

        expect(calls.map(({ type }) => type)).toEqual(['igtilemanagerdatabinding', 'igtilemanagerdatabound', 'igtilemanagerrendering', 'igtilemanagerrendered']);
        const [binding, bound, rendering, rendered] = calls.map(({ ui }) => ui);
        for (const ui of [binding, bound, rendering, rendered]) {
            expect(ui.owner.element[0]).toBe($element[0]);
        }
        expect(binding.dataSource).toBeInstanceOf($.ig.DataSource);
        expect(bound.success).toBe(true);
        expect(bound.dataView).toHaveLength(13);
        expect(rendering.tiles).toHaveLength(13);
        expect(rendering.items).toHaveLength(13);
    });

    it('fires tileMaximizing and tileMaximized on a click on a tile, tileMinimizing and tileMinimized for the one it replaces, and both on minimize', async () => {
        const $element = createTileManager({ columnWidth: 200, columnHeight: 200, dataSource: dataSource(13), ...TEMPLATES, animationDuration: 0 }, {
            width: 1000, height: 800,
        });
        const parts = partsOf($element);
        const events = recordEvents($element, TILE_EVENTS);
        const fired = () => events.map(({ type, ui }) => [type.replace('igtilemanager', ''), index(ui.tile), index(ui.minimizingTile ?? ui.maximizingTile)]);

        await click(parts.tile(0));
        expect(fired()).toEqual([['tilemaximizing', '0', null], ['tilemaximized', '0', null]]);
        events.length = 0;

        await click(parts.tile(1));
        expect(fired()).toEqual([
            ['tilemaximizing', '1', '0'], ['tileminimizing', '0', '1'], ['tileminimized', '0', null], ['tilemaximized', '1', null],
        ]);
        expect(events.every(({ ui }) => ui.owner.element[0] === $element[0])).toBe(true);
        events.length = 0;

        await click(parts.minimizeButton(parts.tile(1)));
        expect(fired()).toEqual([['tileminimizing', '1', null], ['tileminimized', '1', null]]);
    });

    it('does not maximize the tile when tileMaximizing is cancelled', async () => {
        const $element = createTileManager({ animationDuration: 0, width: 600, height: 400 }, { markup: tilesMarkup(4) });
        $element.on('igtilemanagertilemaximizing', () => false);

        await click(partsOf($element).tile(0));

        expect($element.igTileManager('maximizedTile')).toBeNull();
        expect(partsOf($element).tile(0)[0]).toHaveClass('ui-igtile-minimized');
    });

    it('keeps the tile maximized when tileMinimizing is cancelled on its minimize button', async () => {
        const $element = createTileManager({ animationDuration: 0, width: 600, height: 400 }, { markup: tilesMarkup(4) });
        const parts = partsOf($element);
        await click(parts.tile(0));
        $element.on('igtilemanagertileminimizing', () => false);

        await click(parts.minimizeButton(parts.tile(0)));

        expect($element.igTileManager('maximizedTile').attr('data-index')).toBe('0');
        expect(parts.rightPanel().children()).toHaveLength(3);
    });
});

describe('igTileManager destroy', () => {
    it('stops following the size of the window', () => {
        const before = windowResizeHandlers();
        const $element = createTileManager({ animationDuration: 0, width: 600, height: 400 }, { markup: tilesMarkup(4) });
        expect(windowResizeHandlers()).toBeGreaterThan(before);

        $element.igTileManager('destroy');

        expect(windowResizeHandlers()).toBe(before);
    });
});
