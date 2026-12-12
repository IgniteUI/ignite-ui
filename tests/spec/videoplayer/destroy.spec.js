// igVideoPlayer destroy: a <div> is emptied and keeps the page's own handlers, a <video> gets back
// what it had, and nothing of the player stays behind in the page (tooltips in <body>, handlers on
// document, the full screen class).
import { afterEach, describe, expect, it, vi } from 'vitest';
import { click, delay, fixture } from '#harness';
import { BASIC, IMAGE, adMessage, banner, bookmarkArea, createPlayer, createPlayerOnVideo, loadPlayer, slider, video } from './videoplayer.js';

const $ = await loadPlayer();

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;

/** Spies on igVideoPlayer's `method`; returns how often it has run for a player. */
function runsOf(method) {
    const spy = vi.spyOn($.ui.igVideoPlayer.prototype, method);
    return (player) => spy.mock.contexts.filter((context) => context === player).length;
}

afterEach(() => {
    vi.restoreAllMocks();
});

const EVERYTHING = {
    title: 'Welcome', muted: true, autohide: true,
    banners: [{ imageUrl: IMAGE, link: 'javascript:void(0)', times: [5], visible: false, closeBanner: true, animate: false, autohide: false, width: '350px', height: '40px' }],
    commercials: {
        embeddedCommercials: [{ startTime: 20, endTime: 30, title: 'Ad', link: 'http://www.neowin.net' }], showBookmarks: true,
        adMessage: { animate: false, autoHide: false, hideDelay: 20000 },
        linkedCommercials: [{ sources: ['/media/quince.mp4'], startTime: 150, title: 'Linked', link: 'http://quince.infragistics.com/' }],
    },
    bookmarks: [{ title: 'mark1', description: 'A field.', time: 120 }],
    relatedVideos: [{ imageUrl: IMAGE, title: 'Related', css: 'relatedVideosBanner', sources: ['/media/related.mp4'] }],
};

