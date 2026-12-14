// igDialog: what the user does with the mouse, a finger and the keyboard: dragging, resizing,
// double-clicking the header, focus, Tab and Escape.
import { describe, expect, it } from 'vitest';
import { dblClickExactly, fixture, loadIgnite, press, waitForEvent } from '#harness';
import { box, createDialog, dragHeaderBy, dragResizeHandleBy, header, headerButton, headerText, touchDragHeaderBy } from './dialog.js';

await loadIgnite({ modules: ['igDialog'] });

describe('igDialog dragging', () => {
    it('moves when its header is dragged', async () => {
        const $dialog = createDialog({ position: [100, 100] });
        const before = box($dialog);

        await dragHeaderBy($dialog, -10, 20);

        expect(box($dialog).left).toBe(before.left - 10);
        expect(box($dialog).top).toBe(before.top + 20);
        expect($dialog.igDialog('option', 'position')).toEqual([before.left - 10, before.top + 20]);
    });

    it('does not move when its header is dragged while it is maximized', async () => {
        const $dialog = createDialog({ position: [100, 100] });
        $dialog.igDialog('option', 'state', 'maximized');
        const before = box($dialog);

        await dragHeaderBy($dialog, 10, 10);

        expect(box($dialog).left).toBe(before.left);
        expect(box($dialog).top).toBe(before.top);
    });

    it('moves when its header is dragged with one finger', () => {
        const $dialog = createDialog({ position: [100, 100] });
        const before = box($dialog);

        touchDragHeaderBy($dialog, 30, 10);

        expect(box($dialog).left).toBe(before.left + 30);
        expect(box($dialog).top).toBe(before.top + 10);
        expect($dialog.igDialog('option', 'position')).toEqual([before.left + 30, before.top + 10]);
    });
});

describe('igDialog resizing', () => {
    it('gets narrower when the bottom right handle is dragged to the left', async () => {
        const $dialog = createDialog({ position: [100, 100] });
        const width = $dialog.igDialog('option', 'width');

        await dragResizeHandleBy($dialog, 'se', -10, 0);

        expect($dialog.igDialog('option', 'width')).toBe(width - 10);
        expect($dialog.width()).toBe(width - 10);
    });
});

describe('igDialog header', () => {
    function captionedDialog(options) {
        return createDialog({ headerText: 'Caption', position: [100, 100], ...options });
    }

    it('ignores a double-click on the header when enableDblclick is false', async () => {
        const $dialog = captionedDialog({ enableDblclick: false });

        await dblClickExactly(headerText($dialog));

        expect($dialog.igDialog('state')).toBe('opened');
    });

    it('maximizes on a double-click on the header when enableDblclick is set to true', async () => {
        const $dialog = captionedDialog({ enableDblclick: false });
        $dialog.igDialog('option', 'enableDblclick', true);

        await dblClickExactly(headerText($dialog));

        expect($dialog.igDialog('state')).toBe('maximized');
    });

    it('restores a minimized dialog on a double-click on the header', async () => {
        const $dialog = captionedDialog({ enableDblclick: true, state: 'minimized' });

        await dblClickExactly(headerText($dialog));

        expect($dialog.igDialog('state')).toBe('opened');
    });

    it('hides the header when showHeader is set to false', () => {
        const $dialog = captionedDialog();

        $dialog.igDialog('option', 'showHeader', false);

        expect(header($dialog)).toHaveLength(1);
        expect(header($dialog)[0]).not.toBeVisible();
    });
});

describe('igDialog focus and keyboard', () => {
    it('shows the header as focused when it opens', async () => {
        // The content is an iframe, as with an HTML editor inside (bug 207631).
        const $dialog = createDialog({ state: 'closed' }, { content: '<iframe></iframe>' });
        expect($dialog[0]).not.toBeVisible();
        const focused = waitForEvent($dialog, 'igdialogfocus');

        $dialog.igDialog('open');

        await focused;
        expect(header($dialog)[0]).toHaveClass('ui-igdialog-header-focus', 'ui-state-focus');
    });

    it('keeps the focus inside a modal dialog on Tab and closes on Escape', async () => {
        const $dialog = createDialog({ modal: true, trackFocus: false, position: [100, 100] });
        // Where Tab would go from the dialog's last element if the dialog did not keep the focus.
        const outside = window.jQuery('<input>').appendTo(fixture())[0];
        // The dialog focuses itself when it opens.
        await expect.poll(() => document.activeElement).toBe($dialog[0]);

        await press('{Tab}');
        expect(document.activeElement).toBe(headerButton($dialog, 'close')[0]);
        await press('{Tab}');
        expect(document.activeElement).toBe(headerButton($dialog, 'close')[0]);
        expect(document.activeElement).not.toBe(outside);

        await press('{Escape}');

        expect($dialog.igDialog('state')).toBe('closed');
        expect($dialog[0]).not.toBeVisible();
    });
});
