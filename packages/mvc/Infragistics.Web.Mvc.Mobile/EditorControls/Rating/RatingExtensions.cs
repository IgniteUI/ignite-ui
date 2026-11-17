using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc.Mobile
{
	#region example to use
	// To use that file, it should be included into a MVC project
	// View should contain links to js and css files. Example:
	/*
	<%@ Import Namespace="Infragistics.Web.Mvc" %>
	<%@ Import Namespace="Infragistics.Web.Mvc.Mobile" %>

	<head runat="server">
		 <title></title>
		 <link href="../../Content/Site.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ui.theme.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ig.ui.rating.css" rel="stylesheet" type="text/css" />
		 <script src="../../Scripts/jquery-1.4.1.js" type="text/javascript"></script>
		 <script src="../../Scripts/jquery.ui.core.js" type="text/javascript"></script>
		 <script src="../../Scripts/jquery.ui.widget.js" type="text/javascript"></script>
		 <script src="../../Scripts/ig.ui.rating.js" type="text/javascript"></script>
	</head>

	<body>
		 <div class="page">
			<% Html.InfragisticsMobile.Rating().ID("igRating1").NumberOfItems(20).Render() %>
			<%= Html.InfragisticsMobile().Rating().ID("igRating4").Render() %>
		 </div>
	</body>
	*/
	#endregion

	/// <summary>
	/// Container of Rating.
	/// </summary>
	public partial class InfragisticsMobileSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Rating widget.<br></br>
		/// Note: persistence of value is not supported.
		/// </summary>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating()
		{
			return new RatingWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure a Rating for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of double.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating(string id)
		{
			return this.Rating(id, (double?)null);
		}

		/// <summary>
		/// Helper to configure a Rating for name.<br></br>
		/// Note:<br></br>
		/// In order to maintain persistence of client value, the model of application should have named field/property "id" with type of double.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating(string id, double? initialValue)
		{
			if (string.IsNullOrEmpty(id))
				throw new ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalRating(Helper.GetFullName(id), id, value, initialValue);
		}

		/// <summary>
		/// Helper to configure a Rating widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of double.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper RatingFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.RatingFor(expression, (double?)null);
		}

		/// <summary>
		/// Helper to configure a Rating widget for a specific property of the model.<br></br>
		/// Note:<br></br>
		/// The model of application should have named field/property with type of double.
		/// </summary>
		/// <typeparam name="TProperty">The type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="initialValue">Value which is used on initial load.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper RatingFor<TProperty>(Expression<Func<TModel, TProperty>> expression, double? initialValue)
		{
			if (expression == null)
				throw new ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalRating(Helper.GetFullName(name), name, value, initialValue);
		}
		private RatingWrapper InternalRating(string fullName, string name, object value, double? initialValue)
		{
			RatingWrapper wrapper = new RatingWrapper(this.Helper).ID(name);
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
		/// Helper to configure and render Rating.<br></br>
		/// Note: persistence of value is not supported.
		/// </summary>
		/// <param name="model">Instance of RatingModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Rating(RatingModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return MvcHtmlString.Create(new RatingRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render Rating.<br></br>
		/// Notes:<br></br>
		/// Value set on client will have priority over Value defined in RatingModel.<br></br>
		/// Client value is obtained directly from HttpContext.Request.Form.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of RatingModel</param>
		/// <returns>String that represents control</returns>
		public MvcHtmlString Rating(string id, RatingModel model)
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
			InfragisticsMobileSuite<TModel>.AdjustForDataAnnotations(Helper, model, id, false, true, false, null);
			return MvcHtmlString.Create(new RatingRenderer(this.Helper, model).Render());
		}
	}
}