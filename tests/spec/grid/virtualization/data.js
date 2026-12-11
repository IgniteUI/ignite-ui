// Records for the virtualization specs, built fresh for every grid. Each value carries the record's
// number, so a row that shows the wrong record shows it in its text.

/**
 * The names of the old page: four of them break over two or three lines, so rows have three
 * different heights, which is what continuous virtualization has to cope with.
 */
const NAMES = [
    'Ivan<br/>Krassimirov<br/>Ivanov', 'Dani<br/>Dankova', 'Bojidar<br/>Cherkezov', 'Rossen<br/>Nikolov',
    'Lubo', 'Veli', 'Jordan', 'Angel', 'Niki',
];

/** The name of contact `id` (1, 2, …): the names in turn. */
export function contactName(id) {
    return NAMES[(id - 1) % NAMES.length];
}

/**
 * `count` contacts with the fields of the old page: ID 1…count, a name (contactName), Field1…Field8
 * (`field1_<ID>`, …), the product fields of the multi-row layouts, and `addresses` child records each
 * (ID 0…, Address `Address <contact ID>.<address ID>`).
 */
export function contacts(count, { addresses = 0 } = {}) {
    return Array.from({ length: count }, (_, index) => {
        const id = index + 1;
        const contact = { ID: id, Name: contactName(id) };
        for (let field = 1; field <= 8; field++) {
            contact[`Field${field}`] = `field${field}_${id}`;
        }
        return {
            ...contact,
            ProductID: id,
            UnitsInStock: id + 1000,
            ProductDescription: `Model ${id}`,
            UnitPrice: id + 100,
            DateAdded: new Date(2020, 0, id),
            InStock: id % 2 === 1,
            Addresses: Array.from({ length: addresses }, (__, address) => ({ ID: address, Address: `Address ${id}.${address}` })),
        };
    });
}

/** `count` products with a time of day: ProductID 1…count, UnitsInStock, and TimeAdded at `<ID mod 24>:<ID mod 60>`. */
export function timedProducts(count) {
    return Array.from({ length: count }, (_, index) => {
        const id = index + 1;
        return { ProductID: id, UnitsInStock: `${id * 2} units`, TimeAdded: new Date(1970 + id, id % 11, (id % 28) + 1, id % 24, id % 60, id % 59) };
    });
}
