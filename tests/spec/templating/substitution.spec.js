// $.ig.tmpl substitution: ${Property} (encoded) and {{html Property}} (as it is), for one record,
// an array of records or a function that returns them, with comments, the index $i, nested
// properties and property names with unusual characters.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { items, itemsByIndex, points, success } from './data.js';

const $ = await loadIgnite({ modules: ['infragistics.templating.advanced'], theme: false });

describe('$.ig.tmpl substitution', () => {
    it('is a function of $.ig, with its regular expressions and directives', () => {
        expect($.ig.tmpl).toBeTypeOf('function');
        expect($.ig.regExp).toBeTypeOf('object');
        expect($.ig._directives).toBeTypeOf('object');
    });

    it('gives back a template with nothing to substitute as it is', () => {
        const template = '<a href="#">Nothing should be replaced</a><a href="#">yeah?</a>';

        expect($.ig.tmpl(template, success())).toBe(template);
    });

    it('removes comments, which start after a space and are between two #', () => {
        expect($.ig.tmpl('<div #Some comment#>Test # Comment goes in here # </div>', success())).toBe('<div>Test </div>');
    });

    // Bug 150299: two links to "#" were taken for a comment.
    it('does not take the # of links for a comment', () => {
        expect($.ig.tmpl('<a href="#">${Template}</a><a href="#"></a>', success())).toBe('<a href="#">Success</a><a href="#"></a>');
    });

    it('substitutes the properties of a record', () => {
        expect($.ig.tmpl('invalid ${Template}', success())).toBe('invalid Success');
        expect($.ig.tmpl('<img src="${Template}" />', success())).toBe('<img src="Success" />');
    });

    it('substitutes nothing for a property the record does not have', () => {
        expect($.ig.tmpl('<div id="${ID}">${Template} valid</div>', success())).toBe('<div id="">Success valid</div>');
    });

    // Bug 140356: null values were rendered as "null".
    it('substitutes nothing for a null value', () => {
        expect($.ig.tmpl('<i>${a}</i><b>{{html a}}</b>', { a: null })).toBe('<i></i><b></b>');
        expect($.ig.tmpl('<i>${a.b}</i><b>{{html a.b}}</b>', { a: { b: null } })).toBe('<i></i><b></b>');
    });

    // Bug 118861: a nested property of a missing object threw.
    it('substitutes nothing for a nested property of an object the record does not have', () => {
        expect($.ig.tmpl('<i>${a.b}</i>', { a: null })).toBe('<i></i>');
        expect($.ig.tmpl('<i>${a.b}</i>', {})).toBe('<i></i>');
    });

    it('renders the template once for each record of an array', () => {
        expect($.ig.tmpl('<span id="${Value}">${Text}</span>', items())).toBe(
            '<span id="1">Item 1</span><span id="2">Item 2</span><span id="3">Item 3</span>');
    });

    it('renders what a data function returns', () => {
        expect($.ig.tmpl('invalid ${Template}', success)).toBe('invalid Success');
        expect($.ig.tmpl('<div id="${ID}">${Template} valid</div>', success)).toBe('<div id="">Success valid</div>');
    });

    it('calls a data function with the arguments it is given', () => {
        expect($.ig.tmpl('<div id="${ID}">${Template} valid</div>', itemsByIndex, [3])).toBe('<div id="">Success valid</div>');
        expect($.ig.tmpl('<span id="${Value}">${Text}</span>', itemsByIndex, [1])).toBe('<span id="2">Item 2</span>');
    });

    it('substitutes the index of each record for $i', () => {
        expect($.ig.tmpl('<span id="${Value}">$i: ${Text}</span>', items())).toBe(
            '<span id="1">0: Item 1</span><span id="2">1: Item 2</span><span id="3">2: Item 3</span>');
    });

    it('substitutes the properties of nested objects', () => {
        expect($.ig.tmpl('<li>X: ${point.x}, Y: ${point.y}</li>', points())).toBe(
            Array.from({ length: 9 }, (_, i) => `<li>X: ${i + 1}, Y: ${i + 1}</li>`).join(''));
    });

    it('encodes ${} and renders {{html}} as it is', () => {
        const records = [{ html: '<div>Item 1&</div>' }, { html: '<div>Item 2&</div>' }, { html: '<div>Item 3&</div>' }];

        expect($.ig.tmpl('${html}', records)).toBe(
            '&lt;div&gt;Item 1&amp;&lt;/div&gt;&lt;div&gt;Item 2&amp;&lt;/div&gt;&lt;div&gt;Item 3&amp;&lt;/div&gt;');
        expect($.ig.tmpl('{{html html}}', records)).toBe('<div>Item 1&</div><div>Item 2&</div><div>Item 3&</div>');
    });

    it('encodes ${} and renders {{html}} as it is for nested properties', () => {
        const records = [{ html: { html: '<div>Item 1&</div>' } }, { html: { html: '<div>Item 2&</div>' } }, { html: { html: '<div>Item 3&</div>' } }];

        expect($.ig.tmpl('${html.html}', records)).toBe(
            '&lt;div&gt;Item 1&amp;&lt;/div&gt;&lt;div&gt;Item 2&amp;&lt;/div&gt;&lt;div&gt;Item 3&amp;&lt;/div&gt;');
        expect($.ig.tmpl('{{html html.html}}', records)).toBe('<div>Item 1&</div><div>Item 2&</div><div>Item 3&</div>');
    });

    it('encodes quotes', () => {
        expect($.ig.tmpl('<span title="${title}"></span>', { title: '"a" \'b\'' })).toBe('<span title="&#34;a&#34; &#39;b&#39;"></span>');
    });

    // Bug 114536: values were passed to String.prototype.replace as replacement strings, where $&, $$
    // and $' have a meaning. The old page checked $0, which has none.
    it.each(['$0', '$&', '$$', "$'", '$`'])('writes a value of %s as it is (encoded with ${})', (value) => {
        const encoded = $.ig.encode(value);

        expect($.ig.tmpl('<div>${entries}</div>', [{ entries: value }, { entries: value }])).toBe(`<div>${encoded}</div><div>${encoded}</div>`);
        expect($.ig.tmpl('<div>${entries}</div>', { entries: value })).toBe(`<div>${encoded}</div>`);
        expect($.ig.tmpl('<div>{{html entries}}</div>', { entries: value })).toBe(`<div>${value}</div>`);
        expect($.ig.tmpl('<div>${a.b}</div><p>{{html a.b}}</p>', { a: { b: value } })).toBe(`<div>${encoded}</div><p>${value}</p>`);
    });

    // Bug 122463: a property name could not contain $.
    it('substitutes a property with $ in its name', () => {
        expect($.ig.tmpl('${Value$0}', { Value$0: 1 })).toBe('1');
    });

    it('substitutes properties with spaces in their names', () => {
        expect($.ig.tmpl('<div><span>${Prop 1}</span><span>{{html Prop 2}}</span></div>', { 'Prop 1': 'test', 'Prop 2': '<p>test</p>' }))
            .toBe('<div><span>test</span><span><p>test</p></span></div>');
    });

    it('substitutes properties with dashes in their names', () => {
        const record = { 'Prop-1': 'test', 'Prop-2': '<p>test</p>', 'Prop-3': { 'Prop-4': 'test', 'prop-5': '<p>test</p>' } };

        expect($.ig.tmpl('<div><span>${Prop-1}</span><span>{{html Prop-2}}</span><span>${Prop-3.Prop-4}</span><span>{{html Prop-3.prop-5}}</span></div>', record))
            .toBe('<div><span>test</span><span><p>test</p></span><span>test</span><span><p>test</p></span></div>');
    });

    it('substitutes what properties that are functions return, at any depth', () => {
        const template = '<div><span>${Prop 1}</span><span>{{html Prop 2}}</span><span>${prop.prop1}</span><span>{{html prop.prop2}}</span></div>';
        const record = (n, suffix) => ({
            'Prop 1': () => n,
            'Prop 2': () => `<p>${n}</p>`,
            prop: () => ({ prop1: () => `prop1 value${suffix}`, prop2: () => `<p>prop2 value${suffix}</p>` }),
        });

        expect($.ig.tmpl(template, record(1, ''))).toBe(
            '<div><span>1</span><span><p>1</p></span><span>prop1 value</span><span><p>prop2 value</p></span></div>');
        expect($.ig.tmpl(template, [record(1, ''), record(2, ' 2')])).toBe(
            '<div><span>1</span><span><p>1</p></span><span>prop1 value</span><span><p>prop2 value</p></span></div>' +
            '<div><span>2</span><span><p>2</p></span><span>prop1 value 2</span><span><p>prop2 value 2</p></span></div>');
    });

    it('renders an array of records that have a length property once for each record', () => {
        const people = [
            { Name: 'John Smith', Age: 45, length: 1 },
            { Name: 'Mary Johnson', Age: 32, length: 1 },
            { Name: 'Bob Ferguson', Age: 27, length: 1 },
        ];

        expect($.ig.tmpl('<div>${length}</div>', people)).toBe('<div>1</div><div>1</div><div>1</div>');
    });

    it('renders a record that has a length property as one record', () => {
        expect($.ig.tmpl('<div>${Name}: ${length}</div>', { Name: 'John Smith', length: 2 })).toBe('<div>John Smith: 2</div>');
    });

    // Bug 112490: line breaks in a template broke its rendering.
    it('removes the line breaks of the template', () => {
        expect($.ig.tmpl('<div>\r\n${Template}\n</div>\r', success())).toBe('<div>Success</div>');
    });
});
