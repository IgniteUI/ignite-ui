// igGridTooltips in an igHierarchicalGrid with `inherit: true`: the child grids get the feature too,
// and every grid shows the values of its own cells, in the tooltip of the root grid.
import { describe, expect, it } from 'vitest';
import { loadIgnite } from '#harness';
import { childGrid, clickExpander, createHierarchicalGrid, parentRow } from '../hierarchical/hierarchy.js';
import { productFeatures } from './data.js';
import { cellOf, expectTooltipNextTo, hoverCell, tooltipOf } from './tooltips.js';

const $ = await loadIgnite({ modules: ['igHierarchicalGrid', 'igGridTooltips'] });

/** Products with their features in the child layout Features; tooltips inherited by the child grids. */
function productsWithFeatures() {
    return createHierarchicalGrid({
        autoGenerateColumns: false,
        width: '400px',
        primaryKey: 'ProductID',
        dataSource: productFeatures(),
        columns: [
            { headerText: 'Product ID', key: 'ProductID', width: '20%', dataType: 'number' },
            { headerText: 'Name', key: 'Name', width: '80%', dataType: 'string' },
        ],
        features: [{ name: 'Tooltips', visibility: 'always', inherit: true, showDelay: 20, hideDelay: 20 }],
        columnLayouts: [{
            key: 'Features',
            width: '100%',
            primaryKey: 'FeatureID',
            foreignKey: 'ProductID',
            autoGenerateColumns: false,
            columns: [
                { headerText: 'Feature ID', key: 'FeatureID', width: '20%', dataType: 'number' },
                { headerText: 'Name', key: 'Name', width: '80%', dataType: 'string' },
            ],
        }],
    });
}

describe('igGridTooltips in an igHierarchicalGrid', () => {
    // Bug 159320 (event binding to the <tbody> of each grid).
    it('shows the value of a hovered cell of a child grid, and then of a hovered cell of the root grid', async () => {
        const $grid = await productsWithFeatures();
        await clickExpander($grid, parentRow($grid, 1));
        const $child = childGrid($grid, 1, 'Features');

        const childCell = await hoverCell($grid, cellOf($child, 0, 'Name'));

        expect(childCell.owner.grid.element[0], 'grid of the tooltip').toBe($child[0]);
        expect(childCell.tooltip).toBe('Feature');
        await expectTooltipNextTo($grid, cellOf($child, 0, 'Name'), 'Feature');

        const rootCell = await hoverCell($grid, cellOf($grid, 0, 'Name'));

        expect(rootCell.owner.grid.element[0], 'grid of the tooltip').toBe($grid[0]);
        expect(rootCell.tooltip).toBe('Pr1');
        await expectTooltipNextTo($grid, cellOf($grid, 0, 'Name'), 'Pr1');
        expect($('[id$="_tooltips"]').map((_, element) => element.id).get(), 'tooltips in the page').toEqual([tooltipOf($grid).id]);
    });
});
