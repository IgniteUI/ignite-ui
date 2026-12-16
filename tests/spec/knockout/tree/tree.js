// igTree bound with Knockout, as the Knockout tree specs use it: loading the extension, binding the
// trees and lists of the old page to a view model the way a page does (markup with `data-bind`, then
// `ko.applyBindings`), cleaning the bindings up after the test, entering an item's fields the way a
// user does, reading what a node shows, and reading what the view model's observables hold on to.
//
// The extension (src/js/extensions/infragistics.ui.tree.knockout-extensions.js) names "knockout" in
// its AMD wrapper, so the harness loads Knockout right after jQuery, the way a page includes it.
// Without AMD it uses the global `ko`, which the specs use too.
//
// The extension has three binding handlers:
// - `igTree` creates the tree with the array of the view model's observable array (`dataSource`)
//   itself, so the tree's addNode and removeAt add to and remove from the view model's array; on the
//   tree's nodeAdded and nodeDeleted events the binding tells Knockout that the array changed
//   (`valueHasMutated`). When the array has more or fewer items than the tree has root nodes, it binds
//   the tree to the array again (`option("dataSource", …)`). It applies `igTreeNode` to each root node.
// - `igTreeNode`, on a node's <li>, applies the item's observables to the node (`applyChangesToNode`:
//   the text, or the node content template, the value, the link and the image), and applies
//   `igTreeNodeCollection` to the <ul> of its children. A node whose child array is empty has no <ul>;
//   it gets one when the array gets items.
// - `igTreeNodeCollection` renders the children again when the child array has more or fewer items
//   than the node has children, and applies `igTreeNode` to them.
//
// What a tree renders (nodes, paths, anchors, images, expanders) is read with `treeParts` of the igTree
// specs (tests/spec/tree/tree.js).
import { click, fixture, loadIgnite, press, uniqueId } from '#harness';
import { stayOnPage, treeParts } from '../../tree/tree.js';

/** The igTree Knockout extension; it brings igTree and Knockout with it. */
export const KNOCKOUT_TREE_MODULE = 'extensions/infragistics.ui.tree.knockout-extensions';

/** Loads igTree, Knockout and the extension. Returns the page's jQuery and Knockout. */
export async function loadKnockoutTree() {
    const $ = await loadIgnite({ modules: [KNOCKOUT_TREE_MODULE] });
    return { $, ko: window.ko };
}

const views = [];

/**
 * Puts `html` into a new <div> in the fixture and binds `model` to it with `ko.applyBindings`, the
 * way a page does. Returns the elements of the markup that have a `data-ref` attribute, by its value,
 * plus `root`, the <div>. Each of them gets a unique id unless it has one. `cleanViews` cleans the
 * bindings up after the test, unless `clean` is false (for a test that destroys a tree itself, after
 * which Knockout's cleanup of the tree's node threw until #2537 was fixed).
 *
 *   const { tree } = bindView(model, `<div data-ref="tree" data-bind="igTree: { dataSource: data }"></div>`);
 */
export function bindView(model, html, { clean = true } = {}) {
    const $ = window.jQuery;
    const $root = $('<div></div>').html(html).appendTo(fixture());
    const refs = { root: $root };
    $root.find('[data-ref]').each((_, element) => {
        const name = element.getAttribute('data-ref');
        if (!element.id) {
            element.id = uniqueId(name);
        }
        refs[name] = $(element);
    });
    if (clean) {
        views.push($root[0]);
    }
    window.ko.applyBindings(model, $root[0]);
    return refs;
}

/**
 * Cleans every view `bindView` bound in the test with `ko.cleanNode`, as Knockout does when it
 * removes a node: it disposes the bindings, and the igTree binding's dispose callback destroys the
 * tree. Call it in `afterEach`, so that no binding outlives its test.
 */
export function cleanViews() {
    while (views.length) {
        window.ko.cleanNode(views.pop());
    }
}

/**
 * The trees of the old page, by its names: the value of each one's `igTree` binding. All of them bind
 * `textKey: 'name'`, `imageUrlKey: 'image'` and `childDataProperty: 'children'`.
 * - tree1: `data`, with `valueKey: 'id'` and `navigateUrlKey: 'url'`, and image classes for parent and
 *   leaf nodes;
 * - tree2: `data`, without a valueKey (no `data-value`) and a navigateUrlKey (the anchors link to "#"),
 *   with image URLs for parent and leaf nodes;
 * - tree3, tree4: `nonObservable`, the plain objects, with valueKey and navigateUrlKey;
 * - tree5, tree6: `primaryData`, with `primaryKey: 'id'` (the paths of the nodes are the ids) and
 *   navigateUrlKey, without a valueKey;
 * - tree7: `data`, with valueKey, without navigateUrlKey, and the node content template "Name: ${name}".
 */
