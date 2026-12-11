// What the igGridResponsive specs look at and act on: the element whose width picks the responsive
// mode, the header cells of the visible columns, the column templates in the first data row and the
// single column and vertical layouts. Keeping the markup knowledge here lets the specs read as
// behaviour.
import { expect } from 'vitest';
import { createGrid, fixture, waitForEvent } from '#harness';

/** Widths of the host that select each mode of `hostWidth` (see `useHostWidthModes`). */
export const PHONE = 300;
export const TABLET = 500;
export const DESKTOP = 600;

const HOST_ID = 'responsive-host';

/**
 * Registers `$.ig.HostWidthMode`, a responsive mode recognizer that looks at the width of the host
 * element (`responsiveHost`) instead of the window: phone under 400px, tablet from 400px, desktop
 * from 600px. A feature names it with the string `"hostWidth"` in `responsiveModes`, the way the
 * built-in `"infragistics"` and `"bootstrap"` recognizers are named.
 */
export function useHostWidthModes() {
    const $ = window.jQuery;
    $.ig.HostWidthMode = $.ig.HostWidthMode || $.ig.ResponsiveMode.extend({
        // The feature creates one recognizer per mode with the mode's name as `settings.key`.
        isActive() {
            const host = document.getElementById(HOST_ID);
            if (!host) {
                return false;
            }
            const width = host.offsetWidth;
            const mode = width < 400 ? 'phone' : width < 600 ? 'tablet' : 'desktop';
            return this.settings.key === mode;
        },
    });
}

/** `responsiveModes` that pick the mode from the width of the host. */
export function hostWidthModes() {
    return { phone: 'hostWidth', tablet: 'hostWidth', desktop: 'hostWidth' };
}

/** A `<div>` of the given size in the fixture that the grid fills; its width picks the mode. */
export function responsiveHost(width = DESKTOP, height = 200) {
    const $ = window.jQuery;
    return $('<div></div>').attr('id', HOST_ID).css({ width: `${width}px`, height: `${height}px` }).appendTo(fixture());
}

/** Creates a grid inside the host. */
export function createHostedGrid(options) {
    return createGrid(options, { parent: document.getElementById(HOST_ID) });
}

/**
 * Resizes the host and resolves with the `responsiveModeChanged` arguments once the grid has
 * noticed. The feature polls the size of the grid's container every 500ms.
 */
export async function resizeHost($grid, width) {
    const changed = waitForEvent($grid, 'iggridresponsiveresponsivemodechanged');
    window.jQuery(`#${HOST_ID}`).css('width', `${width}px`);
    const { ui } = await changed;
    return { previousMode: ui.previousMode, mode: ui.mode };
}

/** The current responsive mode. */
export function currentMode($grid) {
    return $grid.igGridResponsive('getCurrentResponsiveMode');
}

/** The keys of the columns that have a header cell, in order. */
export function visibleColumnKeys($grid) {
    const prefix = `${$grid.attr('id')}_`;
    return $grid.igGrid('headersTable').children('thead').children('tr').first().children('th[id]')
        .map((_, th) => th.id.slice(prefix.length)).get();
}

/**
 * The colour of the template each column uses in the first data row, by column key: the templates
 * of the specs wrap the value in `<span style='color:…;'>`. Columns without a template are left out.
 */
export function templateColors($grid) {
    const keys = visibleColumnKeys($grid);
    const cells = $grid.children('tbody').children('tr').first().children('td').get();
    const colors = {};
    cells.forEach((cell, index) => {
        const span = cell.querySelector('span[style]');
        if (span) {
            colors[keys[index]] = span.style.color;
        }
    });
    return colors;
}

/** What the grid shows: its mode, the keys of its visible columns and the colours of its templates. */
export function layout($grid) {
    return { mode: currentMode($grid), columns: visibleColumnKeys($grid), templates: templateColors($grid) };
}

/** Waits until the grid shows `expected` (see `layout`): it hides and shows columns on a timer. */
export function expectLayout($grid, expected) {
    return expect.poll(() => layout($grid), { timeout: 5000 }).toEqual(expected);
}

/** Whether the header is in view: in the single column layout it is moved 100px above the grid. */
export function headerShown($grid) {
    const header = $grid.igGrid('headersTable')[0].getBoundingClientRect();
    const container = $grid.igGrid('container')[0].getBoundingClientRect();
    return header.bottom > container.top;
}

/** The `<col>` elements of the data table, as `width` attributes. */
export function columnWidths($grid) {
    return $grid.children('colgroup').children('col').map((_, col) => col.getAttribute('width')).get();
}
