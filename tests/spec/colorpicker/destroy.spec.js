// igColorPicker destroy: what it leaves of the element, and creating a picker on it again.
import { describe, expect, it } from 'vitest';
import { clickExactly, fixture, loadIgnite, mount, recordEvents, track, uniqueId } from '#harness';
import { colorPicker } from './colorpicker.js';

const $ = await loadIgnite({ modules: ['igColorPicker'] });

describe('igColorPicker destroy', () => {
    // #2343: until it was fixed, destroy left the table, its click handler and the class on the
    // element. The handler held the destroyed widget, and a click on a swatch still selected it and
    // fired colorSelected.
    it('removes its table, with its handlers, and its class', () => {
        const $picker = mount('igColorPicker');
        const table = colorPicker($picker).table()[0];

        $picker.igColorPicker('destroy');

        expect($picker.igColorPicker('instance')).toBeUndefined();
        expect($picker.children()).toHaveLength(0);
        expect($picker[0]).not.toHaveClass('ui-igColorPicker');
        expect($._data(table, 'events')).toBeUndefined();
    });

    it('leaves the content of the element and the handlers the page bound on it', async () => {
        const $picker = $('<div><b>Pick a colour</b></div>').attr('id', uniqueId('picker')).appendTo(fixture());
        let clicks = 0;
        $picker.on('click', () => {
            clicks += 1;
        });
        track($picker, 'igColorPicker');
        $picker.igColorPicker();

        $picker.igColorPicker('destroy');

        expect($picker.html()).toBe('<b>Pick a colour</b>');
        await clickExactly($picker.children('b'));
        expect(clicks).toBe(1);
    });

    it('can be created again on the element, and then fires colorSelected once for each click', async () => {
        const $picker = mount('igColorPicker');
        $picker.igColorPicker('destroy');

        $picker.igColorPicker();
        const picker = colorPicker($picker);
        const fired = recordEvents($picker, ['igcolorpickercolorselected']);

        expect(picker.table()).toHaveLength(1);
        await clickExactly(picker.customSwatches().eq(1));
        expect(fired.map((e) => e.ui)).toEqual([{ color: 'rgb(0, 0, 0)' }]);
        expect(picker.selected()).toHaveLength(1);
        expect(picker.selected()[0]).toBe(picker.customSwatches()[1]);
    });
});
