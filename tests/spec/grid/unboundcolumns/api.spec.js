// igGrid API for unbound columns: setUnboundValues, getUnboundColumnByKey and getUnboundValues.
// framework/columns.spec.js has getUnboundColumnByKey and getUnboundValues for a date column, and
// getUnboundColumnByKey for a bound column.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { TOTALS, products, unboundDates } from './data.js';
import { checkboxStates, productsGrid } from './unbound-columns.js';

await loadIgnite({ modules: ['igGrid'] });

/** The new values of the Is Promotion column, the opposite of its unboundValues. */
const NEW_PROMOTIONS = [false, true, true, false];

describe('igGrid unbound columns API', () => {
    it('setUnboundValues gives an unbound column new values and renders them', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('setUnboundValues', 'IsPromotion', [...NEW_PROMOTIONS]);

        expect(checkboxStates($grid, 'IsPromotion'))
            .toEqual(['unchecked', 'checked', 'checked', 'unchecked', 'unchecked', 'unchecked', 'unchecked']);
        expect(products().map((_, index) => $grid.igGrid('getCellValue', index, 'IsPromotion')))
            .toEqual([false, true, true, false, false, false, false]);
    });

    it('getUnboundColumnByKey returns the definition of an unbound column, with the values setUnboundValues gave it', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('setUnboundValues', 'IsPromotion', [...NEW_PROMOTIONS]);

        expect($grid.igGrid('getUnboundColumnByKey', 'Total'))
            .toMatchObject({ key: 'Total', unbound: true, formula: 'CalculateTotal', template: 'Total: ${Total}' });
        expect($grid.igGrid('getUnboundColumnByKey', 'IsPromotion'))
            .toMatchObject({ key: 'IsPromotion', unbound: true, format: 'checkbox', unboundValues: NEW_PROMOTIONS });
    });

    it('getUnboundValues returns the values of an unbound column, and those of every unbound column by key without a key', async () => {
        const $grid = await productsGrid();

        $grid.igGrid('setUnboundValues', 'IsPromotion', [...NEW_PROMOTIONS]);

        expect($grid.igGrid('getUnboundValues', 'IsPromotion')).toEqual(NEW_PROMOTIONS);
        expect($grid.igGrid('getUnboundValues')).toEqual({
            UnboundDate: unboundDates(),
            Total: TOTALS,
            IsPromotion: NEW_PROMOTIONS,
            // The names the dataBound handler writes into the records are no unbound values.
            SimpleName: [],
        });
    });
});
