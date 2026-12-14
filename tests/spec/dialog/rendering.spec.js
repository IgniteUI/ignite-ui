// igDialog: what the dialog is made of after it is created, its content, and its texts.
import { describe, expect, it } from 'vitest';
import { fixture, loadIgnite } from '#harness';
import { content, createDialog, footer, header, headerButton, headerImage, headerText, resizeHandles } from './dialog.js';

await loadIgnite({ modules: ['igDialog', 'modules/i18n/infragistics.ui.dialog-es'] });

const alertContent = '<p><span class="ui-icon ui-icon-alert"></span>Content of the dialog</p>';

describe('igDialog rendering', () => {
    it('turns the target element into the dialog and keeps its children in the content area', () => {
        const $dialog = createDialog({}, { content: alertContent });

        expect($dialog.igDialog('mainElement')[0]).toBe($dialog[0]);
        expect($dialog[0]).toHaveClass('ui-igdialog', 'ui-dialog', 'ui-widget', 'ui-widget-content');
        expect(content($dialog)).toHaveLength(1);
        expect(content($dialog).children('p').children('.ui-icon-alert')).toHaveLength(1);
        expect(content($dialog).text()).toBe('Content of the dialog');
    });

    it('renders a header with the image, the caption and a close button', () => {
        const $dialog = createDialog({ imageClass: 'ui-icon ui-icon-info', headerText: 'Dialog caption' });

        expect(header($dialog)).toHaveLength(1);
        expect(headerImage($dialog)[0].nodeName).toBe('SPAN');
        expect(headerImage($dialog)[0]).toHaveClass('ui-icon-info');
        expect(headerText($dialog)[0].nodeName).toBe('SPAN');
        expect(headerText($dialog).text()).toBe('Dialog caption');
        const close = headerButton($dialog, 'close');
        expect(close).toHaveLength(1);
        expect(close[0]).toHaveClass('ui-igdialog-headerbutton');
        expect(close.children('span.ui-igdialog-close-icon')).toHaveLength(1);
    });

    it('shows only the close button and no footer by default', () => {
        const $dialog = createDialog();

        expect(header($dialog).children('a').get().map((button) => button.getAttribute('data-id'))).toEqual(['close']);
        expect(footer($dialog)).toHaveLength(0);
    });

    it('shows the minimize, maximize and pin buttons when asked', () => {
        const $dialog = createDialog({ showMinimizeButton: true, showMaximizeButton: true, showPinButton: true });

        expect(headerButton($dialog, 'minimize').children('span.ui-igdialog-minimize-icon')).toHaveLength(1);
        expect(headerButton($dialog, 'maximize').children('span.ui-igdialog-maximize-icon')).toHaveLength(1);
        expect(headerButton($dialog, 'pin').children('span.ui-igdialog-pin-icon')).toHaveLength(1);
        expect(headerButton($dialog, 'close')).toHaveLength(1);
    });

    it('shows an empty footer with showFooter, and footerText in it', () => {
        const $empty = createDialog({ showFooter: true });
        const $withText = createDialog({ showFooter: true, footerText: 'Footer' });

        expect(footer($empty)).toHaveLength(1);
        expect(footer($empty).text().trim()).toBe('');
        expect(footer($withText).text()).toBe('Footer');
    });

    it('can be dragged and resized on all sides by default', () => {
        const $dialog = createDialog();

        expect($dialog[0]).toHaveClass('ui-draggable', 'ui-resizable');
        expect(resizeHandles($dialog)).toHaveLength(8);
        for (const direction of ['n', 'e', 's', 'w', 'se', 'sw', 'ne', 'nw']) {
            expect(resizeHandles($dialog, direction), direction).toHaveLength(1);
        }
    });

    it('can be neither dragged nor resized when draggable and resizable are false', () => {
        const $dialog = createDialog({ draggable: false, resizable: false });

        expect($dialog[0]).not.toHaveClass('ui-draggable');
        expect($dialog[0]).not.toHaveClass('ui-resizable');
        expect(resizeHandles($dialog)).toHaveLength(0);
    });

    it('converts a width in em to pixels with the font size of its container', () => {
        const parent = window.jQuery('<div style="font-size: 10px"></div>').appendTo(fixture())[0];
        const $dialog = createDialog({ width: 200, height: 200, position: [100, 100] }, { parent });

        $dialog.igDialog('option', 'width', '20em');

        expect($dialog[0].style.width).toBe('200px');
    });
});

describe('igDialog content', () => {
    it('returns the content area from content()', () => {
        const $dialog = createDialog({}, { content: alertContent });

        const $content = $dialog.igDialog('content');

        expect($content[0]).toBe(content($dialog)[0]);
        expect($content[0]).toHaveClass('ui-igdialog-content', 'ui-widget-content', 'ui-dialog-content');
    });

    it('shows what is written into the content area', () => {
        const $dialog = createDialog({}, { content: alertContent });

        $dialog.igDialog('content').html('Content changed.');

        expect(content($dialog).html()).toBe('Content changed.');
    });

    it('replaces the content with content(html)', () => {
        const $dialog = createDialog({}, { content: alertContent });

        $dialog.igDialog('content', 'Content changed again.');

        expect(content($dialog).html()).toBe('Content changed again.');
    });

    it('leaves the last content in the element when it is destroyed', () => {
        const $dialog = createDialog({}, { content: alertContent });
        $dialog.igDialog('content', 'Content changed again.');

        $dialog.igDialog('destroy');

        expect($dialog.html()).toBe('Content changed again.');
    });
});

describe('igDialog localization', () => {
    it('gives the header buttons English titles by default', () => {
        const $dialog = createDialog({ showMinimizeButton: true, showMaximizeButton: true, showPinButton: true });

        expect(headerButton($dialog, 'close').attr('title')).toBe('Close');
        expect(headerButton($dialog, 'maximize').attr('title')).toBe('Maximize');
        expect(headerButton($dialog, 'minimize').attr('title')).toBe('Minimize');
        expect(headerButton($dialog, 'pin').attr('title')).toBe('Pin');
    });

    it('translates the titles of the header buttons with changeLocale', () => {
        const $dialog = createDialog({ showMinimizeButton: true, showMaximizeButton: true, showPinButton: true });

        $dialog.data('igDialog').options.language = 'es';
        $dialog.igDialog('changeLocale');

        expect(headerButton($dialog, 'close').attr('title')).toBe('Cerrar');
        expect(headerButton($dialog, 'maximize').attr('title')).toBe('Maximizar');
        expect(headerButton($dialog, 'minimize').attr('title')).toBe('Minimizar');
        expect(headerButton($dialog, 'pin').attr('title')).toBe('Anclar');
    });

    it('translates the titles of the header buttons when the language option changes', () => {
        const $dialog = createDialog();

        $dialog.igDialog('option', 'language', 'es');

        expect(headerButton($dialog, 'close').attr('title')).toBe('Cerrar');
    });
});
