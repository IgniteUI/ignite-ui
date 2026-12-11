// Data and helpers of the $.ig.MashupDataSource specs. They call `window.jQuery`, so a spec loads the
// data source with loadIgnite (see ../datasource.js) before it uses them.
//
// A mashup data source combines several flat data sources (local or remote, given as options or
// as $.ig.DataSource instances) into one view. Once every source is bound, it merges their
// records: by primary key when every source has one, through a foreign key when a source also
// names one, and record by record otherwise.
import { onTestFinished } from 'vitest';
import { odataProducts } from '../data.js';

/**
 * Three orders, `ProductID` 0 to 2, each with who ordered it (`OrderedBy`: Angel, John, Jason)
 * and a `NutritionRank` as text ('1', '10', '5'). The data of the old page's first source.
 */
export function orders() {
    return [
        { ProductID: 0, OrderedBy: 'Angel', NutritionRank: '1' },
        { ProductID: 1, OrderedBy: 'John', NutritionRank: '10' },
        { ProductID: 2, OrderedBy: 'Jason', NutritionRank: '5' },
    ];
}

/**
 * Five customers, `ID` 0 to 4, with a `Name` (Angel, John, Jason, Alex, Taz) and a numeric
 * `Price`. The first three have the IDs of orders() and the names its orders give in `OrderedBy`.
 */
export function customers() {
    return [
        { ID: 0, Name: 'Angel', Price: 1 },
        { ID: 1, Name: 'John', Price: 10 },
        { ID: 2, Name: 'Jason', Price: 5 },
        { ID: 3, Name: 'Alex', Price: 6.5 },
        { ID: 4, Name: 'Taz', Price: 10.123 },
    ];
}

/** orders() as arrays: `[ProductID, OrderedBy, NutritionRank]`. */
export function orderRows() {
    return orders().map(({ ProductID, OrderedBy, NutritionRank }) => [ProductID, OrderedBy, NutritionRank]);
}

/** customers() as arrays: `[ID, Name, Price]`. */
export function customerRows() {
    return customers().map(({ ID, Name, Price }) => [ID, Name, Price]);
}

/** The schema of the customers that the old page gave its second source: the three fields, untyped. */
export function customerSchema() {
    return { fields: [{ name: 'Price' }, { name: 'Name' }, { name: 'ID' }] };
}

/** The categories of the products: `CatID` 0 Food, 1 Beverages, 2 Electronics. */
export function categories() {
    return [
        { CatID: 0, CategoryName: 'Food' },
        { CatID: 1, CategoryName: 'Beverages' },
        { CatID: 2, CategoryName: 'Electronics' },
    ];
}

/** The category names of categories(), by `CatID`. */
export const CATEGORY_NAMES = ['Food', 'Beverages', 'Electronics'];

/**
 * The nine products of ../data.js (Bread … LCD HDTV) with the `CategoryID` of their category
 * instead of the `Category` object: 0 for Bread, 1 for the six drinks, 2 for the two players.
 */
export function products() {
    return odataProducts().map(({ Category, ...product }) => ({ ...product, CategoryID: Category.ID }));
}

/**
 * The first three products (Bread, Milk, Vint Soda) in several categories each: `CategoryID` is an
 * array, [0, 1], [2] and [1, 2].
 */
export function productsInManyCategories() {
    const categoryIds = [[0, 1], [2], [1, 2]];
    return products().slice(0, 3).map((product, i) => ({ ...product, CategoryID: categoryIds[i] }));
}

/**
 * A mashup of `productsSource` (products() by default), keyed by `ID`, and `categoriesSource`
 * (categories() by default), joined through the products' `CategoryID`, the way the old page set it
 * up. `options` are added to the mashup's. Not bound.
 */
export function productsAndCategories({ productsSource = products(), categoriesSource = categories(), ...options } = {}) {
    return new window.jQuery.ig.MashupDataSource({
        primaryKey: 'ID',
        dataSource: [
            { dataSource: productsSource, primaryKey: 'ID' },
            { dataSource: categoriesSource, primaryKey: 'CatID', foreignKey: 'CategoryID' },
        ],
        ...options,
    });
}

/**
 * Creates a mashup data source with `options` and binds it. Resolves with it once its `callback`
 * option reports success, after the responses of remote sources; rejects with the reported error.
 * A mashup ignores a callback given to `dataBind` (it calls only the option), so ../datasource.js
 * `dataBound` does not work for it.
 */
export function mashupBound(options) {
    return new Promise((resolve, reject) => {
        const mashup = new window.jQuery.ig.MashupDataSource({
            ...options,
            callback: (success, error) => (success ? resolve(mashup) : reject(new Error(error))),
        });
        mashup.dataBind();
    });
}

/**
 * Collects the errors thrown outside the test until it ends (an exception in an event handler, a
 * rejected promise nobody handles) into the array it returns, so that a test can assert on them
 * instead of Vitest reporting them as unhandled errors of the whole file.
 */
export function collectUncaughtErrors() {
    const errors = [];
    const onError = (event) => {
        errors.push(event.error ?? event.message);
        event.preventDefault();
    };
    const onRejection = (event) => {
        errors.push(event.reason);
        event.preventDefault();
    };
    window.addEventListener('error', onError);
    window.addEventListener('unhandledrejection', onRejection);
    onTestFinished(() => {
        window.removeEventListener('error', onError);
        window.removeEventListener('unhandledrejection', onRejection);
    });
    return errors;
}
