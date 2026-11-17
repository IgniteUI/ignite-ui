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
	/// Container of TextBox.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a TextBox widget.<br></br>
		/// Note: persistence of text is not supported.
		/// </summary>
		/// <returns>New instance of TextBoxWrapper</returns>
		public TextBoxWrapper TextBox()
		{
			return new TextBoxWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render TextBox.<br></br>
		/// Note: persistence of text is not supported.
		/// </summary>
		/// <param name="model">Instance of TextBoxModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString TextBox(TextBoxModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new TextBoxRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a TextBox for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of string, which contains Text.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of TextBoxWrapper</returns>
		public TextBoxWrapper TextBox(string id)
		{
			return this.TextBox(id, (string)null);
		}

		/// <summary>
		/// Helper to configure a TextBox for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of string, which contains Text.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of TextBoxWrapper</returns>
		public TextBoxWrapper TextBox(string id, string initialValue)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalTextBox(Helper.GetFullName(id), id, value, initialValue);
		}

		/// <summary>
		/// Helper to configure a TextBox widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property "id" with type of string, which contains Text.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of TextBoxWrapper</returns>
		public TextBoxWrapper TextBoxFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.TextBoxFor(expression, null);
		}

		/// <summary>
		/// Helper to configure a TextBox widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property "id" with type of string, which contains Text.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of TextBoxWrapper</returns>
		public TextBoxWrapper TextBoxFor<TProperty>(Expression<Func<TModel, TProperty>> expression, string initialValue)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalTextBox(Helper.GetFullName(name), name, value, initialValue);
		}
		private TextBoxWrapper InternalTextBox(string fullName, string name, object value, string initialValue)
		{
			TextBoxWrapper wrapper = new TextBoxWrapper(this.Helper).ID(name);
			wrapper.Model.InputName = fullName;
			if (initialValue != null && this.GetClientValueFromForm(name) == null)
			{
				wrapper.Text(initialValue);
			}
			else if (value != null)
			{
				string convertedValue;
				if (ConvertUtils.TryChangeType(value, out convertedValue))
					wrapper.Text(convertedValue);
			}
			return wrapper;
		}

		/// <summary>
		/// Helper to configure and render TextBox.<br></br>
		/// Notes:<br></br>
		/// Text set on client will have priority over Text defined in TextBoxModel.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of TextBoxModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString TextBox(string id, TextBoxModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			// try to persist value
			string name = model.InputName = Helper.GetFullName(id);
			string val = this.GetClientValueFromForm(name);
			if (val != null)
				model.Text = val;
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new TextBoxRenderer(this.Helper, model).Render());
		}
	}
}