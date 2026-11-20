// The records of the igGridMultiColumnHeaders specs. The functions return fresh objects.

const CUSTOMERS = [
    ['ALFKI', 'Alfreds Futterkiste', 'Maria Anders', 'Sales Representative', 'Obere Str. 57', 'Berlin', '12209', 'Germany'],
    ['ANATR', 'Ana Trujillo Emparedados y helados', 'Ana Trujillo', 'Owner', 'Avda. de la Constitución 2222', 'México D.F.', '05021', 'Mexico'],
    ['ANTON', 'Antonio Moreno Taquería', 'Antonio Moreno', 'Owner', 'Mataderos  2312', 'México D.F.', '05023', 'Mexico'],
    ['AROUT', 'Around the Horn', 'Thomas Hardy', 'Sales Representative', '120 Hanover Sq.', 'London', 'WA1 1DP', 'UK'],
    ['BERGS', 'Berglunds snabbköp', 'Christina Berglund', 'Order Administrator', 'Berguvsvägen  8', 'Luleå', 'S-958 22', 'Sweden'],
];

/** Five Northwind customers. */
export function customers() {
    return CUSTOMERS.map(([CustomerID, CompanyName, ContactName, ContactTitle, Address, City, PostalCode, Country]) => ({
        CustomerID, CompanyName, ContactName, ContactTitle, Address, City, PostalCode, Country,
    }));
}
