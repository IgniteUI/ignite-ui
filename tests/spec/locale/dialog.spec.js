// igDialog in other languages: its language option at creation and at runtime, the global language
// and its locale option, with the resources of seven languages loaded side by side. The texts are the
// titles of the header buttons, which change with the button's state (pin and unpin, minimize or
// maximize and restore).
import { afterEach, describe, expect, it } from 'vitest';
import { click, mount } from '#harness';
import { dialogButton, dialogTitles } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { dispose, languageChanges, resetGlobalLanguage, thrownMessage } from './languages.js';

const $ = await loadLanguages({ modules: ['igDialog'] });

afterEach(resetGlobalLanguage);

const createDialog = (options = {}) => mount('igDialog', {
    state: 'opened', showPinButton: true, showMinimizeButton: true, showMaximizeButton: true, ...options,
});

const CHANGES = languageChanges('igDialog');

/** The titles of the header buttons in `language` while the dialog is opened and not pinned. */
function expectedTitles(language) {
    const t = texts(language, 'Dialog');
    return {
        close: t('closeButtonTitle'),
        minimize: t('minimizeButtonTitle'),
        maximize: t('maximizeButtonTitle'),
        pin: t('pinButtonTitle'),
    };
}

/** Clicks a header button and waits until the dialog is in `state`: minimizing and maximizing animate. */
async function clickButton($dialog, name, state) {
    await click(dialogButton($dialog, name));
    await expect.poll(() => $dialog.igDialog('option', 'state')).toBe(state);
}

describe('igDialog language', () => {
    it.each(CHANGES)('$way: titles its header buttons in that language, in every state of the buttons', async ({ language, apply }) => {
        const $dialog = await apply(createDialog);
        const t = texts(language, 'Dialog');
        expect(dialogTitles($dialog)).toEqual(expectedTitles(language));

        await click(dialogButton($dialog, 'pin'));
        expect(dialogButton($dialog, 'pin').attr('title'), 'pinned').toBe(t('unpinButtonTitle'));
        await click(dialogButton($dialog, 'pin'));
        expect(dialogButton($dialog, 'pin').attr('title'), 'unpinned again').toBe(t('pinButtonTitle'));

        await clickButton($dialog, 'minimize', 'minimized');
        expect(dialogButton($dialog, 'minimize').attr('title'), 'minimized').toBe(t('restoreButtonTitle'));
        await clickButton($dialog, 'minimize', 'opened');
        expect(dialogButton($dialog, 'minimize').attr('title'), 'restored from minimized').toBe(t('minimizeButtonTitle'));

        await clickButton($dialog, 'maximize', 'maximized');
        expect(dialogButton($dialog, 'maximize').attr('title'), 'maximized').toBe(t('restoreButtonTitle'));
    });

    // Known bug DIALOG-OPTION-ERROR, #2322 (tests/README.md): the dialog reads the message through a
    // misspelled method, so it throws a TypeError instead.
    it('throws its error for an option that cannot change at runtime in the language it is in, however it got it', async () => {
        for (const { way, language, apply } of CHANGES) {
            const $dialog = await apply(createDialog);

            expect(thrownMessage(() => $dialog.igDialog('option', 'imageClass', 'ui-icon-info')), way)
                .toBe(texts(language, 'Dialog')('setOptionError') + 'imageClass');

            dispose($dialog, 'igDialog');
        }
    });

    it('leaves a dialog created with the language option in its language, and creates new dialogs in the global language', () => {
        const $japanese = createDialog({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = createDialog();

        expect(dialogTitles($japanese), 'the dialog created in Japanese').toEqual(expectedTitles('ja'));
        expect(dialogTitles($created), 'the dialog created after the change').toEqual(expectedTitles('de'));
    });
});

describe('igDialog locale option', () => {
    it('titles the pin button with the text of its locale option, at creation and when it changes, and the other buttons in its language', () => {
        const $dialog = createDialog({ language: 'ja', locale: { pinButtonTitle: 'Custom Pin Text' } });
        expect(dialogTitles($dialog)).toEqual({ ...expectedTitles('ja'), pin: 'Custom Pin Text' });

        $dialog.igDialog('option', 'locale', { pinButtonTitle: 'Custom Pin Text 2' });

        expect(dialogTitles($dialog)).toEqual({ ...expectedTitles('ja'), pin: 'Custom Pin Text 2' });
    });
});
