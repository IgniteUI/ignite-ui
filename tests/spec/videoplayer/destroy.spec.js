// igVideoPlayer destroy: a <div> is emptied and keeps the page's own handlers, a <video> gets back
// what it had, and nothing of the player stays behind in the page (tooltips in <body>, handlers on
// document, the full screen class).
import { afterEach, describe, expect, it, vi } from 'vitest';
import { click, delay, dragAndDrop, fixture, hover, track, uniqueId } from '#harness';
import { fakeMedia } from './fake-media.js';
import {
    BASIC, IMAGE, SOURCES, adMessage, banner, bookmarkArea, createPlayer, createPlayerOnVideo, loadPlayer, progressLabel, slider, sliderHandle, video, volumeButton,
    volumeSlider,
} from './videoplayer.js';

const $ = await loadPlayer();

/** The handlers jQuery holds on document for `type`. */
const handlers = (type) => ($._data(document, 'events')?.[type] ?? []).length;
/** The mouseup and mousemove handlers jQuery holds on document. */
const mouseHandlers = () => ({ mouseup: handlers('mouseup'), mousemove: handlers('mousemove') });
/** The handlers jQuery holds on `target`, by event type: `{ click: 1 }`. */
const handlersOf = (target) => Object.fromEntries(Object.entries($._data(target, 'events') ?? {}).map(([type, list]) => [type, list.length]));

/** What a page may have in a <video>: a source, a track and a text for browsers without video. */
const OWN_CONTENT = '<source src="/media/own.mp4" type="video/mp4"><track kind="captions" src="/media/own.vtt"><p>No video here.</p>';

/** A fake <video> of the page in the fixture, with `html` in it, for a player; destroyed after the test. */
function pageVideo(html) {
    const $video = $('<video></video>').attr('id', uniqueId('video')).html(html).appendTo(fixture());
    fakeMedia($video[0]);
    track($video, 'igVideoPlayer');
    return $video;
}

