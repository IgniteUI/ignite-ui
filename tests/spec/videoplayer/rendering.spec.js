// What igVideoPlayer renders: the title bar shown before the first play, the control bar, the big
// play button, the waiting indicator, the seek tooltip, the poster; a player on a <video> of the
// page; and what it shows without a source the browser plays, or in a browser without video.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { fixture, track } from '#harness';
import {
    BASIC, IMAGE, SOURCES, bigPlayButton, bufferBar, controls, createPlayer, createPlayerOnVideo, fullscreenButton, loadPlayer, playButton, playIcon,
    progressLabel, seekTooltip, slider, titleBar, titlePlayButton, video, volumeButton, volumeSlider, waitingIndicator,
} from './videoplayer.js';

const $ = await loadPlayer();

const BUTTON_CLASSES = ['ui-widget', 'ui-state-default', 'ui-corner-all', 'ui-igbutton'];

describe('igVideoPlayer rendering', () => {
    it('shows a title bar with a play button and the length of the video before the first play', async () => {
        const $player = await createPlayer();
        const $play = titlePlayButton($player);

        expect(titleBar($player)[0]).toHaveClass('ui-igplayer-controls', 'ui-igplayer-grid', 'ui-igplayer-title-controls');
        expect($play[0]).toHaveClass('ui-igplayer-playbutton', 'ui-igplayer-playback-with-time', 'ui-state-default', 'ui-corner-all', 'ui-priority-primary');
        const [icon, time] = $play.children().toArray();
        expect(icon).toHaveClass('ui-icon', 'ui-icon-play', 'ui-igplayer-playbutton-icon');
        expect(icon.getAttribute('title')).toBe($.ig.VideoPlayer.locale.play);
        expect(time).toHaveClass('ui-igplayer-playbutton-text');
        expect([time.getAttribute('title'), time.textContent]).toEqual(['4:20', '4:20']);
    });

    it('renders the control bar: play button, slider over the buffer bar, time, volume and full screen', async () => {
        const $player = await createPlayer();

        expect($player.igVideoPlayer('option', 'browserControls')).toBe(false);
        expect(controls($player)[0]).toHaveClass('ui-igplayer-controls', 'ui-igplayer-grid');
        for (const [$button, css] of [[playButton($player), 'ui-igplayer-playbutton'], [volumeButton($player), 'ui-igplayer-volumecontrol'],
            [fullscreenButton($player), 'ui-igplayer-fullscreen-button']]) {
            expect($button[0]).toHaveClass(...BUTTON_CLASSES, css);
            expect([$button.attr('role'), $button.attr('href')]).toEqual(['button', '#']);
        }
        expect(playIcon($player)[0]).toHaveClass('ui-icon', 'ui-igplayer-playbutton-icon', 'ui-icon-play');
        expect(progressLabel($player)[0]).toHaveClass('ui-igplayer-progresslabel');
        expect(slider($player)[0]).toHaveClass('ui-igplayer-progressbar', 'ui-igslider-horizontal', 'ui-igslider', 'ui-widget', 'ui-widget-content', 'ui-corner-all');
        expect(bufferBar($player)[0]).toHaveClass('ui-igprogressbar-horizontal', 'ui-igprogressbar', 'ui-widget', 'ui-widget-content', 'ui-corner-all');
        expect(volumeSlider($player)[0]).toHaveClass('ui-igplayer-volumeslider', 'ui-igslider-vertical', 'ui-igslider', 'ui-widget', 'ui-widget-content', 'ui-corner-all');
    });

    it('renders the big play button, which flashes play when the video starts and pause when it pauses', async () => {
        const $player = await createPlayer({ centerButtonHideDelay: 100 });
        const $big = bigPlayButton($player);

        expect($big[0]).toHaveClass('ui-state-default', 'ui-igplayer-centerplaybutton-play');
        expect($big.children()[0]).toHaveClass('ui-igplayer-centerplaybutton-icon');
        $player.igVideoPlayer('togglePlay');
        expect($big[0]).toHaveClass('ui-igplayer-centerplaybutton-play');
        await expect.poll(() => $big.is(':visible')).toBe(false);

        $player.igVideoPlayer('togglePlay');

        expect($big[0]).toHaveClass('ui-igplayer-centerplaybutton-pause');
        // On jQuery 1.9 it is visibility: hidden for a few milliseconds (a CSS transition).
        await vi.waitFor(() => expect($big[0]).toBeVisible(), { interval: 5 });
        await expect.poll(() => $big.is(':visible')).toBe(false);
    });

    it('renders the waiting indicator, hidden', async () => {
        const $player = await createPlayer();

        expect(waitingIndicator($player)[0]).toHaveClass('ui-igplayer-waiting', 'ui-state-default');
        expect(waitingIndicator($player).children()[0]).toHaveClass('ui-igplayer-waiting-icon');
        expect(waitingIndicator($player)[0]).not.toBeVisible();
    });

    it('renders the seek tooltip as a popover (showSeekTime)', async () => {
        const $player = await createPlayer();

        expect($player.igVideoPlayer('option', 'showSeekTime')).toBe(true);
        expect(seekTooltip($player)[0]).toHaveClass('ui-igplayer-seektooltip', 'ui-widget', 'ui-igpopover');
        expect(seekTooltip($player).children()[0]).toHaveClass('ui-widget-content');
        expect(seekTooltip($player).children()[1]).toHaveClass('ui-igpopover-arrow-bottom');
    });

    it('gives the video the poster', async () => {
        const $player = await createPlayer({ posterUrl: IMAGE });

        expect(video($player).getAttribute('poster')).toBe(IMAGE);
        expect($player.igVideoPlayer('option', 'posterUrl')).toBe(IMAGE);
    });
});

