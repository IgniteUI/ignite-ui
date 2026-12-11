// The grids most igGridSelection specs start from, after the old page's AdventureWorks grids: six
// product columns of 100px, with igGridSelection and the features a spec adds. And a way to see the
// errors the product throws in its event handlers.
import { createGrid } from '#harness';
import { productColumns, products } from '../rowselectors/data.js';

/**
 * A 600×300px grid of `count` products (ids 1…count, see `rowselectors/data.js`) without a primary key
 * unless `options` give one, with igGridSelection (`selection` are its options) and then `features`.
 */
export function productGrid({ count = 60, selection = {}, features = [], ...options } = {}) {
    return createGrid({
        autoGenerateColumns: false,
        width: '600px',
        height: '300px',
        defaultColumnWidth: '100px',
        columns: productColumns(),
        dataSource: products(count),
        features: [{ name: 'Selection', ...selection }, ...features],
        ...options,
    });
}

/**
 * Runs `action` (user input, mostly) and resolves with the messages of the errors that event handlers
 * threw meanwhile. They are kept from reaching Vitest as unhandled errors, so that a test fails with
 * the product's message where it expects none.
 */
export async function errorsDuring(action) {
    const errors = [];
    const onError = (event) => {
        errors.push(event.message);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    try {
        await action();
    } finally {
        window.removeEventListener('error', onError);
    }
    return errors;
}
