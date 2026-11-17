using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Container of Collapsible.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Collapsible widget.<br></br>
		/// Note: persistence of collapsed state is not supported.
		/// </summary>
		/// <returns>New instance of CollapsibleWrapper</returns>
		public CollapsibleWrapper Collapsible()
		{
			return new CollapsibleWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a Collapsible widget.<br></br>
		/// Note: persistence of collapsed state is not supported.
		/// </summary>
		/// <param name="model">Instance of CollapsibleModel</param>
		/// <returns>New instance of CollapsibleWrapper</returns>
		public CollapsibleWrapper Collapsible(CollapsibleModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			model.SetContext(this.Helper.ViewContext);
			CollapsibleWrapper wrapper = new CollapsibleWrapper(this.Helper);
			wrapper.Model = model;
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a Collapsible widget which will persist Collapsed state between postbacks.<br></br>
		/// Note:<br></br>
		/// State set on client will have priority over Collapsed defined in CollapsibleModel.
		/// </summary>
		/// <param name="name">The name of hidden INPUT, which will enable persistence of Collapsed state</param>
		/// <param name="model">Instance of CollapsibleModel</param>
		/// <returns>New instance of CollapsibleWrapper</returns>
		public CollapsibleWrapper Collapsible(string name, CollapsibleModel model)
		{
			if (string.IsNullOrEmpty(name))
				throw new ArgumentNullException("name");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = name;
			model.SetContext(this.Helper.ViewContext);
			CollapsibleWrapper wrapper = new CollapsibleWrapper(this.Helper);
			wrapper.Model = model;
			this.FixCollapsed(model, name);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a Collapsible widget which will persist Collapsed state between postbacks.
		/// </summary>
		/// <param name="name">The name of hidden INPUT, which will enable persistence of Collapsed state</param>
		/// <returns>New instance of CollapsibleWrapper</returns>
		public CollapsibleWrapper Collapsible(string name)
		{
			return this.Collapsible(name, (bool?)null);
		}

		/// <summary>
		/// Helper to configure a Collapsible widget which will persist Collapsed state between postbacks.<br></br>
		/// Note:<br></br>
		/// The hidden INPUT with the "name" is rendered to client.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="name">The name of hidden INPUT, which will enable persistence of Collapsed state</param>
		/// <param name="initialState">Collapsed which is used on initial load.</param>
		/// <returns>New instance of CollapsibleWrapper</returns>
		public CollapsibleWrapper Collapsible(string name, bool? initialState)
		{
			CollapsibleWrapper wrapper = new CollapsibleWrapper(this.Helper);
			wrapper.Model.ID = name;
			if (!this.FixCollapsed(wrapper.Model, name) && initialState.HasValue)
				wrapper.Model.Collapsed = initialState.Value;
			return wrapper;
		}

		private bool FixCollapsed(CollapsibleModel model, string name)
		{
			
			if (string.IsNullOrEmpty(name))
				return false;
			model.InputName = name;
			string val = this.GetClientValueFromForm(name);
			if (val == null)
				return false;
			bool collapsed = true;
			if (val.Equals("expand"))
				collapsed = false;
			else if (!val.Equals("collapse"))
				return false;
			model.Collapsed = collapsed;
			return true;
		}
		internal string GetClientValueFromForm(string name)
		{
			if (string.IsNullOrEmpty(name))
				return null;
			System.Collections.Specialized.NameValueCollection form = null;
			try
			{
				form = this.Helper.ViewContext.HttpContext.Request.Form;
			}
			catch (Exception)
			{
			}
			if (form == null)
				return null;
			return form[name];
		}
	}
}