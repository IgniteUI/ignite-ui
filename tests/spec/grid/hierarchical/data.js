// Test data for the igHierarchicalGrid specs. Every export returns fresh objects: the grids write
// into the data they are bound to (generated keys, added rows).

const wrap = (records) => ({ Records: records, TotalRecordsCount: 0, Metadata: null, Summaries: null });
const date = (day) => `${day}T00:00:00`;

// The 13 sales people of the AdventureWorks sample: [SalesPersonID, TerritoryID, Bonus, SalesLastYear].
const SALES_PEOPLE = new Map([
    [276, [4, 2000, 1439156.0291]], [277, [3, 2500, 1997186.2037]], [278, [6, 500, 1620276.8966]],
    [279, [5, 6700, 1849640.9418]], [280, [1, 5000, 1927059.178]], [281, [4, 3550, 2073505.9999]],
    [282, [6, 5000, 2038234.6549]], [283, [1, 3500, 1371635.3158]], [285, [10, 5150, 1635823.3967]],
    [286, [7, 985, 2396539.7601]], [287, [1, 3900, 0]], [289, [8, 75, 1307949.7917]],
    [290, [9, 5650, 2278548.9776]],
]);

// The 25 customers: [CustomerID, TerritoryID, addresses, sales people], where an address is
// [AddressID, AddressTypeID, day, contacts] and a contact is [ContactID, has a credit card].
const CUSTOMERS = [
    [1, 1, [[832, 3, '2001-08-01', [[322, true]]]], [280, 283, 287]],
    [2, 1, [[297, 5, '2002-08-01', [[369, true], [791, false]]], [833, 3, '2002-08-01', [[369, true], [791, false]]]], [280, 283, 287]],
    [3, 4, [[559, 3, '2001-09-01', [[176, true], [916, false]]]], [276, 281]],
    [4, 4, [[560, 3, '2002-07-01', [[321, true]]], [11380, 5, '2002-07-01', [[321, true]]]], [276, 281]],
    [5, 4, [[988, 3, '2002-09-01', [[368, true], [792, false]]]], [276, 281]],
    [6, 4, [[989, 3, '2003-09-01', [[177, true], [917, false]]]], [276, 281]],
    [7, 1, [[990, 3, '2002-07-01', [[320, true]]]], [280, 283, 287]],
    [8, 5, [[908, 3, '2003-08-01', [[367, true], [793, false]]]], [279]],
    [9, 5, [[909, 3, '2002-11-01', [[165, true], [918, false]]]], [279]],
    [10, 6, [[445, 3, '2002-09-01', [[319, true]]]], [278, 282]],
    [11, 6, [[446, 3, '2001-08-01', [[366, true], [794, false]]]], [278, 282]],
    [12, 6, [[447, 3, '2002-08-01', [[166, true], [919, false]]]], [278, 282]],
    [13, 7, [[675, 3, '2002-08-01', [[72, false]]]], [286]],
    [14, 8, [[715, 3, '2003-09-01', [[365, true], [795, false]]]], [289]],
    [15, 9, [[405, 3, '2003-09-01', [[167, true], [920, false]]]], [290]],
    [16, 10, [[635, 3, '2002-09-01', [[71, true]]]], [285]],
    [17, 5, [[755, 3, '2001-07-01', [[364, true], [796, false]]]], [279]],
    [18, 3, [[756, 3, '2001-08-01', [[521, true], [921, false]]]], [277]],
    [19, 1, [[11, 5, '2003-04-01', [[70, true]]], [834, 3, '2003-04-01', [[70, true]]]], [280, 283, 287]],
    [20, 1, [[835, 3, '2001-09-01', [[363, true], [797, false]]]], [280, 283, 287]],
    [21, 4, [[561, 3, '2002-09-01', [[522, true], [922, false]]]], [276, 281]],
    [22, 3, [[562, 3, '2001-08-01', [[102, true]]]], [277]],
    [23, 4, [[991, 3, '2002-09-01', [[362, true], [798, false]]]], [276, 281]],
    [24, 4, [[992, 3, '2002-09-01', [[523, true], [923, false]]]], [276, 281]],
    [25, 4, [[993, 3, '2002-09-01', [[101, true]]]], [276, 281]],
];

