using AutoMapper;
using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Models.Northwind;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
    public class RepositoryMapping
    {
        public AppUrlHelper PathHelper;
        #region Northwind
        public MapperConfiguration MapProducts()
        {
            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<ProductEntity, Product>()
                    .ForMember(d => d.ID, m => m.MapFrom(s => s.ProductID))
                    .ForMember(d => d.SupplierName, m => m.MapFrom(s => s.Supplier.CompanyName))
                    .ForMember(d => d.CategoryName, m => m.MapFrom(s => s.Category.CategoryName))
                    .ForMember(d => d.Rating, m => m.MapFrom(s => new Random(s.ProductID).Next(5)))
                    .ForMember(d => d.CategoryImageUrl, m => m.MapFrom(s => PathHelper.FullCategoryImagePath(s.Category.CategoryID)));
            });
            return configuration;
        }

        public MapperConfiguration MapCategories()
        {
            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<CategoryEntity, Category>()
                    .ForMember(d => d.ID, m => m.MapFrom(s => s.CategoryID))
                    .ForMember(d => d.ProductCount, m => m.MapFrom(s => s.Products.Count))
                    .ForMember(d => d.ImageUrl, m => m.MapFrom(s => PathHelper.FullCategoryImagePath(s.CategoryID)))
                    .ForMember(d => d.Products, m => m.MapFrom(s => s.Products));
                cfg.CreateMap<ProductEntity, Product>();
            });
            return configuration;
        }

        public MapperConfiguration MapEmployees()
        {
            string culture = PathHelper.Resources.Culture;
            string formatString = (culture == "JA") ? "{1} {0}" : "{0} {1}";
            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<EmployeeEntity, Employee>()
                    .ForMember(d => d.ID, m => m.MapFrom(s => s.EmployeeID))
                    .ForMember(d => d.Name, m => m.MapFrom(s => string.Format(formatString, s.FirstName, s.LastName)))
                    .ForMember(d => d.Supervisor, m => m.MapFrom(s => string.Format(formatString,
                        s.Employee.FirstName, s.Employee.LastName)))
                    .ForMember(d => d.ImageUrl, m => m.MapFrom(s => PathHelper.FullEmployeeImagePath(s.EmployeeID)))
                    .ForMember(d => d.HireDate, m => m.MapFrom(s => s.HireDate.Value.Date.ToShortDateString()))
                    .ForMember(d => d.BirthDate, m => m.MapFrom(s => s.BirthDate.Value.Date.ToShortDateString()))
                    .ForMember(d => d.Employees, m => m.MapFrom(s => s.Employees));
            });
            return configuration;
        }

        public MapperConfiguration MapCustomers()
        {
            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<CustomerEntity, Customer>()
                    .ForMember(d => d.ID, m => m.MapFrom(s => s.CustomerID))
                    .ForMember(d => d.Orders, m => m.MapFrom(s => s.Orders));
                cfg.CreateMap<OrderEntity, Order>();
            });
            return configuration;
        }

        public MapperConfiguration MapInvoices()
        {
            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<InvoiceEntity, Invoice>();
            });
            return configuration;
        }

        public MapperConfiguration MapOrders()
        {
            Func<OrderEntity, decimal> orderTotalMethod = (OrderEntity order) =>
            {

                decimal total = 0;

                foreach (var od in order.OrderDetails)
                {
                    total = total + (od.UnitPrice * od.Quantity);
                }

                return total;
            };

            Func<OrderEntity, int> unitTotalMethod = (OrderEntity order) =>
            {
                int total = 0;

                foreach (var od in order.OrderDetails)
                {
                    total = total + od.Quantity;
                }

                return total;
            };

            string culture = PathHelper.Resources.Culture;
            string formatString = (culture == "JA") ? "{1} {0}" : "{0} {1}";

            var configuration = new MapperConfiguration(cfg =>
            {
                cfg.CreateMap<OrderEntity, Order>()
                    .ForMember(d => d.ContactName, m => m.MapFrom(s => s.Customer.ContactName))
                    .ForMember(d => d.EmployeeName, m => m.MapFrom(s => string.Format(formatString, s.Employee.FirstName, s.Employee.LastName)))
                    .ForMember(d => d.ShipperID, m => m.MapFrom(s => s.Shipper.ShipperID))
                    .ForMember(d => d.ShipperName, m => m.MapFrom(s => s.Shipper.CompanyName))
                    .ForMember(d => d.TotalPrice, m => m.MapFrom(s => orderTotalMethod(s)))
                    .ForMember(d => d.TotalItems, m => m.MapFrom(s => unitTotalMethod(s)));
            });
            return configuration;

        }

        #endregion Northwind

        public RepositoryMapping()
        {
            Config cfg = new Config();
            FileSystemHelper fs = new FileSystemHelper(cfg);
            ResourceStrings r = new ResourceStrings(cfg);
            PathHelper = new AppUrlHelper(fs, r);
        }
    }
}
