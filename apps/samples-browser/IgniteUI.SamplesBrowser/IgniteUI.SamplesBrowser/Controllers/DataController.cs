using IgniteUI.SamplesBrowser.Application.Model;
using IgniteUI.SamplesBrowser.Models;
using IgniteUI.SamplesBrowser.Models.Northwind;
using IgniteUI.SamplesBrowser.Models.Repositories;
using Infragistics.Web.Mvc;
using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using Newtonsoft.Json;
using Newtonsoft.Json.Converters;
using Newtonsoft.Json.Serialization;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;

namespace IgniteUI.SamplesBrowser.Controllers
{
	/// <summary>
	/// The samples' data service, /api/… (the ASP.NET Web API DataController of the MVC 5 site, same URLs and answers).
	///
	/// Samples on any site load it with JSONP (<c>callback=?</c>), and the igGrid, igCombo and igDataSource remote
	/// samples page, sort and filter it with OData v3 query options; see <see cref="ODataQuery"/>. Like the Web API
	/// JsonpFormatter, a GET with a <c>callback</c> parameter is answered as
	/// <c>callback({ "d" : { "results": … }})</c>, which is why the samples read <c>d.results</c>.
	/// </summary>
	[Route("api")]
	public class DataController : Controller
	{
		/// <summary>As the Web API formatter: .NET property names, indented, enums as names, nulls kept.</summary>
		private static readonly JsonSerializerSettings SerializerSettings = new JsonSerializerSettings
		{
			ContractResolver = new DefaultContractResolver(),
			Formatting = Formatting.Indented,
			Converters = { new StringEnumConverter() },
		};

		/// <summary>A JavaScript function name or member path (jQuery's are jQuery123_456); anything else is refused.</summary>
		private static readonly Regex CallbackName = new Regex(@"^[A-Za-z_$][\w$]*(\.[A-Za-z_$][\w$]*)*$", RegexOptions.CultureInvariant);

		/// <summary>The grid performance sample's largest data set (20,000 rows of PersonModel's 20 columns).</summary>
		private const int MaxPerformanceRows = 20000, MaxPerformanceColumns = 20;

		public override void OnActionExecuting(ActionExecutingContext context)
		{
			// Errors are answered with a JSON message, as Web API did, not with the site's HTML error page.
			IStatusCodePagesFeature statusCodePages = HttpContext.Features.Get<IStatusCodePagesFeature>();
			if (statusCodePages != null)
				statusCodePages.Enabled = false;
			base.OnActionExecuting(context);
		}

		[HttpGet("gridperformance")]
		public IActionResult GridPerformance(int? rowsCount, bool? databind, int? colscount, int? page, int? pageSize)
		{
			if (rowsCount == null || databind == null || colscount == null)
				return Error(StatusCodes.Status400BadRequest, "rowsCount, databind and colscount are required.");
			// Bounded: the rows are generated and kept per visitor.
			if (rowsCount < 1 || rowsCount > MaxPerformanceRows || colscount < 1 || colscount > MaxPerformanceColumns)
				return Error(StatusCodes.Status400BadRequest, string.Format("rowsCount must be 1 to {0} and colscount 1 to {1}.", MaxPerformanceRows, MaxPerformanceColumns));

			IEnumerable<PersonModel> persons = RepositoryFactory.GetPersonsRepository(databind.Value, rowsCount.Value, colscount.Value).Get();

			// The grid's remote filtering and, with page and pageSize, remote paging, done by the wrapper's GridModel
			// from the request's query string.
			List<GridColumn> gridColumns = PersonModel.GetColumns(colscount.Value);
			// Before the data binding, which adds the other properties as auto-generated columns.
			HashSet<string> columns = new HashSet<string>(gridColumns.Select(c => c.Key));
			GridModel grid = new GridModel(HttpContext)
			{
				ID = "Grid",
				Columns = gridColumns,
				Features = new List<GridFeature> { new GridFiltering { Type = OpType.Remote } },
			};
			if (page != null && pageSize != null)
				grid.Features.Add(new GridPaging { Type = OpType.Remote });
			grid.DataSource = persons.AsQueryable();

			LargeJsonResult result = grid.GetData();
			WrappedGridResponse response = (WrappedGridResponse)result.Value;
			List<object> records = (List<object>)response.Records;
			int totalRecordsCount = response.TotalRecordsCount != 0 ? response.TotalRecordsCount : records.Count;

			// Only the requested columns.
			var data = records.Select(r => r.AsDictionary().Where(p => columns.Contains(p.Key)).ToDictionary(p => p.Key, p => p.Value));

			return Data(new { Records = data, TotalRecordsCount = totalRecordsCount });
		}

