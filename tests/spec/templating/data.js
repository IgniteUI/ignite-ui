// Data the templating specs render: functions that return fresh copies.

/** One record. */
export const success = () => ({ Template: 'Success' });

/** Three records with a text, a value and a condition. */
export const items = () => [
    { Text: 'Item 1', Value: 1, Cond: false },
    { Text: 'Item 2', Value: 2, Cond: true },
    { Text: 'Item 3', Value: 3, Cond: false },
];

/** Nine records with a nested object, `point`, from (1, 1) to (9, 9). */
export const points = () => Array.from({ length: 9 }, (_, i) => ({ point: { x: i + 1, y: i + 1 } }));

/** Two records with an array of points each. */
export const pointLists = () => [
    { point: [{ x: 1, y: 1 }, { x: 2, y: 2 }] },
    { point: [{ x: '1a', y: '1a' }, { x: '2a', y: '2a' }] },
];

/**
 * A data function that takes an index: all the items without one, the item at the index for 1 or
 * 2, and the single record for more.
 */
export function itemsByIndex(index) {
    if (!index) {
        return items();
    }
    return index > 2 ? success() : items()[index];
}
