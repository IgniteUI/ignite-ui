namespace IgniteUI.DevSamples.Models;

/// <summary>A customer with nested customers, the hierarchical data of the tree grid samples.</summary>
public sealed class Customer
{
    public int ID { get; set; }
    public string Name { get; set; } = "";
    public string Tel { get; set; } = "";
    public string Adress { get; set; } = "";
    public bool IsActive { get; set; }
    public IEnumerable<Customer>? MyCustomers { get; set; }
}

public sealed class CustomersViewModel
{
    public IEnumerable<Customer> Customers { get; set; } = [];
}

/// <summary>
/// The tree grid samples' data, generated as the old samples/treegrid/MVC project did (its controllers each had a
/// copy), except that the phone numbers no longer come from <see cref="Random"/>.
/// </summary>
public static class CustomerData
{
    /// <summary>Five customers; the first and third have nested customers.</summary>
    public static List<Customer> Small() =>
    [
        new() { ID = 1, Name = "John Smith", IsActive = true, Tel = "0123456789", Adress = "France", MyCustomers = Nested(1, 2) },
        new() { ID = 2, Name = "Bob Richards", IsActive = true, Tel = "0123456789", Adress = "France" },
        new() { ID = 3, Name = "Marge Wright", IsActive = true, Tel = "0123456789", Adress = "France", MyCustomers = Nested(3) },
        new() { ID = 4, Name = "Dwight Long", IsActive = true, Tel = "0123456789", Adress = "France" },
        new() { ID = 5, Name = "Amy Grant", IsActive = true, Tel = "0123456789", Adress = "France" },
    ];

    /// <summary>The five customers and a hundred more, enough to page.</summary>
    public static List<Customer> Large()
    {
        var list = Small();
        for (int i = 0; i < 100; i++)
        {
            list.Add(new Customer { ID = i + 5, Name = $"Name {i}", IsActive = true, Tel = "1234", Adress = $"address {i}", MyCustomers = Nested(1) });
        }
        return list;
    }

    /// <summary>
    /// The children of the customer at <paramref name="path"/> (primary keys separated by /, as the tree grid sends it
    /// when it loads on demand), or the top level for no path. A child with children of its own gets an empty list, so
    /// the grid shows it as expandable and asks for its children when it is expanded.
    /// </summary>
    public static List<Customer> ByPath(string? path)
    {
        IEnumerable<Customer> level = Large();
        if (!string.IsNullOrEmpty(path))
        {
            Customer? customer = null;
            foreach (string identifier in path.Split('/', StringSplitOptions.RemoveEmptyEntries))
            {
                customer = int.TryParse(identifier, out int id) ? level.SingleOrDefault(c => c.ID == id) : null;
                if (customer is null)
                {
                    return [];
                }
                level = customer.MyCustomers ?? [];
            }
        }
        var result = level.ToList();
        foreach (Customer c in result.Where(c => c.MyCustomers?.Any() == true))
        {
            c.MyCustomers = new List<Customer>();
        }
        return result;
    }

    private static List<Customer> Nested(int parentId, int depth = 0) =>
        Enumerable.Range(0, 5).Select(i => new Customer
        {
            ID = parentId * 10 + i,
            Name = $"myCustomers {i}",
            IsActive = i % 2 == 0,
            Tel = i.ToString(),
            Adress = $"address{i}",
            MyCustomers = depth > 0 ? Nested(parentId * 10 + i, depth - 1) : null,
        }).ToList();
}
