using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections;
using System.Web.Mvc;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	/// <summary>
	/// Contains common rendering functionality for all widgets.
	/// </summary>
	public abstract class RendererBase
	{
		/// <summary>
		/// Default constructor.
		/// </summary>
		public RendererBase()
		{
		}
		/// <summary>
		/// Default constructor.
		/// </summary>
		public RendererBase(HtmlHelper helper, ModelBase model)
		{
		}

		/// <summary>
		/// Indicates whether the <see cref="LoaderModel"/> was initialized.
		/// </summary>
		public virtual bool UseLoader
		{
			get
			{
                if (HttpContext.Current != null && HttpContext.Current.Items["useLoader"] != null)
					return (bool)HttpContext.Current.Items["useLoader"];
				return false;
			}
		}

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public abstract string Resource
		{
			get;
		}

		/// <summary>
		/// Starting string for widget initialization rendering. Can differ depending on whether the <see cref="LoaderModel"/> is used.
		/// </summary>
		/// <returns>Starting string for the initialization script.</returns>
		public virtual string StartString()
		{
			if (this.UseLoader)
			{
				string res = string.Empty;
				if (!IsResourceRequested(this.Resource))
				{
					RequestResource(this.Resource);
					res = "'" + this.Resource + "', "; 
				}
				return "$.ig.loader(" + res + "function() {";
			}

			return "$(function () {";
		}

		/// <summary>
		/// Ending string for widget initialization rendering. Can differ depending on whether the <see cref="LoaderModel"/> is used.
		/// </summary>
		/// <returns>Ending string for the initialization script.</returns>
		public virtual string EndString()
		{
			return "});";
		}

		/// <summary>
		/// Set resources for request used by loader
		/// </summary>
		/// <param name="resource"></param>
		public static void RequestResource(string resource)
		{
			Hashtable hash = (Hashtable)HttpContext.Current.Items["loadedResources"];
			if (hash == null)
			{
				hash = new Hashtable();
				HttpContext.Current.Items["loadedResources"] = hash;
			}

			hash[resource] = true;
		}

		/// <summary>
		/// Check if resource is set
		/// </summary>
		/// <param name="resource"></param>
		/// <returns></returns>
		public static bool IsResourceRequested(string resource)
		{
			Hashtable hash = (Hashtable)HttpContext.Current.Items["loadedResources"];
			if (hash == null)
				return false;
			return hash[resource] != null;
		}
	}
}