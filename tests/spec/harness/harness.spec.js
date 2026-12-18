// Checks the test harness itself, so a failure here points at the harness and not at a control.
import { describe, expect, inject, it } from 'vitest';
import { HttpResponse, createGrid, fakeRemote, fixture, hover, http, loadIgnite, mount, parkPointer, waitForEvent } from '#harness';

const $ = await loadIgnite({ modules: ['igGrid'] });

// Read before any test moves the pointer.
const hoveredAtStart = document.querySelectorAll(':hover').length;

describe('test harness', () => {
    it('starts a spec file with the pointer over nothing, wherever the last file left it', async () => {
        expect(hoveredAtStart).toBe(0);

        const $box = $('<div></div>').css({ width: 100, height: 20 }).appendTo(fixture());
        await hover($box);
        expect($box[0].matches(':hover')).toBe(true);

        await parkPointer();
        expect(document.querySelectorAll(':hover')).toHaveLength(0);
    });

    it('loads the jQuery line the project asks for', () => {
        const line = inject('jquery');
        // The ES module line is named after its jQuery too: `4-esm`.
        expect($.fn.jquery.startsWith(`${line.replace(/-esm$/, '')}.`)).toBe(true);
        expect($.ui.version).toBeTruthy();
    });

    it('loads the widgets, their localization and their style sheets', () => {
        expect($.ui.igGrid).toBeTypeOf('function');
        expect($.ig.Grid.locale.noSuchWidget).toContain('was not recognized');
        const styles = [...document.styleSheets].map((sheet) => sheet.href ?? '');
        expect(styles.some((href) => href.endsWith('/structure/modules/infragistics.ui.grid.css'))).toBe(true);
        expect(styles.some((href) => href.endsWith('/themes/infragistics/infragistics.theme.css'))).toBe(true);
    });

    it('loads more modules into the same page on a second call', async () => {
        expect($.ui.igGridPaging).toBeUndefined();
        await loadIgnite({ modules: ['infragistics.ui.grid.paging'] });
        expect($.ui.igGridPaging).toBeTypeOf('function');
    });

    it('runs a browser whose scrollbars take room', () => {
        // Headless Chromium hides scrollbars unless vitest.config.mjs tells Playwright otherwise,
        // and the controls' scrollbar handling then goes untested.
        expect($.ig.util.getScrollWidth()).toBeGreaterThan(0);
        expect($.ig.util.getScrollHeight()).toBeGreaterThan(0);
    });

    it('loads a module that names a dependency with its .js extension', async () => {
        // infragistics.templating.advanced asks for "./infragistics.templating.js"; it adds
        // {{if}} blocks to $.ig.tmpl.
        await loadIgnite({ modules: ['infragistics.templating.advanced'] });
        expect($.ig.tmpl('{{if ${on} }}yes{{else}}no{{/if}}', { on: true })).toBe('yes');
        expect($.ig.tmpl('{{if ${on} }}yes{{else}}no{{/if}}', { on: false })).toBe('no');
    });

    it('loads a third-party library the product works with', async () => {
        expect($.templates).toBeUndefined();
        await loadIgnite({ modules: ['infragistics.templating.advanced'], libraries: ['jsrender'] });
        expect($.templates('{{>name}}').render({ name: 'jsRender' })).toBe('jsRender');
        expect($.ig.tmpl('{{each ${items} }}${items.name} {{/each}}', { items: [{ name: 'a' }, { name: 'b' }] })).toBe('a b ');
    });

    it('rejects a library it does not know', async () => {
        await expect(loadIgnite({ modules: ['igGrid'], libraries: ['handlebars'] })).rejects.toThrow('Unknown library "handlebars"');
    });

    // Not on the ES module line, which has no Knockout extensions (NOT_FOR_ES_MODULES in jquery.mjs).
    it.skipIf(inject('jquery').endsWith('-esm'))('loads a library a module names in its AMD wrapper without being asked', async () => {
        // The Knockout extensions depend on "knockout".
        expect(window.ko).toBeUndefined();
        await loadIgnite({ modules: ['extensions/infragistics.datasource.knockoutjs'] });
        expect(window.ko.observable('Knockout')()).toBe('Knockout');
        expect($.ig.KnockoutDataSource).toBeTypeOf('function');
    });

    it('rejects a widget no module defines', async () => {
        await expect(loadIgnite({ modules: ['igNoSuchWidget'] })).rejects.toThrow('No module defines the widget "igNoSuchWidget"');
    });

    it('answers $.ajax requests from the fake server', async () => {
        await fakeRemote(http.get('/api/ping', () => HttpResponse.json({ pong: true })));
        const response = await $.ajax({ url: '/api/ping', dataType: 'json' });
        expect(response).toEqual({ pong: true });
    });

    it('waits for widget events', async () => {
        const $grid = $('<table id="waited"></table>').appendTo(fixture());
        const rendered = waitForEvent($grid, 'iggridrendered');
        $grid.igGrid({ dataSource: [{ a: 1 }] });
        const { ui } = await rendered;
        expect(ui.owner.element[0]).toBe($grid[0]);
        $grid.igGrid('destroy');
    });

    describe('cleanup', () => {
        it('lets a test leave widgets and stray elements behind…', async () => {
            await createGrid({ dataSource: [{ a: 1 }] });
            mount('igGrid', { dataSource: [{ a: 1 }] }, { tag: 'table' });
            $('<div class="stray"></div>').appendTo(document.body);
            expect(fixture().children.length).toBeGreaterThan(0);
        });

        it('…and removes them before the next test', () => {
            expect(fixture().children).toHaveLength(0);
            expect($('.stray')).toHaveLength(0);
            expect($('.ui-iggrid')).toHaveLength(0);
        });
    });
});