		[HttpGet("products")]
		public IActionResult GetProducts()
		{
			return Query(RepositoryFactory.GetProductRepository().Get());
		}

		[HttpGet("products/{id:int}")]
		public IActionResult GetProduct(int id)
		{
			// null (200) for an unknown id, as before.
			return Data(RepositoryFactory.GetProductRepository().Get(p => p.ID == id));
		}

		[HttpGet("employees")]
		public IActionResult GetEmployees()
		{
			return Query(RepositoryFactory.GetEmployeeRepository().Get());
		}

		[HttpGet("customers")]
		public IActionResult GetCustomers()
		{
			return Query(RepositoryFactory.GetCustomerRepository().Get());
		}

		[HttpGet("customers-with-orders")]
		public IActionResult GetCustomersAndOrders()
		{
			return Query(RepositoryFactory.GetCustomerRepository().Get());
		}

		[HttpGet("categories")]
		public IActionResult GetCategories()
		{
			return Query(RepositoryFactory.GetCategoryRepository().Get().OrderBy(category => category.CategoryName));
		}

		[HttpGet("invoices")]
		public IActionResult GetInvoices()
		{
			return Query(RepositoryFactory.GetInvoiceRepository().Get());
		}

		[HttpGet("orders")]
		public IActionResult GetOrders()
		{
			return Query(RepositoryFactory.GetOrderRepository().Get());
		}

		// The orders can be changed (grid/rest-editing). The changes are the visitor's only, as all sample edits.

		[HttpPut("orders/{id:int}")]
		public IActionResult PutOrder(int id, [FromBody] Order order)
		{
			if (order == null)
				return Error(StatusCodes.Status400BadRequest, "The request has no order.");
			var orders = RepositoryFactory.GetOrderRepository();
			if (!orders.Update(order, o => o.OrderID == id))
				return Error(StatusCodes.Status404NotFound, string.Format("There is no order {0}.", id));
			orders.Save();
			return Ok();
		}

		[HttpPost("orders")]
		public IActionResult PostOrder([FromBody] Order order)
		{
			if (order == null)
				return Error(StatusCodes.Status400BadRequest, "The request has no order.");
			var orders = RepositoryFactory.GetOrderRepository();
			orders.Add(order);
			orders.Save();
			return StatusCode(StatusCodes.Status201Created);
		}

		[HttpDelete("orders/{id:int}")]
		public IActionResult DeleteOrder(int id)
		{
			var orders = RepositoryFactory.GetOrderRepository();
			if (orders.Delete(o => o.OrderID == id) == 0)
				return Error(StatusCodes.Status404NotFound, string.Format("There is no order {0}.", id));
			orders.Save();
			return Ok();
		}

		/// <summary>The records with the request's OData query options applied ([EnableQuery] of Web API OData).</summary>
		private IActionResult Query<T>(IEnumerable<T> records)
		{
			(IEnumerable<object> Records, long? Count) result;
			try
			{
				result = ODataQuery.FromRequest(Request).Apply(records.AsQueryable());
			}
			catch (FormatException e)
			{
				return Error(StatusCodes.Status400BadRequest, "The query specified in the URI is not valid. " + e.Message);
			}
			if (result.Count.HasValue)
				return Data(new { Results = result.Records, Count = result.Count });
			return Data(result.Records);
		}

		private IActionResult Error(int status, string message)
		{
			return Data(new { Message = message }, status);
		}

		/// <summary>JSON, or JSONP for a GET with a callback parameter.</summary>
		private IActionResult Data(object value, int status = StatusCodes.Status200OK)
		{
			string json = JsonConvert.SerializeObject(value, SerializerSettings);
			string callback = HttpMethods.IsGet(Request.Method) ? Request.Query["callback"].ToString() : null;
			if (string.IsNullOrEmpty(callback))
				return new ContentResult { Content = json, ContentType = "application/json; charset=utf-8", StatusCode = status };
			if (!CallbackName.IsMatch(callback))
			{
				json = JsonConvert.SerializeObject(new { Message = "The callback parameter is not a JavaScript function name." }, SerializerSettings);
				return new ContentResult { Content = json, ContentType = "application/json; charset=utf-8", StatusCode = StatusCodes.Status400BadRequest };
			}
			// Served as JavaScript (Web API said application/json): it is run by a script element.
			return new ContentResult
			{
				Content = callback + "({ \"d\" : { \"results\": " + json + "}})",
				ContentType = "application/javascript; charset=utf-8",
				StatusCode = status,
			};
		}
	}
}
