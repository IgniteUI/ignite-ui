// igBaseEditor: the igValidator an editor creates for its validatorOptions speaks the editor's
// language and uses its locale (#1901), unless validatorOptions set their own.
import { describe, expect, it } from 'vitest';
import { createEditor, loadEditors } from '../editors.js';

const $ = await loadEditors({
    modules: ['modules/i18n/infragistics.ui.validator-fr', 'modules/i18n/infragistics.ui.validator-es'],
});

/** Validates the empty, required editor and returns the message its validator shows. */
function requiredMessage(editor) {
    expect(editor.call('validate')).toBe(false);
    const notifier = editor.element.igValidator('notifier');
    expect(notifier.isVisible()).toBe(true);
    return notifier.container().text();
}

describe('igBaseEditor validator', () => {
    it('gives its validator the page language and no locale when it sets neither', () => {
        const editor = createEditor('igTextEditor', { validatorOptions: { required: true } });

        expect(editor.element.igValidator('option', 'language')).toBe($.ig.util.language);
        expect(editor.element.igValidator('option', 'locale')).toBeNull();
        expect(requiredMessage(editor)).toBe('This field is required');
    });

    it('gives its validator its language and locale', () => {
        const locale = { requiredMessage: 'Please fill this in' };
        const editor = createEditor('igTextEditor', { language: 'fr', locale, validatorOptions: { required: true } });

        expect(editor.element.igValidator('option', 'language')).toBe('fr');
        expect(editor.element.igValidator('option', 'locale')).toEqual(locale);
        expect(requiredMessage(editor)).toBe('Please fill this in');
    });

    it('shows the validator messages in its language', () => {
        const editor = createEditor('igTextEditor', { language: 'fr', validatorOptions: { required: true } });

        expect(requiredMessage(editor)).toBe('Ce champ est obligatoire');
    });

    it('leaves the language and locale that validatorOptions set to the validator', () => {
        const editor = createEditor('igTextEditor', {
            language: 'fr',
            locale: { requiredMessage: 'From the editor' },
            validatorOptions: { language: 'es', locale: { minLengthMessage: 'From the validator' }, required: true },
        });

        expect(editor.element.igValidator('option', 'language')).toBe('es');
        expect(editor.element.igValidator('option', 'locale')).toEqual({ minLengthMessage: 'From the validator' });
        expect(requiredMessage(editor)).toBe('Este campo es obligatorio');
    });
});
