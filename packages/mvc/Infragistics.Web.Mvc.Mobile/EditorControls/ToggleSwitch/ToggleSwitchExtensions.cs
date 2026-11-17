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
	/// Container of ToggleSwitch.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a ToggleSwitch widget.<br></br>
		/// Note: persistence of switched state is not supported.
		/// </summary>
		/// <returns>New instance of ToggleSwitchWrapper</returns>
		public ToggleSwitchWrapper ToggleSwitch()
		{
			return new ToggleSwitchWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render ToggleSwitch.<br></br>
		/// Note: persistence of switched state is not supported.
		/// </summary>
		/// <param name="model">Instance of ToggleSwitchModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString ToggleSwitch(ToggleSwitchModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new ToggleSwitchRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a ToggleSwitch widget.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property with type of bool, which contains value of SwitchedState property for ToggleSwitchModel.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>String that represents control</returns>
		public ToggleSwitchWrapper ToggleSwitch(string id)
		{
			return this.ToggleSwitch(id, (bool?)null);
		}

		/// <summary>
		/// Helper to configure a ToggleSwitch widget.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property with type of bool, which contains value of SwitchedState property for ToggleSwitchModel.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="initialState">SwitchedState which is used on initial load.</param>
		/// <returns>String that represents control</returns>
		public ToggleSwitchWrapper ToggleSwitch(string id, bool? initialState)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			ToggleSwitchWrapper wrapper = new ToggleSwitchWrapper(this.Helper);
			wrapper.Model.ID = id;
			// try to persist value
			string name = wrapper.Model.InputName = Helper.GetFullName(id);
			object value = null;
			try
			{
				value = Helper.ViewData.Eval(id);
			}
			catch (Exception)
			{
			}
			this.FixToggleSwitchSelection(wrapper.Model, name, value, initialState);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure a ToggleSwitch widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of bool, which contains value of SwitchedState property for ToggleSwitchModel.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of ToggleSwitchWrapper</returns>
		public ToggleSwitchWrapper ToggleSwitchFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.ToggleSwitchFor(expression, (bool?)null);
		}

		/// <summary>
		/// Helper to configure a ToggleSwitch widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of bool, which contains value of SwitchedState property for ToggleSwitchModel.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="initialState">SwitchedState which is used on initial load.</param>
		/// <returns>New instance of ToggleSwitchWrapper</returns>
		public ToggleSwitchWrapper ToggleSwitchFor<TProperty>(Expression<Func<TModel, TProperty>> expression, bool? initialState)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");
			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			ToggleSwitchWrapper wrapper = new ToggleSwitchWrapper(this.Helper);
			wrapper.Model.ID = name;
			// try to persist value
			wrapper.Model.InputName = Helper.GetFullName(name);
			this.FixToggleSwitchSelection(wrapper.Model, name, value, initialState);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure and render ToggleSwitch.<br></br>
		/// Notes:<br></br>
		/// Switched state set on client will have priority over SwitchedState defined in ToggleSwitchModel.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of ToggleSwitchModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString ToggleSwitch(string id, ToggleSwitchModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			// try to persist value
			string name = model.InputName = Helper.GetFullName(id);
			string val = this.GetClientValueFromForm(name);
			if (!string.IsNullOrEmpty(val))
			{
				val = val.ToLowerInvariant();
				if (val.Equals("true"))
					model.SwitchedState = true;
				else if (val.Equals("false"))
					model.SwitchedState = false;
			}
			return MvcHtmlString.Create(new ToggleSwitchRenderer(this.Helper, model).Render());
		}
		private void FixToggleSwitchSelection(ToggleSwitchModel model, string name, object value, bool? initialState)
		{
			if (initialState.HasValue && string.IsNullOrEmpty(this.GetClientValueFromForm(name)))
			{
				model.SwitchedState = initialState;
			}
			else if (value != null)
			{
				bool convertedValue;
				if (ConvertUtils.TryChangeType(value, out convertedValue))
					model.SwitchedState = convertedValue;
			}
		}
	}
}