// Data for the chart specs. Every export is a function that returns fresh objects: the chart keeps
// the array it is bound to, and its methods that add, remove and set items change that array.

/**
 * Items with a category `Label` (A, B, C, …) and a `Value` each: by default the four items of the
 * old category series pages, whose values go up and down (0, 1, 0, 3).
 */
export function categoryData(values = [0, 1, 0, 3]) {
    return values.map((Value, index) => ({ Label: String.fromCharCode(65 + index), Value }));
}

/**
 * `count` items with a category `Label` (L:0, L:1, …) and three values each, `Value`, `Value1` and
 * `Value2`, as the old pages of the point, polar, radial and stacked series made them: `Value` goes
 * down in steps, `Value1` and `Value2` go up.
 */
export function threeValueData(count) {
    return Array.from({ length: count }, (_, index) => ({
        Label: `L:${index}`,
        Value: ((index % 4) * 5) + ((count - index) * 3),
        Value1: (((index + 2) % 5) * 3) + (index * 6),
        Value2: (((index + 3) % 7) * 2) + (index * 6),
    }));
}
