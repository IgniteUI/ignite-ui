using System;
using System.Collections.Generic;
using System.Linq;

using System.Collections;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Http;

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
        private IHtmlHelper _helper;

        /// <summary>
        /// Default constructor.
        /// </summary>
        public RendererBase(IHtmlHelper helper)
		{
            this._helper = helper;
        }
		/// <summary>
		/// Default constructor.
		/// </summary>
		public RendererBase(IHtmlHelper helper, ModelBase model)
		{
            this._helper = helper;
		}

		/// <summary>
		/// Indicates whether the <see cref="LoaderModel"/> was initialized.
		/// </summary>
		public virtual bool UseLoader
		{
			get
			{
              
                if (_helper.ViewContext.HttpContext != null && _helper.ViewContext.HttpContext.Items["useLoader"] != null)
					return (bool)_helper.ViewContext.HttpContext.Items["useLoader"];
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
					RequestResource(this.Resource,this._helper);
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
		public static void RequestResource(string resource, IHtmlHelper helper)
		{
			Hashtable hash = (Hashtable)helper.ViewContext.HttpContext.Items["loadedResources"];
			if (hash == null)
			{
				hash = new Hashtable();
                helper.ViewContext.HttpContext.Items["loadedResources"] = hash;
			}

			hash[resource] = true;
		}

		/// <summary>
		/// Check if resource is set
		/// </summary>
		/// <param name="resource"></param>
		/// <returns></returns>
		public bool IsResourceRequested(string resource)
		{
			Hashtable hash = (Hashtable)_helper.ViewContext.HttpContext.Items["loadedResources"];
			if (hash == null)
				return false;
			return hash[resource] != null;
		}
	}
}