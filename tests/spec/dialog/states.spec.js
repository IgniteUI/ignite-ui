// igDialog: opening, closing, minimizing, maximizing, restoring and pinning, through the API, and the
// order of dialogs on top of each other.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { content, createDialog, header } from './dialog.js';

await loadIgnite({ modules: ['igDialog'] });

/** The three ways to change the state: the state method, the action methods, and the options. */
const ways = [
    ['the state method', {
        close: ($dialog) => $dialog.igDialog('state', 'closed'),
        maximize: ($dialog) => $dialog.igDialog('state', 'maximized'),
        minimize: ($dialog) => $dialog.igDialog('state', 'minimized'),
        restore: ($dialog) => $dialog.igDialog('state', 'opened'),
        pin: ($dialog) => $dialog.igDialog('pin'),
        unpin: ($dialog) => $dialog.igDialog('unpin'),
    }],
    ['the action methods', {
        close: ($dialog) => $dialog.igDialog('close'),
        maximize: ($dialog) => $dialog.igDialog('maximize'),
        minimize: ($dialog) => $dialog.igDialog('minimize'),
        restore: ($dialog) => $dialog.igDialog('restore'),
        pin: ($dialog) => $dialog.igDialog('pin'),
        unpin: ($dialog) => $dialog.igDialog('unpin'),
    }],
    ['the state and pinned options', {
        close: ($dialog) => $dialog.igDialog('option', 'state', 'closed'),
        maximize: ($dialog) => $dialog.igDialog('option', 'state', 'maximized'),
        minimize: ($dialog) => $dialog.igDialog('option', 'state', 'minimized'),
        restore: ($dialog) => $dialog.igDialog('option', 'state', 'opened'),
        pin: ($dialog) => $dialog.igDialog('option', 'pinned', true),
        unpin: ($dialog) => $dialog.igDialog('option', 'pinned', false),
    }],
];

function sizedDialog(options = {}) {
    return createDialog({ width: 250, height: 250, ...options });
}

describe('igDialog normal state', () => {
    it('opens with the size set by width and height', () => {
        const $dialog = sizedDialog();

        expect($dialog.igDialog('state')).toBe('opened');
        expect($dialog[0]).toBeVisible();
        expect($dialog[0].offsetWidth).toBeGreaterThanOrEqual(250);
        expect($dialog[0].offsetWidth).toBeLessThan(260);
        expect($dialog[0].offsetHeight).toBeGreaterThanOrEqual(250);
        expect($dialog[0].offsetHeight).toBeLessThan(260);
        // One line of caption with the header's padding.
        expect(header($dialog)[0].offsetHeight).toBeGreaterThanOrEqual(25);
        expect(header($dialog)[0].offsetHeight).toBeLessThan(50);
    });
});

describe.each(ways)('igDialog states through %s', (_, change) => {
    it('closes and hides the dialog', () => {
        const $dialog = sizedDialog();

        change.close($dialog);

        expect($dialog.igDialog('state')).toBe('closed');
        expect($dialog[0]).not.toBeVisible();
    });

    it('maximizes a closed dialog over the whole window, moved into the body', () => {
        const $dialog = sizedDialog();
        change.close($dialog);

        change.maximize($dialog);

        expect($dialog.igDialog('state')).toBe('maximized');
        expect($dialog[0]).toBeVisible();
        expect($dialog.parent()[0]).toBe(document.body);
        // One or two pixels less than the window.
        expect($dialog.outerHeight()).toBeGreaterThanOrEqual(document.documentElement.clientHeight - 2);
        expect($dialog.outerWidth()).toBeGreaterThanOrEqual(document.documentElement.clientWidth - 2);
    });

    it('minimizes a maximized dialog to its header, back in its parent', () => {
        const $dialog = sizedDialog();
        change.maximize($dialog);

        change.minimize($dialog);

        expect($dialog.igDialog('state')).toBe('minimized');
        expect($dialog.parent()[0]).toBe(fixture());
        expect(content($dialog)[0]).not.toBeVisible();
        expect($dialog[0].offsetHeight).toBeGreaterThan(35);
        expect($dialog[0].offsetHeight).toBeLessThan(60);
    });

    it('pins a minimized dialog where its element was, and unpins it', () => {
        const $dialog = sizedDialog();
        change.minimize($dialog);

        change.pin($dialog);

        expect($dialog.igDialog('option', 'pinned')).toBe(true);
        expect($dialog.parent()[0]).toBe(fixture());
        expect($dialog.css('position')).not.toBe('absolute');
        expect(header($dialog)[0]).toHaveClass('ui-igdialog-unmovable');

        change.unpin($dialog);

        expect($dialog.igDialog('option', 'pinned')).toBe(false);
        expect($dialog.parent()[0]).toBe(fixture());
        expect($dialog.css('position')).toBe('absolute');
        expect(header($dialog)[0]).not.toHaveClass('ui-igdialog-unmovable');
    });

    it('restores a minimized dialog to its normal size', () => {
        const $dialog = sizedDialog();
        change.minimize($dialog);

        change.restore($dialog);

        expect($dialog.igDialog('state')).toBe('opened');
        expect(content($dialog)[0]).toBeVisible();
        expect($dialog[0].offsetHeight).toBeGreaterThanOrEqual(250);
        expect($dialog[0].offsetHeight).toBeLessThan(260);
    });
});

