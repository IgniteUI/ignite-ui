// What every Ignite UI widget does with languages (igWidget, infragistics.ui.widget.js): the default
// resources of a widget whose name is in lower case, and the global language reaching widgets that
// show few texts of their own, igTree and igTileManager, with the resources of seven languages loaded
// side by side.
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';
import { delay, fixture, loadIgnite, mount, track, uniqueId } from '#harness';
import { loadLanguages, texts } from './locale.js';
import { languageChanges, resetGlobalLanguage, thrownMessage } from './languages.js';

const $ = await loadLanguages({ modules: ['igTree', 'igTileManager'] });

afterEach(resetGlobalLanguage);

describe('igWidget resources whose default is under a lower case name', () => {
    // A widget takes its texts from $.ig.locale.<language>.<Name>, else from the default resources in
    // $.ig.<Name>.locale, else from $.ig.<name>.locale, the lower case name some generated resources use.
    // igMock has Bulgarian resources and lower case defaults, and shows one text.
    beforeAll(() => {
        $.ig.locale.bg.Mock = { greeting: 'Здравей' };
        $.ig.mock = { locale: { greeting: 'Hello' } };
        $.widget('ui.igMock', $.ui.igWidget, {
            _create() {
                $('<span data-localeid="greeting"></span>').text(this._getLocaleValue('greeting')).appendTo(this.element);
            },
        });
    });

    afterAll(() => {
        delete $.ig.locale.bg.Mock;
        delete $.ig.mock;
        delete $.ui.igMock;
        delete $.fn.igMock;
    });

    const greeting = ($mock) => $mock.children('span').text();

    it('shows the default text in a language it has no resources for, and the text of a language it has', () => {
        const $mock = mount('igMock', { language: 'en' });
        expect(greeting($mock), 'in English, which it has no resources for').toBe('Hello');

        $mock.igMock('option', 'language', 'bg');
        expect(greeting($mock), 'in Bulgarian').toBe('Здравей');

        $mock.igMock('option', 'language', 'ja');
        expect(greeting($mock), 'in Japanese, which it has no resources for').toBe('Hello');
    });
});

/** The centre of an element, in the page's coordinates for `userEvent.pointer`. */
function centre($element) {
    const box = $element[0].getBoundingClientRect();
    return { x: Math.round(box.left + box.width / 2), y: Math.round(box.top + box.height / 2) };
}

/**
 * Drags the node of an igTree with the text `source` over the node with the text `target`, runs
 * `check` while the mouse button is held there, and drops it.
 */
async function dragOver($tree, source, target, check) {
    const node = (text) => $tree.find('a').filter((index, anchor) => $(anchor).text() === text);
    const from = centre(node(source));
    const to = centre(node(target));
    await userEvent.pointer([{ coords: from }, { keys: '[MouseLeft>]', coords: from }]);
    try {
        // A product timer: the tree starts dragging a node only once the button is held this long.
        await delay($tree.igTree('option', 'dragAndDropSettings').dragStartDelay + 50);
        await userEvent.pointer([{ coords: { x: from.x + 5, y: from.y + 5 } }, { coords: to }]);
        await check();
    } finally {
        await userEvent.pointer({ keys: '[/MouseLeft]', coords: to });
    }
}

/** The text of the tooltip that follows a dragged node of an igTree. */
const dropIndicatorText = () => $('.ui-igtree-dropindicator').text();

/** What the tooltip says over the node `target` for a move-to text of the tree resources (`<strong>Move to</strong> {0}`). */
const moveToText = (markup, target) => $('<p></p>').html(markup.replace('{0}', target)).text();

describe('$.ig.util.changeGlobalLanguage and igTree', () => {
    // In Bulgarian, as for the tile manager below, whose text is in English in the other languages loaded here.
    it('throws the errors and shows the drag tooltip of a tree created without a language in Bulgarian after the global language changes', async () => {
        const $tree = mount('igTree', { dataSource: [{ Text: 'Food', Nodes: [{ Text: 'Fish' }] }, { Text: 'Drinks' }], dragAndDrop: true }, { tag: 'ul' });
        const changeSeparator = () => thrownMessage(() => $tree.igTree('option', 'pathSeparator', '/'));
        expect(changeSeparator(), 'the texts of the tree are loaded with the others').toBe(`${texts('en', 'Tree')('setOptionError')}pathSeparator`);

        $.ig.util.changeGlobalLanguage('bg');

        const t = texts('bg', 'Tree');
        expect(changeSeparator()).toBe(`${t('setOptionError')}pathSeparator`);
        await dragOver($tree, 'Drinks', 'Food', () => expect.poll(dropIndicatorText).toBe(moveToText(t('moveTo'), 'Food')));
    });
});

