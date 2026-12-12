// The igTextEditor Knockout binding when Knockout cleans the editor's node (`ko.cleanNode`, which
// Knockout runs when it removes a node: an `if` turning false, a `foreach` item removed) and when the
// editor is destroyed: no subscription to the view model's observable and no handler may outlive the
// editor, or the view model keeps the removed editor in memory.
import { afterEach, describe, expect, it } from 'vitest';
import { bindView, boundEditor, cleanViews, handlersOn, loadKnockoutTextEditor } from './text-editor.js';

const { ko } = await loadKnockoutTextEditor();

afterEach(cleanViews);

const MODES = [
    { updateMode: 'onChange', handler: 'igtexteditorvaluechanged' },
    { updateMode: 'immediate', handler: 'igtexteditortextchanged' },
];

/** An editor on an <input> bound to a new observable with `updateMode`. */
function bindText(updateMode, settings) {
    const model = { textValue: ko.observable('Some Val'), updateMode };
    const view = bindView(model, '<input data-ref="editor" data-bind="igTextEditor: { value: textValue, updateMode: updateMode }">', settings);
    return { model, ...view };
}

describe('igTextEditor Knockout binding cleanup', () => {
    it.each(MODES)('destroys the editor and leaves no subscription and no handler when Knockout cleans its node (updateMode "$updateMode")', async ({ updateMode, handler }) => {
        const { model, editor, root } = bindText(updateMode);
        await boundEditor(editor).focus();
        await boundEditor(editor).type('x');
        await boundEditor(editor).blur();
        expect(model.textValue.getSubscriptionsCount()).toBe(1);
        expect(handlersOn(editor[0])).toContain(handler);

        ko.cleanNode(root[0]);

        expect(editor.igTextEditor('instance')).toBeUndefined();
        expect(model.textValue.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(editor[0])).toEqual([]);
    });

    // Known bug KO-TEXT-DESTROY-LEAK, #2466 (tests/README.md): nothing disposes the binding when the
    // editor is destroyed, so its subscription to the observable and its handler of the editor stay.
    it.each(MODES)('leaves no subscription and no handler when the editor is destroyed (updateMode "$updateMode")', ({ updateMode }) => {
        const { model, editor } = bindText(updateMode, { clean: false });

        editor.igTextEditor('destroy');

        expect(model.textValue.getSubscriptionsCount()).toBe(0);
        expect(handlersOn(editor[0])).toEqual([]);
    });

    // Known bug KO-TEXT-DESTROY-LEAK, #2466 (tests/README.md): the binding outlives the destroyed editor
    // and calls a method of it when the observable changes, which throws.
    it('does not call the destroyed editor when the observable changes', () => {
        const { model, editor } = bindText('onChange', { clean: false });
        editor.igTextEditor('destroy');

        expect(() => model.textValue('Default Text')).not.toThrow();
    });

    // Known bug KO-TEXT-DESTROY-LEAK, #2466 (tests/README.md): the binding's dispose callback destroys the
    // editor again, which throws.
    it('lets Knockout clean the node of an editor that was destroyed', () => {
        const { editor, root } = bindText('onChange', { clean: false });
        editor.igTextEditor('destroy');

        expect(() => ko.cleanNode(root[0])).not.toThrow();
    });
});
