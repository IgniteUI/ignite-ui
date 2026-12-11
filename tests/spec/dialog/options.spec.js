// igDialog: options changed after the dialog was created, and the state it saves into a form input.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { createDialog, dragResizeHandleBy, footer, headerText, overlay, resizeHandles } from './dialog.js';

await loadIgnite({ modules: ['igDialog'] });

const resizeLimits = ['minWidth', 'maxWidth', 'minHeight', 'maxHeight'];

// #312: minWidth, maxWidth and maxHeight could not be set at runtime.
describe('igDialog size limits set at runtime', () => {
    it('passes them on to resizing while the dialog is open', () => {
        const $dialog = createDialog();
        const values = { minWidth: 400, maxWidth: 700, minHeight: 250, maxHeight: 300 };

        for (const name of resizeLimits) {
            $dialog.igDialog('option', name, values[name]);

            expect($dialog.resizable('option', name), name).toBe(values[name]);
        }
    });

    it('passes them on to resizing when a closed dialog opens', () => {
        const $dialog = createDialog({ state: 'closed' });
        const values = { minWidth: 300, maxWidth: 600, minHeight: 150, maxHeight: 200 };
        for (const name of resizeLimits) {
            $dialog.igDialog('option', name, values[name]);
        }

        $dialog.igDialog('open');

        for (const name of resizeLimits) {
            expect($dialog.resizable('option', name), name).toBe(values[name]);
        }
    });

    it('stops the user from resizing past a maxWidth set at runtime', async () => {
        const $dialog = createDialog({ position: [100, 100] });
        $dialog.igDialog('option', 'maxWidth', 350);

        await dragResizeHandleBy($dialog, 'se', 200, 0);

        expect($dialog.width()).toBe(350);
    });
});

describe('igDialog options that cannot change at runtime', () => {
    it('keeps mainElement when it is set at runtime', () => {
        const $dialog = createDialog();
        const $other = window.jQuery('<div></div>').appendTo(fixture());

        expect(() => $dialog.igDialog('option', 'mainElement', $other)).toThrow();
        expect($dialog.igDialog('option', 'mainElement')).toBeNull();
    });

    // Known bug DIALOG-OPTION-ERROR, #2322 (tests/README.md): since 17.2 the error is a TypeError,
    // "this._getLoacleValue is not a function", instead of the message that names the option.
    it('says which option cannot change at runtime', () => {
        const $dialog = createDialog({ imageClass: 'ui-icon ui-icon-info' });
        const $other = window.jQuery('<div></div>').appendTo(fixture());

        expect(() => $dialog.igDialog('option', 'mainElement', $other))
            .toThrow(new Error('Runtime changes are not allowed for the following option: mainElement'));
        expect(() => $dialog.igDialog('option', 'imageClass', 'ui-icon ui-icon-alert'))
            .toThrow(new Error('Runtime changes are not allowed for the following option: imageClass'));
    });
});

describe('igDialog container', () => {
    it('moves the dialog into a container set at runtime', () => {
        const $dialog = createDialog({ position: [100, 100] });
        const $container = window.jQuery('<div></div>').appendTo(fixture());

        $dialog.igDialog('option', 'container', $container);

        expect($dialog.igDialog('option', 'container')[0]).toBe($container[0]);
        expect($dialog.parent()[0]).toBe($container[0]);
        // The dialog is positioned absolutely, inside the container.
        expect($container[0].style.position).toBe('relative');
        // Dragging and resizing are set up again in the new place.
        expect($dialog[0]).toHaveClass('ui-draggable', 'ui-resizable');
        expect(resizeHandles($dialog)).toHaveLength(8);
    });

    it('moves the dialog into the body when the container selector matches nothing', () => {
        const $dialog = createDialog({ position: [100, 100] });

        $dialog.igDialog('option', 'container', '#no-such-container');

        expect($dialog.parent()[0]).toBe(document.body);
    });
});

describe('igDialog options changed at runtime', () => {
    it('applies them to a pinned modal dialog', () => {
        const $dialog = createDialog({
            draggable: false,
            resizable: false,
            modal: true,
            trackFocus: false,
            pinned: true,
            showFooter: true,
            position: { left: -50, top: 50 },
        });

        $dialog.igDialog('option', 'draggable', true);
        expect($dialog[0]).toHaveClass('ui-draggable');

        $dialog.igDialog('option', 'resizable', true);
        expect($dialog[0]).toHaveClass('ui-resizable');
        expect(resizeHandles($dialog)).toHaveLength(8);

        $dialog.igDialog('option', 'modal', false);
        expect($dialog.igDialog('option', 'modal')).toBe(false);

        $dialog.igDialog('option', 'headerText', 'Dialog6');
        expect(headerText($dialog).text()).toBe('Dialog6');

        $dialog.igDialog('option', 'footerText', 'footer');
        expect(footer($dialog).text()).toBe('footer');

        $dialog.igDialog('option', 'tabIndex', 1);
        expect($dialog.attr('tabindex')).toBe('1');

        $dialog.igDialog('option', 'zIndex', 1);
        expect($dialog.css('z-index')).toBe('1');

        $dialog.igDialog('option', 'trackFocus', true);
        expect($dialog.igDialog('option', 'trackFocus')).toBe(true);
        expect($dialog.igDialog('state')).toBe('opened');
        expect($dialog[0]).toBeVisible();
    });

    it('removes the overlay when modal is turned off', () => {
        const $dialog = createDialog({ modal: true, position: [100, 100] });
        expect(overlay($dialog)).toHaveLength(1);

        $dialog.igDialog('option', 'modal', false);

        expect(overlay($dialog)).toHaveLength(0);
        expect(document.querySelectorAll('.ui-igdialog-overlay')).toHaveLength(0);
    });

    it('keeps a closed dialog closed when trackFocus is turned on', () => {
        const $dialog = createDialog({ modal: true, trackFocus: false, state: 'closed', position: [100, 100] });

        $dialog.igDialog('option', 'trackFocus', true);

        expect($dialog.igDialog('option', 'trackFocus')).toBe(true);
        expect($dialog.igDialog('state')).toBe('closed');
        expect($dialog[0]).not.toBeVisible();
    });
});

// inputName (not in the options' documentation) names an input that keeps the dialog's state across
// postbacks: "s<1 when pinned><0 closed, 1 opened, 2 minimized, 3 maximized>:w<width>:h<height>
// :z<z-index>:p<left>,<top>".
describe('igDialog inputName', () => {
    it('saves its state, width and position into the input', () => {
        const $input = window.jQuery('<input name="dialogState">').appendTo(fixture());

        createDialog({ inputName: 'dialogState', position: [100, 100] });

        expect($input.val()).toMatch(/^s1:w300:z\d+:p100,100$/);
    });

    it('saves a new state into a hidden input in the form when inputName changes', () => {
        const $form = window.jQuery('<form></form>').appendTo(fixture());
        const $input = window.jQuery('<input name="input1">').appendTo(fixture());
        const $dialog = createDialog({ inputName: 'input1', position: [100, 100] });

        $dialog.igDialog('option', 'inputName', 'input2');
        $dialog.igDialog('option', 'state', 'minimized');

        expect($input.val()).toMatch(/^s1:w300:/);
        const $saved = $form.find('input[type=hidden][name=input2]');
        expect($saved).toHaveLength(1);
        expect($saved.val()).toMatch(/^s2:w300:z\d+:p100,100$/);
    });
});
