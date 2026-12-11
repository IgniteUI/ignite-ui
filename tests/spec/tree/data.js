// Test data of the igTree specs, after the data the old QUnit page tests/unit/tree/tree-test.js declared.
// Every export returns a fresh copy: igTree writes into the data it is bound to (the expanded and checked
// states of its nodes, added and removed nodes), so a shared array would let one test see another's.
//
// Markup is given as the HTML of a <ul>; put it into a <div> (or use the <li>s of it in a <ul>) before
// creating the tree on it (see `createTree` in tree.js).

/**
 * A small image for `src` attributes and the image options, as a data URI, so that no test asks the
 * server for an image file. `name` goes into the image, so that images with different names differ.
 */
export function nodeImage(name) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><title>${name}</title><rect width="16" height="16" fill="gray"/></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}

/**
 * Six nodes in markup:
 *
 *     Root Node                0
 *       Child Node 1           0_0
 *         Leaf Node 1          0_0_0
 *         Leaf Node 2          0_0_1
 *       Child Node 2           0_1
 *       Child Node 3           0_2
 */
export function smallTreeMarkup() {
    return '<ul><li>Root Node<ul>'
        + '<li>Child Node 1<ul><li>Leaf Node 1</li><li>Leaf Node 2</li></ul></li>'
        + '<li>Child Node 2</li><li>Child Node 3</li>'
        + '</ul></li></ul>';
}

/** The `<li>`s of a markup list (the HTML of a `<ul>`), for a tree created on a `<ul>`. */
export function listItems(markup) {
    return markup.replace(/^<ul>/, '').replace(/<\/ul>$/, '');
}

/** `<li>child 1</li>` … `<li>child n</li>`. */
const leaves = (count) => Array.from({ length: count }, (_, i) => `<li>child ${i + 1}</li>`).join('');
/** child 1 … child 4, and child 5 with child 1 … child 5: ten nodes. */
const branch = () => `${leaves(4)}<li>child 5<ul>${leaves(5)}</ul></li>`;
/** child 1 … child 4, and child 5 with a branch: fifteen nodes. */
const group = () => `${leaves(4)}<li>child 5<ul>${branch()}</ul></li>`;

/**
 * 76 nodes in markup, four levels deep. The six root nodes are `node 1` … `node 6`. `node 1` has an
 * image (`nodeImage('folder')`), and its children are `child 1` with an image (`nodeImage('folder-images')`)
 * and a link (`https://example.com/child-1`), `child 2` with a link (`https://example.com/child-2`),
 * `child 3`, and `child 4` and `child 5` with a branch each: `child 1` … `child 4` and `child 5`, which
 * has `child 1` … `child 5`. `node 2` … `node 4` each have `child 1` … `child 4` and a `child 5` with
 * such a branch. `node 5` and `node 6` are leaves. Some paths: `0_4` is child 5 of node 1, `0_4_4_4`
 * the last node under it, `5` is node 6.
 */
export function bigTreeMarkup() {
    const node1 = `<li><img src="${nodeImage('folder')}" />node 1<ul>`
        + `<li><img src="${nodeImage('folder-images')}" /><a href="https://example.com/child-1">child 1</a></li>`
        + '<li><a href="https://example.com/child-2">child 2</a></li>'
        + '<li>child 3</li>'
        + `<li>child 4<ul>${branch()}</ul></li>`
        + `<li>child 5<ul>${branch()}</ul></li>`
        + '</ul></li>';
    const others = [2, 3, 4].map((n) => `<li>node ${n}<ul>${group()}</ul></li>`).join('');
    return `<ul>${node1}${others}<li>node 5</li><li>node 6</li></ul>`;
}

const FOODS = [
    ['Food', ['Sandwiches', 'Fish', 'Hamburgers', 'Sushi', 'Steaks']],
    ['Beverages', ['Coke', 'Pepsi', 'Mountain Dew', 'Wine', 'Beer', 'Lemonade']],
    ['Tech', ['Laptops', 'Desktops', 'Tablets', 'Smartphones', 'Mainframes']],
    ['Literature', ['Dostoevsky', 'Vazov', 'Tolstoy', 'Goethe', 'Steinbeck']],
    ['Accessories', ['Mouse', 'Keyboard', 'Microphone', 'Camera', 'Mousepad']],
];

