using IgniteUI.SamplesBrowser.Application;
using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Models.Northwind;
using System;
using System.Collections.Generic;
using System.Linq;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
    /// <summary>
    /// Maps the Northwind entities to the models the samples use. These were AutoMapper configurations; the
    /// mappings are written out instead (AutoMapper's current versions are commercially licensed, and these
    /// are a handful of assignments).
    /// </summary>
    public class RepositoryMapping
    {
        public AppUrlHelper PathHelper;

        #region Northwind

        public IEnumerable<Product> MapProducts(IEnumerable<ProductEntity> products)
        {
            return products.Select(s => new Product
            {
                ID = s.ProductID,
                ProductName = s.ProductName,
                SupplierID = s.SupplierID,
                CategoryID = s.CategoryID,
                QuantityPerUnit = s.QuantityPerUnit,
                UnitPrice = s.UnitPrice,
                UnitsInStock = s.UnitsInStock,
                UnitsOnOrder = s.UnitsOnOrder,
                ReorderLevel = s.ReorderLevel,
                Discontinued = s.Discontinued,
                SupplierName = s.Supplier?.CompanyName,
                CategoryName = s.Category?.CategoryName,
                Rating = new Random(s.ProductID).Next(5),
                CategoryImageUrl = s.CategoryID.HasValue ? PathHelper.FullCategoryImagePath(s.CategoryID.Value) : null,
            }).ToList();
        }

        public IEnumerable<Category> MapCategories(IEnumerable<CategoryEntity> categories)
        {
            return categories.Select(s => new Category
            {
                ID = s.CategoryID,
                CategoryName = s.CategoryName,
                Description = s.Description,
                ProductCount = s.Products.Count,
                ImageUrl = PathHelper.FullCategoryImagePath(s.CategoryID),
                Products = MapProducts(s.Products),
            }).ToList();
        }

        public IEnumerable<Employee> MapEmployees(IEnumerable<EmployeeEntity> employees)
        {
            string formatString = EmployeeNameFormat();
            return employees.Select(s => MapEmployee(s, formatString)).ToList();
        }

        private Employee MapEmployee(EmployeeEntity s, string formatString)
        {
            return new Employee
            {
                ID = s.EmployeeID,
                Name = string.Format(formatString, s.FirstName, s.LastName),
                Title = s.Title,
                TitleOfCourtesy = s.TitleOfCourtesy,
                BirthDate = s.BirthDate.HasValue ? s.BirthDate.Value.Date.ToShortDateString() : null,
                HireDate = s.HireDate.HasValue ? s.HireDate.Value.Date.ToShortDateString() : null,
                Address = s.Address,
                City = s.City,
                Region = s.Region,
                PostalCode = s.PostalCode,
                Country = s.Country,
                HomePhone = s.HomePhone,
                Extension = s.Extension,
                Notes = s.Notes,
                Supervisor = s.Employee != null ? string.Format(formatString, s.Employee.FirstName, s.Employee.LastName) : null,
                ImageUrl = PathHelper.FullEmployeeImagePath(s.EmployeeID),
                Employees = s.Employees.Select(e => MapEmployee(e, formatString)).ToList(),
            };
        }

        public IEnumerable<Customer> MapCustomers(IEnumerable<CustomerEntity> customers)
        {
            return customers.Select(s => new Customer
            {
                ID = s.CustomerID,
                CompanyName = s.CompanyName,
                ContactName = s.ContactName,
                ContactTitle = s.ContactTitle,
                Address = s.Address,
                City = s.City,
                Region = s.Region,
                PostalCode = s.PostalCode,
                Country = s.Country,
                Phone = s.Phone,
                Fax = s.Fax,
                Orders = MapOrders(s.Orders),
            }).ToList();
        }

        public IEnumerable<Invoice> MapInvoices(IEnumerable<InvoiceEntity> invoices)
        {
            return invoices.Select(s => new Invoice
            {
                ShipName = s.ShipName,
                ShipAddress = s.ShipAddress,
                ShipCity = s.ShipCity,
                ShipRegion = s.ShipRegion,
                ShipPostalCode = s.ShipPostalCode,
                ShipCountry = s.ShipCountry,
                CustomerID = s.CustomerID,
                Address = s.Address,
                City = s.City,
                Region = s.Region,
                PostalCode = s.PostalCode,
                Country = s.Country,
                Salesperson = s.Salesperson,
                OrderID = s.OrderID,
                OrderDate = s.OrderDate,
                RequiredDate = s.RequiredDate,
                ShippedDate = s.ShippedDate,
                ProductID = s.ProductID,
                ProductName = s.ProductName,
                UnitPrice = s.UnitPrice,
                Quantity = s.Quantity,
                Discount = s.Discount,
                ExtendedPrice = s.ExtendedPrice,
                Freight = s.Freight,
            }).ToList();
        }

        public IEnumerable<Order> MapOrders(IEnumerable<OrderEntity> orders)
        {
            string formatString = EmployeeNameFormat();
            return orders.Select(s => new Order
            {
                OrderID = s.OrderID,
                CustomerID = s.CustomerID,
                EmployeeID = s.EmployeeID,
                OrderDate = s.OrderDate,
                RequiredDate = s.RequiredDate,
                ShippedDate = s.ShippedDate,
                ShipVia = s.ShipVia,
                Freight = s.Freight,
                ShipName = s.ShipName,
                ShipAddress = s.ShipAddress,
                ShipCity = s.ShipCity,
                ShipRegion = s.ShipRegion,
                ShipPostalCode = s.ShipPostalCode,
                ShipCountry = s.ShipCountry,
                ContactName = s.Customer?.ContactName,
                EmployeeName = s.Employee != null ? string.Format(formatString, s.Employee.FirstName, s.Employee.LastName) : null,
                ShipperID = s.Shipper != null ? s.Shipper.ShipperID : 0,
                ShipperName = s.Shipper?.CompanyName,
                TotalPrice = s.OrderDetails.Sum(od => od.UnitPrice * od.Quantity),
                TotalItems = s.OrderDetails.Sum(od => (int)od.Quantity),
            }).ToList();
        }

        #endregion Northwind

        private string EmployeeNameFormat()
        {
            // Japanese names are family name first.
            return (PathHelper.Resources.Culture == "JA") ? "{1} {0}" : "{0} {1}";
        }

        public RepositoryMapping()
        {
            PathHelper = SamplesBrowserContext.GetService<AppUrlHelper>();
        }
    }
}
