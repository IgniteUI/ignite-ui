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
	/// Container of RadioButtonGroup.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a RadioButtonGroup widget.<br></br>
		/// Note: persistence of selected index is not supported.
		/// </summary>
		/// <returns>New instance of RadioButtonGroupWrapper</returns>
		public RadioButtonGroupWrapper RadioButtonGroup()
		{
			return new RadioButtonGroupWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render RadioButtonGroup.<br></br>
		/// Note: persistence of selected index is not supported.
		/// </summary>
		/// <param name="model">Instance of RadioButtonGroupModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString RadioButtonGroup(RadioButtonGroupModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new RadioButtonGroupRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a RadioButtonGroup for name.<br></br>
		/// Notes:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of int or string.<br></br>
		/// If application sets IDs of radio buttons, then type will be string and it will contain ID of Selected radio button, otherwise, it will be int and it will contain SelectedIndex.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of RadioButtonGroupWrapper</returns>
		public RadioButtonGroupWrapper RadioButtonGroup(string id)
		{
			return this.RadioButtonGroup(id, (string)null);
		}

		/// <summary>
		/// Helper to configure a RadioButtonGroup for name.<br></br>
		/// Notes:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of string.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="initialSelectedItemID">The ID of initially selected item. If RadioButton item does not have ID, then string-index-of-item should be used.</param>
		/// <returns>New instance of RadioButtonGroupWrapper</returns>
		public RadioButtonGroupWrapper RadioButtonGroup(string id, string initialSelectedItemID)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalRadioButtonGroup(Helper.GetFullName(id), id, value, initialSelectedItemID);
		}

		/// <summary>
		/// Helper to configure a RadioButtonGroup widget for a specific property of the model.<br></br>
		/// Notes:<br></br>
		/// The model of application should have named field/property with type of int or string.<br></br>
		/// If application sets IDs of radio buttons, then type will be string and it will contain ID of Selected radio button, otherwise, it will be int and it will contain SelectedIndex.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of RadioButtonGroupWrapper</returns>
		public RadioButtonGroupWrapper RadioButtonGroupFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.RadioButtonGroupFor(expression, null);
		}

		/// <summary>
		/// Helper to configure a RadioButtonGroup widget for a specific property of the model.<br></br>
		/// Notes:<br></br>
		/// The model of application should have named field/property with type string.<br></br>
		/// If a RadioButton item has missing ID, then while persistence, the string which contain index of item is used.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="initialSelectedItemID">The ID of initially selected item. If RadioButton item does not have ID, then string-index-of-item should be used.</param>
		/// <returns>New instance of RadioButtonGroupWrapper</returns>
		public RadioButtonGroupWrapper RadioButtonGroupFor<TProperty>(Expression<Func<TModel, TProperty>> expression, string initialSelectedItemID)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalRadioButtonGroup(Helper.GetFullName(name), name, value, initialSelectedItemID);
		}
		private RadioButtonGroupWrapper InternalRadioButtonGroup(string fullName, string name, object value, string initialSelectedItemID)
		{
			RadioButtonGroupWrapper wrapper = new RadioButtonGroupWrapper(this.Helper).ID(name);
			wrapper.Model.InputName = fullName;
			this.FixRadioButtonGroupID(wrapper.Model, value, initialSelectedItemID);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure and render RadioButtonGroup.
		/// Notes:<br></br>
		/// Item selected on client will have priority over selected item defined in RadioButtonGroupModel.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of RadioButtonGroupModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString RadioButtonGroup(string id, RadioButtonGroupModel model)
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
				model.SelectedID = val;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new RadioButtonGroupRenderer(this.Helper, model).Render());
		}
		private void FixRadioButtonGroupID(RadioButtonGroupModel model, object value, string initialSelectedItemID)
		{
			if (value == null)
				value = initialSelectedItemID;
			if (value == null)
				return;
			string id = value as string;
			if (id == null && value is int)
				model.SelectedIndex = (int)value;
			else if (!string.IsNullOrEmpty(id))
				model.SelectedID = id;
		}
	}
}