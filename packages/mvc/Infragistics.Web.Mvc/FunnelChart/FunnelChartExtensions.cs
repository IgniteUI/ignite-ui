#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.IO;
using System.Text;
#endregion

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// HTML Helper extension methods 
	/// </summary>
	#if MOBILE
	public partial class InfragisticsMobileSuite<TModel>
	#else
	public partial class InfragisticsSuite<TModel>
	#endif
	{
		#region Private Methods
		/// <summary>
		/// Setup main properties of the chart
		/// </summary>
		/// <param name="funnelChartModel"></param>
		/// <returns></returns>
		private MvcHtmlString SetupFunnelChart(FunnelChartModel funnelChartModel)
		{
			FunnelChartRenderer renderer = new FunnelChartRenderer(this.Helper, funnelChartModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		#endregion

		#region MvcHtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="funnelChart"></param>
		/// <returns></returns>
		public MvcHtmlString FunnelChart(string id, FunnelChartModel funnelChart)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (funnelChart == null)
				throw new ArgumentNullException("FunnelChartModel");
			
			funnelChart.ID = id;
			return SetupFunnelChart(funnelChart);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="funnelChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString FunnelChart(FunnelChartModel funnelChart, IDictionary<string, object> htmlAttributes)
		{
			if (funnelChart == null)
				throw new ArgumentNullException("FunnelChartModel");

			funnelChart.HtmlAttributes = htmlAttributes;
			return this.SetupFunnelChart(funnelChart);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="funnelChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString FunnelChart(FunnelChartModel funnelChart, object htmlAttributes)
		{
			if (funnelChart == null)
				throw new ArgumentNullException("FunnelChartModel");

			funnelChart.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupFunnelChart(funnelChart);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="funnelChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString FunnelChart(string id, FunnelChartModel funnelChart, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (funnelChart == null)
				throw new ArgumentNullException("FunnelChartModel");

			funnelChart.ID = id;
			funnelChart.HtmlAttributes = htmlAttributes;
			return this.SetupFunnelChart(funnelChart);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="funnelChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString FunnelChart(string id, FunnelChartModel funnelChart, object htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (funnelChart == null)
				throw new ArgumentNullException("FunnelChartModel");

			funnelChart.ID = id;
			funnelChart.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupFunnelChart(funnelChart);
		}
		#endregion

		#region FunnelChart<T> helpers
		/// <summary>
		/// Creates a chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <returns>The chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>()
			 where T : class
		{
			return new FunnelChart<T>(this.Helper);
		}

		/// <summary>
		/// Creates a chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <param name="dataSource">The data source to associate with the chart.</param>
		/// <returns>The chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>(IQueryable dataSource)
			 where T : class
		{
			var ret = new FunnelChart<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			return ret;
		}


		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new FunnelChart<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>(object htmlAttributes)
			 where T : class
		{
			return new FunnelChart<T>(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
		}

		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <param name="dataSource">The data source to associate with the data chart.</param>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>(IQueryable dataSource, IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			var ret = new FunnelChart<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			ret.Model.HtmlAttributes = htmlAttributes;
			return ret;
		}

		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">FunnelChart</typeparam>
		/// <param name="dataSource">The data source to associate with the data chart.</param>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public FunnelChart<T> FunnelChart<T>(IQueryable dataSource, object htmlAttributes)
			 where T : class
		{
			var ret = new FunnelChart<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			ret.Model.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return ret;
		}
		#endregion
	}
}