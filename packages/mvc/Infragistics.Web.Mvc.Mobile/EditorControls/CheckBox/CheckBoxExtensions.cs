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
	/// Container of CheckBox.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a CheckBox widget.<br></br>
		/// Note: persistence of checked state is not supported.
		/// </summary>
		/// <returns>New instance of CheckBoxWrapper</returns>
		public CheckBoxWrapper CheckBox()
		{
			return new CheckBoxWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render CheckBox.<br></br>
		/// Note: persistence of checked state is not supported.
		/// </summary>
		/// <param name="model">Instance of CheckBoxModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString CheckBox(CheckBoxModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new CheckBoxRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a CheckBox for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of bool, which contains Checked property of checkbox.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of CheckBoxWrapper</returns>
		public CheckBoxWrapper CheckBox(string id)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalCheckBox(Helper.GetFullName(id), id, value);
		}

		/// <summary>
		/// Helper to configure a CheckBox widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of bool, which contains Checked property of checkbox.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of CheckBoxWrapper</returns>
		public CheckBoxWrapper CheckBoxFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalCheckBox(Helper.GetFullName(name), name, value);
		}
		private CheckBoxWrapper InternalCheckBox(string fullName, string name, object value)
		{
			CheckBoxWrapper wrapper = new CheckBoxWrapper(this.Helper).ID(name);
			wrapper.Model.InputName = fullName;
			if (value != null)
			{
				bool convertedValue;
				if (ConvertUtils.TryChangeType(value, out convertedValue))
					wrapper.Checked(convertedValue);
			}
			return wrapper;
		}
	}
}