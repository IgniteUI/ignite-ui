// igVideoPlayer in other languages: its language option at creation and at runtime, the global
// language and its locale option, with the resources of seven languages loaded side by side. The
// players have no video (no live URLs in tests): they render their controls and show the message for
// a missing source, and those carry the texts.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fixture, mount, uniqueId } from '#harness';
import { playerParts } from './controls.js';
import { loadLanguages, texts } from './locale.js';
import { languageChanges, resetGlobalLanguage, thrownMessage } from './languages.js';

const $ = await loadLanguages({ modules: ['igVideoPlayer'] });

afterEach(resetGlobalLanguage);

const createPlayer = (options = {}) => mount('igVideoPlayer', { width: 300, height: 200, sources: [], ...options });

const CHANGES = languageChanges('igVideoPlayer');

/** What the player shows of its language: the titles of its controls, and its message for the missing video. */
function shownTexts($player) {
    const parts = playerParts($player);
    return {
        playButton: parts.playButton().attr('title'),
        volumeButton: parts.volumeButton().attr('title'),
        fullscreenButton: parts.fullscreenButton().attr('title'),
        titlePlayIcon: parts.titlePlayIcon().attr('title'),
        sourceMessage: { text: parts.sourceMessage().text(), title: parts.sourceMessage().attr('title') },
    };
}

/** The same texts, read from the resources of `language`, for a player that does not play by itself. */
function expectedTexts(language) {
    const t = texts(language, 'VideoPlayer');
    return {
        // The product titles the play button with the state of the video.
        playButton: t('paused'),
        volumeButton: t('volume'),
        fullscreenButton: t('enterFullscreen'),
        titlePlayIcon: t('play'),
        sourceMessage: { text: t('missingVideoSource'), title: t('unsupportedVideoSource') },
    };
}

describe('igVideoPlayer language', () => {
    it.each(CHANGES)('$way: titles its controls and shows its message for a missing video in that language', async ({ language, apply }) => {
        const $player = await apply(createPlayer);

        expect(shownTexts($player)).toEqual(expectedTexts(language));
    });

    // The language the old page created its player in.
    it('titles its controls and shows its message for a missing video in Bulgarian, and then in Spanish', () => {
        const $player = createPlayer({ language: 'bg' });
        expect(shownTexts($player)).toEqual(expectedTexts('bg'));

        $player.igVideoPlayer('option', 'language', 'es');

        expect(shownTexts($player)).toEqual(expectedTexts('es'));
    });

    it('titles the play button of a player that plays by itself with the text for playing, in Japanese and then in Spanish', () => {
        const $player = createPlayer({ language: 'ja', autoplay: true });
        expect(playerParts($player).playButton().attr('title')).toBe(texts('ja', 'VideoPlayer')('playing'));

        $player.igVideoPlayer('option', 'language', 'es');

        expect(playerParts($player).playButton().attr('title')).toBe(texts('es', 'VideoPlayer')('playing'));
    });

    it('throws its error for an element that is neither a <div> nor a <video> in the language it is created in', () => {
        // Not through `mount`: the player is not created, so there is nothing to destroy.
        const $span = $('<span></span>').attr('id', uniqueId('span')).appendTo(fixture());

        expect(thrownMessage(() => $span.igVideoPlayer({ language: 'ja' }))).toBe(texts('ja', 'VideoPlayer')('nonDivException'));
    });

    it('leaves a player created with the language option in its language, and creates new players in the global language', () => {
        const $japanese = createPlayer({ language: 'ja' });

        $.ig.util.changeGlobalLanguage('de');
        const $created = createPlayer();

        expect(shownTexts($japanese), 'the player created in Japanese').toEqual(expectedTexts('ja'));
        expect(shownTexts($created), 'the player created after the change').toEqual(expectedTexts('de'));
    });
});

describe('igVideoPlayer locale option', () => {
    it('titles the play icon with the text of its locale option, at creation and when it changes, and the rest in its language', () => {
        const $player = createPlayer({ language: 'ja', locale: { play: 'Test' } });
        expect(shownTexts($player)).toEqual({ ...expectedTexts('ja'), titlePlayIcon: 'Test' });

        $player.igVideoPlayer('option', 'locale', { play: 'Test 2' });

        expect(shownTexts($player)).toEqual({ ...expectedTexts('ja'), titlePlayIcon: 'Test 2' });
    });
});

describe('igVideoPlayer destroy', () => {
    // Known bug VIDEOPLAYER-STATE-TIMER, #2393 (tests/README.md): the player checks the state of its
    // video every 200ms, starting 200ms after it is created, on a timer destroy does not know of. Destroyed
    // before then, it keeps checking, and its destroyed player stays in memory.
    it('leaves no timer running when destroyed right after it is created', () => {
        // Fake timers keep the product's first check from running before destroy, however slow the machine.
        vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout', 'setInterval', 'clearInterval'] });
        try {
            const $player = createPlayer();
            $player.igVideoPlayer('destroy');
            vi.advanceTimersByTime(1000);

            expect(vi.getTimerCount(), 'timers still running after destroy').toBe(0);
        } finally {
            vi.clearAllTimers();
            vi.useRealTimers();
        }
    });
});
