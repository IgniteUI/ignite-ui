// igCombo validatorOptions: none by default, a validator once they are set at runtime, and its rules and
// messages changed by setting them again.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { createCombo } from './combo.js';
import { people } from './data.js';
import { validatorMessage } from './api.js';

await loadIgnite({ modules: ['igCombo'] });

function peopleCombo() {
    return createCombo({ dataSource: people(), textKey: 'Name', valueKey: 'ID' });
}

const REQUIRED = { required: true, errorMessage: 'You must populate this field !', successMessage: 'Well done!' };

describe('igCombo validatorOptions', () => {
    it('has no validator by default', async () => {
        const $combo = await peopleCombo();

        expect($combo.igCombo('option', 'validatorOptions')).toBeNull();
        expect($combo.igCombo('validator')).toBeNull();
        expect($combo.igCombo('validate')).toBeNull();
    });

    it('validates with the options set at runtime and shows their messages', async () => {
        const $combo = await peopleCombo();

        $combo.igCombo('option', 'validatorOptions', REQUIRED);

        // validate() before validator(): the validator getter would create a missing validator itself.
        expect($combo.igCombo('validate')).toBe(false);
        expect(validatorMessage($combo)).toEqual({ state: 'error', text: 'You must populate this field !' });
        expect($combo.igCombo('option', 'validatorOptions')).toEqual(REQUIRED);
        expect($combo.igCombo('validator')).not.toBeNull();

        $combo.igCombo('value', 1);
        expect($combo.igCombo('validate')).toBe(true);
        expect(validatorMessage($combo)).toEqual({ state: 'success', text: 'Well done!' });
    });

    it('validates with new options when they are set again, in the same validator', async () => {
        const $combo = await peopleCombo();
        $combo.igCombo('option', 'validatorOptions', REQUIRED);
        const validator = $combo.igCombo('validator');

        const optional = { required: false, errorMessage: 'Try again', successMessage: 'Checked' };
        $combo.igCombo('option', 'validatorOptions', optional);

        expect($combo.igCombo('option', 'validatorOptions')).toEqual(optional);
        expect($combo.igCombo('validator')).toBe(validator);
        // Not required any more: an empty combo is valid.
        expect($combo.igCombo('validate')).toBe(true);

        $combo.igCombo('value', 2);
        expect($combo.igCombo('validate')).toBe(true);
        expect(validatorMessage($combo)).toEqual({ state: 'success', text: 'Checked' });
    });
});