export const TREES = {
    tree1: `{ dataSource: data, parentNodeImageClass: 'class1', leafNodeImageClass: 'class2',
        bindings: { textKey: 'name', valueKey: 'id', imageUrlKey: 'image', navigateUrlKey: 'url', childDataProperty: 'children' } }`,
    tree2: `{ dataSource: data, parentNodeImageUrl: 'url1', leafNodeImageUrl: 'url2',
        bindings: { textKey: 'name', imageUrlKey: 'image', childDataProperty: 'children' } }`,
    tree3: `{ dataSource: nonObservable,
        bindings: { textKey: 'name', valueKey: 'id', imageUrlKey: 'image', navigateUrlKey: 'url', childDataProperty: 'children' } }`,
    tree4: `{ dataSource: nonObservable,
        bindings: { textKey: 'name', valueKey: 'id', imageUrlKey: 'image', navigateUrlKey: 'url', childDataProperty: 'children' } }`,
    tree5: `{ dataSource: primaryData,
        bindings: { textKey: 'name', primaryKey: 'id', imageUrlKey: 'image', navigateUrlKey: 'url', childDataProperty: 'children' } }`,
    tree6: `{ dataSource: primaryData,
        bindings: { textKey: 'name', primaryKey: 'id', imageUrlKey: 'image', navigateUrlKey: 'url', childDataProperty: 'children' } }`,
    tree7: `{ dataSource: data,
        bindings: { textKey: 'name', valueKey: 'id', imageUrlKey: 'image', childDataProperty: 'children', nodeContentTemplate: 'Name: \${name}' } }`,
};

/**
 * The reference lists of the old page, by its names: what each one's `foreach` goes through. A list
 * shows an item of the view model as an <li> with four inputs with Knockout's `value` binding, of its
 * `name`, `id`, `url` and `image`: the user changes an item through them, and they show what the view
 * model holds, apart from the trees.
 * - reference: the items of `data`; reference2: the children of its first item (`hierarchicalData`);
 * - reference3: `nonObservable`; reference4: `primaryData`; reference5: `hierarchicalData2`.
 */
export const REFERENCES = {
    reference: 'data',
    reference2: 'data()[0].children',
    reference3: 'nonObservable',
    reference4: 'primaryData',
    reference5: 'hierarchicalData2',
};

/** The fields of an item that a reference list shows, in the order of its inputs. */
export const FIELDS = ['name', 'id', 'url', 'image'];

/**
 * Binds `model` (see `itemsViewModel` in data.js) to a view with the trees and reference lists of the
 * old page that `names` lists (`['tree1', 'tree2', 'reference']`), in that order, the way the old page
 * did. Returns them by name, plus `root` (see `bindView`). Every tree stays on the page when one of its
 * links is clicked (`stayOnPage`).
 */
export function bindOldView(model, names, settings) {
    const template = uniqueId('data-template');
    const inputs = FIELDS.map((field) => `<input data-bind="value: ${field}">`).join('');
    const html = names.map((name) => {
        if (TREES[name]) {
            return `<div data-ref="${name}" data-bind="igTree: ${TREES[name]}"></div>`;
        }
        if (REFERENCES[name]) {
            return `<ul data-ref="${name}" data-bind="template: { name: '${template}', foreach: ${REFERENCES[name]} }" style="list-style: none"></ul>`;
        }
        throw new Error(`The old page has no tree or list named ${name}.`);
    }).join('') + `<script type="text/html" id="${template}"><li>${inputs}</li></script>`;
    const view = bindView(model, html, settings);
    names.filter((name) => TREES[name]).forEach((name) => stayOnPage(view[name]));
    return view;
}

/** The <li>s of a reference list, one per item. */
export function listItems($list) {
    return $list.children('li');
}

/** The input of a reference list's item (an <li>) for `field` (`'name'`, `'id'`, `'url'`, `'image'`). */
export function fieldInput($item, field) {
    return $item.children(`input[data-bind='value: ${field}']`);
}

/** The names a reference list shows, in the name inputs of its items. */
export function listNames($list) {
    return listItems($list).map((_, item) => fieldInput(window.jQuery(item), 'name').val()).get();
}