describe('igDialog restore and initial states', () => {
    it('restores a dialog created maximized, and then minimized, to the opened state', () => {
        const $dialog = createDialog({ state: 'maximized', position: [100, 100] });

        $dialog.igDialog('restore');
        expect($dialog.igDialog('state')).toBe('opened');

        $dialog.igDialog('minimize');
        $dialog.igDialog('restore');
        expect($dialog.igDialog('state')).toBe('opened');
        expect(content($dialog)[0]).toBeVisible();
    });

    it('starts minimized and pinned', () => {
        const $dialog = createDialog({ state: 'minimized', pinned: true, position: [100, 100] });

        expect($dialog.igDialog('state')).toBe('minimized');
        expect($dialog.igDialog('option', 'pinned')).toBe(true);
        expect($dialog[0]).toBeVisible();
        expect(content($dialog)[0]).not.toBeVisible();
        expect($dialog.css('position')).not.toBe('absolute');
        expect(header($dialog)[0]).toHaveClass('ui-igdialog-unmovable');
    });
});

// Bug 209633: an iframe in the dialog (as igHtmlEditor has) reloaded, and lost its content, when the
// dialog was moved in the page.
describe('igDialog with an iframe inside', () => {
    function frameText($dialog) {
        return $dialog.find('iframe')[0].contentDocument.body.textContent;
    }

    function writeFrame($dialog, text) {
        $dialog.find('iframe')[0].contentDocument.body.textContent = text;
    }

    it('keeps the content of the iframe when it is minimized, pinned and unpinned', () => {
        const $dialog = createDialog({}, { content: '<iframe></iframe>' });
        writeFrame($dialog, 'test text');

        $dialog.igDialog('minimize').igDialog('pin');
        expect(frameText($dialog)).toBe('test text');

        $dialog.igDialog('unpin');
        expect(frameText($dialog)).toBe('test text');
    });

    it('keeps the content of the iframe of a dialog in the body when it is maximized and minimized', () => {
        const $dialog = createDialog({}, { content: '<iframe></iframe>', parent: document.body });
        writeFrame($dialog, 'test text');

        $dialog.igDialog('maximize');
        expect(frameText($dialog)).toBe('test text');

        $dialog.igDialog('minimize');
        expect(frameText($dialog)).toBe('test text');
    });
});

describe('igDialog on top of other dialogs', () => {
    it('is not the top modal dialog when it is not modal', () => {
        const dialog = sizedDialog().data('igDialog');

        // Through the instance: the widget bridge returns the jQuery object for an undefined result.
        expect(dialog.getTopModal()).toBeUndefined();
        expect(dialog.isTopModal()).toBe(false);
    });

    it('moves above the other dialogs with moveToTop', () => {
        const dialogs = [sizedDialog(), sizedDialog(), sizedDialog()];
        const zIndex = ($dialog) => Number($dialog[0].style.zIndex);

        for (const $dialog of [dialogs[1], dialogs[0], dialogs[2], dialogs[1]]) {
            $dialog.igDialog('moveToTop');

            for (const $other of dialogs.filter((other) => other !== $dialog)) {
                expect(zIndex($dialog)).toBeGreaterThan(zIndex($other));
            }
        }
    });

    it('puts a maximized dialog back into its original parent when it is destroyed', () => {
        const $dialog = sizedDialog();
        $dialog.igDialog('maximize');
        expect($dialog.parent()[0]).toBe(document.body);

        $dialog.igDialog('destroy');

        expect($dialog.parent()[0]).toBe(fixture());
        expect($dialog[0]).not.toHaveClass('ui-igdialog');
        expect(header($dialog)).toHaveLength(0);
        expect(document.documentElement.style.overflow).toBe('');
    });
});
