// igCombo: the matches of the typed text it highlights in the items, by highlightMatchesMode.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { comboParts, createCombo, typeText } from './combo.js';
import { people } from './data.js';

await loadIgnite({ modules: ['igCombo'] });

/** A combo of six people: John Smith, Mary Johnson, Bob Ferguson, Tom Tomov, Stewerd Matewson, David Bengalski. */
function peopleCombo(options = {}) {
    return createCombo({ dataSource: people(6), textKey: 'Name', valueKey: 'ID', ...options });
}

/** The highlighted matches, as "item text: match". */
function highlights($combo) {
    return comboParts($combo).highlights().get().map((match) => `${match.parentNode.textContent}: ${match.textContent}`);
}

describe('igCombo highlighting', () => {
    it('highlights the typed text in every item that contains it, whatever its case', async () => {
        const $combo = await peopleCombo();

        await typeText($combo, 'john');

        expect(highlights($combo)).toEqual(['John Smith: John', 'Mary Johnson: John']);
    });

    it('highlights every match in an item by default ("multi")', async () => {
        const $combo = await peopleCombo();

        await typeText($combo, 'tom');

        expect(highlights($combo)).toEqual(['Tom Tomov: Tom', 'Tom Tomov: Tom']);
    });

    it('removes the highlights when the text is deleted', async () => {
        const $combo = await peopleCombo();
        await typeText($combo, 'john');

        await typeText($combo, '{Backspace}', { replace: true });

        expect(comboParts($combo).text()).toBe('');
        expect(comboParts($combo).itemTexts()).toHaveLength(6);
        expect(highlights($combo)).toEqual([]);
    });

    it('matches characters that are special in regular expressions literally', async () => {
        const $combo = await peopleCombo();

        // As a regular expression, jo.* would match "John Smith" and "Mary Johnson".
        await typeText($combo, 'jo.*');

        expect(comboParts($combo).itemTexts()).toEqual([]);
        expect(highlights($combo)).toEqual([]);
    });

    it('highlights nothing with highlightMatchesMode null', async () => {
        const $combo = await peopleCombo({ highlightMatchesMode: null });

        await typeText($combo, 'john');

        expect(comboParts($combo).itemTexts()).toEqual(['John Smith', 'Mary Johnson']);
        expect(highlights($combo)).toEqual([]);
    });

    it('highlights only a match at the start of an item with "startsWith"', async () => {
        const $combo = await peopleCombo({ highlightMatchesMode: 'startsWith' });

        await typeText($combo, 'john');

        expect(highlights($combo)).toEqual(['John Smith: John']);
    });

    it('highlights only an item that matches as a whole with "full"', async () => {
        const $combo = await peopleCombo({ highlightMatchesMode: 'full' });

        await typeText($combo, 'Tom');
        expect(highlights($combo)).toEqual([]);

        await typeText($combo, ' Tomov');
        expect(highlights($combo)).toEqual(['Tom Tomov: Tom Tomov']);
    });

    it('highlights the first match in an item only with "contains"', async () => {
        const $combo = await peopleCombo({ highlightMatchesMode: 'contains' });

        await typeText($combo, 'tom');
        expect(highlights($combo)).toEqual(['Tom Tomov: Tom']);

        await typeText($combo, ' Tomov');
        expect(highlights($combo)).toEqual(['Tom Tomov: Tom Tomov']);
    });
});
