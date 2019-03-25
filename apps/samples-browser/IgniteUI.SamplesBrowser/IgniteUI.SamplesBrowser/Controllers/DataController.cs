using IgniteUI.SamplesBrowser.Models.Northwind;
using IgniteUI.SamplesBrowser.Models.Repositories;
using System.Linq;
using System.Web.Http;
using System.Web.Http.OData.Query;
using IgniteUI.SamplesBrowser.Application.Model;
using System.Collections.Generic;
using System.Net;
using System.Net.Http;
using System;
using IgniteUI.SamplesBrowser.Models;
using LinqToTwitter;
using System.Configuration;
using Infragistics.Web.Mvc;
using System.Web.Http.Filters;
using System.IO.Compression;
using System.IO;
using System.Threading.Tasks;

namespace IgniteUI.SamplesBrowser.Controllers
{
	public class DataController : ApiController
	{
        [Compress]
		[ActionName("gridperformance")]
		public object GetGridPerformance(int rowsCount, bool databind, int colscount)
		{
			IEnumerable<PersonModel> persons = RepositoryFactory.GetPersonsRepository(databind, rowsCount, colscount).Get();

			GridModel m = GetGridModel(colscount).Grid;

			m.DataSource = persons.AsQueryable();
			var processedData = m.GetData();

			List<object> recData = (List<object>)((WrappedGridResponse)processedData.Data).Records;
			int totalRecCount = ((WrappedGridResponse)processedData.Data).TotalRecordsCount != 0 ? ((WrappedGridResponse)processedData.Data).TotalRecordsCount : recData.Count;

			IEnumerable<string> colNames = m.Columns.Select(x => x.Key).Take(colscount);

			var data = from els in recData
					   select els.AsDictionary().Where(x => colNames.Contains(x.Key)).ToDictionary(x => x.Key, x => x.Value);

			return new { Records = data, TotalRecordsCount = totalRecCount };
		}

        [Compress]
		[ActionName("gridperformance")]
		public object GetGridPerformance(int rowsCount, bool databind, int colscount, int page, int pageSize)
		{
			IEnumerable<PersonModel> persons = RepositoryFactory.GetPersonsRepository(databind, rowsCount, colscount).Get();

			GridModel m = GetGridModel(colscount).Grid;

			GridPaging p = new GridPaging();
			p.Type = OpType.Remote;
			m.Features.Add(p);

			m.DataSource = persons.AsQueryable();
			var processedData = m.GetData();


			List<object> recData = (List<object>)((WrappedGridResponse)processedData.Data).Records;
			int totalRecCount = ((WrappedGridResponse)processedData.Data).TotalRecordsCount != 0 ? ((WrappedGridResponse)processedData.Data).TotalRecordsCount : recData.Count;

			IEnumerable<string> colNames = m.Columns.Select(x => x.Key).Take(colscount);

			var data = from els in recData
					   select els.AsDictionary().Where(x => colNames.Contains(x.Key)).ToDictionary(x => x.Key, x => x.Value);

			return new { Records = data, TotalRecordsCount = totalRecCount };
		}

		[ActionName("products")]
		[CustomQueryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None, AllowedQueryOptions = AllowedQueryOptions.All, AllowedFunctions = AllowedFunctions.All)]
		public IQueryable<Product> GetProducts()
		{
			var products = RepositoryFactory.GetProductRepository().Get();
			return products.AsQueryable();
		}

		[ActionName("products")]
		public Product GetProduct(int id)
		{
			return RepositoryFactory.GetProductRepository().Get(p => p.ID == id);
		}