describe('igTileManager error messages', () => {
    /** An igTileManager with three tiles of text, the content of their minimized and maximized states, and `options`. */
    function createTileManager(options = {}) {
        const tile = (n) => `<div><div class="minimized"><p>Tile ${n}</p></div><div class="maximized"><p>Tile ${n}, maximized</p></div></div>`;
        const $element = $(`<div>${[1, 2, 3].map(tile).join('')}</div>`).attr('id', uniqueId('tilemanager')).appendTo(fixture());
        $element.igTileManager({ animationDuration: 0, width: 600, height: 400, ...options });
        return track($element, 'igTileManager');
    }

    /** The message of the error the tile manager throws for a splitter option it cannot change at runtime. */
    const splitterOptionError = ($tileManager, option = 'collapsible') =>
        thrownMessage(() => $tileManager.igTileManager('option', 'splitterOptions', { [option]: true }));

    // Bulgarian: the text below is in English in the other languages loaded here.
    it('throws the errors of a tile manager created without a language in Bulgarian after the global language changes', () => {
        const $tileManager = createTileManager();
        const setTwoItems = () => thrownMessage(() => $tileManager.igTileManager('option', 'items', [{}, {}]));
        expect(setTwoItems()).toBe(texts('en', 'TileManager')('setOptionItemsLengthError'));

        $.ig.util.changeGlobalLanguage('bg');

        expect(setTwoItems()).toBe(texts('bg', 'TileManager')('setOptionItemsLengthError'));
    });

    // #2398: from 17.2 until it was fixed, the tile manager read this message from its own resources,
    // which did not have it, so the error had an empty message. Before, it read the splitter's text.
    it('throws its error for splitter options it cannot change at runtime with the message it had before 17.2', () => {
        const $tileManager = createTileManager();

        expect(thrownMessage(() => $tileManager.igTileManager('option', 'splitterOptions', { collapsible: true })))
            .toBe(texts('en', 'Splitter')('errorSettingOption'));
    });

    // #2398: the same message in the tile manager's language, from its own resources since the fix.
    it.each(languageChanges('igTileManager'))('$way: throws its error for splitter options it cannot change at runtime in that language', async ({ language, apply }) => {
        const $tileManager = await apply(createTileManager);
        const t = texts(language, 'TileManager');

        expect(splitterOptionError($tileManager, 'collapsible'), 'collapsible').toBe(t('errorSettingOption'));
        expect(splitterOptionError($tileManager, 'collapsed'), 'collapsed').toBe(t('errorSettingOption'));
    });

    // Until #2398 was fixed, the locale option was the only way to give this error a message: a page
    // that did keeps its text.
    it('throws its error for splitter options it cannot change at runtime with the text of its locale option, at creation and when it changes', () => {
        const $tileManager = createTileManager({ language: 'ja', locale: { errorSettingOption: 'Not after creation.' } });
        expect(splitterOptionError($tileManager)).toBe('Not after creation.');

        $tileManager.igTileManager('option', 'locale', { errorSettingOption: 'Not now either.' });

        expect(splitterOptionError($tileManager)).toBe('Not now either.');
    });

    it('throws its error for splitter options it cannot change at runtime in the language of its language option once the resources of that language load', async () => {
        expect($.ig.locale.it?.TileManager, 'the Italian resources, before the test loads them').toBeUndefined();
        const $tileManager = createTileManager({ language: 'it' });
        expect(splitterOptionError($tileManager), 'before: the default resources, English').toBe(texts('en', 'TileManager')('errorSettingOption'));

        await loadIgnite({ modules: ['igTileManager'], locale: 'it' });

        expect(splitterOptionError($tileManager), 'after').toBe(texts('it', 'TileManager')('errorSettingOption'));
    });
});