/**
 * Enters `values` (by field: `{ name: 'Item 22', id: '22' }`) into the inputs of a reference list's
 * item the way a user does: clicks into the first input, selects its text, types over it and presses
 * Tab, which moves on to the next input, and so on. Knockout's `value` binding writes an input's text
 * into the item's observable, as a string, when the input loses the focus, so each field reaches the
 * view model as the user moves on, the last one when Tab leaves the item's last input.
 */
export async function enterItem($item, values) {
    for (const field of FIELDS.filter((name) => name in values)) {
        const input = fieldInput($item, field)[0];
        if (document.activeElement !== input) {
            await click(input);
        }
        await press(`{Control>}a{/Control}${values[field]}{Tab}`);
    }
}

/** The fields of an item of the view model, unwrapped. */
export function itemFields(item) {
    return Object.fromEntries(FIELDS.map((field) => [field, window.ko.unwrap(item[field])]));
}

/**
 * What the node at `path` of the tree on `$tree` shows: its anchor's `text` (as it is, not trimmed),
 * its `value` (`data-value`, empty without a valueKey), its anchor's `link` (`href`, "#" without a
 * navigateUrlKey) and its `image` from the data (the `src` of its node image, undefined without one).
 */
export function nodeShows($tree, path) {
    const t = treeParts($tree);
    return {
        text: t.anchor(path).text(),
        value: t.node(path).attr('data-value'),
        link: t.anchor(path).attr('href'),
        image: t.nodeImage(path).attr('src'),
    };
}

/** The texts of the root nodes of the tree on `$tree`, or of the children of the node at `path`. */
export function nodeTexts($tree, path) {
    const t = treeParts($tree);
    return t.texts(t.children(path));
}

/**
 * Which of `items` each root node of the tree on `$tree` (or each child of the node at `path`) has as
 * its Knockout data, by index in `items`; -1 for a node without a binding of its own (or bound to
 * another item). A tree whose nodes are bound to their items gives 0, 1, 2, ….
 */
export function boundIndexes($tree, items, path) {
    return treeParts($tree).children(path).map((_, node) => items.indexOf(window.ko.dataFor(node))).get();
}

/** The trees of the old page bound to `data`, the items of the view model with children. */
export const DATA_TREES = ['tree1', 'tree2', 'tree7'];

/**
 * What a user enters for an item, different from what any item has: the name "Item <number>", the
 * id "<number>" (Knockout's `value` binding writes text), a link and an image of its own. The image is
 * a data URI, so nothing is requested for it, and a short one, since the user types it key by key: with a
 * whole SVG in it, the test ran out of time on a busy machine. The browser cannot draw it; the tests read
 * the `src` only.
 */
export function enteredFields(number) {
    return { name: `Item ${number}`, id: String(number), url: `https://example.com/${number}`, image: `data:image/gif,${number}` };
}

/**
 * What the trees of `data` show for an item with `fields` (see `nodeShows`), by tree: tree1 its name,
 * id, link and image; tree2 its name and image, an empty value and no link ("#"); tree7 "Name: " and
 * its name, its id and image, and no link.
 */
export function shownByDataTrees({ name, id, url, image }) {
    return {
        tree1: { text: name, value: id, link: url, image },
        tree2: { text: name, value: '', link: '#', image },
        tree7: { text: `Name: ${name}`, value: id, link: '#', image },
    };
}

/** What the trees of `data` in `view` show for the node at `path` (see `nodeShows`), by tree. */
export function dataTreesAt(view, path) {
    return Object.fromEntries(DATA_TREES.map((name) => [name, nodeShows(view[name], path)]));
}

/**
 * How many nodes each tree in `view` that `names` lists has, at the root or under the node at `path`,
 * and how many items each reference list it lists shows, by name.
 */
export function sizes(view, names, path) {
    return Object.fromEntries(names.map((name) => [
        name,
        TREES[name] ? treeParts(view[name]).children(path).length : listItems(view[name]).length,
    ]));
}

/** How many subscriptions each observable has (`getSubscriptionsCount`), by the name given to it. */
export function subscriptionCounts(observables) {
    return Object.fromEntries(Object.entries(observables).map(([name, observable]) => [name, observable.getSubscriptionsCount()]));
}

/**
 * The jQuery handlers on `element`, as `type.namespace` (or the type alone without a namespace).
 * jQuery 3.4 and later keep a focus and a blur handler of their own (namespace false) on an element
 * that once had such handlers; they are left out.
 */
export function handlersOn(element) {
    const events = window.jQuery._data(element, 'events') || {};
    return Object.values(events).flat()
        .filter((handler) => handler.namespace !== false)
        .map((handler) => (handler.namespace ? `${handler.type}.${handler.namespace}` : handler.type));
}
