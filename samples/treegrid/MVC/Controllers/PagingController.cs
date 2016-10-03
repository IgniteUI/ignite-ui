using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using Infragistics.Web.Mvc;
using MvcApplication_ColumnFixingIssue.Models;

namespace MvcApplication_ColumnFixingIssue.Controllers
{
    public class PagingController : Controller
    {
        //
        // GET: /Paging/
		int _count = 0;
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
		[ActionName("custom-paging")]
		public JsonResult CustomPaging(string path, int? depth)
		{
			TreeGridModel model = new TreeGridModel();
			model.Features.Add(new TreeGridPaging() { 
				Type = OpType.Remote,
				Mode = TreeGridPagingMode.AllLevels,
				ContextRowMode = TreeGridPagingContextRowMode.Breadcrumb
			});
			model.InitialExpandDepth = 2;
			model.ChildDataKey = "MyCustomers";
			model.PrimaryKey = "ID";
			model.DataSourceSettings = new TreeGridDataSourceSettings() { 
						PropertyDataLevel = "level", 
						PropertyExpanded = "expansionState",
						InitialFlatDataView = true
			};
			_count = 0;
			IEnumerable<Customer> ds = GetCustomers().AsQueryable<Customer>();//this.GetCustomersByPath(path);
			model.DataSource = ds;
			var listRowsExpandedState = new Dictionary<object, bool>();
			listRowsExpandedState.Add(1, false);
			DateTime dt = DateTime.Now;
			var queryable = model.ProcessHierarchicalData(ds.AsQueryable(), listRowsExpandedState);
			var diff = dt - DateTime.Now;
			return model.GetData();
			model.DataSource = queryable;//ds.AsQueryable();
			model.DataBind();
			WrappedGridResponse response = (WrappedGridResponse)model.DataView.Data;
			return model.DataView;
			//return model.GetData();
		}
		[TreeGridDataSourceAction]
		public ActionResult GetData()
		{
			//TreeGridModel model = new TreeGridModel();
			//model.Features.Add(new GridSorting());
			//model.Features.Add(new GridFiltering());
			//model.Features.Add(new TreeGridPaging() { Type=OpType.Remote});
			//model.DataSource = GetCustomers();
			//var viewModel = new CustomersViewModel
			//{
			//	//IEnumerable of Customer Objects
			//	Customers = GetCustomers(),

			//	//IEnumerable of CustomerCountSummary Objects
			//	//For use with binding to the Chart
			//	CustomerCountSummaries = GetCustomerCounts()
			//};
			return View(GetCustomers().AsQueryable<Customer>());
		}
		#region Data Generation Methods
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
			int count = 10;
			Customer customer;
			for (int i = 0; i < count; i++)
			{
				this._count++;
				customer = new Customer
				{
					ID = customerID * 10 + i,
					Name = String.Format("myCustomers {0} {1}", customerID, i),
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
			this._count += list.Count();
			for (var i = 0; i < 2000; i++)
			{
				this._count++;
				int ID = i + 6;
				list.Add(new Customer
				{
					ID = ID,
					Name = String.Format("Name {0}", ID),
					IsActive = true,
					Tel = "1234",
					Adress = "address " + ID.ToString(),
					MyCustomers = GetMyCustomers(ID)
				});
			}
			return list;
		} 
		#endregion

    }
}
