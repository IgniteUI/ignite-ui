// Checks how the harness loads a plugin of a third-party library, in a page of its own: the Knockout
// mapping plugin extends the global `ko` of Knockout, so Knockout loads with it and before it, also
// when a test asks for the plugin alone.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';

await loadIgnite({ modules: ['igGrid'], libraries: ['knockout.mapping'] });

describe('test harness', () => {
    it('loads a library plugin a test asks for after the library it extends', () => {
        const { ko } = window;
        const model = ko.mapping.fromJS({ name: 'Knockout', items: [{ id: 1 }] });

        expect(ko.isObservable(model.name)).toBe(true);
        expect(ko.isObservable(model.items)).toBe(true);
        expect(ko.isObservable(model.items()[0].id)).toBe(true);
        expect(ko.mapping.toJS(model)).toEqual({ name: 'Knockout', items: [{ id: 1 }] });
    });
});
