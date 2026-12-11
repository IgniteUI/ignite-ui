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
		/// Setup main properties of the gauge
		/// </summary>
		/// <param name="RadialGaugeModel">The gauge model</param>
		/// <returns></returns>
		private MvcHtmlString SetupRadialGauge(RadialGaugeModel RadialGaugeModel)
		{
			RadialGaugeRenderer renderer = new RadialGaugeRenderer(this.Helper, RadialGaugeModel);
			return MvcHtmlString.Create(renderer.Render());
		}
		#endregion

		#region MvcHtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the gauge model</param>
		/// <param name="RadialGauge">The gauge model</param>
		/// <returns></returns>
		public MvcHtmlString RadialGauge(string id, RadialGaugeModel RadialGauge)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialGauge == null)
				throw new ArgumentNullException("RadialGaugeModel");
			
			RadialGauge.ID = id;
			return SetupRadialGauge(RadialGauge);
		}

		/// <summary>
		/// Accepts a model class and a dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="RadialGauge">The gauge model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public MvcHtmlString RadialGauge(RadialGaugeModel RadialGauge, IDictionary<string, object> htmlAttributes)
		{
			if (RadialGauge == null)
				throw new ArgumentNullException("RadialGaugeModel");

			RadialGauge.HtmlAttributes = htmlAttributes;
			return this.SetupRadialGauge(RadialGauge);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="RadialGauge">The gauge model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public MvcHtmlString RadialGauge(RadialGaugeModel RadialGauge, object htmlAttributes)
		{
			if (RadialGauge == null)
				throw new ArgumentNullException("RadialGaugeModel");

			RadialGauge.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupRadialGauge(RadialGauge);
		}

		/// <summary>
		/// Accepts a model class, id and dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the gauge model</param>
        /// <param name="RadialGauge">The gauge model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public MvcHtmlString RadialGauge(string id, RadialGaugeModel RadialGauge, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialGauge == null)
				throw new ArgumentNullException("RadialGaugeModel");

			RadialGauge.ID = id;
			RadialGauge.HtmlAttributes = htmlAttributes;
			return this.SetupRadialGauge(RadialGauge);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the gauge model</param>
        /// <param name="RadialGauge">The gauge model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public MvcHtmlString RadialGauge(string id, RadialGaugeModel RadialGauge, object htmlAttributes)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (RadialGauge == null)
				throw new ArgumentNullException("RadialGaugeModel");

			RadialGauge.ID = id;
			RadialGauge.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
			return this.SetupRadialGauge(RadialGauge);
		}
		#endregion

		#region RadialGauge<T> helpers
		/// <summary>
		/// Creates a gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialGauge</typeparam>
		/// <returns>The gauge wrapper.</returns>
		public RadialGauge<T> RadialGauge<T>()
			 where T : class
		{
			return new RadialGauge<T>(this.Helper);
		}
        		
        /// <summary>
		/// Creates a gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialGauge</typeparam>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The gauge wrapper.</returns>
		public RadialGauge<T> RadialGauge<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new RadialGauge<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">RadialGauge</typeparam>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public RadialGauge<T> RadialGauge<T>(object htmlAttributes)
			 where T : class
		{
			return new RadialGauge<T>(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
		}


        /// <summary>
        /// Creates a gauge using a fluent interface.
        /// </summary>
        /// <returns>The gauge wrapper.</returns>
        public RadialGauge<object> RadialGauge()
        {
            return new RadialGauge<object>(this.Helper);
        }

        /// <summary>
        /// Creates a gauge using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns>The gauge wrapper.</returns>
        public RadialGauge<object> RadialGauge(IDictionary<string, object> htmlAttributes)
            
        {
            return new RadialGauge<object>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a gauge using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">HTML attributes</param>
        /// <returns>The data chart wrapper.</returns>
        public RadialGauge<object> RadialGauge(object htmlAttributes)
        {
            return new RadialGauge<object>(this.Helper).HtmlAttributes(Helper.AnonymousObjectToAttributes(htmlAttributes));
        }
        

		#endregion
	}
}