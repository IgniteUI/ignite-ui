#region usings
using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.IO;
using System.Text;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;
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
		/// Setup main properties of the linear gauge
		/// </summary>
		/// <param name="LinearGaugeModel">The linear gauge model</param>
		/// <returns></returns>
		private HtmlString SetupLinearGauge(LinearGaugeModel LinearGaugeModel)
		{
			LinearGaugeRenderer renderer = new LinearGaugeRenderer(this.Helper, LinearGaugeModel);
			return new HtmlString(renderer.Render());
		}
		#endregion

		#region HtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the linear gauge model</param>
		/// <param name="LinearGauge">The linear gauge model</param>
		/// <returns></returns>
		public HtmlString LinearGauge(string id, LinearGaugeModel LinearGauge)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (LinearGauge == null)
				throw new System.ArgumentNullException("LinearGaugeModel");
			
			LinearGauge.ID = id;
			return SetupLinearGauge(LinearGauge);
		}

		/// <summary>
		/// Accepts a model class and a dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="LinearGauge">The linear gauge model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString LinearGauge(LinearGaugeModel LinearGauge, IDictionary<string, object> htmlAttributes)
		{
			if (LinearGauge == null)
				throw new System.ArgumentNullException("LinearGaugeModel");

			LinearGauge.HtmlAttributes = htmlAttributes;
			return this.SetupLinearGauge(LinearGauge);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="LinearGauge">The linear gauge model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString LinearGauge(LinearGaugeModel LinearGauge, object htmlAttributes)
		{
			if (LinearGauge == null)
				throw new System.ArgumentNullException("LinearGaugeModel");

			LinearGauge.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupLinearGauge(LinearGauge);
		}

		/// <summary>
		/// Accepts a model class, id and dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the linear gauge model</param>
        /// <param name="LinearGauge">The linear gauge model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString LinearGauge(string id, LinearGaugeModel LinearGauge, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (LinearGauge == null)
				throw new System.ArgumentNullException("LinearGaugeModel");

			LinearGauge.ID = id;
			LinearGauge.HtmlAttributes = htmlAttributes;
			return this.SetupLinearGauge(LinearGauge);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the linear gauge model</param>
        /// <param name="LinearGauge">The linear gauge model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString LinearGauge(string id, LinearGaugeModel LinearGauge, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (LinearGauge == null)
				throw new System.ArgumentNullException("LinearGaugeModel");

			LinearGauge.ID = id;
			LinearGauge.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupLinearGauge(LinearGauge);
		}
		#endregion

		#region LinearGauge<T> helpers
		/// <summary>
		/// Creates a linear gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">LinearGauge</typeparam>
		/// <returns>The linear gauge wrapper.</returns>
		public LinearGauge<T> LinearGauge<T>()
			 where T : class
		{
			return new LinearGauge<T>(this.Helper);
		}
        		
        /// <summary>
		/// Creates a linear gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">LinearGauge</typeparam>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The linear gauge wrapper.</returns>
		public LinearGauge<T> LinearGauge<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new LinearGauge<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a linear gauge using a fluent interface.
		/// </summary>
		/// <typeparam name="T">LinearGauge</typeparam>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public LinearGauge<T> LinearGauge<T>(object htmlAttributes)
			 where T : class
		{
			return new LinearGauge<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}


        /// <summary>
        /// Creates a linear gauge using a fluent interface.
        /// </summary>
        /// <returns>The linear gauge wrapper.</returns>
        public LinearGauge<object> LinearGauge()
        {
            return new LinearGauge<object>(this.Helper);
        }

        /// <summary>
        /// Creates a linear gauge using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns>The linear gauge wrapper.</returns>
        public LinearGauge<object> LinearGauge(IDictionary<string, object> htmlAttributes)
            
        {
            return new LinearGauge<object>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a linear gauge using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">HTML attributes</param>
        /// <returns>The data chart wrapper.</returns>
        public LinearGauge<object> LinearGauge(object htmlAttributes)
        {
            return new LinearGauge<object>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
        

		#endregion
	}
}