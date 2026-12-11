// A fresh place in the page for every test, and cleanup after it.
//
// `mount` creates an element in the fixture and initializes a widget on it. After each test the
// setup file (setup.js) destroys every widget mounted during the test, empties the fixture and
// removes anything else the test left in <body> (drop-downs, tooltips, dialogs that widgets append
// there), so no test sees another's DOM.

let container;
let counter = 0;
const mounted = [];
let baseline = new Set();

/** The element tests render into. */
export function fixture() {
    if (!container || !container.isConnected) {
        container = document.createElement('div');
        container.id = 'ig-fixture';
        document.body.appendChild(container);
    }
    return container;
}

/** A page-unique element id: `grid1`, `grid2`, … Several widgets derive child ids from it. */
export function uniqueId(prefix = 'el') {
    counter += 1;
    return `${prefix}${counter}`;
}

/**
 * Creates `<tag id="…">` in the fixture and initializes `widget` on it with `options`.
 * Returns the jQuery object. The widget is destroyed after the test.
 *
 *   const $editor = mount('igNumericEditor', { value: 5 }, { tag: 'input' });
 */
export function mount(widget, options, { tag = 'div', id = uniqueId(tag), parent = fixture() } = {}) {
    const $ = window.jQuery;
    const $element = $(`<${tag}></${tag}>`).attr('id', id).appendTo(parent);
    track($element, widget);
    $element[widget](options);
    return $element;
}

/** Registers a widget created outside `mount` so it is destroyed after the test too. */
export function track($element, widget) {
    mounted.push({ $element, widget });
    return $element;
}

/** Remembers what <body> holds before a test. Called by setup.js. */
export function snapshotBody() {
    baseline = new Set(document.body.children);
}

function instanceOf($element, widget) {
    const element = $element[0];
    return element && (window.jQuery.data(element, `ui-${widget}`) || window.jQuery.data(element, widget));
}

/** Destroys mounted widgets and removes what the test added to the page. Called by setup.js. */
export function cleanup() {
    const errors = [];
    while (mounted.length) {
        const { $element, widget } = mounted.pop();
        if (instanceOf($element, widget)) {
            try {
                $element[widget]('destroy');
            } catch (error) {
                errors.push(new Error(`Destroying ${widget} on #${$element.attr('id')} threw: ${error.message}`, { cause: error }));
            }
        }
        $element.remove();
    }
    if (container) {
        container.innerHTML = '';
    }
    for (const child of [...document.body.children]) {
        if (child !== container && !baseline.has(child)) {
            child.remove();
        }
    }
    if (errors.length) {
        throw errors[0];
    }
}
