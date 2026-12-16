// The view model of the Knockout igTree specs, after the one the old page made for every test
// (tests/unit/knockout/tree/ko-tree-test.js). `itemsViewModel` returns a new one with new observables
// each time, so no test sees what another changed. It needs the page's Knockout (`window.ko`).
//
// The old items linked to an external site and showed an image of the old tree samples by a relative
// URL. Here the link is on example.com and no test follows it, and the images are data URIs
// (`nodeImage` of the tree specs), so that nothing asks a server for anything.
import { nodeImage } from '../../tree/data.js';

/** The link of the items that have one. */
export const LINK = 'https://example.com/item';

/** The image of the items that have one. */
export const IMAGE = nodeImage('bin-empty');

/** The link of the items the old tests added. */
export const ADDED_LINK = 'https://example.com/added';

/**
 * An item of the old page: `id`, `name`, `url` and `image` are observables; `children` is what it is
 * given (an observable array of items, null, or undefined when it is left out).
 */
export function Item(id, name, children, url, image) {
    const { ko } = window;
    this.id = ko.observable(id);
    this.name = ko.observable(name);
    this.url = ko.observable(url);
    this.image = ko.observable(image);
    this.children = children;
}

/**
 * "One child" … "Six child" with the ids 1 … 6; the first, third and sixth have a link and an image
 * and their children are null, as the old page made them; the others have no children (undefined).
 */
const children = () => window.ko.observableArray([
    new Item(1, 'One child', null, LINK, IMAGE),
    new Item(2, 'Two child'),
    new Item(3, 'Three child', null, LINK, IMAGE),
    new Item(4, 'Four child'),
    new Item(5, 'Five child'),
    new Item(6, 'Six child', null, LINK, IMAGE),
]);

/**
 * The view model of the old page:
 * - `data`: six items, "One description" … "Six description" with the ids 1 … 6; the first and the
 *   sixth have the same children, the observable array `hierarchicalData`, so that one array shows
 *   under two parents; the first three have a link and an image, and so does the sixth.
 * - `primaryData`: three items with the ids 1, 2, 3, "One description", "Two description" and "Six
 *   description"; the first and the third have the same children, `hierarchicalData2`, a copy of
 *   `hierarchicalData` with items of its own.
 * - `nonObservable`: an observable array of three plain objects, "a", "b", "c" with the ids 1, 2, 3.
 */
export function itemsViewModel() {
    const { ko } = window;
    const hierarchicalData = children();
    const hierarchicalData2 = children();
    return {
        hierarchicalData,
        hierarchicalData2,
        data: ko.observableArray([
            new Item(1, 'One description', hierarchicalData, LINK, IMAGE),
            new Item(2, 'Two description', null, LINK, IMAGE),
            new Item(3, 'Three description', null, LINK, IMAGE),
            new Item(4, 'Four description'),
            new Item(5, 'Five description'),
            new Item(6, 'Six description', hierarchicalData, LINK, IMAGE),
        ]),
        primaryData: ko.observableArray([
            new Item(1, 'One description', hierarchicalData2, LINK, IMAGE),
            new Item(2, 'Two description', null, LINK, IMAGE),
            new Item(3, 'Six description', hierarchicalData2, LINK, IMAGE),
        ]),
        nonObservable: ko.observableArray(['a', 'b', 'c'].map((name, index) => ({ name, id: index + 1, url: LINK, image: IMAGE }))),
    };
}

/** The names of the items of an observable array, unwrapped, as texts (a node shows a name of 1 as "1"). */
export function namesOf(items) {
    return items().map((item) => String(window.ko.unwrap(item.name)));
}
