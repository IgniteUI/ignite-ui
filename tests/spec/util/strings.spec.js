// The string helpers of infragistics.util: the .NET-style String.prototype.trimStart and trimEnd
// and String.concat it installs, $.ig.util.trim (in place of $.trim), culture-aware comparison,
// .NET-style splitting, and adding to the query string of a URL.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('String.prototype.trimStart and trimEnd', () => {
    // infragistics.util replaces the browser's trimStart and trimEnd with ones that take the
    // characters to trim, as .NET's do; without characters, they trim spaces.
    it.each([
        ['no characters', '  ABC  ', [], 'ABC  ', '  ABC'],
        ['an empty array', '  ABC  ', [[]], 'ABC  ', '  ABC'],
        ['an array with a space', '  ABC  ', [[' ']], 'ABC  ', '  ABC'],
        ['an array with another character', 'aa  ABC  aa', [['a']], '  ABC  aa', 'aa  ABC  '],
        ['a character', 'aa  ABC  aa', ['a'], '  ABC  aa', 'aa  ABC  '],
        ['several characters', 'aa  ABC  aa', ['a', ' '], 'ABC  aa', 'aa  ABC'],
    ])('trims with %s', (what, text, args, trimmedStart, trimmedEnd) => {
        expect(text.trimStart(...args)).toBe(trimmedStart);
        expect(text.trimEnd(...args)).toBe(trimmedEnd);
    });
});

describe('String.concat', () => {
    it('joins the strings it is given, one by one or in an array', () => {
        expect(String.concat('abc', '123')).toBe('abc123');
        expect(String.concat(['abc', '123'])).toBe('abc123');
    });
});

describe('$.ig.util.trim', () => {
    // #2302: jQuery 4 removed $.trim; $.ig.util.trim returns what $.trim did.
    const cases = [
        [null, ''],
        [undefined, ''],
        [0, '0'],
        [42, '42'],
        ['  ABC  ', 'ABC'],
        ['\u00A0\uFEFF\t\r\n ABC \u00A0\uFEFF\t\r\n', 'ABC'],
        ['A B', 'A B'],
    ];

    it.each(cases)('trims %j to %j', (value, trimmed) => {
        expect($.ig.util.trim(value)).toBe(trimmed);
    });

    it('trims without $.trim', () => {
        const { trim } = $;
        delete $.trim;
        try {
            for (const [value, trimmed] of cases) {
                expect($.ig.util.trim(value)).toBe(trimmed);
            }
        } finally {
            if (trim) {
                $.trim = trim;
            }
        }
    });
});

describe('$.ig.util.stringCompare2', () => {
    it.each([
        ['A', 'B', -1],
        ['B', 'A', 1],
        ['A', 'A', 0],
        [null, 'A', -1],
        ['A', null, 1],
        [null, '', -1],
        ['', null, 1],
    ])('compares %j with %j as %d', (a, b, result) => {
        const culture = $.ig.CultureInfo.prototype.currentCulture();

        expect($.ig.util.stringCompare2(a, b, culture, $.ig.CompareOptions.prototype.none)).toBe(result);
    });
});

