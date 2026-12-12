// The parts of an igTree the specs look at, how to create one, and how to drag its nodes.
//
// igTree renders into its element: a <div> gets a <ul class="ui-igtree-collection ui-igtree-root"
// data-depth="0">, a <ul> gets those classes itself. Every node is an
// <li data-role="node" data-path="0_1" data-value="…"> (the path is the index on each level, joined by
// the pathSeparator option, "_" by default) with, in this order:
//   - an expander, <span data-role="expander" data-exp="true|false">, when it has children (or can load
//     them on demand),
//   - a checkbox, <span data-role="checkbox" data-chk="on|off|partial"> with an icon <span> in it, unless
//     checkboxMode is "off",
//   - its images: <img data-role="node-image"> from the data, and <img> or <span> with
//     data-role="parent-node-image" or "leaf-node-image" from the image options,
//   - the anchor <a> with the text (or what the node content template renders),
//   - the <ul data-depth="n"> of its children, `data-populated="false"` while they wait to be loaded on
//     demand.
// The anchor shows the state: ui-state-active when the node is selected, ui-state-focus when it has the
// focus, ui-state-hover under the mouse. While a node is dragged, a tooltip (`.ui-igtree-dropindicator`)
// follows the mouse, and a line (`div[data-role=insert-line]`) marks where a node dropped between two
// nodes would go. Keeping that knowledge here lets the specs read as behaviour.
import { userEvent } from 'vitest/browser';
import { delay, fixture, track, uniqueId } from '#harness';

/**
 * Creates an igTree with `options` on a new element in the fixture, with `markup` in it, and returns
 * the element. The tree is destroyed after the test.
 *
 *   createTree({ checkboxMode: 'triState' }, { markup: smallTreeMarkup() });           // on a <div>
 *   createTree({}, { tag: 'ul', markup: listItems(smallTreeMarkup()) });                // on a <ul>
 */