describe('igVideoPlayer destroy', () => {
    it.each([
        ['a plain player', {}],
        ['a player that autoplays muted', { autoplay: true, muted: true }],
        ['a player with banners, commercials, bookmarks and related videos', EVERYTHING],
    ])('empties the <div> of %s', async (name, options) => {
        const $player = await createPlayer(options);
        $player.igVideoPlayer('togglePlay');

        $player.igVideoPlayer('destroy');

        expect($player.children()).toHaveLength(0);
        expect($player.data('igVideoPlayer')).toBeUndefined();
    });

    it('keeps the handlers of the page on its element', async () => {
        const $player = await createPlayer();
        let clicks = 0;
        $player.on('click', () => {
            clicks += 1;
        });

        $player.igVideoPlayer('destroy');
        await click($player.css({ width: 100, height: 50 }));

        expect(clicks).toBe(1);
    });

    it('gives a <video> back its size, attributes and its place in the page', () => {
        const { linkedCommercials, ...commercials } = EVERYTHING.commercials;
        const $video = createPlayerOnVideo(
            { ...BASIC, ...EVERYTHING, commercials, width: 800, height: 340, muted: true, volume: 0.4 },
            { attributes: { controls: '', preload: 'none', poster: IMAGE } },
        );
        const $parent = $video.parent();
        expect($video[0].muted).toBe(true);

        $video.igVideoPlayer('destroy');

        expect($video.prop('controls')).toBe(true);
        expect($video.prop('preload')).toBe('none');
        expect($video.attr('poster')).toBe(IMAGE);
        expect($video[0].muted).toBe(false);
        expect($video[0].volume).toBe(1);

        expect($video.parent()[0]).toBe(fixture());
        expect($parent[0].isConnected).toBe(false);
        expect($video[0]).not.toHaveClass('ui-igplayer-video');
        expect($video.width()).not.toBe(800);
        expect($video.height()).not.toBe(340);
        expect($video.siblings()).toHaveLength(0);
    });

    it('takes away the video of its linked commercials when it is on a <video>', () => {
        const $video = createPlayerOnVideo({ ...BASIC, commercials: EVERYTHING.commercials });
        const id = $video.attr('id');
        expect($(`#${id}_com_video`)).toHaveLength(1);

        $video.igVideoPlayer('destroy');

        expect($(`#${id}_com_video`)).toHaveLength(0);
    });

    it('takes away the video of its linked commercials when it is on a <div>', async () => {
        const $player = await createPlayer({ commercials: EVERYTHING.commercials });
        const id = $player.attr('id');
        expect($(`#${id}_com_video`)).toHaveLength(1);

        $player.igVideoPlayer('destroy');

        expect($(`#${id}_com_video`)).toHaveLength(0);
    });

    it('takes away the tooltips it added to <body>', async () => {
        const $player = await createPlayer({ ...EVERYTHING, autohide: false });
        $player.igVideoPlayer('togglePlay');
        const id = $player.attr('id');
        const tooltips = () => $('body').children(`[id^="${id}"]`);

        $player.igVideoPlayer('destroy');

        expect(tooltips()).toHaveLength(0);
    });

    // The player first checks its video 200 ms after it is created, and each check schedules the next.
    // The spy does not schedule, so a check that ran after destroy would run once.
    it('does not check its video any more when it is destroyed right after it is created', async () => {
        const check = vi.spyOn($.ui.igVideoPlayer.prototype, '_onVideoStateChange').mockImplementation(() => {});
        try {
            const $player = await createPlayer();
            const player = $player.data('igVideoPlayer');
            $player.igVideoPlayer('destroy');

            await delay(500);

            expect(check.mock.contexts.filter((context) => context === player)).toHaveLength(0);
        } finally {
            check.mockRestore();
        }
    });

    // #2393: the timers that hide the ad message and the banner and the seek after a click on the slider
    // ran after destroy, and setting the bookmarks again started a second resize loop that destroy could
    // not stop.
    it.each([
        ['hides its ad message', 'hideAdMessage', { commercials: { embeddedCommercials: EVERYTHING.commercials.embeddedCommercials, adMessage: { animate: false, autoHide: true, hideDelay: 100 } } }, ($player) => {
            video($player).advanceTo(20);
            expect(adMessage($player)[0]).toBeVisible();
        }],
        ['hides its banner', 'hideBanner', { banners: [{ ...EVERYTHING.banners[0], autohide: true, hidedelay: 100 }] }, ($player) => {
            video($player).advanceTo(5);
            expect(banner($player)[0]).toBeVisible();
        }],
        ['seeks to where its slider was clicked', '_slide', {}, ($player) => click(slider($player), { position: { x: 100, y: 3 } })],
        ['resizes its video for the bookmarks it got again', '_onPlayerResize', { bookmarks: [{ title: 'first', time: 20 }] }, async ($player) => {
            await expect.poll(() => bookmarkArea($player).length).toBe(1);
            $player.igVideoPlayer('option', 'bookmarks', [{ title: 'second', time: 30 }]);
        }],
    ])('no longer %s after it is destroyed', async (name, method, options, stage) => {
        const runs = runsOf(method);
        const $player = await createPlayer(options);
        const player = $player.data('igVideoPlayer');
        $player.igVideoPlayer('play');
        await stage($player);
        const before = runs(player);

        $player.igVideoPlayer('destroy');
        await delay(700);

        expect(runs(player)).toBe(before);
    });

    it('removes its handler from document', async () => {
        const before = handlers('contextmenu');
        const $player = await createPlayer();
        expect(handlers('contextmenu')).toBe(before + 1);

        $player.igVideoPlayer('destroy');

        expect(handlers('contextmenu')).toBe(before);
    });

    it('takes the full screen class off <body> when it is destroyed in full screen', async () => {
        const $player = await createPlayer({ fullscreen: true });
        expect(document.body).toHaveClass('ui-igplayer-full-screen-mode');

        $player.igVideoPlayer('destroy');

        expect(document.body).not.toHaveClass('ui-igplayer-full-screen-mode');
    });
});

