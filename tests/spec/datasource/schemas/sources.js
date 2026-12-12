// The sources of the $.ig.DataSchema specs, one of each kind a schema reads (arrays, JSON, XML, HTML
// tables and lists), with the records a schema makes of them. After the data of the old QUnit page of
// the schema tests; every export returns fresh objects. The products table is in ../data.js.
import { expect } from 'vitest';
import { productTable } from '../data.js';

// [make, model, year]
const CARS = [
    ['Chevrolet', 'Bel Air', 1957],
    ['Dodge', 'Dart', 1964],
    ['Ford', 'Mustang', 1968],
];

/** Three cars as arrays: `[make, model, year]`, the year a number. */
export function carRows() {
    return CARS.map((car) => [...car]);
}

/** The same three cars as records `{ make, model, year }`, the year a number. */
export function cars() {
    return CARS.map(([make, model, year]) => ({ make, model, year }));
}

// [day, activity]
const WEEK = [
    ['sunday', 'swimming'],
    ['monday', 'running'],
    ['tuesday', 'biking'],
    ['wednesday', 'running'],
    ['thursday', 'swimming'],
    ['friday', 'running'],
    ['saturday', 'golf'],
];

/** The records of the weekly schedule in workout(): `{ day, activity }`, Sunday to Saturday. */
export function weeklySchedule() {
    return WEEK.map(([day, activity]) => ({ day, activity }));
}

/** Where workout() keeps its records: an index, and a key with a space in quotes. */
export const SCHEDULE_PATH = "program[0]['weekly schedule']";

/**
 * A JSON object with its records nested away from the top: a profile, and a program whose first
 * entry has the weekly schedule (SCHEDULE_PATH).
 */
export function workout() {
    return {
        profile: { current: 160, target: 150 },
        program: [{ category: 'exercise', 'weekly schedule': weeklySchedule() }],
    };
}

// [track id, title, artist id, artist, last week's chart position, this week's]
const TRACKS = [
    [59672468, 'I Kissed A Girl', 30326214, 'Katy Perry', 26, 1],
    [47973564, 'Shake It', 45575683, 'Metro Station', 27, 2],
    [52207363, 'Bleeding Love', 37956508, 'Leona Lewis', 28, 3],
];

/**
 * XML text of a chart of three tracks: `<Response>` holds a session and `<Tracks>`, and each
 * `<Track>` has its title in an attribute, its `<Artist>` as an element and its chart position in
 * an attribute of `<ItemInfo><ChartPosition>`.
 */
export function tracksXml() {
    const tracks = TRACKS.map(([id, title, artistId, artist, last, position]) =>
        `<Track id="${id}" rating="-1" title="${title}"><Artist id="${artistId}" rating="-1">${artist}</Artist>` +
        `<ItemInfo><ChartPosition last="${last}" this="${position}"/></ItemInfo></Track>`).join('');
    return `<Response><Session>542235629</Session><Tracks start="1" count="10" total="98" name="Top 100 Tracks">${tracks}</Tracks></Response>`;
}

/** `xml` parsed into an XML document, which is what an XML schema reads. */
export function xmlDocument(xml) {
    return new DOMParser().parseFromString(xml, 'text/xml');
}

/** Schema fields for tracksXml(), each from an XPath relative to a `<Track>`; the position a number. */
export function trackFields() {
    return [
        { name: 'song', xpath: '@title' },
        { name: 'artist', xpath: 'Artist' },
        { name: 'position', xpath: 'ItemInfo/ChartPosition/@this', type: 'number' },
    ];
}

/** The records trackFields() make of tracksXml(). */
export function tracks() {
    return TRACKS.map(([, song, , artist, , position]) => ({ song, artist, position }));
}

/** The products table of ../data.js as HTML text, which is not in the page. */
export function productTableHtml() {
    const table = productTable();
    table.remove();
    return table.outerHTML;
}

/** The units (col2) of the products table, in its order, as numbers. */
export const PRODUCT_UNITS = [100, 15, 2000, 45, 78, 32, 987, 434343, 2356, 33, 100];

/**
 * Asserts that `records` are the eleven rows of the products table (../data.js) typed by
 * productTableFields(): the units numbers, the dates dates, the flags booleans, the rest strings.
 * The first and the last row are both Laptop, flagged 1 and 0.
 */
export function expectTypedProducts(records) {
    const laptop = { col1: '1', col2: 100, col3: 'Laptop', col4: '$ 1000 ', col5: new Date(2010, 6, 23), col6: true };
    expect(records).toHaveLength(11);
    expect(records[0]).toEqual(laptop);
    expect(records[10]).toEqual({ ...laptop, col6: false });
    expect(records.map((record) => record.col2)).toEqual(PRODUCT_UNITS);
}

/**
 * The cells of the first row of the products table as a data source without a schema reads them:
 * text, with their spaces.
 */
export const FIRST_PRODUCT_CELLS = ['1', '100', 'Laptop', '$ 1000 ', ' 7/23/2010 ', '1'];

// Two items with what an htmlListDom schema reads from them: images, a link with its target,
// headings, descriptions and counts, outside and inside the link, and an id on the first.
// `</img>` is invalid and ignored. The list ends with an empty nested <ul>, which is not an item.
const LIST = '<ul>' +
    "<li id='item1'><img src='/myImgUrl'></img><img src='/myImgUrl2'></img><a href='myUrl' target='myTarget'>Model1</a>" +
    "<h1>Heading1</h1><p>Description1</p> <span class='ui-li-count'>100</span></li>" +
    "<li><a href='#'>Model2<span class='ui-li-count'>1</span><img src='imgUrl2'></img><h2>Heading2</h2><p>Description2</p></a> </li>" +
    '<ul>';

/**
 * The list as a `<ul>` element of a document that is not displayed, so that its images are not
 * requested.
 */
export function listElement() {
    return new DOMParser().parseFromString(LIST, 'text/html').body.firstElementChild;
}

/** An htmlListDom schema for listElement(): the field each part of an item goes to. */
export function listSchema() {
    return {
        primaryKey: { name: 'pk' },
        isDivider: { name: 'Devider' },
        imageUrl: { name: 'imgUrl' },
        navigateUrl: { name: 'navigateUrl' },
        target: { name: 'target' },
        header: { name: 'HeaderText' },
        description: { name: 'customDescription' },
        count: { name: 'countKey' },
        text: { name: 'CustomText' },
        value: { name: 'value' },
    };
}

/**
 * The records listSchema() makes of listElement(): the index as the key, the first image, the
 * link's address and target, the headings and descriptions, the count as a number, the link's text
 * without the parts read into other fields, and the item's id as the value.
 */
export function listItems() {
    return [{
        pk: 0, Devider: false, imgUrl: '/myImgUrl', navigateUrl: 'myUrl', target: 'myTarget', HeaderText: 'Heading1',
        customDescription: 'Description1', countKey: 100, CustomText: 'Model1', value: 'item1',
    }, {
        pk: 1, Devider: false, imgUrl: 'imgUrl2', navigateUrl: '#', HeaderText: 'Heading2',
        customDescription: 'Description2', countKey: 1, CustomText: 'Model2',
    }];
}
