// $.ig.tmpl keeps what it worked out from each template ($.ig._internalTmplCache) and reuses it
// for the next data; $.ig.clearTmplCache empties it. A property a block needs and the data does
// not have is an error.
import { afterEach, describe, expect, it, vi } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.templating.advanced'], theme: false });

const records = (count) => Array.from({ length: count }, (_, i) => ({
    Text: `Text ${i}`, Value: i, ImageUrl: `http://someurl.com/image${i}.jpg`, NavigateUrl: `http://someurl.com/?item=${i}`,
}));
const cachedTemplates = () => Object.keys($.ig._internalTmplCache);

describe('$.ig.tmpl cache', () => {
    afterEach(() => {
        $.ig.clearTmplCache();
    });

    it('keeps each template it renders', () => {
        const template = '<div>${entries}</div>';

        $.ig.tmpl(template, [{ entries: 'a' }]);

        expect(cachedTemplates()).toContain(template);
    });

    it('renders many records the same from the cache as the first time', () => {
        const template = '<span id="${Value}" data-src="${NavigateUrl}">${Text}</span>';
        const data = records(1500);
        const expected = data.map(({ Value, NavigateUrl, Text }) => `<span id="${Value}" data-src="${NavigateUrl}">${Text}</span>`).join('');

        expect($.ig.tmpl(template, data)).toBe(expected);
        expect(cachedTemplates()).toContain(template);
        expect($.ig.tmpl(template, data)).toBe(expected);
    });

    it('does not parse a cached template again', () => {
        const template = '<b>${Text}</b>';
        $.ig.tmpl(template, { Text: 'a' });
        const tokenize = vi.spyOn($.ig, '_tokenizeTemplate');

        try {
            expect($.ig.tmpl(template, { Text: 'b' })).toBe('<b>b</b>');
            expect(tokenize).not.toHaveBeenCalled();
        } finally {
            tokenize.mockRestore();
        }
    });

    it('renders other data with a cached template', () => {
        const template = '{{if ${Value} > 1}}<b>${Text}</b>{{else}}<i>${Text}</i>{{/if}}';

        expect($.ig.tmpl(template, records(3))).toBe('<i>Text 0</i><i>Text 1</i><b>Text 2</b>');
        expect($.ig.tmpl(template, [{ Text: 'Other', Value: 5 }])).toBe('<b>Other</b>');
    });

    it('empties the cache with clearTmplCache', () => {
        $.ig.tmpl('<div>${entries}</div>', [{ entries: 'a' }]);

        $.ig.clearTmplCache();

        expect(cachedTemplates()).toEqual([]);
    });
});

describe('$.ig.tmpl errors', () => {
    const template = '{{if ${Value} === "boom"}} ${Text} {{/if}}';
    const message = () => $.ig.Templating.locale.undefinedArgument + '${Value}';

    it('throws for a property that a block needs and the record does not have', () => {
        expect(() => $.ig.tmpl(template, { Text: '' })).toThrowError(new Error(message()));
    });

    it('throws for a property that a block needs and the records of an array do not have', () => {
        expect(() => $.ig.tmpl(template, [{ Text: '' }, { Text: '' }])).toThrowError(new Error(message()));
    });

    it('says which property is missing, in the language of the page', () => {
        expect(message()).toBe('An error has occurred while trying to retrieve data source property: ${Value}');
    });
});