describe('igSlider destroy', () => {
    it('takes away the tooltip of its bookmarks', () => {
        const $slider = $('<div></div>').attr('id', 'bookmarks-slider').appendTo(fixture());
        $slider.igSlider({ value: 0, bookmarks: [{ value: 0, title: 'PH 0' }, { value: 1, title: 'PH 1' }] });

        $slider.igSlider('destroy');

        expect($('#bookmarks-slider_tooltip')).toHaveLength(0);
    });

    it('takes away the tooltip of the progress slider of a player', async () => {
        const $player = await createPlayer({ bookmarks: EVERYTHING.bookmarks });
        $player.igVideoPlayer('togglePlay');
        const id = slider($player).attr('id');

        $player.igVideoPlayer('destroy');

        expect($(`#${id}_tooltip`)).toHaveLength(0);
    });

    // #2482: a press on a slider binds a mouseup handler on document, which a click (no drag) left there.
    it('leaves no mouseup handler on document after clicks on the slider of a player, nor after its destroy', async () => {
        const before = handlers('mouseup');
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        let stops = 0;
        slider($player).on('igsliderstop', () => {
            stops += 1;
        });

        await click(slider($player), { position: { x: 100, y: 3 } });
        await click(slider($player), { position: { x: 200, y: 3 } });

        expect(handlers('mouseup')).toBe(before);
        expect(stops).toBe(2);
        $player.igVideoPlayer('destroy');
        expect(handlers('mouseup')).toBe(before);
    });

    // #2482: the page's mousedown handler on document runs after the slider's, while the button is down.
    it('leaves no mouseup handler on document when the player is destroyed while the button is down on its slider', async () => {
        const before = handlers('mouseup');
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        let whileDown;
        $(document).one('mousedown', () => {
            $player.igVideoPlayer('destroy');
            whileDown = handlers('mouseup');
        });

        await click(slider($player), { position: { x: 100, y: 3 } });

        expect(whileDown).toBe(before);
        expect(handlers('mouseup')).toBe(before);
    });

    // #2482: every slider, and jQuery UI for a press, binds mouseup.igSlider on document; destroy removes
    // only its own sliders' handlers (the other player's progress slider has one, its volume slider none).
    it('lets a press on the slider of one player end when another player is destroyed during it', async () => {
        const $other = await createPlayer();
        $other.igVideoPlayer('play');
        await click(slider($other), { position: { x: 100, y: 3 } });
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        let stops = 0;
        slider($player).on('igsliderstop', () => {
            stops += 1;
        });
        $(document).one('mousedown', () => $other.igVideoPlayer('destroy'));

        await click(slider($player), { position: { x: 100, y: 3 } });

        expect(stops).toBe(1);
    });

    // #2482: a press whose mouseup the page stopped left its handler on document, which every later
    // mouseup ran, even after destroy. The second click is on the same point: a move in between starts
    // a drag, which removes it. jQuery UI keeps its own handlers of the press it missed.
    it('leaves no mouseup handler on document after a click whose mouseup the page stopped', async () => {
        const mouseStop = vi.spyOn($.ui.igSlider.prototype, '_mouseStop');
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        let stops = 0;
        slider($player).on('igsliderstop', () => {
            stops += 1;
        });
        $(document).one('mouseup', (event) => event.stopImmediatePropagation());
        try {
            await click(slider($player), { position: { x: 100, y: 3 } });
            await click(slider($player), { position: { x: 100, y: 3 } });

            expect(stops).toBe(1);
            $player.igVideoPlayer('destroy');
            const calls = mouseStop.mock.calls.length;
            $(document).trigger('mouseup');
            expect(mouseStop.mock.calls.length).toBe(calls);
        } finally {
            $(document).off('.igSlider');
        }
    });
});
