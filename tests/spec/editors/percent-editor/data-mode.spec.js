// igPercentEditor: a data mode for whole numbers does not go with its default spinDelta, 0.01.
import { describe, expect, it } from 'vitest';
import { fixture } from '#harness';
import { loadEditors } from '../editors.js';
import { MESSAGES } from './percent-editor.js';

const $ = await loadEditors();

describe('igPercentEditor dataMode', () => {
    // Bug 210106: the editor was created with the int data mode and the fractional spinDelta, and could
    // not spin.
    it('refuses the int data mode with its default spinDelta on creation', () => {
        // Not through createEditor: the harness would destroy the half-created editor.
        const $element = $('<input>').appendTo(fixture());

        expect(() => $element.igPercentEditor({ displayFactor: 100, dataMode: 'int' })).toThrow(MESSAGES.spinDeltaFraction);
    });
});
