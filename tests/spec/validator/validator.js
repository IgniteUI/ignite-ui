// igValidator as the validator specs use it: created on a field (an input, a checkbox, a select…), on
// a form or a container with a fields collection, or through an Ignite UI control's
// `validatorOptions`; and read through what it shows. A message is shown by an igNotifier on the
// field (or on the control's outer element), or in a message target the options name.
//
// The validator checks a field on blur (`onblur`, on by default), on each key, change, cut, paste,
// drop and dragend (`onchange`), and on the submit of its form (`onsubmit`); and on demand with
// `validate` (shows the message) and `isValid` (does not).
import { expect, onTestFinished } from 'vitest';
import { click, fixture, loadIgnite, press, track, uniqueId } from '#harness';
import { clickOutside } from '../editors/editors.js';

/** The class of every element the validator checks. */
export const TARGET = 'ui-igvalidator-target';

/**
 * Loads igValidator with igNotifier and igPopover, and `modules` (`['igTextEditor', 'igCombo']`).
 */
export function loadValidator(modules = []) {
    return loadIgnite({ modules: ['igValidator', ...modules] });
}

/** Adds `markup` to the fixture and returns it. */
export function html(markup) {
    return window.jQuery(markup).appendTo(fixture());
}

/** Creates igValidator with `options` on `$element`, which the harness destroys after the test. */
export function validate($element, options) {
    track($element, 'igValidator');
    $element.igValidator(options);
    return $element;
}

/** A text input in the fixture with igValidator and `options`. */
export function validatedInput(options, attributes = {}) {
    return validate(html('<input>').attr({ type: 'text', id: uniqueId('input'), ...attributes }), options);
}

/**
 * The message the validator on `$element` shows for its field, or for `field` of its fields (an
 * index, a selector or the field's options): `{ state: 'error' | 'success', text }`, or null when it
 * shows none.
 */
export function message($element, field) {
    const notifier = $element.igValidator('notifier', field);
    return notifier?.isVisible() ? { state: notifier.options.state, text: notifier.container().text() } : null;
}

/**
 * Records the submits of `$form`: for each, whether a validator stopped it (`true`). A validator that
 * stops a submit also stops it from bubbling, so a submit that reaches the document went through;
 * there it is prevented, so the page stays. The order the handlers were added in does not matter.
 */
export function recordSubmits($form) {
    const form = $form[0];
    const stopped = [];
    const onForm = () => stopped.push(true);
    const onDocument = (event) => {
        if (event.target === form) {
            stopped[stopped.length - 1] = false;
            event.preventDefault();
        }
    };
    form.addEventListener('submit', onForm, true);
    document.addEventListener('submit', onDocument);
    onTestFinished(() => {
        form.removeEventListener('submit', onForm, true);
        document.removeEventListener('submit', onDocument);
    });
    return stopped;
}

/**
 * Waits until no message is fading in or out. The messages take room in the form: when one has faded out,
 * what is after it moves up, and a click that presses on a button before that and releases after it is no
 * click to the browser. The helpers below wait for it before they click.
 */
export function messagesSettled() {
    return expect.poll(() => window.jQuery(':animated').length, { message: 'a message is still fading', timeout: 5000 }).toBe(0);
}

/** Submits `$form` with its submit button. */
export async function submitForm($form) {
    await messagesSettled();
    await click($form.find('input[type=submit]'));
}

/** Clicks into `$field` (focusing it) and then outside, which blurs it. */
export async function focusAndBlur($field) {
    await messagesSettled();
    await click($field);
    await clickOutside();
}

/** Replaces the text of `$input` with `text` by typing (Ctrl+A first), then leaves it. */
export async function enter($input, text) {
    await messagesSettled();
    await click($input);
    await press('{Control>}a{/Control}');
    await press(text === '' ? '{Backspace}' : text);
    await clickOutside();
}

/**
 * The form several specs share: two inputs, an igCheckboxEditor and a submit button. Its fields
 * collection is `fields()`.
 */
export function fieldsForm() {
    const $form = html('<form action=""><input type="text" id="grpEdit1"><input type="text" id="grpEdit2">'
        + '<div id="igCheckboxEditor"></div><input type="submit" value="Submit"></form>');
    const $checkbox = $form.find('#igCheckboxEditor');
    track($checkbox, 'igCheckboxEditor');
    $checkbox.igCheckboxEditor();
    return $form;
}

/** The fields of `fieldsForm()`, new objects each time (the validator keeps state in them). */
export function fields() {
    return [
        { selector: '#grpEdit1', onsubmit: true, onblur: false },
        { selector: '#grpEdit2', date: true, required: false, onchange: true, valueRange: [new Date()] },
        { selector: '#igCheckboxEditor', required: true, onchange: true },
    ];
}

/** The events `element` has handlers of the validator for (namespace `validator`). */
export function validatorHandlers(element) {
    const events = window.jQuery._data(element, 'events') ?? {};
    return Object.keys(events).filter((type) => events[type].some((handler) => handler.namespace === 'validator'));
}

export { clickOutside };
