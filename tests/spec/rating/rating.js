// The parts of an igRating the specs look at, and where its votes are on the screen.
//
// igRating renders a container (`.ui-igrating`) into its element and, inside it, three layers of
// votes stacked over each other, each with one <span> per vote: the normal votes, the selected votes
// (`.ui-igrating-selected`, cut to the value) and the hover votes (`.ui-igrating-hover`, cut to the
// hover value and shown while the mouse is over the rating or it has the focus). The focus and the
// keys go to a 1px button inside the container. Keeping that knowledge here lets the specs read as
// behaviour.

/** The parts of the igRating on `$element`. Each accessor queries the DOM afresh. */
export function rating($element) {
    const root = () => $element.children('.ui-igrating');
    const vertical = () => $element.igRating('option', 'vertical');
    /** The box the three layers are laid out in: the votes' area. */
    const area = () => root().children('div')[0].getBoundingClientRect();

    /**
     * The stretch of the votes' area a layer shows, from 0 to 1 along the rating (left to right, or
     * top to bottom when vertical), to two decimals: `[0, 0.6]` for three of five votes from the start,
     * `[0.6, 1]` for two from the end. A layer is cut by the area, which hides what lies outside it.
     */
    const shown = ($layer) => {
        const box = $layer[0].getBoundingClientRect();
        const { left, top, width, height } = area();
        const [start, end, length] = vertical()
            ? [box.top - top, box.bottom - top, height]
            : [box.left - left, box.right - left, width];
        const fraction = (offset) => Math.round(Math.min(Math.max(offset, 0), length) / length * 100) / 100;
        return [fraction(start), fraction(end)];
    };

    const selectedLayer = () => root().find('.ui-igrating-selected');
    const hoverLayer = () => root().find('.ui-igrating-hover');

    return {
        /** The container the widget renders into its element. */
        root,
        /** The normal votes, the bottom layer, in order from the left (or the top). */
        votes: () => root().find('.ui-igrating-vote').not('.ui-igrating-voteselected, .ui-igrating-votehover'),
        /** The votes of the selected layer. */
        selectedVotes: () => root().find('.ui-igrating-voteselected'),
        /** The votes of the hover layer. */
        hoverVotes: () => root().find('.ui-igrating-votehover'),
        selectedLayer,
        hoverLayer,
        /** The stretch the selected votes cover (see `shown`). */
        selected: () => shown(selectedLayer()),
        /** The stretch the hover votes cover (see `shown`); also measured while they are hidden. */
        hovered: () => shown(hoverLayer()),
        /** Whether the hover votes show. */
        hoverShown: () => hoverLayer().css('visibility') !== 'hidden',
        /** The button that takes the focus and the keys. */
        focusTarget: () => root().find('input[type="button"]'),
        /**
         * A point of the `n`th vote (1-based, counted from the left or the top) as a position for
         * `clickExactly` and `hoverExactly` on `root()`: its centre, or `along` and `across` it as
         * fractions of its size (`{ along: 0.25 }` is a quarter into the vote from its start).
         */
        votePoint(n, { along = 0.5, across = 0.5 } = {}) {
            const vote = this.votes()[n - 1].getBoundingClientRect();
            const container = root()[0];
            const box = container.getBoundingClientRect();
            const [x, y] = vertical() ? [across, along] : [along, across];
            return {
                x: vote.left + vote.width * x - box.left - container.clientLeft,
                y: vote.top + vote.height * y - box.top - container.clientTop,
            };
        },
    };
}
