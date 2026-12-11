// Prices for the financial charts of the zoombar specs: a function that returns a fresh copy.

const PRICES = [
    [1000, 1025.25, 970.25, 1025], [1025, 1062.25, 1006.25, 1057], [1057, 1078.5, 1019, 1058], [1058, 1079.75, 1027.5, 1072],
    [1072, 1098, 1048, 1056], [1056, 1072.5, 1026.75, 1043], [1043, 1062.5, 1024.25, 1029], [1029, 1063.5, 999.5, 1011],
    [1011, 1037.75, 996, 1027], [1027, 1062, 997, 1026], [1026, 1041.5, 998.5, 1006], [1006, 1035.25, 978.5, 1018],
    [1018, 1035.75, 990, 1020], [1020, 1050, 1003.25, 1049], [1049, 1062.75, 1027.5, 1034], [1034, 1054.5, 1011.75, 1022],
    [1022, 1046, 994.25, 1021], [1021, 1056.25, 982.75, 1001], [1001, 1017, 979, 1014], [1014, 1037.75, 982.25, 1008],
];

/** Twenty days of open, high, low and close prices from 2 January 2010, with the date as text. */
export function financialRecords() {
    return PRICES.map(([Open, High, Low, Close], i) => ({ Index: i, Open, High, Low, Close, DateString: `1/${i + 2}/2010` }));
}