function contact(customerId, [contactId, hasCreditCard], day) {
    return {
        CustomerID: customerId,
        ContactID: contactId,
        ContactTypeID: 11,
        rowguid: `contact-${contactId}`,
        ModifiedDate: date(day),
        ContactCreditCards: wrap(hasCreditCard ? [{ ContactID: contactId, CreditCardID: 10000 + contactId, ModifiedDate: date(day) }] : []),
    };
}

function salesPerson(id) {
    const [territoryId, bonus, salesLastYear] = SALES_PEOPLE.get(id);
    return {
        SalesPersonID: id,
        TerritoryID: territoryId,
        SalesQuota: 250000,
        Bonus: bonus,
        CommissionPct: 0.01,
        SalesYTD: 0,
        SalesLastYear: salesLastYear,
        rowguid: `sales-person-${id}`,
        ModifiedDate: date('2001-06-24'),
        SalesPersonQuotaHistories: wrap(['2001-07-01', '2001-10-01'].map((day) => ({
            SalesPersonID: id, QuotaDate: date(day), SalesQuota: '165000.0000', rowguid: `quota-${id}-${day}`, ModifiedDate: date('2001-05-17'),
        }))),
    };
}

/**
 * The AdventureWorks customers with their sales, four levels deep, in the shape the old pages bound
 * to (`adventureWorksCustomerSales.js`): `{ Records: [...] }`, and every child collection wrapped
 * the same way, so grids bind it with `responseDataKey: 'Records'`.
 *
 *   customer (CustomerID 1–25)
 *     CustomerAddresses (AddressID; customer 1 has 832)
 *       StoreContacts (ContactID)
 *         ContactCreditCards (CreditCardID)
 *     SalesPersons (SalesPersonID; customer 1 has 280, 283, 287)
 *       SalesPersonQuotaHistories (QuotaDate)
 */
export function customerSales() {
    return wrap(CUSTOMERS.map(([id, territoryId, addresses, salesPeople]) => ({
        CustomerID: id,
        TerritoryID: territoryId,
        AccountNumber: `AW${String(id).padStart(8, '0')}`,
        ModifiedDate: '2004-10-13T11:15:07.263',
        GeneratedSales: 7136.92 + id,
        CustomerAddresses: wrap(addresses.map(([addressId, typeId, day, contacts]) => ({
            CustomerID: id,
            AddressID: addressId,
            AddressTypeID: typeId,
            ModifiedDate: date(day),
            StoreContacts: wrap(contacts.map((c) => contact(id, c, day))),
        }))),
        SalesPersons: wrap(salesPeople.map(salesPerson)),
    })));
}

/** Two categories with their products, the small data set many bug reports came with. */
export function categories() {
    return [
        { Name: 'Food', Products: [{ Name: 'Bread', Quantity: 3 }, { Name: 'Pizza', Quantity: 4 }] },
        { Name: 'Beverages', Products: [{ Name: 'Milk', Quantity: 1 }, { Name: 'Fruit punch', Quantity: 4 }] },
    ];
}

/**
 * `count` bank transactions with their notes as child records, after a customer's report: every
 * third transaction has two notes. Transaction ids start at 84020000.
 */
export function transactions(count) {
    return Array.from({ length: count }, (_, index) => {
        const txnId = 84020000 + index;
        return {
            txnId,
            statementNarrative: `Payment ${index + 1}`,
            amount: 100 * (index + 1),
            currency: 'GBP',
            transactionDate: new Date(2016, 10, 1 + (index % 28)),
            categoryAlias: index % 2 ? 'Redemption' : 'Deposit',
            notes: index % 3 ? [] : [1, 2].map((n) => ({
                noteid: index * 10 + n, txnId, text: `Note ${n}`, user: 'tester', timestamp: '2016-11-28T12:22:38',
            })),
        };
    });
}
