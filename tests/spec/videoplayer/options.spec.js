// igVideoPlayer options and controls: volume and muted (and the volume button and slider),
// autohide, disabled, full screen (the option, the button, Escape, a double click), the format of the
// time label, sources set after the player is created, a screenshot of the video, and moving
// between the control buttons with the keyboard.
import { afterEach, describe, expect, it } from 'vitest';
import { click, dblClickExactly, hover, press, unhover } from '#harness';
import {
    BASIC, controls, createPlayer, createPlayerOnVideo, fullscreenButton, loadPlayer, playButton, progressLabel, video, volumeButton, volumeSlider,
} from './videoplayer.js';

const $ = await loadPlayer();

const FULL_SCREEN = 'ui-igplayer-full-screen-mode';
/** A player that plays: its control bar shows once the video has played (the title bar shows before). */
async function playing(options) {
    const $player = await createPlayer(options);
    $player.igVideoPlayer('play');
    return $player;
}
const volumeIcon = ($player) => volumeButton($player).children().first();
const fullscreenIcon = ($player) => fullscreenButton($player).children().first();

afterEach(() => {
    // A full screen player leaves its class on <body> if a test fails before it leaves full screen.
    document.body.classList.remove(FULL_SCREEN);
});

describe('igVideoPlayer volume', () => {
    it('gives the video the volume option, and a new volume', async () => {
        const $player = await createPlayer({ volume: 0.5 });

        expect(video($player).volume).toBe(0.5);
        $player.igVideoPlayer('option', 'volume', 0.2);

        expect(video($player).volume).toBeCloseTo(0.2, 5);
        expect($player.igVideoPlayer('option', 'volume')).toBeCloseTo(0.2, 5);
    });

    it('gives the video the muted option, and a new one', async () => {
        const $player = await createPlayer({ muted: true });

        expect(video($player).muted).toBe(true);
        $player.igVideoPlayer('option', 'muted', false);

        expect(video($player).muted).toBe(false);
        expect($player.igVideoPlayer('option', 'muted')).toBe(false);
    });

    it('mutes and unmutes on a click on the volume button, and shows it on its icon', async () => {
        const $player = await playing({ muted: false });
        expect(volumeIcon($player)[0]).toHaveClass('ui-icon', 'ui-igbutton-icon', 'ui-icon-volume-on');

        await click(volumeButton($player));
        expect(video($player).muted).toBe(true);
        expect($player.igVideoPlayer('option', 'muted')).toBe(true);
        expect(volumeIcon($player)[0]).toHaveClass('ui-icon-volume-off');

        await click(volumeButton($player));
        expect(video($player).muted).toBe(false);
        expect(volumeIcon($player)[0]).toHaveClass('ui-icon-volume-on');
    });

    it('shows the volume slider while the pointer is over the volume button', async () => {
        const $player = await playing();
        expect(volumeSlider($player)[0]).not.toBeVisible();

        await hover(volumeButton($player));

        await expect.poll(() => volumeSlider($player).is(':visible')).toBe(true);
        expect(volumeButton($player)[0]).toHaveClass('ui-state-hover');
    });

    it('takes the highlight off the volume button when the pointer leaves it', async () => {
        const $player = await playing();
        await hover(volumeButton($player));
        expect(volumeButton($player)[0]).toHaveClass('ui-state-hover');

        await unhover(volumeButton($player));

        expect(volumeButton($player)[0]).not.toHaveClass('ui-state-hover');
    });
});

describe('igVideoPlayer autohide', () => {
    it('hides the control bar while the pointer is away from the video', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true, autohide: true });
        const $bar = controls($player).parent();

        await hover(video($player));
        expect($bar[0]).not.toHaveClass('ui-igplayer-controls-hide');

        await unhover(video($player));
        await expect.poll(() => $bar.hasClass('ui-igplayer-controls-hide')).toBe(true);
    });

    it('hides the control bar while the pointer is away once autohide is turned on, and shows it when it is turned off', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true, autohide: false });
        const $bar = controls($player).parent();

        $player.igVideoPlayer('option', 'autohide', true);
        await hover(video($player));
        await unhover(video($player));
        await expect.poll(() => $bar.hasClass('ui-igplayer-controls-hide')).toBe(true);
        await hover(video($player));
        await expect.poll(() => $bar.hasClass('ui-igplayer-controls-hide')).toBe(false);
        await unhover(video($player));
        await expect.poll(() => $bar.hasClass('ui-igplayer-controls-hide')).toBe(true);

        $player.igVideoPlayer('option', 'autohide', false);

        expect($bar[0]).not.toHaveClass('ui-igplayer-controls-hide');
    });

    it('keeps the control bar without autohide', async () => {
        const $player = await createPlayer({ autoplay: true, muted: true, autohide: false });

        await hover(video($player));
        await unhover(video($player));

        expect(controls($player).parent()[0]).not.toHaveClass('ui-igplayer-controls-hide');
    });
});