describe('$.ig.util.stringSplit', () => {
    // [text, separators, parts with StringSplitOptions.none, parts with removeEmptyEntries]
    it.each([
        ['', [','], [''], []],
        ['abcd', [','], ['abcd'], ['abcd']],
        ['ab,cd', [','], ['ab', 'cd'], ['ab', 'cd']],
        ['ab,,cd', [','], ['ab', '', 'cd'], ['ab', 'cd']],
        [',abcd', [','], ['', 'abcd'], ['abcd']],
        ['abcd,', [','], ['abcd', ''], ['abcd']],
        [',', [','], ['', ''], []],
        [',,', [','], ['', '', ''], []],
        [',ab,,c,d', [','], ['', 'ab', '', 'c', 'd'], ['ab', 'c', 'd']],
        ['abcd', [',', ';'], ['abcd'], ['abcd']],
        ['a,bc,d', [',', ';'], ['a', 'bc', 'd'], ['a', 'bc', 'd']],
        ['a;bc;d', [',', ';'], ['a', 'bc', 'd'], ['a', 'bc', 'd']],
        ['a;bc,d', [',', ';'], ['a', 'bc', 'd'], ['a', 'bc', 'd']],
        [';', [',', ';'], ['', ''], []],
        [',;', [',', ';'], ['', '', ''], []],
        [';,', [',', ';'], ['', '', ''], []],
        [',', [',', ';'], ['', ''], []],
        [';,;,,', [',', ';'], ['', '', '', '', '', ''], []],
        ['abcd', [';3'], ['abcd'], ['abcd']],
        ['ab,cd', [';3'], ['ab,cd'], ['ab,cd']],
        ['ab,,cd', [';3'], ['ab,,cd'], ['ab,,cd']],
        [',abcd', [';3'], [',abcd'], [',abcd']],
        ['abcd,', [';3'], ['abcd,'], ['abcd,']],
        [',ab,,c,d', [';3'], [',ab,,c,d'], [',ab,,c,d']],
        [';3', [';3'], ['', ''], []],
        [';3;3', [';3'], ['', '', ''], []],
        ['3;33;;;333', [';3'], ['3', '3;;', '33'], ['3', '3;;', '33']],
        ['5|25|abc', ['|'], ['5', '25', 'abc'], ['5', '25', 'abc']],
        ['5.25', ['.'], ['5', '25'], ['5', '25']],
        ['5.252.568,35', ['.'], ['5', '252', '568,35'], ['5', '252', '568,35']],
        ['.5.252..568,35..', ['.'], ['', '5', '252', '', '568,35', '', ''], ['5', '252', '568,35']],
        ['5,45.3|35;3', ['.', ' ', '|3'], ['5,45', '3', '5;3'], ['5,45', '3', '5;3']],
        [' some white space around words', [' '], ['', 'some', 'white', 'space', 'around', 'words'], ['some', 'white', 'space', 'around', 'words']],
        ['abc\t123\txyz', ['\t'], ['abc', '123', 'xyz'], ['abc', '123', 'xyz']],
        ['This is easy. So is this.', ['.', ' ', '!', '>'], ['This', 'is', 'easy', '', 'So', 'is', 'this', ''], ['This', 'is', 'easy', 'So', 'is', 'this']],
    ])('splits %j at %j', (text, separators, parts, nonEmptyParts) => {
        const { none, removeEmptyEntries } = $.ig.StringSplitOptions.prototype;

        expect($.ig.util.stringSplit(text, separators, none)).toEqual(parts);
        expect($.ig.util.stringSplit(text, separators, removeEmptyEntries)).toEqual(nonEmptyParts);
    });
});

describe('$.ig.util.appendToQueryString and prependToQueryString', () => {
    const url = 'http://services.odata.org/V2/Northwind/Northwind.svc/Customers?$format=json&%24skip=0&%24top=25&%24inlinecount=allpages&dbdepth=0&pk=CustomerID';

    it('appends a parameter to the query string of a URL', () => {
        expect($.ig.util.appendToQueryString(url, 'additionalParam=1')).toBe(`${url}&additionalParam=1`);
    });

    it('starts the query string of a URL that has none', () => {
        expect($.ig.util.appendToQueryString('http://localhost/api/products', 'page=1')).toBe('http://localhost/api/products?page=1');
    });

    it('adds to the path of a URL, before its query string', () => {
        expect($.ig.util.prependToQueryString(url, "('ALFKI')/Orders")).toBe(
            "http://services.odata.org/V2/Northwind/Northwind.svc/Customers('ALFKI')/Orders?$format=json&%24skip=0&%24top=25&%24inlinecount=allpages&dbdepth=0&pk=CustomerID");
    });
});
