// $.ig.encode: the HTML encoding the controls apply to values they render as text.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('$.ig.encode', () => {
    it('encodes the brackets of a script element', () => {
        expect($.ig.encode('<script>alert()</script>')).toBe('&lt;script&gt;alert()&lt;/script&gt;');
    });

    it('encodes the brackets of an element', () => {
        expect($.ig.encode('<div></div>')).toBe('&lt;div&gt;&lt;/div&gt;');
    });

    it('encodes the ampersands of text that is already encoded', () => {
        expect($.ig.encode('&lt;div&gt;&lt;/div&gt;')).toBe('&amp;lt;div&amp;gt;&amp;lt;/div&amp;gt;');
    });

    it('encodes single and double quotes', () => {
        expect($.ig.encode("<span id='span1'></span>")).toBe('&lt;span id=&#39;span1&#39;&gt;&lt;/span&gt;');
        expect($.ig.encode('<span id="span1"></span>')).toBe('&lt;span id=&#34;span1&#34;&gt;&lt;/span&gt;');
    });

    it('encodes the text of a value that is not a string, and gives an empty string for none', () => {
        expect($.ig.encode(5)).toBe('5');
        expect($.ig.encode(null)).toBe('');
        expect($.ig.encode(undefined)).toBe('');
    });
});
