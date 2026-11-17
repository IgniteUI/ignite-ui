using AutoMapper;
using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Models.Northwind;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
	public static class RepositoryFactory
	{
		#region Northwind
		public static ItemRepository<Product> GetProductRepository()
		{
			GetRepositoryMapping().MapProducts();

			IEnumerable<Product> products;
			string sessionKey = GetSessionKey(typeof(Product));
			var session = HttpContext.Current.Session[sessionKey];

			if (session != null)
				products = session as IEnumerable<Product>;
			else
			{
				var mapper = GetRepositoryMapping().MapProducts().CreateMapper();
                var data = new NorthwindContext().Products.ToList();
                products = mapper.Map<IEnumerable<ProductEntity>, IEnumerable<Product>>(data);
			}

			return new ItemRepository<Product>(products, sessionKey);
		}

		public static ItemRepository<Employee> GetEmployeeRepository()
		{
			var mapper = GetRepositoryMapping().MapEmployees().CreateMapper();

			IEnumerable<Employee> employees;
			string sessionKey = GetSessionKey(typeof(Employee));
			var session = HttpContext.Current.Session[sessionKey];

			if (session != null)
				employees = session as IEnumerable<Employee>;
			else
				employees = mapper.Map<IEnumerable<EmployeeEntity>, IEnumerable<Employee>>(
					new NorthwindContext().Employees.AsEnumerable());

			return new ItemRepository<Employee>(employees, sessionKey);
		}

		public static ItemRepository<Customer> GetCustomerRepository()
		{
			var mapper = GetRepositoryMapping().MapCustomers().CreateMapper();

			IEnumerable<Customer> customers;
			string sessionKey = GetSessionKey(typeof(Customer));
			var session = HttpContext.Current.Session[sessionKey];

            if (session != null)
            {
                customers = session as IEnumerable<Customer>;
            } else {
                var data = new NorthwindContext().Customers.ToList();
                customers = mapper.Map<IEnumerable<CustomerEntity>, IEnumerable<Customer>>(data);
            }

			return new ItemRepository<Customer>(customers, sessionKey);
		}
		public static ItemRepository<Category> GetCategoryRepository(int count)
		{
			var mapper = GetRepositoryMapping().MapCategories().CreateMapper();

			IEnumerable<Category> categories;
			string sessionKey = GetSessionKey(typeof(Category));
			var session = HttpContext.Current.Session[sessionKey];

			if (session != null)
				categories = session as IEnumerable<Category>;
			else
				categories = mapper.Map<IEnumerable<CategoryEntity>, IEnumerable<Category>>(
				new NorthwindContext().Categories.Take(count).AsEnumerable());

			return new ItemRepository<Category>(categories, sessionKey);
		}
		public static ItemRepository<Category> GetCategoryRepository()
		{
			var mapper = GetRepositoryMapping().MapCategories().CreateMapper();

			IEnumerable<Category> categories;
			string sessionKey = GetSessionKey(typeof(Category));
			var session = HttpContext.Current.Session[sessionKey];

            if (session != null) {
                categories = session as IEnumerable<Category>;
            } else {
                List<CategoryEntity> data = new NorthwindContext().Categories.ToList();
                categories = mapper.Map<IEnumerable<CategoryEntity>, IEnumerable<Category>>(data);
            }
			return new ItemRepository<Category>(categories, sessionKey);
		}

		public static ItemRepository<Invoice> GetInvoiceRepository()
		{
			var mapper = GetRepositoryMapping().MapInvoices().CreateMapper();

			IEnumerable<Invoice> invoices;
			string sessionKey = GetSessionKey(typeof(Invoice));
			var session = HttpContext.Current.Session[sessionKey];

			if (session != null)
				invoices = session as IEnumerable<Invoice>;
			else
				invoices = mapper.Map<IEnumerable<InvoiceEntity>, IEnumerable<Invoice>>(
				   new NorthwindContext().Invoices.AsEnumerable());

			return new ItemRepository<Invoice>(invoices, sessionKey);
		}

		public static ItemRepository<Order> GetOrderRepository()
		{
			var mapper = GetRepositoryMapping().MapOrders().CreateMapper();
			var session = HttpContext.Current.Session;
			string sessionKey = session.SessionID + "orders";
			IEnumerable<Order> orders;

			if (session[sessionKey] != null)
			{
				orders = session[sessionKey] as IEnumerable<Order>;

			}
			else
			{
                var data = new NorthwindContext().Orders.ToList();
                orders = mapper.Map<IEnumerable<OrderEntity>, IEnumerable<Order>>(data);
				session.Add(sessionKey, orders);
			}



			return new ItemRepository<Order>(orders, sessionKey);
		}
		#endregion Northwind

		#region Helper Methods
		private static string GetSessionKey(Type type)
		{
			return type.AssemblyQualifiedName;
		}

		private static string GetSessionKey(Type type, IncludeChildren includeChildren)
		{
			return type.AssemblyQualifiedName + includeChildren.ToString();
		}

		public static RepositoryMapping GetRepositoryMapping()
		{
			return new RepositoryMapping();
		}
		#endregion

		#region TreeGrid Flat Data
		public static IEnumerable<EmployeeData> GetHierarchicalEmployeeData()
		{
			IEnumerable<EmployeeData> employees = new List<EmployeeData>().AsQueryable();
			// deserialize JSON directly from a file
			using (StreamReader file = File.OpenText(HttpContext.Current.Server.MapPath(@"~\data-files\employee-data.json")))
			{
				employees = JsonConvert.DeserializeObject<IEnumerable<EmployeeData>>(file.ReadToEnd(),
				   new JsonSerializerSettings
					{
						TypeNameHandling = TypeNameHandling.Objects,
						TypeNameAssemblyFormatHandling = TypeNameAssemblyFormatHandling.Full
					});
			}
			return employees;
		}
		public static ItemRepository<EmployeeData> GetTreeGridRepository()
		{
			//GetRepositoryMapping().MapOrders();

			IEnumerable<EmployeeData> employeeData;
			string sessionKey = GetSessionKey(typeof(EmployeeData));
			var session = HttpContext.Current.Session[sessionKey];

			if (session != null)
				employeeData = session as IEnumerable<EmployeeData>;
			else
				/*employeeData = Mapper.Map<IEnumerable<EmployeeData>, IEnumerable<EmployeeData>>(
					GetHierarchicalEmployeeData());*/
				employeeData = GetHierarchicalEmployeeData();

			return new ItemRepository<EmployeeData>(employeeData, sessionKey);
		}
		#endregion // TreeGrid Hierarchical Data

		public static ItemRepository<PersonModel> GetPersonsRepository(bool dataBind, int count = 1000, int colsCount = 10)
		{
			IEnumerable<PersonModel> personsData;
			var session = HttpContext.Current.Session;
			string sessionKey = session.SessionID + "persons";

			if (!dataBind)
			{
				personsData = session[sessionKey] as IEnumerable<PersonModel>;
			}
			else
			{
				session.Add(sessionKey, PersonModel.GenerateList(count, colsCount));
				personsData = session[sessionKey] as IEnumerable<PersonModel>;
			}

			return new ItemRepository<PersonModel>(personsData, sessionKey);
		}
	}
}