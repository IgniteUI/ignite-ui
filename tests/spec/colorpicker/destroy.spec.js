// igColorPicker destroy: what it leaves of the element.
import { describe, expect, it } from 'vitest';
import { loadIgnite, mount } from '#harness';
import { colorPicker } from './colorpicker.js';

const $ = await loadIgnite({ modules: ['igColorPicker'] });

describe('igColorPicker destroy', () => {
    // Known bug COLORPICKER-DESTROY-LEAK, #2343 (tests/README.md): destroy leaves the table, its click
    // handler and the class on the element. The handler holds the destroyed widget, and a click on a
    // swatch still selects it and fires colorSelected.
    it('removes its table, with its handlers, and its class', () => {
        const $picker = mount('igColorPicker');
        const table = colorPicker($picker).table()[0];

        $picker.igColorPicker('destroy');

        expect($picker.igColorPicker('instance')).toBeUndefined();
        expect($picker.children()).toHaveLength(0);
        expect($picker[0]).not.toHaveClass('ui-igColorPicker');
        expect($._data(table, 'events')).toBeUndefined();
    });
});
