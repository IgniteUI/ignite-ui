// The records of the templating specs: the first products and the movies of the old QUnit page. The
// functions return fresh objects.

const PRODUCTS = [
    [1, 385, 'hcupquwaf oh', 358.74353459046387, '2004-06-20T20:18:20.469'],
    [2, 602, 'eliyoqfqfei', 140.2894189303226, '2000-02-21T22:56:16.331'],
    [3, 608, 'vduejuievck', 567.43131092164253, '2002-04-21T09:06:07.142'],
    [4, 402, 'kdargy', 785.99307722691128, '2001-03-27T03:57:27.373'],
    [5, 338, 'wdilltsp', 157.42114473014192, '2006-02-28T21:22:04.059'],
    [6, 163, 'je uflu', 178.17069924351324, '1996-10-24T06:51:53.93'],
];

/** Six products. `DateAdded` is an ISO date string without a time zone, as the old page had it. */
export function products() {
    return PRODUCTS.map(([ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded]) => ({
        ProductID, UnitsInStock, ProductDescription, UnitPrice, DateAdded,
    }));
}

/** The products in the response shape the old page bound to (`responseDataKey: 'Products'`). */
export function productsResponse() {
    return { Products: products(), Metadata: {} };
}

/** The product columns, without templates. */
export function productColumns() {
    return [
        { headerText: 'ID', key: 'ProductID', dataType: 'number', width: '48px' },
        { headerText: 'Units in Stock', key: 'UnitsInStock', dataType: 'number', width: '108px' },
        { headerText: 'Product Description', key: 'ProductDescription', dataType: 'string', width: '138px' },
        { headerText: 'Unit Price', key: 'UnitPrice', dataType: 'number', width: '138px' },
        { headerText: 'Date Added', key: 'DateAdded', dataType: 'date', width: '123px' },
    ];
}

/** Three movies; the last one has no languages. */
export function movies() {
    return [
        {
            Sname: 'The Red Violin', ReleaseYear: new Date(1998), Director: 'François Girard', FirstMovie: true, Price: 1203.3,
            Languages: [{ Name: 'English' }, { Name: 'French' }],
        },
        {
            Sname: 'Eyes Wide Shut', ReleaseYear: new Date(1999), Director: 'Stanley Kubrick', FirstMovie: false, Price: 213.4,
            Languages: [{ Name: 'French' }, { Name: 'Mandarin' }, { Name: 'Spanish' }],
        },
        {
            Sname: 'The Inheritance', ReleaseYear: new Date(1976), Director: 'Mauro Bolognini', FirstMovie: false, Price: 123,
            Languages: [],
        },
    ];
}