export function createTree(options = {}, { markup = '', tag = 'div', parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $element = $(`<${tag}></${tag}>`).attr('id', uniqueId('tree')).html(markup).appendTo(parent);
    track($element, 'igTree');
    return $element.igTree(options);
}

/**
 * Creates an igTree like `createTree` and resolves with its element once it has rendered its data:
 * after the response for remote data.
 */
export async function createRenderedTree(options = {}, settings = {}) {
    let rendered;
    const done = new Promise((resolve) => {
        rendered = resolve;
    });
    // Bound through the options, which see the first `rendered` of the new widget.
    const $tree = createTree({
        ...options,
        rendered(event, ui) {
            options.rendered?.call(this, event, ui);
            rendered();
        },
    }, settings);
    await done;
    return $tree;
}

/** The parts of the igTree on `$tree`. Each accessor queries the DOM afresh. */
export function treeParts($tree) {
    const $ = window.jQuery;
    const separator = () => $tree.igTree('option', 'pathSeparator');
    /** A node given by its path (`"0_1"`) or as an element. */
    const node = (path) => (typeof path === 'string' || typeof path === 'number'
        ? $tree.find(`li[data-role=node][data-path='${path}']`)
        : $(path));
    const childNodes = ($parent) => ($parent.is('li') ? $parent.children('ul') : rootList()).children('li[data-role=node]');
    const rootList = () => ($tree.is('ul') ? $tree : $tree.children('ul'));
    const anchor = (path) => node(path).children('a');

    return {
        /** The <ul> of the root nodes. */
        rootList,
        /** Every node element, in document order. */
        nodes: () => $tree.find('li[data-role=node]'),
        node,
        /**
         * The node reached by following anchor texts from the root: `byText('Root Node', 'Child Node 1')`.
         * The first node with the text is taken on each level.
         */
        byText(...texts) {
            let $node = $tree;
            for (const text of texts) {
                $node = childNodes($node).filter((_, li) => $(li).children('a').text().trim() === text).first();
            }
            return $node;
        },
        /** The child node elements of a node (of the root when `path` is omitted). */
        children: (path) => childNodes(path === undefined ? $tree : node(path)),
        /** The <ul> of a node's children. */
        childList: (path) => node(path).children('ul'),
        anchor,
        /** The anchor's text, trimmed. */
        text: (path) => anchor(path).text().trim(),
        /** The texts of the given nodes (all nodes when omitted), trimmed. */
        texts: ($nodes = $tree.find('li[data-role=node]')) => $nodes.map((_, li) => $(li).children('a').text().trim()).get(),
        /** The paths of the given nodes (all nodes when omitted). */
        paths: ($nodes = $tree.find('li[data-role=node]')) => $nodes.map((_, li) => $(li).attr('data-path')).get(),
        /** The paths of the nodes the user can see. */
        visiblePaths: () => $tree.find('li[data-role=node]:visible').map((_, li) => $(li).attr('data-path')).get(),
        expander: (path) => node(path).children('span[data-role=expander]'),
        /**
         * Whether the node shows as expanded: its expander's icon points down (`ui-icon-triangle-1-s`)
         * rather than right (`ui-icon-triangle-1-e`). Null for a node without an expander.
         */
        expanded(path) {
            const $expander = node(path).children('span[data-role=expander]');
            return $expander.length ? $expander.hasClass('ui-icon-triangle-1-s') && !$expander.hasClass('ui-icon-triangle-1-e') : null;
        },
        /** Whether the node's children show (they are hidden while it is collapsed). */
        childrenShown: (path) => node(path).children('ul').is(':visible'),
        checkbox: (path) => node(path).children('span[data-role=checkbox]'),
        /** The icon in the node's checkbox, the part the user clicks. */
        checkboxIcon: (path) => node(path).children('span[data-role=checkbox]').children('span'),
        /** The node's checkbox state as it renders it, `data-chk`: "on", "off" or "partial". */
        checkState: (path) => node(path).children('span[data-role=checkbox]').attr('data-chk'),
        /** The paths of the nodes whose checkboxes render the state ("on", "off" or "partial"). */
        pathsChecked: (state) => $tree.find(`span[data-role=checkbox][data-chk=${state}]`).parent().map((_, li) => $(li).attr('data-path')).get(),
        /** The image the data gives the node. */
        nodeImage: (path) => node(path).children('img[data-role=node-image]'),
        /** The image the options give a parent node: an <img> for an URL, a <span> for a class. */
        parentImage: (path) => node(path).children('[data-role=parent-node-image]'),
        /** The image the options give a leaf node: an <img> for an URL, a <span> for a class. */
        leafImage: (path) => node(path).children('[data-role=leaf-node-image]'),
        /** The paths of the selected nodes (their anchors show as active). */
        selectedPaths: () => $tree.find('a.ui-state-active').closest('li[data-role=node]').map((_, li) => $(li).attr('data-path')).get(),
        /** The path of the node whose anchor shows the focus, or undefined. */
        focusedPath: () => $tree.find('a.ui-state-focus').closest('li[data-role=node]').attr('data-path'),
        /** The texts of the anchors that show as hovered. */
        hoveredTexts: () => $tree.find('.ui-state-hover').map((_, el) => $(el).text().trim()).get(),
        /** The path of a node's parent, from its own path: `"0_1"` → `"0"`, `"0"` → undefined. */
        parentPath(path) {
            const parts = String(path).split(separator());
            return parts.length > 1 ? parts.slice(0, -1).join(separator()) : undefined;
        },
        /** The line that marks where a node dropped between two nodes would go. */
        insertLine: () => $('div[data-role=insert-line]'),
    };
}

/** The tooltip that follows a dragged node, wherever it is (the tree appends it to itself). */
export function dropIndicator() {
    return window.jQuery('.ui-igtree-dropindicator');
}

/** Whether the drop indicator says the drop is valid (`"valid"`), invalid (`"invalid"`) or is not shown (`null`). */
export function dropValidity() {
    const $indicator = dropIndicator();
    if (!$indicator.length) {
        return null;
    }
    return $indicator.hasClass('ui-state-error') ? 'invalid' : 'valid';
}

/** A point inside an element, in the coordinates `userEvent.pointer` takes, `x` and `y` as fractions of its size. */
export function pointIn(element, { x = 0.5, y = 0.5 } = {}) {
    const box = (element.jquery ? element[0] : element).getBoundingClientRect();
    return { x: Math.round(box.left + box.width * x), y: Math.round(box.top + box.height * y) };
}

/**
 * Where to drop a dragged node, relative to the node element `$node`:
 *   - `'into'`: on its anchor, which makes the dragged node its last child;
 *   - `'before'` or `'after'`: on the node next to its anchor, in the upper or the lower half of its own
 *     row, which puts the dragged node before or after it. Only for collapsed nodes, whose element is
 *     one row high.
 */
export function dropPoint($node, where) {
    if (where === 'into') {
        return pointIn($node.children('a'));
    }
    const row = $node.children('a')[0].getBoundingClientRect();
    const box = $node[0].getBoundingClientRect();
    // Right of the anchor, over the node element itself, which spans the width of the tree.
    const x = Math.round(Math.min(row.right + 40, box.right - 5));
    const y = Math.round(where === 'before' ? box.top + box.height * 0.25 : box.top + box.height * 0.75);
    return { x, y };
}

/**
 * Drags the node element `$source` of an igTree with the mouse and releases it at `to` (a point, see
 * `dropPoint`, or a function returning one, called once the drag has started), or where the pointer is
 * when `to` is omitted. `whileOver` runs with the button held at that point, before the release; the
 * button is released even when it throws. Holding `ctrl` holds the Control key during the drag. The drag
 * has to start (the tree fires `dragStart`) for the node to move.
 * Resolves after the release; a tree reverts an invalid drop with an animation of `revertDuration` and
 * fires `dragStop` after it.
 */
export async function dragNode($source, to, { whileOver, ctrl = false } = {}) {
    const $tree = $source.closest('.ui-igtree');
    const from = pointIn($source.children('a'));
    let started = false;
    const onStart = () => {
        started = true;
    };
    $tree.one('igtreedragstart', onStart);
    await userEvent.pointer([{ coords: from }, { keys: '[MouseLeft>]', coords: from }]);
    let target = from;
    try {
        if (ctrl) {
            await userEvent.keyboard('{Control>}');
        }
        // A product timer: the tree starts dragging a node only once the button is held this long, at the
        // first move after it. Under load the timer can fire late, so move until the drag has started.
        const { dragStartDelay } = $tree.igTree('option', 'dragAndDropSettings');
        await delay(dragStartDelay + 50);
        for (let step = 0; step < 20 && !started; step += 1) {
            await userEvent.pointer({ coords: { x: from.x + 5 + (step % 2), y: from.y + 5 } });
            if (!started) {
                await delay(50);
            }
        }
        target = typeof to === 'function' ? to() : to ?? from;
        await userEvent.pointer({ coords: target });
        if (whileOver) {
            await whileOver();
        }
    } finally {
        $tree.off('igtreedragstart', onStart);
        await userEvent.pointer({ keys: '[/MouseLeft]', coords: target });
        if (ctrl) {
            await userEvent.keyboard('{/Control}');
        }
    }
}

/**
 * Collects the given igTree events with what their arguments held when they fired, through
 * `snapshot(ui)`: some arguments are objects the tree changes afterwards (the selected nodes, the
 * dragged node). Returns the list; `list.stop()` unbinds.
 */
export function recordSnapshots($tree, eventNames, snapshot) {
    const list = [];
    const handler = (event, ui) => {
        list.push({ type: event.type, ...snapshot(ui, event) });
    };
    $tree.on(eventNames.join(' '), handler);
    // Not enumerable, so that the list compares equal to a plain array.
    Object.defineProperty(list, 'stop', { value: () => $tree.off(eventNames.join(' '), handler) });
    return list;
}

/** What a node object of the tree (`{ path, element, data, binding }`) holds, for comparing. */
export function nodeObject(node) {
    return node && { path: node.path, element: node.element?.[0] ?? node.element, data: node.data, binding: node.binding };
}

/**
 * Stops the browser from following the links of the tree's anchors when a test clicks them: a node
 * with a navigate URL renders it as the anchor's href, and a real click would load that page into
 * the test's frame. The tree prevents it itself only for anchors without a link (`href="#"`).
 */
export function stayOnPage($tree) {
    $tree[0].addEventListener('click', (event) => {
        if (event.target.closest('a[href]')) {
            event.preventDefault();
        }
    }, true);
}
