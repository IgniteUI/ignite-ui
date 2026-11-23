// igOlapFlatDataSource ($.ig.OlapFlatDataSource): the values the aggregators of $.ig.OlapUtilities
// (sumAggregator, avgAggregator) give the cells of its result, for the sellers on the rows and the
// cars on the columns. The data source holds a cell's value as text.
import { describe, expect, it } from 'vitest';
import { carSales } from '../data.js';
import { axisCaptions, flatDataSource, loadFlatDataSource, resultGrid, updated } from '../olap.js';

const $ = await loadFlatDataSource();

/**
 * A data source of the car sales with the sellers (all, then each seller) on the rows, the cars
 * (all, the brands, then their models) on the columns, and `measure` (Units, summed, or Interest,
 * averaged), initialized.
 */
function carDataSource(measure) {
    const utilities = $.ig.OlapUtilities.prototype;
    return flatDataSource({
        dataSource: carSales(),
        rows: '[SalesPerson].[Seller]',
        columns: '[VehicleModel].[Vehicle]',
        measures: `[Measures].[${measure}]`,
        metadata: {
            cube: {
                name: 'CubeName',
                caption: 'Cars Data',
                measuresDimension: {
                    caption: 'Measures Node',
                    measures: [
                        { caption: 'Units (Sum)', name: 'Units', aggregator: utilities.sumAggregator('Units') },
                        { caption: 'Interest (Avg)', name: 'Interest', aggregator: utilities.avgAggregator('Interest') },
                    ],
                },
                dimensions: [
                    {
                        caption: 'Vehicle Model', name: 'VehicleModel',
                        hierarchies: [{
                            caption: 'Vehicle', name: 'Vehicle',
                            levels: [
                                { name: 'AllCars', caption: 'All Cars', memberProvider: () => 'All Cars' },
                                { name: 'Brands', caption: 'Brands', memberProvider: (item) => item.Vehicle.Brand },
                                { name: 'Models', caption: 'Models', memberProvider: (item) => item.Vehicle.Model },
                            ],
                        }],
                    },
                    {
                        caption: 'Sales Person', name: 'SalesPerson',
                        hierarchies: [{
                            caption: 'Seller', name: 'Seller',
                            levels: [
                                { name: 'AllCars', caption: 'All Cars', memberProvider: () => 'All Cars' },
                                { name: 'Sellers', caption: 'Sellers', memberProvider: (item) => item.Seller },
                            ],
                        }],
                    },
                ],
            },
        },
    });
}

const SELLERS = ['All Cars', 'AlanS', 'EdwardE', 'JennyC', 'JohnD', 'LidiaP', 'MaryJ', 'PeterB'];

describe('igOlapFlatDataSource: aggregators', () => {
    it('sums the units of the sales of each seller and car with sumAggregator', async () => {
        const dataSource = await carDataSource('Units');

        // All Cars on the columns (its brands) and on the rows (the sellers), then each brand (its models).
        dataSource.expandTupleMember('Axis0', 0, 0);
        dataSource.expandTupleMember('Axis1', 0, 0);
        let result = await updated(dataSource);
        const tuples = result.axes().item(0).tuples().count();
        for (let index = 1; index < tuples; index++) {
            dataSource.expandTupleMember('Axis0', index, 0);
            result = await updated(dataSource);
        }

        expect(axisCaptions(result, 0).flat()).toEqual([
            'All Cars', 'Vw', 'Mercedes', 'Hyundai', 'Renault', 'Opel', 'Ford', 'Ferrari',
            'Polo', 'Bora', 'C200', 'Sonata', 'Elantra', 'Laguna', 'Vectra', 'Corsa', 'Fiesta', 'Enzo',
        ]);
        expect(axisCaptions(result, 1).flat()).toEqual(SELLERS);
        expect(resultGrid(result)).toEqual([
            ['710', '155', '40', '45', '185', '155', '40', '90', '105', '50', '40', '20', '25', '185', '120', '35', '40', '90'],
            ['100', '100', null, null, null, null, null, null, '50', '50', null, null, null, null, null, null, null, null],
            ['40', null, '40', null, null, null, null, null, null, null, '40', null, null, null, null, null, null, null],
            ['80', null, null, '45', '35', null, null, null, null, null, null, '20', '25', '35', null, null, null, null],
            ['80', '55', null, null, null, '25', null, null, '55', null, null, null, null, null, '25', null, null, null],
            ['130', null, null, null, null, null, '40', '90', null, null, null, null, null, null, null, null, '40', '90'],
            ['130', null, null, null, null, '130', null, null, null, null, null, null, null, null, '95', '35', null, null],
            ['150', null, null, null, '150', null, null, null, null, null, null, null, null, '150', null, null, null, null],
        ]);
    });

    it('averages the interest of the sales of each seller with avgAggregator, to two decimals, leaving out sales without one', async () => {
        const dataSource = await carDataSource('Interest');

        // All Cars on the rows: the sellers.
        dataSource.expandTupleMember('Axis1', 0, 0);
        const result = await updated(dataSource);

        expect(axisCaptions(result, 0).flat()).toEqual(['All Cars']);
        expect(axisCaptions(result, 1).flat()).toEqual(SELLERS);
        // EdwardE's only sale has no interest, so his cell has no value.
        expect(resultGrid(result)).toEqual([['850.87'], ['265.50'], [null], ['628.00'], ['1468.50'], ['720.55'], ['505.15'], ['505.15']]);
    });
});
