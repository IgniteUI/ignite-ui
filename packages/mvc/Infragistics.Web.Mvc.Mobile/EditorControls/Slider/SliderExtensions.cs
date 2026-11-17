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
	/// Container of Slider.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Slider widget.<br></br>
		/// Note: persistence of value is not supported.
		/// </summary>
		/// <returns>New instance of SliderWrapper</returns>
		public SliderWrapper Slider()
		{
			return new SliderWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render Slider.<br></br>
		/// Note: persistence of value is not supported.
		/// </summary>
		/// <param name="model">Instance of SliderModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Slider(SliderModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new SliderRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a Slider for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of double, which contains Value.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of SliderWrapper</returns>
		public SliderWrapper Slider(string id)
		{
			return this.Slider(id, (double?)null);
		}

		/// <summary>
		/// Helper to configure a Slider for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of double, which contains Value.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of SliderWrapper</returns>
		public SliderWrapper Slider(string id, double? initialValue)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalSlider(Helper.GetFullName(id), id, value, initialValue);
		}

		/// <summary>
		/// Helper to configure a Slider widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of double, which contains Value.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of SliderWrapper</returns>
		public SliderWrapper SliderFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.SliderFor(expression, null);
		}

		/// <summary>
		/// Helper to configure a Slider widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of double, which contains Value.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of SliderWrapper</returns>
		public SliderWrapper SliderFor<TProperty>(Expression<Func<TModel, TProperty>> expression, double? initialValue)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalSlider(Helper.GetFullName(name), name, value, initialValue);
		}
		private SliderWrapper InternalSlider(string fullName, string name, object value, double? initialValue)
		{
			SliderWrapper wrapper = new SliderWrapper(this.Helper).ID(name);
			wrapper.Model.InputName = fullName;
			if (initialValue.HasValue && string.IsNullOrEmpty(this.GetClientValueFromForm(name)))
			{
				wrapper.Value(initialValue.Value);
			}
			else if (value != null)
			{
				double convertedValue;
				if (ConvertUtils.TryChangeType(value, out convertedValue))
					wrapper.Value(convertedValue);
			}
			return wrapper;
		}

		/// <summary>
		/// Helper to configure and render Slider.<br></br>
		/// Notes:<br></br>
		/// Value set on client will have priority over Value defined in SliderModel.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of SliderModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Slider(string id, SliderModel model)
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
			{
				double convertedValue;
				if (val.Length == 0)
					model.Value = null;
				else if (double.TryParse(val, out convertedValue))
					model.Value = convertedValue;
			}
			return MvcHtmlString.Create(new SliderRenderer(this.Helper, model).Render());
		}
	}
}