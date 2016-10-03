using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using MvcApplication_ColumnFixingIssue.Models;

namespace MvcApplication_ColumnFixingIssue.Controllers
{
	public class GridController : Controller
	{
		//
		// GET: /Paging/

		public ActionResult Index()
		{
			var viewModel = new CustomersViewModel
			{
				//IEnumerable of Customer Objects
				Customers = GetCustomers(),

				//IEnumerable of CustomerCountSummary Objects
				//For use with binding to the Chart
				CustomerCountSummaries = GetCustomerCounts()
			};

			return View(viewModel);
		}
		[GridDataSourceAction]
		public ActionResult GetData()
		{
			GridModel model = new GridModel();
			model.Features.Add(new GridSorting());
			model.Features.Add(new GridFiltering());
			model.Features.Add(new GridPaging() { Type = OpType.Remote });
			model.DataSource = GetCustomers();
			var viewModel = new CustomersViewModel
			{
				//IEnumerable of Customer Objects
				Customers = GetCustomers(),

				//IEnumerable of CustomerCountSummary Objects
				//For use with binding to the Chart
				CustomerCountSummaries = GetCustomerCounts()
			};
			return View(GetCustomers().AsQueryable<Customer>());
		}
		//This method aggregates the Customer data into a format that is easily
		//consumed by the Chart
		private IEnumerable<CustomerCountSummary> GetCustomerCounts()
		{
			var customers = GetCustomers();
			var active = from c in customers
						 where c.IsActive
						 select c;

			var inActive = from c in customers
						   where (c.IsActive == false)
						   select c;

			return new List<CustomerCountSummary> { 
                new CustomerCountSummary { CategoryLabel = "Active", CustomerCount = active.Count() },
                new CustomerCountSummary { CategoryLabel = "Inactive", CustomerCount = inActive.Count() }
            };
		}
		private IEnumerable<Customer> GetMyCustomers(int customerID, int generateCustomerFavsDepth = 0)
		{
			List<Customer> myCustomers = new List<Customer>();
			int count = 5;
			Customer customer;
			for (int i = 0; i < count; i++)
			{
				customer = new Customer
				{
					ID = customerID * 10 + i,
					Name = String.Format("myCustomers {0}", i),
					IsActive = (i % 2 == 0),
					Tel = (new Random()).Next(i).ToString(),
					Adress = string.Format("address" + i)
				};
				if (generateCustomerFavsDepth > 0)
				{
					customer.MyCustomers = this.GetMyCustomers(customer.ID, generateCustomerFavsDepth - 1);
				}
				myCustomers.Add(customer);

			}
			return myCustomers;
		}
		private IEnumerable<Customer> GetCustomersByPath(string path)
		{
			int id;
			IEnumerable<Customer> customers = GetCustomers();
			IEnumerable<Customer> result = new List<Customer>();
			Customer customer = null;
			if (!String.IsNullOrEmpty(path))
			{
				string[] identifiers = path.Split('/');

				if (identifiers.Count() == 0)
				{
					return result;
				}
				foreach (string identifier in identifiers)
				{
					customer = null;
					if (string.IsNullOrEmpty(identifier))
					{
						break;
					}
					if (Int32.TryParse(identifier, out id))
					{
						customer = this.GetCustomer(id, customers);
						if (customer == null)
						{
							break;
						}
						customers = customer.MyCustomers;
					}
				}
				if (customer == null)
				{
					return new List<Customer>();
				}
				result = customer.MyCustomers;
			}
			else
			{
				result = customers;
			}

			if (result == null)
			{
				return new List<Customer>();
			}
			foreach (Customer c in result)
			{
				if (c.MyCustomers != null && c.MyCustomers.Count() > 0)
				{
					c.MyCustomers = new List<Customer>();
				}
			}
			return result;
		}
		private Customer GetCustomer(int id, IEnumerable<Customer> customers)
		{
			return customers.Where(c => c.ID == id).SingleOrDefault<Customer>();
		}
		private IEnumerable<Customer> GetCustomersLoadOnDemand()
		{
			return new List<Customer>
            {
                new Customer { ID=1, Name="John Smith", IsActive=true, Tel = "0123456789", Adress = "France", MyCustomers=new List<Customer>() },
                new Customer { ID=2, Name="Bob Richards", IsActive=true, Tel = "0123456789", Adress = "France" },
                new Customer { ID=3, Name="Marge Wright", IsActive=true, Tel = "0123456789", Adress = "France", MyCustomers=new List<Customer>() },
                new Customer { ID=4, Name="Dwight Long", IsActive=true, Tel = "0123456789", Adress = "France" },
                new Customer { ID=5, Name="Amy Grant", IsActive=true, Tel = "0123456789", Adress = "France" },
            };
		}

		private IEnumerable<Customer> GetCustomers()
		{
			var list = new List<Customer>
            {
                new Customer { ID=1, Name="John Smith", IsActive=true, Tel = "0123456789", Adress = "France", MyCustomers = GetMyCustomers(1, 2) },
                new Customer { ID=2, Name="Bob Richards", IsActive=true, Tel = "0123456789", Adress = "France" },
                new Customer { ID=3, Name="Marge Wright", IsActive=true, Tel = "0123456789", Adress = "France", MyCustomers=GetMyCustomers(3) },
                new Customer { ID=4, Name="Dwight Long", IsActive=true, Tel = "0123456789", Adress = "France" },
                new Customer { ID=5, Name="Amy Grant", IsActive=true, Tel = "0123456789", Adress = "France" },
            };
			for (var i = 0; i < 100; i++)
			{
				list.Add(new Customer
				{
					ID = i + 5,
					Name = String.Format("Name {0}", i),
					IsActive = true,
					Tel = "1234",
					Adress = "address " + i.ToString(),
					MyCustomers = GetMyCustomers(1)
				});
			}
			return list;
		}

	}
}
