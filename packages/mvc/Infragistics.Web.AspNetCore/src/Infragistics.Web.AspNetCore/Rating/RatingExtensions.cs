using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    #region example to use
    // To use that file, it should be included into a MVC project
    // View should contain links to js and css files. Example:
    /*
	<%@ Import Namespace="Infragistics.Web.Mvc" %>

	<head runat="server">
		 <title></title>
		 <link href="../../Content/Site.css" rel="stylesheet" Type="text/css" />
		 <link href="../../Content/ui.theme.css" rel="stylesheet" Type="text/css" />
		 <link href="../../Content/ig.ui.rating.css" rel="stylesheet" Type="text/css" />
		 <script src="../../Scripts/jquery-1.4.1.js" Type="text/javascript"></script>
		 <script src="../../Scripts/jquery.ui.core.js" Type="text/javascript"></script>
		 <script src="../../Scripts/jquery.ui.widget.js" Type="text/javascript"></script>
		 <script src="../../Scripts/ig.ui.rating.js" Type="text/javascript"></script>
	</head>

	<body>
		 <div class="page">
			<% Html.Infragistics.Rating().ID("igRating1").NumberOfItems(20).SwapDirection(true).Render() %>
			<%= Html.Infragistics().Rating().ID("igRating4").Render() %>
		 </div>
	</body>
	*/
    #endregion

    /// <summary>
    /// Container of Rating.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Helper to configure a Rating widget.
		/// </summary>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating()
		{
			return new RatingWrapper(this.Helper);
		}
		/// <summary>
		/// Helper to configure a Rating for name.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating(string id)
		{
			return this.Rating(id, (IDictionary<string, object>)null);
		}
		/// <summary>
		/// Helper to configure a Rating for name.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper Rating(string id, IDictionary<string, object> htmlAttributes)
		{
			if (string.IsNullOrEmpty(id))
				throw new System.ArgumentNullException("id");
			object value = Helper.ViewData.Eval(id);
			return this.InternalRating(Helper.GetFullName(id), id, value, htmlAttributes, null);
		}
		/// <summary>
		/// Helper to configure a Rating widget for a specific property of the model.
		/// </summary>
		/// <typeparam name="TProperty">The Type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper RatingFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			return this.RatingFor(expression, null);
		}
		/// <summary>
		/// Helper to configure a Rating widget for a specific property of the model.
		/// </summary>
		/// <typeparam name="TProperty">The Type of the property.</typeparam>
		/// <param name="expression">The expression for a property of the model.</param>
		/// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
		/// <returns>New instance of RatingWrapper</returns>
		public RatingWrapper RatingFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
		{
			if (expression == null)
				throw new System.ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
			return this.InternalRating(Helper.GetFullName(name), name, value, htmlAttributes, ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata);
		}
		private RatingWrapper InternalRating(string fullName, string name, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
		{
			RatingWrapper wrapper = new RatingWrapper(this.Helper).InputName(fullName).ID(name);
			if (htmlAttributes != null)
				wrapper.HtmlAttributes(htmlAttributes);
			double convertedValue;
			if (ConvertUtils.TryChangeType(value, out convertedValue))
				wrapper.Value(convertedValue);
			AdjustForDataAnnotations(Helper, wrapper.Model, name, false, true, false, metadata);
			return wrapper;
		}
		/// <summary>
		/// Helper to configure and render Rating.
		/// </summary>
		/// <param name="model">Instance of RatingModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Rating(RatingModel model)
		{
			if (model == null)
				throw new System.ArgumentNullException("model");

			return new RatingRenderer(this.Helper, model).Render();
		}
		/// <summary>
		/// Helper to configure and render Rating.
		/// </summary>
		/// <param name="id">ID of control and name of field.</param>
		/// <param name="model">Instance of RatingModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Rating(string id, RatingModel model)
		{
			if (string.IsNullOrEmpty(id))
				throw new System.ArgumentNullException("id");

			if (model == null)
				throw new System.ArgumentNullException("model");

			model.InputName = Helper.GetFullName(id);
			model.ID = id;
			AdjustForDataAnnotations(Helper, model, id, false, true, false, null);
			return new RatingRenderer(this.Helper, model).Render();
		}
	}
}