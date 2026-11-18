using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Globalization;
using System.IO;
using System.Linq;
using System.Text.Json;

namespace IgniteUI.SamplesBrowser.Application.Data
{
    /// <summary>
    /// The Northwind sample data, in memory.
    ///
    /// It used to be an Entity Framework 6 DbContext over the SQL Server files in App_Data/sampledata (attached
    /// to LocalDB or SQL Express). The samples only ever read it and copied what they needed into the session,
    /// so it is now loaded once per language from App_Data/northwind/{en,ja}.json, a JSON export of the same
    /// databases (binary columns left out), with the navigation properties wired up. No database is needed.
    ///
    /// The entities are shared by all requests: treat them as read-only. The samples' repositories map them
    /// to the models in Models/Northwind and keep per-visitor copies when a sample edits data.
    /// </summary>
    public class NorthwindContext
    {
        private static readonly ConcurrentDictionary<string, Lazy<NorthwindData>> _data =
            new ConcurrentDictionary<string, Lazy<NorthwindData>>(StringComparer.OrdinalIgnoreCase);

        /// <summary>The folder with the JSON files; set at startup (App_Data/northwind under the content root).</summary>
        public static string DataDirectory { get; set; }

        private readonly NorthwindData _db;

        /// <summary>The data in the language of the current request (Japanese for "ja", English otherwise).</summary>
        public NorthwindContext()
            : this(CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ja" ? "ja" : "en") { }

        public NorthwindContext(string language)
        {
            _db = _data.GetOrAdd(language, l => new Lazy<NorthwindData>(() => NorthwindData.Load(DataDirectory, l))).Value;
        }

        public IQueryable<CategoryEntity> Categories { get { return _db.Categories.AsQueryable(); } }
        public IQueryable<CustomerEntity> Customers { get { return _db.Customers.AsQueryable(); } }
        public IQueryable<EmployeeEntity> Employees { get { return _db.Employees.AsQueryable(); } }
        public IQueryable<OrderDetailEntity> Order_Details { get { return _db.OrderDetails.AsQueryable(); } }
        public IQueryable<OrderEntity> Orders { get { return _db.Orders.AsQueryable(); } }
        public IQueryable<ProductEntity> Products { get { return _db.Products.AsQueryable(); } }
        public IQueryable<ShipperEntity> Shippers { get { return _db.Shippers.AsQueryable(); } }
        public IQueryable<SupplierEntity> Suppliers { get { return _db.Suppliers.AsQueryable(); } }
        public IQueryable<InvoiceEntity> Invoices { get { return _db.Invoices.AsQueryable(); } }
        // Regions and Territories were never used by a sample and are not part of the export.
        public IQueryable<RegionEntity> Regions { get { return Enumerable.Empty<RegionEntity>().AsQueryable(); } }
        public IQueryable<TerritoryEntity> Territories { get { return Enumerable.Empty<TerritoryEntity>().AsQueryable(); } }

        private sealed class NorthwindData
        {
            public List<CategoryEntity> Categories { get; set; }
            public List<CustomerEntity> Customers { get; set; }
            public List<EmployeeEntity> Employees { get; set; }
            public List<ShipperEntity> Shippers { get; set; }
            public List<SupplierEntity> Suppliers { get; set; }
            public List<ProductEntity> Products { get; set; }
            public List<OrderEntity> Orders { get; set; }
            public List<OrderDetailEntity> OrderDetails { get; set; }
            public List<InvoiceEntity> Invoices { get; private set; }

            public static NorthwindData Load(string directory, string language)
            {
                if (string.IsNullOrEmpty(directory))
                    throw new InvalidOperationException("NorthwindContext.DataDirectory is not set.");

                string file = Path.Combine(directory, language + ".json");
                NorthwindData data;
                using (FileStream stream = File.OpenRead(file))
                {
                    data = JsonSerializer.Deserialize<NorthwindData>(stream);
                }
                data.Wire();
                return data;
            }

            /// <summary>Sets the navigation properties EF used to load, and builds the Invoices view.</summary>
            private void Wire()
            {
                var categories = Categories.ToDictionary(c => c.CategoryID);
                var customers = Customers.ToDictionary(c => c.CustomerID);
                var employees = Employees.ToDictionary(e => e.EmployeeID);
                var shippers = Shippers.ToDictionary(s => s.ShipperID);
                var suppliers = Suppliers.ToDictionary(s => s.SupplierID);
                var products = Products.ToDictionary(p => p.ProductID);
                var orders = Orders.ToDictionary(o => o.OrderID);

                foreach (EmployeeEntity employee in Employees)
                {
                    if (employee.ReportsTo.HasValue && employees.TryGetValue(employee.ReportsTo.Value, out EmployeeEntity manager))
                    {
                        employee.Employee = manager;
                        manager.Employees.Add(employee);
                    }
                }
                foreach (ProductEntity product in Products)
                {
                    if (product.CategoryID.HasValue && categories.TryGetValue(product.CategoryID.Value, out CategoryEntity category))
                    {
                        product.Category = category;
                        category.Products.Add(product);
                    }
                    if (product.SupplierID.HasValue && suppliers.TryGetValue(product.SupplierID.Value, out SupplierEntity supplier))
                    {
                        product.Supplier = supplier;
                        supplier.Products.Add(product);
                    }
                }
                foreach (OrderEntity order in Orders)
                {
                    if (order.CustomerID != null && customers.TryGetValue(order.CustomerID, out CustomerEntity customer))
                    {
                        order.Customer = customer;
                        customer.Orders.Add(order);
                    }
                    if (order.EmployeeID.HasValue && employees.TryGetValue(order.EmployeeID.Value, out EmployeeEntity employee))
                    {
                        order.Employee = employee;
                        employee.Orders.Add(order);
                    }
                    if (order.ShipVia.HasValue && shippers.TryGetValue(order.ShipVia.Value, out ShipperEntity shipper))
                    {
                        order.Shipper = shipper;
                        shipper.Orders.Add(order);
                    }
                }
                foreach (OrderDetailEntity detail in OrderDetails)
                {
                    if (orders.TryGetValue(detail.OrderID, out OrderEntity order))
                    {
                        detail.Order = order;
                        order.OrderDetails.Add(detail);
                    }
                    if (products.TryGetValue(detail.ProductID, out ProductEntity product))
                    {
                        detail.Product = product;
                        product.OrderDetails.Add(detail);
                    }
                }

                // The Northwind "Invoices" view.
                Invoices = OrderDetails
                    .Where(d => d.Order != null && d.Product != null)
                    .Select(d => new InvoiceEntity
                    {
                        ShipName = d.Order.ShipName,
                        ShipAddress = d.Order.ShipAddress,
                        ShipCity = d.Order.ShipCity,
                        ShipRegion = d.Order.ShipRegion,
                        ShipPostalCode = d.Order.ShipPostalCode,
                        ShipCountry = d.Order.ShipCountry,
                        CustomerID = d.Order.CustomerID,
                        Address = d.Order.Customer?.Address,
                        City = d.Order.Customer?.City,
                        Region = d.Order.Customer?.Region,
                        PostalCode = d.Order.Customer?.PostalCode,
                        Country = d.Order.Customer?.Country,
                        Salesperson = d.Order.Employee != null ? d.Order.Employee.FirstName + " " + d.Order.Employee.LastName : null,
                        OrderID = d.OrderID,
                        OrderDate = d.Order.OrderDate,
                        RequiredDate = d.Order.RequiredDate,
                        ShippedDate = d.Order.ShippedDate,
                        ProductID = d.ProductID,
                        ProductName = d.Product.ProductName,
                        UnitPrice = d.UnitPrice,
                        Quantity = d.Quantity,
                        Discount = d.Discount,
                        ExtendedPrice = Math.Round(d.UnitPrice * d.Quantity * (1 - (decimal)d.Discount) / 100, 4) * 100,
                        Freight = d.Order.Freight,
                    })
                    .ToList();
            }
        }
    }
}