/**
 * 32 nodes with the default bindings (`Text`, `Nodes`): five categories (Food, Beverages, Tech,
 * Literature, Accessories) with five or six items each, and Ham & Cheese under Sandwiches (`0_0_0`).
 * Food starts expanded and checked and opens in a new window (`Target: "_blank"`); Sandwiches starts
 * expanded.
 */
export function foods() {
    const data = FOODS.map(([Text, items]) => ({ Text, Nodes: items.map((item) => ({ Text: item })) }));
    Object.assign(data[0], { __expanded__: true, __checked__: 'on', Target: '_blank' });
    Object.assign(data[0].Nodes[0], { __expanded__: true, Nodes: [{ Text: 'Ham & Cheese' }] });
    return data;
}

/**
 * Two continents (`Continent`) with their countries (`Contries`, as the old page spelled it, with
 * `Name`): Europe (Germany, Spain, UK) and North America (USA, Canada).
 */
export function continents() {
    return [
        { Continent: 'Europe', Contries: [{ Name: 'Germany' }, { Name: 'Spain' }, { Name: 'UK' }] },
        { Continent: 'North America', Contries: [{ Name: 'USA' }, { Name: 'Canada' }] },
    ];
}

/** Bindings for `continents()`: `Continent` on the first level, `Name` on the second. */
export function continentBindings() {
    return {
        textKey: 'Continent', valueKey: 'Continent', childDataProperty: 'Contries',
        bindings: { textKey: 'Name', valueKey: 'Name' },
    };
}

/** A data item of `levels()` at `depth`, with that level's keys: `Text1`, `Value1`, … on depth 1. */
function levelItem(depth, text, { value, image, url, target, children } = {}) {
    const key = (name) => (depth === 0 ? name : `${name}${depth}`);
    const item = { [key('Text')]: text };
    if (value !== undefined) {
        item[key('Value')] = value;
    }
    if (image !== undefined) {
        item[key('ImageUrl')] = image;
    }
    if (url !== undefined) {
        item[key('URL')] = url;
    }
    if (target !== undefined) {
        item.Target = target;
    }
    if (children) {
        item[key('Children')] = children;
    }
    return item;
}

/** Two second-level nodes, each with two third-level nodes, all with the text `text1` and `text2`. */
const twoByTwo = (text1, text2, firstValue) => [
    levelItem(1, text1, { value: firstValue, children: [levelItem(2, text2), levelItem(2, text2)] }),
    levelItem(1, text1, { children: [levelItem(2, text2), levelItem(2, text2)] }),
];

/**
 * 36 nodes whose keys change with the level, for `levelBindings()`: `Text`, `Value`, `ImageUrl`, `URL`
 * and `Children` on the root level, `Text1` … `Children1` on the second, `Text2` … `Children2` on the
 * third and `Text3`, `Value3` on the fourth. Five root nodes, each with two children with two
 * children each. Every node's text contains "Unit testing":
 *
 *     0       Unit testing        Value 0, image book, https://example.com/0, Target _blank
 *     0_0     Unit testing1       Value1 1, image book-add, https://example.com/0_0
 *     0_0_0   Unit testing2       Value2 2, image coins, URL2 ""
 *     0_0_0_0 Unit testing3       Value3 3
 *     0_0_1   Unit testing2
 *     0_1     Unit testing1       with two Unit testing2
 *     1       Unit testing        Unit testing1 with two Unit testing2, Unit testing with two Unit testing
 *     2, 3    Unit testing        two Unit testing with two Unit testing each
 *     4       Unit testing        like 2, the first child with Value1 1
 */
export function levels() {
    return [
        levelItem(0, 'Unit testing', {
            value: 0, image: nodeImage('book'), url: 'https://example.com/0', target: '_blank',
            children: [
                levelItem(1, 'Unit testing1', {
                    value: 1, image: nodeImage('book-add'), url: 'https://example.com/0_0',
                    children: [
                        levelItem(2, 'Unit testing2', {
                            value: 2, image: nodeImage('coins'), url: '',
                            children: [levelItem(3, 'Unit testing3', { value: 3 })],
                        }),
                        levelItem(2, 'Unit testing2'),
                    ],
                }),
                levelItem(1, 'Unit testing1', { children: [levelItem(2, 'Unit testing2'), levelItem(2, 'Unit testing2')] }),
            ],
        }),
        levelItem(0, 'Unit testing', {
            children: [twoByTwo('Unit testing1', 'Unit testing2')[0], twoByTwo('Unit testing', 'Unit testing')[0]],
        }),
        levelItem(0, 'Unit testing', { children: twoByTwo('Unit testing', 'Unit testing') }),
        levelItem(0, 'Unit testing', { children: twoByTwo('Unit testing', 'Unit testing') }),
        levelItem(0, 'Unit testing', { children: twoByTwo('Unit testing', 'Unit testing', 1) }),
    ];
}