const part = ($player, suffix) => $(`#${$player.attr('id')}${suffix}`);
/** The <video> of the linked commercials. */
const commercial = ($player) => part($player, '_com_video')[0];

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

    // #2406: until it was fixed, destroy removed what it had added around a <video> except other <video>
    // elements, so the video of the linked commercials stayed in the page with its handlers, which kept
    // the destroyed player.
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

    // #2406: until it was fixed, destroy also removed everything the page had in the <video> (all but
    // <video> elements, at any depth), along with the sources the player had added to it.
    it('keeps what the page had in the <video> it was created on, and takes away the sources it added', () => {
        const $video = pageVideo(OWN_CONTENT);
        const own = $video.children().toArray();
        $video.igVideoPlayer(BASIC);
        expect($video.children('source')).toHaveLength(1 + SOURCES.length);

        $video.igVideoPlayer('destroy');

        // The index of each child among those the page had: -1 for one the player added, or a copy.
        expect($video.children().toArray().map((child) => own.indexOf(child))).toEqual([0, 1, 2]);
    });

    // #2406: until it was fixed, on a <video> the video of the linked commercials stayed, playing, with
    // its handlers, and what the page had in the <video> went.
    it.each(['div', 'video'])('leaves the page as it found it when it is destroyed on a <%s> while its linked commercial plays', (tag) => {
        const $element = tag === 'video' ? pageVideo(OWN_CONTENT) : $('<div></div>').attr('id', uniqueId('player')).appendTo(fixture());
        track($element, 'igVideoPlayer');
        const onClick = () => {};
        $element.on('click', onClick);
        const elements = () => [...fixture().querySelectorAll('*')];
        const page = { elements: elements(), body: [...document.body.children], document: handlersOf(document), window: handlersOf(window) };
        $element.igVideoPlayer({ ...BASIC, ...EVERYTHING });
        const media = tag === 'video' ? $element[0] : video($element);
        $element.igVideoPlayer('play');
        media.advanceTo(150);
        const playing = commercial($element);
        expect(playing.paused).toBe(false);

        $element.igVideoPlayer('destroy');

        expect(playing.isConnected).toBe(false);
        // The index of each element among those of the page: -1 for one the player added, or a copy.
        expect(elements().map((element) => page.elements.indexOf(element))).toEqual(page.elements.map((element, i) => i));
        expect([...document.body.children].map((element) => page.body.indexOf(element))).toEqual(page.body.map((element, i) => i));
        expect(handlersOf($element[0])).toEqual({ click: 1 });
        expect($._data($element[0], 'events').click[0].handler).toBe(onClick);
        expect(handlersOf(document)).toEqual(page.document);
        expect(handlersOf(window)).toEqual(page.window);
    });

    it.each(['div', 'video'])('leaves another player, on a <%s>, playing with its handlers and its commercials', async (tag) => {
        const commercials = { linkedCommercials: EVERYTHING.commercials.linkedCommercials };
        const contextmenu = handlers('contextmenu');
        const $destroyed = createPlayerOnVideo({ ...BASIC, commercials });
        const $other = tag === 'video' ? createPlayerOnVideo({ ...BASIC, commercials }) : await createPlayer({ commercials });
        const media = tag === 'video' ? $other[0] : video($other);
        const container = tag === 'video' ? $other.parent()[0] : $other[0];
        const handlerCount = () => [container, ...container.querySelectorAll('*')]
            .reduce((count, element) => count + Object.values(handlersOf(element)).reduce((sum, n) => sum + n, 0), 0);
        $other.igVideoPlayer('play');
        const before = handlerCount();

        $destroyed.igVideoPlayer('destroy');

        expect(commercial($destroyed)).toBeUndefined();
        expect(handlerCount()).toBe(before);
        expect(handlers('contextmenu')).toBe(contextmenu + 1);
        media.advanceTo(100);
        expect(progressLabel($other).text()).toBe('1:40 / 4:20');
        media.advanceTo(150);
        expect(commercial($other).paused).toBe(false);
        expect(media.paused).toBe(true);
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

    // #2482: until it was fixed, each click on a slider that did not drag left a mouseup handler on
    // document, which destroy did not remove either; it kept the slider and, through its callbacks, the
    // destroyed player.
    it('leaves document with the mouse handlers it had, after clicks and drags on the sliders of a player and its destroy', async () => {
        const before = mouseHandlers();
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        const $slider = slider($player);
        const along = (fraction) => ({ x: Math.round($slider.width() * fraction), y: Math.round($slider.height() / 2) });

        await click($slider, { position: along(0.3) });
        await click($slider, { position: along(0.6) });
        expect(mouseHandlers(), 'after two clicks on the progress slider').toEqual(before);
        await dragAndDrop(sliderHandle($player), $slider, { targetPosition: along(0.2), steps: 3, force: true });
        expect(mouseHandlers(), 'after a drag of the progress slider').toEqual(before);
        await hover(volumeButton($player));
        await click(volumeSlider($player), { position: { x: Math.round(volumeSlider($player).width() / 2), y: 5 } });
        expect(mouseHandlers(), 'after a click on the volume slider').toEqual(before);
        $player.igVideoPlayer('destroy');

        expect(mouseHandlers(), 'after destroy').toEqual(before);
    });

    // #2482: the handler of a press goes when the button goes up, and destroy removes it before then.
    // The page destroys the player while the button is down: its mousedown handler on document runs
    // after the slider's.
    it('leaves document with the mouse handlers it had when the player is destroyed while the button is down on a slider', async () => {
        const before = mouseHandlers();
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        let whileDown;
        $(document).one('mousedown', () => {
            $player.igVideoPlayer('destroy');
            whileDown = mouseHandlers();
        });

        await click(slider($player), { position: { x: 100, y: 3 } });

        expect(whileDown, 'while the button is down').toEqual(before);
        expect(mouseHandlers(), 'after the button is up').toEqual(before);
    });

    // #2482: the progress and volume sliders of every player bind under one namespace, mouseup.igSlider,
    // and so does jQuery UI for a press; destroy removes only the handlers of the slider destroyed. The
    // sliders of the other player have been pressed, so that their destroy has a handler to remove.
    it('lets a press on the slider of one player end as usual when another player is destroyed during it', async () => {
        const $other = await createPlayer();
        $other.igVideoPlayer('play');
        await click(slider($other), { position: { x: 100, y: 3 } });
        await hover(volumeButton($other));
        await click(volumeSlider($other), { position: { x: Math.round(volumeSlider($other).width() / 2), y: 5 } });
        const $player = await createPlayer();
        $player.igVideoPlayer('play');
        const $slider = slider($player);
        const stops = [];
        $slider.on('igsliderstop', (event, ui) => stops.push(ui.value));
        $(document).one('mousedown', () => $other.igVideoPlayer('destroy'));

        await click($slider, { position: { x: 100, y: 3 } });

        expect(stops).toEqual([$slider.igSlider('value')]);
        expect($slider.igSlider('value')).toBeGreaterThan(0);
    });
});
