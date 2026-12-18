// Data for the igPivotGrid specs: the sales and the cube of the page the old browser tests of the pivot
// grid (SpecFlow, pivotGrid-basic.feature) ran on. Functions return fresh objects, because
// igOlapFlatDataSource writes into the options it is given.

const SALES = [
    ['Stanley Brooker', '01/01/2012', 282],
    ['Elisa Longbottom', '01/05/2013', 296],
    ['Lydia Burson', '01/06/2011', 68],
    ['David Haley', '04/07/2012', 293],
    ['John Smith', '12/08/2012', 240],
    ['Larry Lieb', '05/12/2011', 456],
    ['Walter Pang', '02/19/2013', 492],
];

/** Seven sales, one per seller: 815 units in 2012, 788 in 2013 and 524 in 2011, 2127 in all. */
export function sales() {
    return SALES.map(([SellerName, Date, UnitsSold]) => ({ SellerName, Date, UnitsSold }));
}

/**
 * The cube of the sales: the measure Units Sold, a sum; the hierarchy Seller (All Sellers, then the
 * sellers); and the hierarchy Date (All Periods, then years, quarters, months and days).
 */
export function salesMetadata() {
    const olap = window.jQuery.ig.OlapUtilities.prototype;
    return {
        cube: {
            name: 'Sales',
            caption: 'Sales',
            measuresDimension: {
                caption: 'Measures',
                measures: [{ caption: 'Units Sold', name: 'UnitsSold', aggregator: olap.sumAggregator('UnitsSold') }],
            },
            dimensions: [
                {
                    caption: 'Seller', name: 'Seller',
                    hierarchies: [{
                        caption: 'Seller', name: 'Seller',
                        levels: [
                            { name: 'AllSellers', caption: 'All Sellers', memberProvider: () => 'All Sellers' },
                            { name: 'SellerName', caption: 'Seller Name', memberProvider: (sale) => sale.SellerName },
                        ],
                    }],
                },
                {
                    caption: 'Date', name: 'Date',
                    hierarchies: [olap.getDateHierarchy('Date', ['year', 'quarter', 'month', 'date'], 'Dates', 'Date', ['Year', 'Quarter', 'Month', 'Day'], 'All Periods')],
                },
            ],
        },
    };
}