/**
 * The four levels of bindings for `levels()`. With `templates`, the first three levels have a node
 * content template each: `<span>${Text}: </span>${Value}` on the first, an anchor of its own with a
 * link (`https://example.com/template`) and a target (`template-target`) on the second, and an anchor
 * without a link on the third. The fourth has none. `extra` is merged into the first level.
 */
export function levelBindings({ templates = false, ...extra } = {}) {
    const level = (depth) => {
        const key = (name) => (depth === 0 ? name : `${name}${depth}`);
        return {
            textKey: key('Text'), valueKey: key('Value'), imageUrlKey: key('ImageUrl'),
            navigateUrlKey: key('URL'), childDataProperty: key('Children'),
        };
    };
    const bindings = {
        ...level(0),
        ...extra,
        bindings: { ...level(1), bindings: { ...level(2), bindings: { textKey: 'Text3', valueKey: 'Value3' } } },
    };
    if (templates) {
        bindings.nodeContentTemplate = '<span>${Text}: </span>${Value}';
        bindings.bindings.nodeContentTemplate = '<a href="https://example.com/template" target="template-target"><font color="red">${Text1}: </font>${Value1}</a>';
        bindings.bindings.bindings.nodeContentTemplate = '<a><font color="red">${Text2}: </font><font color="blue">${Value2}</font></a>';
    }
    return bindings;
}

const FOLDERS = [
    ['Music', 'book', [
        ['Rock', 'book', [['Song 1', 'music'], ['Song 2', 'music'], ['Song 3', 'music']]],
        ['Jazz', 'book', [['Song 4', 'music'], ['Song 5', 'music']]],
    ]],
    ['My Documents', 'documents-folder', [
        ['2009', 'documents-folder', [['Month Report', 'documents'], ['Year Report', 'documents']]],
        ['2010', 'documents-folder', [['Month Report', 'documents'], ['Year Report', 'documents']]],
    ]],
    ['Pictures', 'coins', [['Birthday', 'coins', [['Picture 1', 'coins-add'], ['Picture 2', 'coins-add']]]]],
    ['Network', 'door', [['Archive', 'door-in'], ['Backup', 'door-in']]],
    ['Deleted', 'bin-empty'],
];

/**
 * An XML document of folders, as the old page's TreeSampleData.xml, smaller: `<Folders Text="Computer">`
 * with 23 `<Folder>` elements under it, three levels deep, each with `Text`, `Value` ("Folder" or
 * "File"), `ImageUrl` (`nodeImage(...)`) and `NavigateUrl` (`https://example.com/<n>`, numbered in
 * document order) attributes. Bound with `folderXmlBindings()` and `dataSourceType: "xml"`, the root
 * element is the node "Computer", and its children are Music, My Documents, Pictures, Network and
 * Deleted (a folder without children); Music has Rock (Song 1 … Song 3) and Jazz (Song 4, Song 5).
 */
export function folderXml() {
    let count = 0;
    const folder = ([text, image, children = []]) => {
        count += 1;
        const attributes = `Text="${text}" Value="${children.length ? 'Folder' : 'File'}" ImageUrl="${nodeImage(image)}" NavigateUrl="https://example.com/${count}"`;
        return `<Folder ${attributes}>${children.map(folder).join('')}</Folder>`;
    };
    const xml = `<?xml version="1.0" encoding="utf-8" ?><Folders Text="Computer">${FOLDERS.map(folder).join('')}</Folders>`;
    return new DOMParser().parseFromString(xml, 'text/xml');
}

/** The bindings of the old page for `folderXml()`: XPaths to the attributes, `Folder` for the children. */
export function folderXmlBindings() {
    return {
        textKey: 'Text', textXPath: '@Text', valueKey: 'Value', valueXPath: '@Value',
        navigateUrlKey: 'NavigateUrl', navigateUrlXPath: '@NavigateUrl', targetKey: 'Target',
        imageUrlKey: 'ImageUrl', imageUrlXPath: '@ImageUrl',
        childDataProperty: 'Folder', childDataXPath: 'Folder', searchFieldXPath: 'Folders',
    };
}
