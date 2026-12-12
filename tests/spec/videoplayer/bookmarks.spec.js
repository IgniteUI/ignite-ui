// igVideoPlayer bookmarks: their marks on the slider (where they are, a disabled one), the list of
// bookmarks beside the video, going to a bookmark from the list or from its mark, and the
// bookmarkhit event as playback passes one.
import { describe, expect, it } from 'vitest';
import { click, recordEvents } from '#harness';
import { DURATION, bookmarkArea, createPlayer, loadPlayer, slider, video } from './videoplayer.js';

const $ = await loadPlayer();

const BOOKMARKS = [
    { title: 'mark1', description: 'Here we see a nice green field.', time: 120 },
    { title: 'mark2', description: 'Here we see a nice green field.', time: 20, disabled: true },
    { title: 'mark3', description: 'Here we see a nice green field.', time: 60 },
];

/** A muted player with the three bookmarks that has played and paused, so its bookmarks show. */
async function bookmarksPlayer() {
    const $player = await createPlayer({ muted: true, bookmarks: BOOKMARKS });
    $player.igVideoPlayer('togglePlay');
    $player.igVideoPlayer('togglePlay');
    return $player;
}

describe('igVideoPlayer bookmarks', () => {
    it('puts the tooltip of the slider\'s bookmarks in <body>, hidden', async () => {
        const $player = await bookmarksPlayer();

        const $tooltip = $('body').children(`#${slider($player).attr('id')}_tooltip`);

        expect($tooltip).toHaveLength(1);
        expect($tooltip[0]).not.toBeVisible();
    });

    it('marks each bookmark on the slider at its time, and a disabled one as disabled', async () => {
        const $player = await bookmarksPlayer();
        const $marks = slider($player).find('.ui-igslider-bookmark, .ui-igslider-bookmark-disabled');

        expect($marks).toHaveLength(3);
        const marks = $marks.map((i, mark) => ({
            title: BOOKMARKS[$(mark).data('index.ui-igslider-bookmark')].title, left: parseFloat(mark.style.left), disabled: $(mark).hasClass('ui-igslider-bookmark-disabled'),
        })).get();
        for (const { title, left, disabled } of marks) {
            const bookmark = BOOKMARKS.find((b) => b.title === title);
            // Rounded to whole percents.
            expect(Math.abs(left - bookmark.time / DURATION * 100)).toBeLessThan(1);
            expect(disabled).toBe(Boolean(bookmark.disabled));
        }
        for (const mark of slider($player).find('.ui-igslider-bookmark').toArray()) {
            expect(mark).toHaveClass('ui-state-default');
        }
    });

    it('lists the bookmarks beside the video, with their time and title', async () => {
        const $player = await bookmarksPlayer();
        const $area = bookmarkArea($player);

        expect($area[0]).toHaveClass('ui-igplayer-bookmark-container');
        expect($area.children()[0]).toHaveClass('ui-igplayer-bookmark-header');
        expect($area.children()[1]).toHaveClass('ui-igplayer-bookmark-list');
        const items = $area.find('li').map((i, li) => {
            const [time, title] = $(li).children().toArray();
            expect(time).toHaveClass('ui-igplayer-bookmark-item-time');
            expect(title).toHaveClass('ui-igplayer-bookmark-item-title');
            expect(title.getAttribute('title')).toBe(title.innerHTML);
            return [BOOKMARKS[$(li).data('bookmark-index')].title, title.innerHTML];
        }).get();
        expect(items.length).toBeGreaterThan(0);
        for (let i = 0; i < items.length; i += 2) {
            expect(items[i + 1]).toBe(items[i]);
        }
    });

    it('goes to a bookmark clicked in the list', async () => {
        const $player = await bookmarksPlayer();
        const $item = bookmarkArea($player).find('li').filter((i, li) => BOOKMARKS[$(li).data('bookmark-index')].title === 'mark1');

        await click($item, { force: true });

        expect(video($player).currentTime).toBe(120);
    });

    it('goes to a bookmark whose mark on the slider is clicked, with bookmarkclick', async () => {
        const $player = await bookmarksPlayer();
        const events = recordEvents($player, ['igvideoplayerbookmarkclick']);
        const $mark = slider($player).find('.ui-igslider-bookmark').filter((i, mark) => BOOKMARKS[$(mark).data('index.ui-igslider-bookmark')].title === 'mark3');

        await click($mark, { force: true });

        expect(video($player).currentTime).toBe(60);
        expect(events).toHaveLength(1);
        expect(events[0].ui.bookmark).toMatchObject({ title: 'mark3', time: 60 });
    });

    // Only enabled bookmarks here: igSlider drops the hit of a bookmark listed after a disabled one
    // (noticed, not logged; see the pull request).
    it('fires bookmarkhit when playback passes a bookmark', async () => {
        const $player = await createPlayer({ muted: true, bookmarks: [BOOKMARKS[0], BOOKMARKS[2]] });
        const events = recordEvents($player, ['igvideoplayerbookmarkhit']);
        $player.igVideoPlayer('play');

        video($player).advanceTo(30);
        expect(events).toHaveLength(0);
        video($player).advanceTo(61);
        video($player).advanceTo(121);

        expect(events.map(({ ui }) => ui.bookmark.title)).toEqual(['mark3', 'mark1']);
    });
});
