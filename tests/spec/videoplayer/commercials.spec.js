// igVideoPlayer commercials: the ad message, embedded commercials (parts of the video that are
// ads: the message counts down while they play, a click opens their link), closing the message,
// and linked commercials (other videos played at a time of the main one).
import { afterEach, describe, expect, it, vi } from 'vitest';
import { click, hover, unhover } from '#harness';
import { DURATION, adMessage, createPlayer, loadPlayer, video } from './videoplayer.js';

const $ = await loadPlayer();

const EMBEDDED = [
    { startTime: 20, endTime: 30, title: 'Some nice commercial.', link: 'http://www.neowin.net' },
    { startTime: 50, endTime: 60, link: 'http://www.winbeta.org' },
];
const AD_MESSAGE = { animate: false, autoHide: false, hideDelay: 20000 };

/** A muted player with the two embedded commercials, which has played and paused. */
async function commercialsPlayer(commercials = {}) {
    const $player = await createPlayer({
        title: 'Welcome to green grass...', muted: true, autohide: true,
        commercials: { embeddedCommercials: EMBEDDED, alwaysPlayCommercials: false, showBookmarks: true, adMessage: AD_MESSAGE, ...commercials },
    });
    $player.igVideoPlayer('togglePlay');
    $player.igVideoPlayer('togglePlay');
    return $player;
}

const part = ($player, suffix) => $(`#${$player.attr('id')}${suffix}`);

afterEach(() => {
    vi.restoreAllMocks();
});

describe('igVideoPlayer embedded commercials', () => {
    it('renders the ad message, hidden, with its close button', async () => {
        const $player = await commercialsPlayer();

        expect(adMessage($player)[0]).toHaveClass('ui-igplayer-ad-msg-container');
        expect(part($player, '_ad_msg')[0]).toHaveClass('ui-igplayer-ad-msg');
        expect(part($player, '_ad_msg_close')[0]).toHaveClass('ui-igplayer-ad-msg-close', 'ui-igbutton');
        expect(adMessage($player)[0]).not.toBeVisible();
    });

    it('shows the ad message while a commercial plays, with the time left', async () => {
        const $player = await commercialsPlayer();
        const media = video($player);

        media.advanceTo(19);
        expect(adMessage($player)[0]).not.toBeVisible();
        media.advanceTo(20);
        expect(adMessage($player)[0]).toBeVisible();
        expect(part($player, '_ad_msg').html()).toBe('Ad: Video will resume in 10 seconds.');
        media.advanceTo(31);

        expect(adMessage($player)[0]).not.toBeVisible();
    });

    it('hides the ad message on its close button', async () => {
        const $player = await commercialsPlayer();
        video($player).advanceTo(50);
        expect(adMessage($player)[0]).toBeVisible();

        await click(part($player, '_ad_msg_close'));

        expect(adMessage($player)[0]).not.toBeVisible();
    });

    it('highlights the ad message under the pointer', async () => {
        const $player = await commercialsPlayer();
        video($player).advanceTo(20);

        await hover(adMessage($player));
        expect(adMessage($player)[0]).toHaveClass('ui-state-hover');
        await unhover(adMessage($player));

        expect(adMessage($player)[0]).not.toHaveClass('ui-state-hover');
    });

    it('opens the link of the commercial that plays on a click on the video', async () => {
        const open = vi.spyOn(window, 'open').mockReturnValue(null);
        const $player = await commercialsPlayer();
        $player.igVideoPlayer('play');
        video($player).advanceTo(21);

        await click(video($player));

        expect(open).toHaveBeenCalledExactlyOnceWith('http://www.neowin.net', '_blank');
        expect(video($player).paused).toBe(false);
    });

    it('writes the time left in the language of the player after changeLocale', async () => {
        const $player = await commercialsPlayer();
        video($player).advanceTo(20);

        $player.igVideoPlayer('option', 'language', 'ja');
        $player.igVideoPlayer('changeLocale');

        expect(part($player, '_ad_msg').html()).not.toBe('Ad: Video will resume in 10 seconds.');
    });
});

describe('igVideoPlayer linked commercials', () => {
    const LINKED = [{ sources: ['/media/quince.mp4', '/media/quince.webm', '/media/quince.ogv'], startTime: 150, title: 'Quince Presentation p3', link: 'http://quince.infragistics.com/' }];

    it('pauses the video and plays the commercial at its start time', async () => {
        const $player = await commercialsPlayer({ linkedCommercials: LINKED });
        $player.igVideoPlayer('play');

        video($player).advanceTo(150);

        const $commercial = part($player, '_com_video');
        expect($commercial).toHaveLength(1);
        expect($commercial.attr('src')).toBe('/media/quince.mp4');
        expect($commercial[0].paused).toBe(false);
        // Muted like the video.
        expect($commercial[0].muted).toBe(true);
        expect(video($player).paused).toBe(true);
    });

    it('goes on with the video when the commercial ends', async () => {
        const $player = await commercialsPlayer({ linkedCommercials: LINKED });
        $player.igVideoPlayer('play');
        video($player).advanceTo(150);
        const commercial = part($player, '_com_video')[0];

        commercial.advanceTo(DURATION);

        expect(video($player).paused).toBe(false);
    });

    it('shows the ad message with its close button while the commercial plays, with the default adMessage', async () => {
        const $player = await createPlayer({ muted: true, commercials: { linkedCommercials: LINKED } });
        $player.igVideoPlayer('play');
        video($player).advanceTo(150);
        const commercial = part($player, '_com_video')[0];
        await commercial.loaded();
        expect(adMessage($player)[0]).not.toBeVisible();

        commercial.advanceTo(5);

        // It slides in (for a second, the default animationDuration).
        await expect.poll(() => adMessage($player).is(':visible') && !adMessage($player).is(':animated'), { timeout: 3000 }).toBe(true);
        expect(adMessage($player)[0]).toHaveClass('ui-igplayer-ad-msg-container');
        expect(part($player, '_ad_msg_close_picn')[0]).toBeVisible();
    });
});
