using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.Rendering;
using System;


namespace Infragistics.Web.Mvc
{
	#region example to use
	// To use that file, it should be included into a MVC project
	// View should contain links to js and css files. Example:
	/*
	<%@ Import Namespace="Infragistics.Web.Mvc" %>

	<head runat="server">
		 <title><asp:ContentPlaceHolder ID="TitleContent" runat="server" /></title>
		 <link href="../../Content/Site.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ui.theme.css" rel="stylesheet" type="text/css" />
		 <link href="../../Content/ig.ui.validator.css" rel="stylesheet" type="text/css" />
		 <script src="http://code.jquery.com/jquery-1.4.2.js" type="text/javascript"></script>
		 <script src="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.2/jquery-ui.js" type="text/javascript"></script>
		 <script src="../../Scripts/ig.ui.validator.js" type="text/javascript"></script>
	</head>

	<body>
		 <div class="page">
			<input id="textbox1" />
			<%= Html.Infragistics().Validator().ID("texbox1").Required(true).Render() %>
		 </div>
	</body>
	*/
	#endregion

	/// <summary>
	/// Container of Validator
	/// </summary>
	public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Helper to configure and render a Validator widget.
		/// </summary>
		/// <returns>New instance of ValidatorWrapper</returns>
		public ValidatorWrapper Validator()
		{
			return new ValidatorWrapper(this.Helper);
		}

		/// <summary>
		/// Helper to configure and render a Validator widget.
		/// </summary>
		/// <param name="model">Instance of ValidatorModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Validator(ValidatorModel model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			return new HtmlString(new ValidatorRenderer(this.Helper, model).Render());
		}

		/// <summary>
		/// Helper to configure and render a Validator widget.
		/// </summary>
		/// <param name="id">The ID of target control</param>
		/// <param name="model">Instance of ValidatorModel</param>
		/// <returns>String that represents control</returns>
		public HtmlString Validator(string id, ValidatorModel model)
		{
			if (id == null)
				throw new ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (model == null)
				throw new ArgumentNullException("model");

			model.ID = id;
			return new HtmlString(new ValidatorRenderer(this.Helper, model).Render());
		}
	}
}
