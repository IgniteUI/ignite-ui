// igValidator's fields collection after it is created: the fields option, addField, updateField and
// removeField (with the indications and the form's submit handler they bring), and a field whose
// selector finds nothing.
import { describe, expect, it } from 'vitest';
import { click, recordEvents, track } from '#harness';
import { createEditor } from '../editors/editors.js';
import { TARGET, fields, fieldsForm, html, message, recordSubmits, validate, loadValidator } from './validator.js';

const $ = await loadValidator(['igTextEditor']);

/** A form with a text input, a <div> for an igNumericEditor, a number input with a message label, and a submit button. */
function numbersForm() {
    const $form = html('<form action=""><input type="text" class="test"><div id="numericEditor"></div>'
        + '<input type="number" id="msgInput" value="2"><label id="msgLabel"> message target </label>'
        + '<input type="submit" value="Submit"></form>');
    validate($form, {
        required: true,
        fields: [{ selector: '.test' }, { selector: '#msgInput', number: true, valueRange: [-315, -15], messageTarget: '#msgLabel' }],
    });
    return $form;
}

function numericEditor(value) {
    const $editor = $('#numericEditor');
    track($editor, 'igNumericEditor');
    return $editor.igNumericEditor({ value });
}

const submit = ($form) => click($form.find('input[type=submit]'));

/** The values the validator on `$form` checked for the field `selector` on the validated events. */
function checkedValues($form, selector) {
    const events = recordEvents($form, ['igvalidatorvalidated']);
    return () => events.filter(({ ui }) => ui.fieldOptions?.selector === selector).map(({ ui }) => ui.value);
}

describe('igValidator fields', () => {
    it('keeps its fields when the fields option is set after it is created', () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });

        $form.igValidator('option', 'fields', []);

        expect($form.igValidator('option', 'fields')).toHaveLength(3);
    });

    it('passes a field whose selector finds nothing, and checks the others', () => {
        const $container = html('<div><textarea id="areaInput">line\nline2</textarea><textarea id="emptyArea"></textarea></div>');
        validate($container, { required: true, fields: [{ selector: '#iDontExist' }, { selector: '#areaInput' }] });

        expect($container.igValidator('isValid')).toBe(true);
        $container.igValidator('addField', { selector: '#emptyArea' });
        expect($container.igValidator('isValid')).toBe(false);
    });

    it('adds a field with addField, and leaves a <div> that is no editor yet unchecked', async () => {
        const $form = numbersForm();
        const submits = recordSubmits($form);
        const values = checkedValues($form, '#numericEditor');

        $form.igValidator('addField', { selector: '#numericEditor', required: true });

        expect($form.igValidator('option', 'fields')).toHaveLength(3);
        expect($('#numericEditor')[0]).not.toHaveClass(TARGET);
        await submit($form);
        expect(values()).toEqual([]);
        expect(submits).toEqual([true]);
    });

    it('sets the field up again with updateField once its editor is created, and checks the editor\'s value', async () => {
        const $form = numbersForm();
        recordSubmits($form);
        $form.igValidator('addField', { selector: '#numericEditor', required: true });
        const values = checkedValues($form, '#numericEditor');
        numericEditor(6);

        $form.igValidator('updateField', '#numericEditor');

        expect($('#numericEditor')[0]).toHaveClass(TARGET);
        expect($('#numericEditor').data('igValidatorField')).toBeDefined();
        await submit($form);
        expect(values()).toEqual([6]);
    });

    it('merges the options updateField is given into the field\'s', () => {
        const $form = numbersForm();

        $form.igValidator('updateField', '#msgInput', { successMessage: 'Success' });

        expect($form.igValidator('option', 'fields')[1]).toMatchObject({ successMessage: 'Success', number: true, messageTarget: '#msgLabel' });
    });

    it('shows the optional indication after an editor field that updateField makes optional, and removeField takes it away', () => {
        const $form = numbersForm();
        $form.igValidator('addField', { selector: '#numericEditor', required: true });
        const editor = numericEditor(6);

        $form.igValidator('updateField', 2, { selector: '#numericEditor', optionalIndication: true, required: false });
        expect(editor.igNumericEditor('editorContainer').next()[0]).toHaveClass('ui-igvalidator-optional-indication');
        expect(editor.igNumericEditor('editorContainer').next().text()).toBe('(optional)');

        $form.igValidator('removeField', 2);
        expect($form.igValidator('option', 'fields')).toHaveLength(2);
        expect(editor.data('igValidatorField')).toBeUndefined();
        expect($form.find('.ui-igvalidator-optional-indication')).toHaveLength(0);
    });

    it('shows the required indication after every required field with requiredIndication, and removes it', () => {
        const $form = numbersForm();
        const indication = (selector) => $(selector).next('.ui-igvalidator-required-indication');

        $form.igValidator('option', 'requiredIndication', true);
        expect(indication('.test')).toHaveLength(1);
        expect(indication('#msgInput')).toHaveLength(1);

        $form.igValidator('option', 'requiredIndication', false);
        expect(indication('.test')).toHaveLength(0);
        expect(indication('#msgInput')).toHaveLength(0);
    });

    it('removes the required indication of an editor when requiredIndication is turned off', () => {
        const editor = createEditor('igTextEditor', {
            validatorOptions: { required: true, onblur: true, lengthRange: { min: 6 }, requiredIndication: true },
        }, { tag: 'div' });
        const $indication = editor.container().next('.ui-igvalidator-required-indication');
        expect($indication).toHaveLength(1);

        editor.container().igValidator('option', 'requiredIndication', false);

        expect($indication[0].isConnected).toBe(false);
    });

    // Bug 220806: a field added later showed no success message on submit.
    it('shows the success message of a field added later on submit', async () => {
        const $form = numbersForm();
        recordSubmits($form);
        numericEditor(6);

        $form.igValidator('addField', {
            selector: '#numericEditor', successMessage: 'Valid', required: true, number: true, onsubmit: true, onblur: false,
        });
        await submit($form);

        expect(message($form, 2)).toEqual({ state: 'success', text: 'Valid' });
    });
});

