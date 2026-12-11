using IgniteUI.SamplesBrowser.Application;
using IgniteUI.SamplesBrowser.Application.Data;
using IgniteUI.SamplesBrowser.Models.Northwind;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
	/// <summary>
	/// The data of the server-side samples. Read from the in-memory Northwind data (NorthwindContext); a
	/// visitor's edits are kept for the visitor only (SamplesBrowserContext's session objects), as before.
	/// </summary>
	public static class RepositoryFactory
	{
		#region Northwind
		public static ItemRepository<Product> GetProductRepository()
		{
			IEnumerable<Product> products;
			string sessionKey = GetSessionKey(typeof(Product));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				products = session as IEnumerable<Product>;
			else
				products = GetRepositoryMapping().MapProducts(new NorthwindContext().Products);

			return new ItemRepository<Product>(products, sessionKey);
		}

		public static ItemRepository<Employee> GetEmployeeRepository()
		{
			IEnumerable<Employee> employees;
			string sessionKey = GetSessionKey(typeof(Employee));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				employees = session as IEnumerable<Employee>;
			else
				employees = GetRepositoryMapping().MapEmployees(new NorthwindContext().Employees);

			return new ItemRepository<Employee>(employees, sessionKey);
		}

		public static ItemRepository<Customer> GetCustomerRepository()
		{
			IEnumerable<Customer> customers;
			string sessionKey = GetSessionKey(typeof(Customer));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				customers = session as IEnumerable<Customer>;
			else
				customers = GetRepositoryMapping().MapCustomers(new NorthwindContext().Customers);

			return new ItemRepository<Customer>(customers, sessionKey);
		}

		public static ItemRepository<Category> GetCategoryRepository(int count)
		{
			IEnumerable<Category> categories;
			string sessionKey = GetSessionKey(typeof(Category));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				categories = session as IEnumerable<Category>;
			else
				categories = GetRepositoryMapping().MapCategories(new NorthwindContext().Categories.Take(count));

			return new ItemRepository<Category>(categories, sessionKey);
		}

		public static ItemRepository<Category> GetCategoryRepository()
		{
			IEnumerable<Category> categories;
			string sessionKey = GetSessionKey(typeof(Category));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				categories = session as IEnumerable<Category>;
			else
				categories = GetRepositoryMapping().MapCategories(new NorthwindContext().Categories);

			return new ItemRepository<Category>(categories, sessionKey);
		}

		public static ItemRepository<Invoice> GetInvoiceRepository()
		{
			IEnumerable<Invoice> invoices;
			string sessionKey = GetSessionKey(typeof(Invoice));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				invoices = session as IEnumerable<Invoice>;
			else
				invoices = GetRepositoryMapping().MapInvoices(new NorthwindContext().Invoices);

			return new ItemRepository<Invoice>(invoices, sessionKey);
		}

		public static ItemRepository<Order> GetOrderRepository()
		{
			// Unlike the others, the orders are stored in the session right away.
			string sessionKey = "orders";
			IEnumerable<Order> orders = SamplesBrowserContext.GetSessionObject(sessionKey) as IEnumerable<Order>;

			if (orders == null)
			{
				// A list: the mapping is lazy and would be done again on every read.
				orders = GetRepositoryMapping().MapOrders(new NorthwindContext().Orders).ToList();
				SamplesBrowserContext.SetSessionObject(sessionKey, orders);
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
			string path = Path.Combine(SamplesBrowserContext.GetService<Microsoft.AspNetCore.Hosting.IWebHostEnvironment>().ContentRootPath, "data-files", "employee-data.json");
			// deserialize JSON directly from a file
			using (StreamReader file = File.OpenText(path))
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
			IEnumerable<EmployeeData> employeeData;
			string sessionKey = GetSessionKey(typeof(EmployeeData));
			var session = SamplesBrowserContext.GetSessionObject(sessionKey);

			if (session != null)
				employeeData = session as IEnumerable<EmployeeData>;
			else
				employeeData = GetHierarchicalEmployeeData();

			return new ItemRepository<EmployeeData>(employeeData, sessionKey);
		}
		#endregion // TreeGrid Hierarchical Data

		public static ItemRepository<PersonModel> GetPersonsRepository(bool dataBind, int count = 1000, int colsCount = 10)
		{
			string sessionKey = "persons";

			IEnumerable<PersonModel> personsData = dataBind ? null : SamplesBrowserContext.GetSessionObject(sessionKey) as IEnumerable<PersonModel>;
			if (personsData == null)
			{
				// New data, or the visitor's data expired (that threw before).
				personsData = PersonModel.GenerateList(count, colsCount);
				SamplesBrowserContext.SetSessionObject(sessionKey, personsData);
			}

			return new ItemRepository<PersonModel>(personsData, sessionKey);
		}
	}
}
