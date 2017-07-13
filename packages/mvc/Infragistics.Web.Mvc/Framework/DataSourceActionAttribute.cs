#region usings
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Collections;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Reflection;
using System.Text;
using System.Globalization;
using System.IO;
using Microsoft.CSharp;
using System.CodeDom;
#endregion

namespace Infragistics.Web.Mvc
{
	#region DataSourceActionAttribute
	/// <summary>
	/// This is an attribute class, which extends the mvc FilterAttribute.
	/// It should be put on top of a controller's method, which should return JSON (even though in the user code it will return Action Result).
	/// If that attribute is used for FunnelChart or Sparkline, then only fields used by those charts are passed to client.
	/// Otherwise, all data are passed to client: similar to Controller.Json(data)
	/// </summary>
	public class DataSourceActionAttribute : FilterAttribute, IActionFilter
	{
		#region OnActionExecuted
		/// <summary>
		/// Intercepts the controller call, and transforms the action result into a json result. 
		/// </summary>
		/// <param name="filterContext"></param>
		public void OnActionExecuted(ActionExecutedContext filterContext)
		{
			if (filterContext == null || !AjaxRequestExtensions.IsAjaxRequest(filterContext.HttpContext.Request))
				return;
			IEnumerable data = filterContext.Controller.ViewData.Model as IEnumerable;
			if (data == null)
				return;
			NameValueCollection queryString = filterContext.HttpContext.Request.QueryString;
			object prop = queryString["keys"];
			if (prop is string)
			{
				string[] keys = ((string)prop).Split(',');
				// remove same keys
				int i = -1, len = keys.Length;
				string key;
				while (++i < len)
				{
					key = keys[i];
					if (string.IsNullOrEmpty(key))
						keys[i] = null;
					else for (int j = i + 1; j < len; j++)
					{
						if (key.Equals(keys[j]))
							keys[j] = null;
					}
				}
				List<object> result = new List<object>();
				Type recType = null;
				foreach (object record in data)
				{
					if (recType == null)
						recType = record.GetType();
					Dictionary<string, object> d = new Dictionary<string, object>();
					for (i = 0; i < len; i++)
					{
						key = keys[i];
						if (key != null)
						{
							PropertyInfo pi = recType.GetProperty(key);
							if (pi != null)
								d[key] = pi.GetValue(record, new object[]{});
						}
					}
					result.Add(d);
				}
				data = result;
			}
			IQueryable ds = data as IQueryable;
			if (ds == null)
				ds = data.AsQueryable();
			LargeJsonResult json = new LargeJsonResult();
			json.JsonRequestBehavior = JsonRequestBehavior.AllowGet;
			json.Data = ds;
			filterContext.Result = json;
		}
		/// <summary>
		/// Empty implementation of the ActionExecuting event 
		/// </summary>
		/// <param name="filterContext"></param>
		void IActionFilter.OnActionExecuting(ActionExecutingContext filterContext)
		{
		}
		#endregion
	}
	#endregion
}