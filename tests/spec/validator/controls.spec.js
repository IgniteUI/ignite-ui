// igValidator on Ignite UI controls, through their validatorOptions or a fields collection: it
// checks the value of the control (igCheckboxEditor, igRating, igTextEditor, igNumericEditor,
// igMaskEditor, igDateEditor, igCombo) as the user changes it, and puts igCombo's required indication
// next to it.
import { describe, expect, it } from 'vitest';
import { click, clickExactly, press, recordEvents, track } from '#harness';
import { createEditor } from '../editors/editors.js';
import { rating } from '../rating/rating.js';
import { clickOutside, fields, fieldsForm, html, validate, loadValidator } from './validator.js';

const $ = await loadValidator(['igTextEditor', 'igRating', 'igCombo']);

const values = (events) => events.map(({ ui }) => ui.value);

describe('igValidator on editors', () => {
    it('checks an igCheckboxEditor of its fields on each click, Space and blur', async () => {
        const $form = validate(fieldsForm(), { required: true, onsubmit: true, successMessage: 'Thanks!', fields: fields() });
        const events = recordEvents($form, ['igvalidatorvalidating']);
        const $checkbox = $('#igCheckboxEditor');

        await click($checkbox);
        expect(values(events)).toEqual([true]);
        await press(' ');
        expect(values(events).at(-1)).toBe(false);
        await clickOutside();

        expect(values(events).at(-1)).toBe(false);
    });

    // Bug 209772: on change in edit mode the validator checked the old value.
    it('checks the text typed into an igTextEditor', async () => {
        const editor = createEditor('igTextEditor', { validatorOptions: { onchange: true, required: true } }, { tag: 'div' });
        const events = recordEvents(editor.element, ['igvalidatorvalidated']);

        await editor.focus();
        await editor.type('3');

        expect(events.map(({ ui }) => [ui.value, ui.valid])).toEqual([['3', true]]);
    });

    describe('igNumericEditor with spin buttons', () => {
        const spinEditor = () => createEditor('igNumericEditor', {
            dataMode: 'int', buttonType: 'spin', spinDelta: 1,
            validatorOptions: { number: true, required: true, onchange: true, valueRange: [0, 5] },
        }, { tag: 'div' });

        it('checks the number typed, and requires one once it is deleted', async () => {
            const editor = spinEditor();
            const validating = recordEvents(editor.element, ['igvalidatorvalidating']);
            const validated = recordEvents(editor.element, ['igvalidatorvalidated']);

            await editor.focus();
            await editor.type('3');
            expect(values(validating)).toEqual([3]);
            await press('{Backspace}');

            expect(validated.at(-1).ui).toMatchObject({ valid: false, rule: 'required' });
            expect(validated.at(-1).ui.value).toBeFalsy();
            await editor.blur();
        });

        it('checks the number after a click on spin up', async () => {
            const editor = spinEditor();
            const events = recordEvents(editor.element, ['igvalidatorvalidating']);

            await editor.spinUp();

            expect(values(events)).toEqual([1]);
            expect(editor.call('validator').isValid()).toBe(true);
        });
    });

    it('checks the raw text of an igMaskEditor as it is typed', async () => {
        const editor = createEditor('igMaskEditor', {
            inputMask: '&ccccc', dataMode: 'rawText', validatorOptions: { required: true, onchange: true },
        }, { tag: 'div' });
        const events = recordEvents(editor.element, ['igvalidatorvalidating']);

        await editor.focus();
        await editor.type('5');

        // It is checked, empty, as it gets the focus too.
        expect(values(events)).toEqual(['', '5']);
    });

    it('reports an empty igDateEditor as invalid by the editor\'s own check when it gets the focus', async () => {
        const editor = createEditor('igDateEditor', {
            validatorOptions: { date: true, required: true, onchange: true, valueRange: [new Date(2015, 10, 25), new Date(2015, 10, 27)] },
        }, { tag: 'div' });
        const events = recordEvents(editor.element, ['igvalidatorvalidated']);

        await editor.focus();

        expect(events).toHaveLength(1);
        expect(events[0].ui).toMatchObject({ valid: false, rule: 'control' });
    });

    it('checks the date typed into an igDateEditor against its valueRange', async () => {
        const editor = createEditor('igDateEditor', {
            validatorOptions: { date: true, required: true, onchange: true, valueRange: [new Date(2015, 10, 25), new Date(2015, 10, 27)] },
        }, { tag: 'div' });
        const events = recordEvents(editor.element, ['igvalidatorvalidated']);

        await editor.focus();
        await editor.type('11112015');

        const { ui } = events.at(-1);
        expect(ui.value.toDateString()).toBe(new Date(2015, 10, 11).toDateString());
        expect(ui).toMatchObject({ valid: false, rule: 'valueRange' });
    });
});

describe('igValidator on igRating', () => {
    it('checks the value of the vote clicked', async () => {
        const $rating = html('<div></div>');
        track($rating, 'igRating');
        $rating.igRating({
            precision: 'whole', valueAsPercent: false,
            validatorOptions: {
                successMessage: 'Thanks!', required: true, onchange: true, valueRange: [3],
                errorMessage: 'At least 3 stars required (custom message)', notificationOptions: { mode: 'popover', direction: 'bottom' },
            },
        });
        const events = recordEvents($rating, ['igvalidatorvalidating']);
        const parts = rating($rating);

        await clickExactly(parts.root(), { position: parts.votePoint(4) });

        expect(values(events)).toEqual([4]);
    });
});

describe('igValidator on igCombo', () => {
    const COUNTRIES = [{ ID: 'BG', Name: 'Bulgaria' }, { ID: 'US', Name: 'United States' }, { ID: 'DE', Name: 'Germany' }];

    function combo(options) {
        const $combo = html('<div></div>');
        track($combo, 'igCombo');
        return $combo.igCombo(options);
    }

    it('requires an item to be selected', async () => {
        const $combo = combo({
            width: 200, inputName: 'country', dataSource: COUNTRIES, textKey: 'Name', valueKey: 'ID',
            validatorOptions: { required: true, notificationOptions: { mode: 'popover' } },
        });
        expect($combo.igValidator('isValid')).toBe(false);

        await click($combo.find('.ui-igcombo-button'));
        await expect.poll(() => $combo.igCombo('dropDown').is(':visible') && !$combo.igCombo('dropDown').is(':animated')).toBe(true);
        await click($combo.igCombo('dropDown').find('li').eq(0));

        expect($combo.igCombo('value')).toBe('BG');
        expect($combo.igCombo('validator').isValid()).toBe(true);
    });

    // Bug 228364 (#589): the asterisk was below igCombo instead of next to it.
    it('puts the required indication next to it', () => {
        const $combo = combo({
            width: 200, dataSource: ['a', 'b', 'c'],
            validatorOptions: { required: true, requiredIndication: true, notificationOptions: { mode: 'popover' } },
        });

        const indication = $('.ui-igvalidator-required-indication').position();
        // vertical-align: top lets the line height move it a pixel.
        expect(Math.abs($combo.position().top - indication.top)).toBeLessThanOrEqual(1);
        expect(indication.left).toBeGreaterThanOrEqual(200);
        expect(indication.left).toBeLessThan(300);
    });
});