describe('igVideoPlayer on a <video> element', () => {
    it('renders around the <video> and gives it the source it plays', () => {
        const $video = createPlayerOnVideo({ ...BASIC });
        const id = $video.attr('id');

        expect($video[0]).toHaveClass('ui-igplayer-video');
        expect($video.attr('src')).toBe('/media/dartmoor.mp4');
        expect($(`#${id}_container`)[0]).toHaveClass('ui-widget', 'ui-igplayer');
        expect($(`#${id}_play`)[0]).toHaveClass('ui-state-default', 'ui-igplayer-centerplaybutton-play');
        expect($(`#${id}_waiting`)[0]).toHaveClass('ui-state-default', 'ui-igplayer-waiting');
        expect($(`#${id}_seek_tooltip`)[0]).toHaveClass('ui-widget', 'ui-igpopover', 'ui-igplayer-tooltip', 'ui-igplayer-seektooltip');
    });

    it('can be created without options, and renders around the <video>', () => {
        let $video;
        expect(() => {
            $video = createPlayerOnVideo();
        }).not.toThrow();
        const id = $video.attr('id');

        expect($video[0]).toHaveClass('ui-igplayer-video');
        expect($(`#${id}_container`)[0]).toHaveClass('ui-widget', 'ui-igplayer');
        expect($(`#${id}_play`)[0]).toHaveClass('ui-state-default', 'ui-igplayer-centerplaybutton-play');
        expect($(`#${id}_waiting`)[0]).toHaveClass('ui-state-default', 'ui-igplayer-waiting');
        expect($(`#${id}_seek_tooltip`)[0]).toHaveClass('ui-widget', 'ui-igpopover', 'ui-igplayer-tooltip', 'ui-igplayer-seektooltip');
    });
});

describe('igVideoPlayer without a video it can play', () => {
    afterEach(() => {
        vi.restoreAllMocks();
    });

    it('says that no source has a format the browser plays', async () => {
        const $player = await createPlayer({ sources: ['/media/dartmoor.avi'] });
        const $message = $(`#${$player.attr('id')}_detectError`);

        expect($message.attr('title')).toBe($.ig.VideoPlayer.locale.unsupportedVideoSource);
        expect($message[0]).toHaveClass('ui-igplayer-not-supported-video-source');
        expect($message[0]).toBeVisible();
    });

    it('lists browsers with video in a browser without it', () => {
        // A browser without video: the player's own check (a new <video> without canPlayType) says so.
        vi.spyOn($.ui.igVideoPlayer.prototype, 'supportsVideo').mockReturnValue(false);
        const $player = $('<div></div>').attr('id', 'no-video').appendTo(fixture());
        track($player, 'igVideoPlayer');
        $player.igVideoPlayer({ ...BASIC, sources: [] });
        vi.restoreAllMocks();

        const $message = $player.children().last();
        expect($message[0]).toHaveClass('ui-html5-non-html5-supported-message', 'ui-helper-clearfix');
        expect($message.children()[0]).toHaveClass('ui-html5-current-browser-label');
        expect($message.children().first().text()).toContain('Current browser:');
        expect($message.children()[1]).toHaveClass('ui-html5-non-html5-text');
        expect($message.children().eq(1).html()).toBe($.ig.VideoPlayer.locale.unsupportedBrowser.replace('<br/>', '<br>'));
        expect($message.find('ul')[0]).toHaveClass('ui-html5-browsers-list');
        expect($message.find('ul').children()).toHaveLength(5);

        $player.igVideoPlayer('destroy');
        expect($player.children()).toHaveLength(0);
    });

    it('refuses an element that is neither a <div> nor a <video>', () => {
        const $input = $('<input>').appendTo(fixture());

        expect(() => $input.igVideoPlayer({ sources: SOURCES, width: 800, height: 340 })).toThrowError();
    });
});
