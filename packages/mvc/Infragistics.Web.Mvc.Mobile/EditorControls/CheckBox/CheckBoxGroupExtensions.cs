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
	/// Container of CheckBoxGroup.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a CheckBoxGroup widget.<br></br>
		/// Note: persistence of states of checkboxes is not supported.
		/// </summary>
		/// <returns>New instance of CheckBoxGroupWrapper</returns>
		public CheckBoxGroupWrapper CheckBoxGroup()
		{
			return new CheckBoxGroupWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render CheckBoxGroup.<br></br>
		/// Note: persistence of states of checkboxes is not supported.
		/// </summary>
		/// <param name="model">Instance of CheckBoxGroupModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString CheckBoxGroup(CheckBoxGroupModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new CheckBoxGroupRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure a CheckBoxGroup for name.<br></br>
		/// Notes:<br></br>
		/// Values checked on client will persist after postback.<br></br>
		/// However, if in view the Checked property of CheckBox was set to true or to false, then that will have priority over checked state coming from client.<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of int[] or string[].<br></br>
		/// If application sets IDs of CheckBoxes, then type will be string[] and it will contain IDs of Checked checkboxes, otherwise, type will be int[] and it will contain indexes of Checked checkboxes.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of CheckBoxGroupWrapper</returns>
		public CheckBoxGroupWrapper CheckBoxGroup(string id)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalCheckBoxGroup(Helper.GetFullName(id), id, value);
		}

		/// <summary>
		/// Helper to configure a CheckBoxGroup widget for a specific property of the model.<br></br>
		/// Notes:<br></br>
		/// Values checked on client will persist after postback.<br></br>
		/// However, if in view the Checked property of CheckBox was set to true or to false, then that will have priority over checked state coming from client.<br></br>
		/// The model of application should have named field/property with type of int[] or string[].<br></br>
		/// If application sets IDs of CheckBoxes, then type will be string[] and it will contain IDs of Checked checkboxes, otherwise, type will be int[] and it will contain indexes of Checked checkboxes.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of CheckBoxGroupWrapper</returns>
		public CheckBoxGroupWrapper CheckBoxGroupFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalCheckBoxGroup(Helper.GetFullName(name), name, value);
		}
		private CheckBoxGroupWrapper InternalCheckBoxGroup(string fullName, string name, object value)
		{
			CheckBoxGroupWrapper wrapper = new CheckBoxGroupWrapper(this.Helper).ID(name);
			wrapper.Model.InputName = fullName;
			this.FixCheckedIDs(wrapper.Model, value);
			return wrapper;
		}

		/// <summary>
		/// Helper to configure and render CheckBoxGroup.<br></br>
		/// Notes:<br></br>
		/// Values checked on client will persist after postback.<br></br>
		/// However, if in CheckBoxGroupModel the Checked property of CheckBox was set to true or to false, then that will have priority over checked state coming from client.<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of int[] or string[].<br></br>
		/// If application sets IDs of CheckBoxes, then type will be string[] and it will contain IDs of Checked checkboxes, otherwise, type will be int[] and it will contain indexes of Checked checkboxes.
		/// </summary>
		/// <param name="id">ID of control.</param>
		/// <param name="model">Instance of CheckBoxGroupModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString CheckBoxGroup(string id, CheckBoxGroupModel model)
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
			}
			catch (Exception)
			{
			}
			if (value != null)
			{
				this.FixCheckedIDs(model, value);
			}
			//InfragisticsSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false);
			return MvcHtmlString.Create(new CheckBoxGroupRenderer(this.Helper, model).Render());
		}
		private void FixCheckedIDs(CheckBoxGroupModel model, object value)
		{
			if (value == null)
				return;
			string[] ids = value as string[];
			if (ids == null && value is int[])
			{
				int i = ((int[])value).Length;
				ids = new string[i];
				while (i-- > 0)
					ids[i] = ((int[])value)[i].ToString(System.Globalization.CultureInfo.InvariantCulture);
			}
			if (ids != null)
				model.CheckedIDs = ids;
		}
	}
}