// Data for the chart specs. Every export is a function that returns fresh objects: the chart keeps
// the array it is bound to, and its methods that add, remove and set items change that array.

/**
 * Items with a category `Label` (A, B, C, …) and a `Value` each: by default the four items of the
 * old category series pages, whose values go up and down (0, 1, 0, 3).
 */
export function categoryData(values = [0, 1, 0, 3]) {
    return values.map((Value, index) => ({ Label: String.fromCharCode(65 + index), Value }));
}