describe('igVideoPlayer disabled', () => {
    it('marks the player disabled, and enabled again', async () => {
        const $player = await createPlayer();

        $player.igVideoPlayer('option', 'disabled', true);
        expect($player[0]).toHaveClass('ui-state-disabled');

        $player.igVideoPlayer('option', 'disabled', false);
        expect($player[0]).not.toHaveClass('ui-state-disabled');
    });

    it('does not play on a click on the video while disabled', async () => {
        const $player = await createPlayer({ autoplay: false });
        $player.igVideoPlayer('option', 'disabled', true);

        await click(video($player), { force: true });

        expect(video($player).paused).toBe(true);
    });

    it('marks a player on a <video> created disabled, and enables it', () => {
        const $video = createPlayerOnVideo({ ...BASIC, disabled: true, fullscreen: false, preload: true, loop: true });
        const $container = $(`#${$video.attr('id')}_container`);
        expect($container[0]).toHaveClass('ui-state-disabled');

        $video.igVideoPlayer('option', 'disabled', false);

        expect($container[0]).not.toHaveClass('ui-state-disabled');
    });
});

describe('igVideoPlayer full screen', () => {
    it.each([true, false])('adds the full screen class to <body> with fullscreen, and removes it (created with %s)', async (initial) => {
        const $player = await createPlayer({ fullscreen: initial });
        const has = () => document.body.classList.contains(FULL_SCREEN);

        expect(has()).toBe(initial);
        $player.igVideoPlayer('option', 'fullscreen', !initial);
        expect(has()).toBe(!initial);
        $player.igVideoPlayer('option', 'fullscreen', initial);
        expect(has()).toBe(initial);
    });

    it('enters full screen on the full screen button and leaves it on Escape, with the events', async () => {
        const $player = await playing();
        const entered = new Promise((resolve) => $player.one('igvideoplayerenterfullscreen', resolve));
        expect(fullscreenIcon($player)[0]).toHaveClass('ui-icon-arrow-4-diag');

        await click(fullscreenButton($player));
        await entered;
        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(true);
        expect(fullscreenIcon($player)[0]).toHaveClass('ui-icon-closethick');

        const left = new Promise((resolve) => $player.one('igvideoplayerexitfullscreen', resolve));
        await press('{Escape}');
        await left;
        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(false);
        expect(fullscreenIcon($player)[0]).toHaveClass('ui-icon-arrow-4-diag');
    });

    it('enters full screen on a double click on the video', async () => {
        const $player = await createPlayer();

        await dblClickExactly(video($player));

        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(true);
        expect(document.body.classList.contains(FULL_SCREEN)).toBe(true);
        $player.igVideoPlayer('option', 'fullscreen', false);
    });

    it('does not enter full screen on a double click while disabled', async () => {
        const $player = await createPlayer({ disabled: true });

        await dblClickExactly(video($player), { force: true });

        expect($player.igVideoPlayer('option', 'fullscreen')).toBe(false);
        expect(document.body.classList.contains(FULL_SCREEN)).toBe(false);
    });
});

describe('igVideoPlayer other options', () => {
    it('writes the time label in progressLabelFormat', async () => {
        const $player = await createPlayer();

        $player.igVideoPlayer('option', 'progressLabelFormat', 'Time=${currentTime} / Total=${duration}');
        $player.igVideoPlayer('play');
        video($player).advanceTo(10);

        expect(progressLabel($player).text()).toBe('Time=0:10 / Total=4:20');
    });

    it('plays sources set after it is created without them', async () => {
        const $player = await createPlayer({ sources: [], browserControls: true });
        const $message = $(`#${$player.attr('id')}_detectError`);
        expect($message[0]).toBeVisible();

        $player.igVideoPlayer('option', 'sources', ['/media/quince.mp4', '/media/quince.webm', '/media/quince.ogv']);
        $player.igVideoPlayer('play');

        expect(video($player).getAttribute('src')).toBe('/media/quince.mp4');
        expect($player.igVideoPlayer('paused')).toBe(false);
    });

    it('takes a screenshot of the video as a canvas', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('play');

        const screenshot = $player.igVideoPlayer('screenshot');

        expect(screenshot).toBeInstanceOf(HTMLCanvasElement);
    });
});

describe('igVideoPlayer keyboard', () => {
    it('moves the focus to the last control button with End and to the first with Home', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        playButton($player)[0].focus();

        await press('{End}');
        expect(document.activeElement).toBe(fullscreenButton($player)[0]);

        await press('{Home}');
        expect(document.activeElement).toBe(playButton($player)[0]);
    });

    it('moves the focus from the volume button to the volume slider with Tab', async () => {
        const $player = await createPlayer();
        $player.igVideoPlayer('togglePlay');
        volumeButton($player)[0].focus();

        await press('{Tab}');

        expect(document.activeElement).toBe(volumeSlider($player).data('igSlider').handle[0]);
    });
});
