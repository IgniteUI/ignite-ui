#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.IO;
using System.Text;
using Microsoft.AspNetCore.Html;
#endregion //usings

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
		/// <param name="sparklineModel"></param>
		/// <returns></returns>
		private HtmlString SetupSparkline(SparklineModel sparklineModel)
		{
			SparklineRenderer renderer = new SparklineRenderer(this.Helper, sparklineModel);
			return new HtmlString(renderer.Render());
		}

		#endregion

		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="sparkline"></param>
		/// <returns></returns>
		public HtmlString Sparkline(string id, SparklineModel sparkline)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (sparkline == null)
				throw new System.ArgumentNullException("XamSparklineModel");
			
			sparkline.ID = id;
			return SetupSparkline(sparkline);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="sparkline"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public HtmlString Sparkline(SparklineModel sparkline, IDictionary<string, object> htmlAttributes)
		{
			if (sparkline == null)
				throw new System.ArgumentNullException("XamSparklineModel");

			sparkline.HtmlAttributes = htmlAttributes;
			return this.SetupSparkline(sparkline);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="sparkline"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public HtmlString Sparkline(SparklineModel sparkline, object htmlAttributes)
		{
			if (sparkline == null)
				throw new System.ArgumentNullException("XamSparklineModel");

			sparkline.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupSparkline(sparkline);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="sparkline"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public HtmlString Sparkline(string id, SparklineModel sparkline, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (sparkline == null)
				throw new System.ArgumentNullException("XamSparklineModel");

			sparkline.ID = id;
			sparkline.HtmlAttributes = htmlAttributes;
			return this.SetupSparkline(sparkline);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id"></param>
		/// <param name="sparkline"></param>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public HtmlString Sparkline(string id, SparklineModel sparkline, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (sparkline == null)
				throw new System.ArgumentNullException("XamSparklineModel");

			sparkline.ID = id;
			sparkline.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupSparkline(sparkline);
		}

		/// <summary>
		/// Creates a chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <returns>The chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>() where T : class
		{
			return new Sparkline<T>(this.Helper);
		}

		/// <summary>
		/// Creates a chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <param name="dataSource">The data source to associate with the chart.</param>
		/// <returns>The chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>(IQueryable dataSource) where T : class
		{
			var ret = new Sparkline<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			return ret;
		}


		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>(IDictionary<string, object> htmlAttributes) where T : class
		{
			return new Sparkline<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>(object htmlAttributes) where T : class
		{
			return new Sparkline<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}

		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <param name="dataSource">The data source to associate with the data chart.</param>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>(IQueryable dataSource, IDictionary<string, object> htmlAttributes) where T : class
		{
			var ret = new Sparkline<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			ret.Model.HtmlAttributes = htmlAttributes;
			return ret;
		}


		/// <summary>
		/// Creates a data chart using a fluent interface.
		/// </summary>
		/// <typeparam name="T">The Type of the items in the data source.</typeparam>
		/// <param name="dataSource">The data source to associate with the data chart.</param>
		/// <param name="htmlAttributes"></param>
		/// <returns>The data chart wrapper.</returns>
		public Sparkline<T> Sparkline<T>(IQueryable dataSource, object htmlAttributes) where T : class
		{
			var ret = new Sparkline<T>(this.Helper);
			ret.Model.DataSource = dataSource;
			ret.Model.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return ret;
		}
	}
}