describe('igValidator fields and the submit of the form', () => {
    /** A form whose validator checks nothing on submit, with a number input that has to be 5 or 6. */
    function submitHandlerForm() {
        const $form = html('<form action=""><input type="number" id="nonSubmitEditor" value="2">'
            + '<div><div><input type="text" id="submitEditor" value=""></div><input type="submit" value="Submit"></div></form>');
        validate($form, { onsubmit: false, fields: [{ selector: '#nonSubmitEditor', valueRange: [5, 6] }] });
        return { $form, submits: recordSubmits($form) };
    }
    const field = (id) => $(`#${id}`).data('igValidatorField');

    it('checks a field on submit once updateField sets its onsubmit, and no more once it clears it', async () => {
        const { $form, submits } = submitHandlerForm();
        const values = checkedValues($form, '#nonSubmitEditor');

        $form.igValidator('updateField', 0, { selector: '#nonSubmitEditor', valueRange: [5, 6], onsubmit: true });
        await submit($form);
        expect(field('nonSubmitEditor').isValid).toBe(false);

        $form.igValidator('updateField', 0, { selector: '#nonSubmitEditor', valueRange: [5, 6], onsubmit: false });
        await submit($form);
        expect(values()).toEqual(['2']);
        expect(submits).toEqual([true, false]);
    });

    it('checks a field added with onsubmit on submit, and stops when removeField takes it away', async () => {
        const { $form, submits } = submitHandlerForm();

        $form.igValidator('addField', { selector: '#submitEditor', required: true, onsubmit: true });
        await submit($form);
        expect(field('submitEditor').isValid).toBe(false);

        $form.igValidator('removeField', '#submitEditor');
        await submit($form);
        expect(submits).toEqual([true, false]);
    });

    it('checks the fields that take the onsubmit option on submit as it is turned off and on', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, fields: fields() });
        const submits = recordSubmits($form);
        $form.igValidator('updateField', 0, { onsubmit: false });

        $form.igValidator('option', 'onsubmit', false);
        await submit($form);
        $form.igValidator('option', 'onsubmit', true);
        await submit($form);

        expect(submits).toEqual([false, true]);
        // The first field, required and empty, has onsubmit off of its own.
        expect($form.igValidator('getErrorMessages', 0)).toEqual([]);
        expect($form.igValidator('getErrorMessages', 2)).toEqual(['This field is required']);
    });
});
