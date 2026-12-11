// $.ig.encode: the HTML encoding the controls apply to values they render as text.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

const $ = await loadIgnite({ modules: ['infragistics.util.jquery'], theme: false });

describe('$.ig.encode', () => {
    it('encodes the brackets of a script element', () => {
        expect($.ig.encode('<script>alert()</script>')).toBe('&lt;script&gt;alert()&lt;/script&gt;');
    });
});
