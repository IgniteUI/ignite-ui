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
		/// Setup main properties of the bullet graph
		/// </summary>
		/// <param name="BulletGraphModel">The bullet graph model</param>
		/// <returns></returns>
		private HtmlString SetupBulletGraph(BulletGraphModel BulletGraphModel)
		{
			BulletGraphRenderer renderer = new BulletGraphRenderer(this.Helper, BulletGraphModel);
			return new HtmlString(renderer.Render());
		}
		#endregion

		#region HtmlString helpers
		/// <summary>
		/// Accepts a model class and returns a string that will be rendered in the view.
		/// </summary>
		/// <param name="id">Id of the bullet graph model</param>
		/// <param name="BulletGraph">The bullet graph model</param>
		/// <returns></returns>
		public HtmlString BulletGraph(string id, BulletGraphModel BulletGraph)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (BulletGraph == null)
				throw new System.ArgumentNullException("BulletGraphModel");
			
			BulletGraph.ID = id;
			return SetupBulletGraph(BulletGraph);
		}

		/// <summary>
		/// Accepts a model class and a dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="BulletGraph">The bullet graph model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString BulletGraph(BulletGraphModel BulletGraph, IDictionary<string, object> htmlAttributes)
		{
			if (BulletGraph == null)
				throw new System.ArgumentNullException("BulletGraphModel");

			BulletGraph.HtmlAttributes = htmlAttributes;
			return this.SetupBulletGraph(BulletGraph);
		}

		/// <summary>
		/// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="BulletGraph">The bullet graph model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString BulletGraph(BulletGraphModel BulletGraph, object htmlAttributes)
		{
			if (BulletGraph == null)
				throw new System.ArgumentNullException("BulletGraphModel");

			BulletGraph.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupBulletGraph(BulletGraph);
		}

		/// <summary>
		/// Accepts a model class, id and dictionary of HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the bullet graph model</param>
        /// <param name="BulletGraph">The bullet graph model</param>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns></returns>
		public HtmlString BulletGraph(string id, BulletGraphModel BulletGraph, IDictionary<string, object> htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (BulletGraph == null)
				throw new System.ArgumentNullException("BulletGraphModel");

			BulletGraph.ID = id;
			BulletGraph.HtmlAttributes = htmlAttributes;
			return this.SetupBulletGraph(BulletGraph);
		}

		/// <summary>
		/// Accepts a model class, id and HTML attributes and returns a string that will be rendered in the view.
		/// </summary>
        /// <param name="id">Id of the bullet graph model</param>
        /// <param name="BulletGraph">The bullet graph model</param>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns></returns>
		public HtmlString BulletGraph(string id, BulletGraphModel BulletGraph, object htmlAttributes)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (BulletGraph == null)
				throw new System.ArgumentNullException("BulletGraphModel");

			BulletGraph.ID = id;
			BulletGraph.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
			return this.SetupBulletGraph(BulletGraph);
		}
		#endregion

		#region BulletGraph<T> helpers
		/// <summary>
		/// Creates a bullet graph using a fluent interface.
		/// </summary>
		/// <typeparam name="T">BulletGraph</typeparam>
		/// <returns>The bullet graph wrapper.</returns>
		public BulletGraph<T> BulletGraph<T>()
			 where T : class
		{
			return new BulletGraph<T>(this.Helper);
		}
        		
        /// <summary>
		/// Creates a bullet graph using a fluent interface.
		/// </summary>
		/// <typeparam name="T">BulletGraph</typeparam>
		/// <param name="htmlAttributes">Dictionary of HTML attributes</param>
		/// <returns>The bullet graph wrapper.</returns>
		public BulletGraph<T> BulletGraph<T>(IDictionary<string, object> htmlAttributes)
			 where T : class
		{
			return new BulletGraph<T>(this.Helper).HtmlAttributes(htmlAttributes);
		}

		/// <summary>
		/// Creates a bullet graph using a fluent interface.
		/// </summary>
		/// <typeparam name="T">BulletGraph</typeparam>
        /// <param name="htmlAttributes">HTML attributes</param>
		/// <returns>The data chart wrapper.</returns>
		public BulletGraph<T> BulletGraph<T>(object htmlAttributes)
			 where T : class
		{
			return new BulletGraph<T>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
		}


        /// <summary>
        /// Creates a bullet graph using a fluent interface.
        /// </summary>
        /// <returns>The bullet graph wrapper.</returns>
        public BulletGraph<object> BulletGraph()
        {
            return new BulletGraph<object>(this.Helper);
        }

        /// <summary>
        /// Creates a bullet graph using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">Dictionary of HTML attributes</param>
        /// <returns>The bullet graph wrapper.</returns>
        public BulletGraph<object> BulletGraph(IDictionary<string, object> htmlAttributes)
            
        {
            return new BulletGraph<object>(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a bullet graph using a fluent interface.
        /// </summary>
        /// <param name="htmlAttributes">HTML attributes</param>
        /// <returns>The data chart wrapper.</returns>
        public BulletGraph<object> BulletGraph(object htmlAttributes)
        {
            return new BulletGraph<object>(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }
        

		#endregion
	}
}