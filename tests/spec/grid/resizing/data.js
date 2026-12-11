// Test data for the igGridResizing specs. Every export returns fresh objects: the grid writes into
// its column definitions, and igGridUpdating into the records it is bound to.

/**
 * The first 40 products of the AdventureWorks sample data the old QUnit page used, with the fields
 * the specs show. All of them cost 0.0000 and went on sale on 1998-06-01.
 */
const PRODUCTS = [
    [1, 'Adjustable Race', 'AR-5381', false, false, null, 1000, 750, 0],
    [2, 'Bearing Ball', 'BA-8327', false, false, null, 1000, 750, 0],
    [3, 'BB Ball Bearing', 'BE-2349', true, false, null, 800, 600, 1],
    [4, 'Headset Ball Bearings', 'BE-2908', false, false, null, 800, 600, 0],
    [316, 'Blade', 'BL-2036', true, false, null, 800, 600, 1],
    [317, 'LL Crankarm', 'CA-5965', false, false, 'Black', 500, 375, 0],
    [318, 'ML Crankarm', 'CA-6738', false, false, 'Black', 500, 375, 0],
    [319, 'HL Crankarm', 'CA-7457', false, false, 'Black', 500, 375, 0],
    [320, 'Chainring Bolts', 'CB-2903', false, false, 'Silver', 1000, 750, 0],
    [321, 'Chainring Nut', 'CN-6137', false, false, 'Silver', 1000, 750, 0],
    [322, 'Chainring', 'CR-7833', false, false, 'Black', 1000, 750, 0],
    [323, 'Crown Race', 'CR-9981', false, false, null, 1000, 750, 0],
    [324, 'Chain Stays', 'CS-2812', true, false, null, 1000, 750, 1],
    [325, 'Decal 1', 'DC-8732', false, false, null, 1000, 750, 0],
    [326, 'Decal 2', 'DC-9824', false, false, null, 1000, 750, 0],
    [327, 'Down Tube', 'DT-2377', true, false, null, 800, 600, 1],
    [328, 'Mountain End Caps', 'EC-M092', true, false, null, 1000, 750, 1],
    [329, 'Road End Caps', 'EC-R098', true, false, null, 1000, 750, 1],
    [330, 'Touring End Caps', 'EC-T209', true, false, null, 1000, 750, 1],
    [331, 'Fork End', 'FE-3760', true, false, null, 800, 600, 1],
    [332, 'Freewheel', 'FH-2981', false, false, 'Silver', 500, 375, 0],
    [341, 'Flat Washer 1', 'FW-1000', false, false, null, 1000, 750, 0],
    [342, 'Flat Washer 6', 'FW-1200', false, false, null, 1000, 750, 0],
    [343, 'Flat Washer 2', 'FW-1400', false, false, null, 1000, 750, 0],
    [344, 'Flat Washer 9', 'FW-3400', false, false, null, 1000, 750, 0],
    [345, 'Flat Washer 4', 'FW-3800', false, false, null, 1000, 750, 0],
    [346, 'Flat Washer 3', 'FW-5160', false, false, null, 1000, 750, 0],
    [347, 'Flat Washer 8', 'FW-5800', false, false, null, 1000, 750, 0],
    [348, 'Flat Washer 5', 'FW-7160', false, false, null, 1000, 750, 0],
    [349, 'Flat Washer 7', 'FW-9160', false, false, null, 1000, 750, 0],
    [350, 'Fork Crown', 'FC-3654', true, false, null, 800, 600, 1],
    [351, 'Front Derailleur Cage', 'FC-3982', false, false, 'Silver', 800, 600, 0],
    [352, 'Front Derailleur Linkage', 'FL-2301', false, false, 'Silver', 800, 600, 0],
    [355, 'Guide Pulley', 'GP-0982', false, false, null, 800, 600, 0],
    [356, 'LL Grip Tape', 'GT-0820', false, false, null, 800, 600, 0],
    [357, 'ML Grip Tape', 'GT-1209', false, false, null, 800, 600, 0],
    [358, 'HL Grip Tape', 'GT-2908', false, false, null, 800, 600, 0],
    [359, 'Thin-Jam Hex Nut 9', 'HJ-1213', false, false, null, 1000, 750, 0],
    [360, 'Thin-Jam Hex Nut 10', 'HJ-1220', false, false, null, 1000, 750, 0],
    [361, 'Thin-Jam Hex Nut 1', 'HJ-1420', false, false, null, 1000, 750, 0],
];

/** The 40 products described above. */
export function products() {
    return PRODUCTS.map(([ProductID, Name, ProductNumber, MakeFlag, FinishedGoodsFlag, Color, SafetyStockLevel,
        ReorderPoint, DaysToManufacture]) => ({
        ProductID, Name, ProductNumber, MakeFlag, FinishedGoodsFlag, Color, SafetyStockLevel, ReorderPoint,
        StandardCost: '0.0000', ListPrice: '0.0000', DaysToManufacture, SellStartDate: '1998-06-01T00:00:00',
    }));
}
