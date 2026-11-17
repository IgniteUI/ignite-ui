using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using IgniteUI.SamplesBrowser.Application.Model;
using Microsoft.Practices.ServiceLocation;
using SolrNet;
using SolrNet.Commands.Parameters;
using System.Collections.ObjectModel;
using SolrNet.DSL;

namespace IgniteUI.SamplesBrowser.Controllers
{
    public class SearchController : Controller
    {
		private ISolrOperations<SampleSearchItem> _solr;
		private const string FilterProduct = "ig_product";
		private const string FilterProductValue = "IgniteUI";
		private const string FacetControl = "ig_control_friendly";
		private const string FilterCategory = "ig_category";
		private const string FilterCategoryValue = "Feature Sample";
        //
        // GET: /Search/

		public ActionResult Index(string query, int page = 1, int pageSize = 10)
        {
			_solr = ServiceLocator.Current.GetInstance<ISolrOperations<SampleSearchItem>>();

			SearchResults output = new SearchResults
			{
				QueryError = true,
				PageIndex = page,
				PageSize = pageSize
			};
			QueryOptions options = new QueryOptions
			{
				Rows = pageSize,
				Start = (page - 1) * pageSize,
				FilterQueries = GetFilterQueries(),
				Highlight = new HighlightingParameters
				{
					Fields = new[] { "content", "title", "keywords" }
				}
			};
			ViewBag.Query = query;
			// optional Facet:
			//options.Facet = new FacetParameters { Queries = new Collection<ISolrFacetQuery>() };
			//options.Facet.Queries.Add(new SolrFacetFieldQuery(FacetControl) { MinCount = 1 });

			SolrQueryResults<SampleSearchItem> results = _solr.Query(new SolrQuery(query), options);
			results.HighlightContent(300);
			output.Items = results.AsEnumerable();
			output.TotalCount = results.NumFound;
			//output.Controls = results.FacetFields.ContainsKey(FacetControl) ? results.FacetFields[FacetControl] : null;
			if (results.Count == 0)
			{
				 Response.StatusCode = 204; // HttpStatusCode.NoContent
			}
			return PartialView("_Search", output);
        }

		private ICollection<ISolrQuery> GetFilterQueries(string control = null)
		{
			ICollection<ISolrQuery> solrQueries = new Collection<ISolrQuery>();
			solrQueries.Add(Query.Field(FilterProduct).Is(FilterProductValue));
			if (!string.IsNullOrEmpty(control))
			{
				solrQueries.Add(Query.Field(FacetControl).Is(control));
			}

			solrQueries.Add(Query.Field(FilterCategory).In(FilterCategoryValue));

			return solrQueries;
		}
    }
}
