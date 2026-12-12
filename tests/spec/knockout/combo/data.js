// View model data of the Knockout combo specs. Each function returns new observables over new
// records, so no test sees what another changed. They need the page's Knockout (`window.ko`).

/**
 * Five records with `value` 0 to 4 and `name` "name0" to "name4", as a page with Knockout may hold
 * them: the first is an observable of a record, the second has an observable name, the rest are plain.
 */
export function mixedRecords() {
    const { ko } = window;
    return ko.observableArray([
        ko.observable({ value: 0, name: 'name0' }),
        { value: 1, name: ko.observable('name1') },
        { value: 2, name: 'name2' },
        { value: 3, name: 'name3' },
        { value: 4, name: 'name4' },
    ]);
}

/** `count` plain records with `value` 0, 1, … and `name` "name0", "name1", …, as an observable array. */
export function plainRecords(count = 5) {
    return window.ko.observableArray(Array.from({ length: count }, (_, value) => ({ value, name: `name${value}` })));
}

/** Three observables of records `{ value: 1, text: 'item1' }` to `{ value: 3, text: 'item3' }`, in an observable array. */
export function observableRecords() {
    const { ko } = window;
    return ko.observableArray([1, 2, 3].map((value) => ko.observable({ value, text: `item${value}` })));
}

/** The records `{ Name: 1 }` to `{ Name: count }`, as an observable array. */
export function numbers(count) {
    return window.ko.observableArray(Array.from({ length: count }, (_, index) => ({ Name: index + 1 })));
}
