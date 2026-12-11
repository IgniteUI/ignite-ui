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
	/// Container of SelectMenu.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a SelectMenu widget.<br></br>
		/// Note: persistence of selected items is not supported.
		/// </summary>
		/// <returns>New instance of SelectMenuWrapper</returns>
		public SelectMenuWrapper SelectMenu()
		{
			return new SelectMenuWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render SelectMenu.<br></br>
		/// Note: persistence of selected items is not supported.
		/// </summary>
		/// <param name="model">Instance of SelectMenuModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString SelectMenu(SelectMenuModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new SelectMenuRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render SelectMenu.<br></br>
		/// Notes:<br></br>
		/// Values selected on client will persist after postback.<br></br>
		/// However, if in SelectMenuModel the Selected property of SelectMenuItem was set to true or to false, then that will have priority over selection coming from client.<br></br>
		/// In order to maintain persistence of client values, the model of application should have named field/property "id" with type of string or string[], which contains Value(s) of selected item(s).
		/// </summary>
		/// <param name="id">ID of control.</param>
		/// <param name="model">Instance of SelectMenuModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString SelectMenu(string id, SelectMenuModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			// try to persist value
			model.InputName = Helper.GetFullName(id);
			object value = null;
			try
			{
				value = Helper.ViewData.Eval(id);
				this.FixMenuSelection(model, value);
			}
			catch (Exception)
			{
			}
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new SelectMenuRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a SelectMenu for name.<br></br>
		/// Notes:<br></br>
		/// Values selected on client will persist after postback.<br></br>
		/// However, if in view the Selected property of SelectMenuItem was set to true or to false, then that will have priority over selection coming from client.<br></br>
		/// In order to maintain persistence of client values, the model of application should have named field/property "id" with type of string or string[], which contains Value(s) of selected item(s).
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of SelectMenuWrapper</returns>
		public SelectMenuWrapper SelectMenu(string id)
		{
			return this.SelectMenu(id, false);
		}

		/// <summary>
		/// Helper to configure a SelectMenu for name.<br></br>
		/// Notes:<br></br>
		/// Values selected on client will persist after postback.<br></br>
		/// However, if in view the Selected property of SelectMenuItem was set to true or to false, then that will have priority over selection coming from client.<br></br>
		/// In order to maintain persistence of client values, the model of application should have named field/property "id" with type of string or string[], which contains Value(s) of selected item(s).
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="multiple">Setter for SelectMenuWrapper.Multiple</param>
		/// <returns>New instance of SelectMenuWrapper</returns>
		public SelectMenuWrapper SelectMenu(string id, bool multiple)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalSelectMenu(Helper.GetFullName(id), id, value, multiple);
		}

		/// <summary>
		/// Helper to configure a SelectMenu widget for a specific property of the model.<br></br>
		/// Notes:<br></br>
		/// Values selected on client will persist after postback.<br></br>
		/// However, if in view the Selected property of SelectMenuItem was set to true or to false, then that will have priority over selection coming from client.<br></br>
		/// The model of application should have named field/property "id" with type of string or string[], which contains Value(s) of selected item(s).
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of SelectMenuWrapper</returns>
		public SelectMenuWrapper SelectMenuFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.SelectMenuFor(expression, false);
		}

		/// <summary>
		/// Helper to configure a SelectMenu widget for a specific property of the model.<br></br>
		/// Notes:<br></br>
		/// Values selected on client will persist after postback.<br></br>
		/// However, if in view the Selected property of SelectMenuItem was set to true or to false, then that will have priority over selection coming from client.<br></br>
		/// The model of application should have named field/property "id" with type of string or string[], which contains Value(s) of selected item(s).
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="multiple">Setter for SelectMenuWrapper.Multiple</param>
		/// <returns>New instance of SelectMenuWrapper</returns>
		public SelectMenuWrapper SelectMenuFor<TProperty>(Expression<Func<TModel, TProperty>> expression, bool multiple)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalSelectMenu(Helper.GetFullName(name), name, value, multiple);
		}
		private SelectMenuWrapper InternalSelectMenu(string fullName, string name, object value, bool multiple)
		{
			SelectMenuWrapper wrapper = new SelectMenuWrapper(this.Helper).ID(name);
			wrapper.Model.Multiple = multiple;
			wrapper.Model.InputName = fullName;
			this.FixMenuSelection(wrapper.Model, value);
			return wrapper;
		}
		private void FixMenuSelection(SelectMenuModel model, object value)
		{
			if (value == null)
				return;
			if (value is string[])
			{
				model.SelectedValues = (string[])value;
			}
			else
			{
				string convertedValue;
				if (ConvertUtils.TryChangeType(value, out convertedValue))
					model.SelectedValues = new string[] { convertedValue };
			}
		}
	}
}