// $.ig.MashupDataSource joining sources through foreign keys: a source with a `foreignKey` adds its
// fields to each record of the first source whose field of that name holds the source's primary key
// value, or an array of such values.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import {
    CATEGORY_NAMES, categories, customers, customerSchema, products, productsAndCategories, productsInManyCategories,
} from './mashup.js';

const $ = await loadIgnite({ modules: ['infragistics.datasource'], theme: false });

/** Three orders that name their customers (`OrderedBy`) out of the customers' order: Jason, John, Angel. */
const ordersByName = () => [
    { ProductID: 3, OrderedBy: 'Jason', NutritionRank: '1' },
    { ProductID: 4, OrderedBy: 'John', NutritionRank: '10' },
    { ProductID: 5, OrderedBy: 'Angel', NutritionRank: '5' },
];

/** ordersByName() joined to their customers. Alex and Taz, whom no order names, are not in it. */
const ORDERS_WITH_CUSTOMERS = [
    { ProductID: 3, OrderedBy: 'Jason', NutritionRank: '1', ID: 2, Name: 'Jason', Price: 5 },
    { ProductID: 4, OrderedBy: 'John', NutritionRank: '10', ID: 1, Name: 'John', Price: 10 },
    { ProductID: 5, OrderedBy: 'Angel', NutritionRank: '5', ID: 0, Name: 'Angel', Price: 1 },
];

describe('$.ig.MashupDataSource foreign keys', () => {
    it('adds to each record of the first source the record of another source that its foreign key names', () => {
        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                { dataSource: ordersByName(), primaryKey: 'OrderedBy' },
                { dataSource: customers(), primaryKey: 'Name', foreignKey: 'OrderedBy', schema: customerSchema() },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual(ORDERS_WITH_CUSTOMERS);
    });

    it('joins several sources, each through its own foreign key', () => {
        const ranks = [{ Rank: '10', Label: 'low' }, { Rank: '5', Label: 'middle' }, { Rank: '1', Label: 'top' }];

        const mashup = new $.ig.MashupDataSource({
            dataSource: [
                { dataSource: ordersByName(), primaryKey: 'OrderedBy' },
                { dataSource: customers(), primaryKey: 'Name', foreignKey: 'OrderedBy', schema: customerSchema() },
                { dataSource: ranks, primaryKey: 'Rank', foreignKey: 'NutritionRank' },
            ],
        }).dataBind();

        expect(mashup.dataView()).toEqual([
            { ...ORDERS_WITH_CUSTOMERS[0], Rank: '1', Label: 'top' },
            { ...ORDERS_WITH_CUSTOMERS[1], Rank: '10', Label: 'low' },
            { ...ORDERS_WITH_CUSTOMERS[2], Rank: '5', Label: 'middle' },
        ]);
    });

    it('finds the related record by its primary key, wherever it is in its source', () => {
        const mashup = productsAndCategories({ categoriesSource: categories().reverse() }).dataBind();

        expect(mashup.dataView()).toEqual(products().map((product) => ({
            ...product,
            CatID: product.CategoryID,
            CategoryName: CATEGORY_NAMES[product.CategoryID],
        })));
    });

    it('adds the fields of every related record as arrays when the foreign key is an array', () => {
        const mashup = productsAndCategories({ productsSource: productsInManyCategories() }).dataBind();

        expect(mashup.dataView().map(({ Name, CategoryID, CatID, CategoryName }) => ({ Name, CategoryID, CatID, CategoryName }))).toEqual([
            { Name: 'Bread', CategoryID: [0, 1], CatID: [0, 1], CategoryName: ['Food', 'Beverages'] },
            { Name: 'Milk', CategoryID: [2], CatID: [2], CategoryName: ['Electronics'] },
            { Name: 'Vint Soda', CategoryID: [1, 2], CatID: [1, 2], CategoryName: ['Beverages', 'Electronics'] },
        ]);
    });
});
