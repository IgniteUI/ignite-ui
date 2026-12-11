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
		/// <param name="doughnutChartModel"></param>
		/// <returns></returns>
		private MvcHtmlString SetupDoughnutChart(DoughnutChartModel doughnutChartModel)
		{
			DoughnutChartRenderer renderer = new DoughnutChartRenderer(this.Helper, doughnutChartModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		#endregion

		#region MvcHtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="doughnutChart"></param>
		/// <returns></returns>
		public MvcHtmlString DoughnutChart(string id, DoughnutChartModel doughnutChart)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (doughnutChart == null)
				throw new ArgumentNullException("DoughnutChartModel");
			
			doughnutChart.ID = id;
			return SetupDoughnutChart(doughnutChart);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="doughnutChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString DoughnutChart(DoughnutChartModel doughnutChart, IDictionary<string, object> htmlAttributes)
		{
			if (doughnutChart == null)
				throw new ArgumentNullException("DoughnutChartModel");

			doughnutChart.HtmlAttributes = htmlAttributes;
			return this.SetupDoughnutChart(doughnutChart);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="doughnutChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString DoughnutChart(DoughnutChartModel doughnutChart, object htmlAttributes)
		{
			if (doughnutChart == null)
				throw new ArgumentNullException("DoughnutChartModel");

			doughnutChart.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupDoughnutChart(doughnutChart);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="doughnutChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString DoughnutChart(string id, DoughnutChartModel doughnutChart, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (doughnutChart == null)
				throw new ArgumentNullException("DoughnutChartModel");

			doughnutChart.ID = id;
			doughnutChart.HtmlAttributes = htmlAttributes;
			return this.SetupDoughnutChart(doughnutChart);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="doughnutChart"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public MvcHtmlString DoughnutChart(string id, DoughnutChartModel doughnutChart, object htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (doughnutChart == null)
				throw new ArgumentNullException("DoughnutChartModel");

			doughnutChart.ID = id;
			doughnutChart.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupDoughnutChart(doughnutChart);
		}
		#endregion

		#region DoughnutChart<T> helpers
        /// <summary>
        /// Creates a chart using a fluent interface.
        /// </summary>        
        /// <returns>The chart wrapper.</returns>
        public DoughnutChart<object> DoughnutChart()
        {
            return new DoughnutChart<object>(this.Helper);
        }

        ///// <summary>
        ///// Creates a chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <returns>The chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>()
        //     where T : class
        //{
        //    return new DoughnutChart<T>(this.Helper);
        //}

        ///// <summary>
        ///// Creates a chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <param name="dataSource">The data source to associate with the chart.</param>
        ///// <returns>The chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>(IQueryable dataSource)
        //     where T : class
        //{
        //    var ret = new DoughnutChart<T>(this.Helper);
        //    ret.Model.DataSource = dataSource;
        //    return ret;
        //}

        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>        
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DoughnutChart<object> DoughnutChart(IDictionary<string, object> htmlAttributes)             
        {
            return new DoughnutChart<object>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        ///// <summary>
        ///// Creates a data chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <param name="htmlAttributes"></param>
        ///// <returns>The data chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>(IDictionary<string, object> htmlAttributes)
        //     where T : class
        //{
        //    return new DoughnutChart<T>(this.Helper).HtmlAttributes(htmlAttributes);
        //}

        /// <summary>
        /// Creates a data chart using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes"></param>
        /// <returns>The data chart wrapper.</returns>
        public DoughnutChart<object> DoughnutChart(object htmlAttributes)             
        {
            return new DoughnutChart<object>(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }

        ///// <summary>
        ///// Creates a data chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <param name="htmlAttributes"></param>
        ///// <returns>The data chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>(object htmlAttributes)
        //     where T : class
        //{
        //    return new DoughnutChart<T>(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        //}

        ///// <summary>
        ///// Creates a data chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <param name="dataSource">The data source to associate with the data chart.</param>
        ///// <param name="htmlAttributes"></param>
        ///// <returns>The data chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>(IQueryable dataSource, IDictionary<string, object> htmlAttributes)
        //     where T : class
        //{
        //    var ret = new DoughnutChart<T>(this.Helper);
        //    ret.Model.DataSource = dataSource;
        //    ret.Model.HtmlAttributes = htmlAttributes;
        //    return ret;
        //}

        ///// <summary>
        ///// Creates a data chart using a fluent interface.
        ///// </summary>
        ///// <typeparam name="T">DoughnutChart</typeparam>
        ///// <param name="dataSource">The data source to associate with the data chart.</param>
        ///// <param name="htmlAttributes"></param>
        ///// <returns>The data chart wrapper.</returns>
        //public DoughnutChart<T> DoughnutChart<T>(IQueryable dataSource, object htmlAttributes)
        //     where T : class
        //{
        //    var ret = new DoughnutChart<T>(this.Helper);
        //    ret.Model.DataSource = dataSource;
        //    ret.Model.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
        //    return ret;
        //}
        #endregion
	}
}