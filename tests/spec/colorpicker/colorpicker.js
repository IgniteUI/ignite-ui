// The parts of an igColorPicker the specs look at.
//
// igColorPicker renders a table `<div class="igColorPicker-table">` into its element, in two parts: the
// colours of the `colors` option, one `<div class="igColorPicker-row">` per row inside
// `<div class="igColorPicker-customColors">`, and below them the `standardColors` in
// `<div class="ui-colorpicker-standardcolors">`. Each colour is a swatch `<div class="igColorPicker-color">`
// with the colour as its background, and the selected swatch has the class `selected-color`.
//
// igColorPickerSplitButton opens an igColorPicker in its drop-down; its specs use this file too.

/** The parts of the igColorPicker on `$element`. Each accessor queries the DOM afresh. */
export function colorPicker($element) {
    const $ = window.jQuery;
    const table = () => $element.children('.igColorPicker-table');
    const customTable = () => table().children('.igColorPicker-customColors');
    const standardTable = () => table().children('.ui-colorpicker-standardcolors');
    return {
        /** The table of both parts. */
        table,
        /** The upper part: the rows of `colors`. */
        customTable,
        /** The lower part: the `standardColors`. */
        standardTable,
        /** The rows of the upper part, each a jQuery object of its swatches. */
        rows: () => customTable().children('.igColorPicker-row').get().map((row) => $(row).children('.igColorPicker-color')),
        /** The swatches of the upper part, row by row. */
        customSwatches: () => customTable().find('.igColorPicker-color'),
        /** The swatches of the lower part. */
        standardSwatches: () => standardTable().children('.igColorPicker-color'),
        /** The selected swatches. */
        selected: () => table().find('.selected-color'),
    };
}

/** The colour a swatch shows, as `#rrggbb` in lower case. */
export function swatchColor(swatch) {
    const element = swatch.jquery ? swatch[0] : swatch;
    const [r, g, b] = getComputedStyle(element).backgroundColor.match(/\d+/g).map(Number);
    return `#${[r, g, b].map((n) => n.toString(16).padStart(2, '0')).join('')}`;
}