		[ActionName("employees")]
		[CustomQueryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None, AllowedQueryOptions = AllowedQueryOptions.All)]
		public IQueryable<Employee> GetEmployees()
		{
			var employees = RepositoryFactory.GetEmployeeRepository().Get();
			return employees.AsQueryable();
		}

		[ActionName("customers")]
		[Queryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None)]
		public IQueryable<Customer> GetCustomers()
		{
			var customers = RepositoryFactory.GetCustomerRepository().Get();
			return customers.AsQueryable();
		}

		[ActionName("categories")]
		[CustomQueryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None, AllowedQueryOptions = AllowedQueryOptions.All, AllowedFunctions = AllowedFunctions.All)]
		public IQueryable<IgniteUI.SamplesBrowser.Models.Northwind.Category> GetCategories()
		{
			var data = RepositoryFactory.GetCategoryRepository(IncludeChildren.Products);
			return data.Get().OrderBy(category => category.CategoryName).AsQueryable();
		}

		[ActionName("invoices")]
		[CustomQueryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None, AllowedQueryOptions = AllowedQueryOptions.All, AllowedFunctions = AllowedFunctions.All)]
		public IQueryable<Invoice> GetInvoices()
		{
			var invoices = RepositoryFactory.GetInvoiceRepository().Get();
			return invoices.AsQueryable();
		}

		[ActionName("customers-with-orders")]
		[Queryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None)]
		public IQueryable<Customer> GetCustomersAndOrders()
		{
			var customers = RepositoryFactory.GetCustomerRepository(IncludeChildren.Orders).Get();
			return customers.AsQueryable();
		}

		[ActionName("orders")]
		[CustomQueryable(AllowedArithmeticOperators = AllowedArithmeticOperators.None, AllowedQueryOptions = AllowedQueryOptions.All, AllowedFunctions = AllowedFunctions.All)]
		public IQueryable<Order> GetOrders()
		{
			var data = RepositoryFactory.GetOrderRepository();
			return data.Get().AsQueryable();
		}

		[ActionName("orders")]
		public HttpResponseMessage PutOrder(int id, Order order)
		{
			var orders = RepositoryFactory.GetOrderRepository();
			if (!orders.Update(order, o => o.OrderID == id))
			{
				throw new HttpResponseException(HttpStatusCode.NotFound);
			}
			orders.Save();
			return new HttpResponseMessage(HttpStatusCode.OK);
		}

		[ActionName("orders")]
		public HttpResponseMessage PostOrder(Order order)
		{
			var orders = RepositoryFactory.GetOrderRepository();
			orders.Add(order);
			orders.Save();
			return new HttpResponseMessage(HttpStatusCode.Created);
		}

		[ActionName("orders")]
		public HttpResponseMessage DeleteOrder(int id)
		{
			var orders = RepositoryFactory.GetOrderRepository();
			if (orders.Delete(o => o.OrderID == id) == 0)
			{
				throw new HttpResponseException(HttpStatusCode.NotFound);
			}
			orders.Save();
			return new HttpResponseMessage(HttpStatusCode.OK);
		}

		[ActionName("tweets")]
		public object GetTweets(int page=0, int pageSize=25)
		{
			var auth = new SingleUserAuthorizer
			{
				Credentials = new SingleUserInMemoryCredentials
				{
					ConsumerKey = ConfigurationManager.AppSettings["consumerKey"],
					ConsumerSecret = ConfigurationManager.AppSettings["consumerSecret"],
					TwitterAccessToken = ConfigurationManager.AppSettings["accessToken"],
					TwitterAccessTokenSecret = ConfigurationManager.AppSettings["accessTokenSecret"]
				}
			};
			var twitterCtx = new TwitterContext(auth);

			var userStatusResponse =
			   (from tweet in twitterCtx.Status
				where tweet.Type == StatusType.User &&
					  tweet.ScreenName == "Infragistics" &&
					  tweet.Count == 100
				select tweet);

			var data = userStatusResponse.ToArray();
			var recsCount = data.Count();
			var dataChunk = data.Skip(page * pageSize).Take(pageSize);

			return new { Records = dataChunk.AsQueryable(), TotalRecordsCount = recsCount };
		}

		public GridPerformanceModel GetGridModel(int colsCount)
		{
			GridPerformanceModel perfModel = new GridPerformanceModel();

			GridModel gridModel = new GridModel();
			gridModel.Width = "100%";
			gridModel.Height = "500px";
			gridModel.ID = "Grid";

			gridModel.Columns = new List<GridColumn>();
			gridModel.Columns.AddRange(PersonModel.GetColumns(colsCount));

			gridModel.Features = new List<GridFeature>();

			GridFiltering f = new GridFiltering();
			f.Type = OpType.Remote;
			gridModel.Features.Add(f);


			perfModel.Grid = gridModel;
			return perfModel;
		}
	}

    public class Compress : ActionFilterAttribute
    {
        public override void OnActionExecuted(HttpActionExecutedContext actionExecutedContext)
        {
            HttpRequestMessage request = actionExecutedContext.Request;
            HttpResponseMessage response = actionExecutedContext.Response;

            string acceptEncoding = null;
            if (request.Headers.AcceptEncoding != null && request.Headers.AcceptEncoding.Any())
            {
                acceptEncoding = request.Headers.AcceptEncoding.First().Value;
                if (acceptEncoding.ToLower().Contains("gzip") || acceptEncoding.ToLower().Contains("deflate"))
                {
                    response.Content = new CompressedContent(response.Content, acceptEncoding);
                    response.Headers.TryAddWithoutValidation("Content-Encoding", acceptEncoding);
                }
            }
        }
    }
    public class CompressedContent : HttpContent
    {
        private HttpContent httpContent;
        private string encodingType;

        public CompressedContent(HttpContent content, string encodingType)
        {
            this.httpContent = content;
            this.encodingType = encodingType.ToLowerInvariant();

            if (this.encodingType != "gzip" && this.encodingType != "deflate")
            {
                throw new InvalidOperationException("Invalid encoding type. Valid types are 'gzip' and 'deflate'");
            }

            // copy the headers from the original content
            foreach (KeyValuePair<string, IEnumerable<string>> header in httpContent.Headers)
            {
                this.Headers.TryAddWithoutValidation(header.Key, header.Value);
            }

            this.Headers.ContentEncoding.Add(encodingType);
        }

        protected override bool TryComputeLength(out long length)
        {
            length = -1;

            return false;
        }

        protected override Task SerializeToStreamAsync(Stream stream, TransportContext context)
        {
            Stream compressedStream = null;

            if (this.encodingType == "gzip")
            {
                compressedStream = new GZipStream(stream, CompressionMode.Compress, leaveOpen: true);
            }
            else if (this.encodingType == "deflate")
            {
                compressedStream = new DeflateStream(stream, CompressionMode.Compress, leaveOpen: true);
            }

            return httpContent.CopyToAsync(compressedStream).ContinueWith(tsk =>
            {
                if (compressedStream != null)
                {
                    compressedStream.Dispose();
                }
            });
        }
    }
}
