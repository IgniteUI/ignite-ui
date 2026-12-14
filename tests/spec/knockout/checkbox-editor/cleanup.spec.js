// The igCheckboxEditor Knockout binding when Knockout cleans the editor's node (`ko.cleanNode`, which
// Knockout runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the
// editor is destroyed: no subscription to the view model's observable and no handler may outlive the
// editor, or the view model keeps the removed editor in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, boundCheckbox, cleanViews, handlersOn, loadKnockoutCheckbox } from './checkbox-editor.js';

const { ko } = await loadKnockoutCheckbox();

afterEach(cleanViews);

const HTML = '<input data-ref="editor" data-bind="igCheckboxEditor: { checked: isChecked }">';

describe('igCheckboxEditor Knockout binding cleanup', () => {
    it('destroys the editor and leaves no subscription and no handler when Knockout cleans its node', async () => {
        const model = { isChecked: ko.observable(false) };
        const { editor, root } = bindView(model, HTML);
        await boundCheckbox(editor).click();
        expect(model.isChecked.getSubscriptionsCount()).toBe(1);

        ko.cleanNode(root[0]);

        expect(editor.igCheckboxEditor('instance')).toBeUndefined();
        expect(model.isChecked.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(editor[0])).toEqual([]);
    });

    it('leaves no subscription and no handler when the editor is destroyed', () => {
        const model = { isChecked: ko.observable(false) };
        const { editor } = bindView(model, HTML, { clean: false });

        editor.igCheckboxEditor('destroy');

        expect(model.isChecked.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(editor[0])).toEqual([]);
    });

    it('does not call the destroyed editor when the observable changes', () => {
        const model = { isChecked: ko.observable(false) };
        const { editor } = bindView(model, HTML, { clean: false });
        editor.igCheckboxEditor('destroy');

        expect(() => model.isChecked(true)).not.toThrow();
    });

    it('lets Knockout clean the node of an editor that was destroyed', () => {
        const model = { isChecked: ko.observable(false) };
        const { editor, root } = bindView(model, HTML, { clean: false });
        editor.igCheckboxEditor('destroy');

        expect(() => ko.cleanNode(root[0])).not.toThrow();
    });
});
