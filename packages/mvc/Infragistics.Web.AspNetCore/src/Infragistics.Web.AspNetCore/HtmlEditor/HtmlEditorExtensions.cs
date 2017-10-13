using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;

namespace Infragistics.Web.Mvc
{
    public partial class InfragisticsSuite<TModel>
	{
		/// <summary>
		/// Renders a html editor widget with the specified options in the model.
		/// </summary>
		/// <param name="htmlEditorModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the html editor widget to the div.</returns>
		public HtmlString HtmlEditor(HtmlEditorModel htmlEditorModel)
		{
			if (htmlEditorModel == null)
				throw new System.ArgumentNullException("htmlEditorModel");

			return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
		}

        /// <summary>
        /// Renders a html editor widget with the specified options in the model and the specified html attributes.
        /// </summary>
        /// <param name="htmlEditorModel">The HTML editor model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString HtmlEditor(HtmlEditorModel htmlEditorModel, IDictionary<string, object> htmlAttributes)
        {
            if (htmlEditorModel == null)
                throw new System.ArgumentNullException("htmlEditorModel");

            htmlEditorModel.HtmlAttributes = htmlAttributes;
            return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
        }

        /// <summary>
        /// Renders a html editor widget with the specified options in the model and the specified html attributes.
        /// </summary>
        /// <param name="htmlEditorModel">The HTML editor model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString HtmlEditor(HtmlEditorModel htmlEditorModel, object htmlAttributes)
        {
            if (htmlEditorModel == null)
                throw new System.ArgumentNullException("htmlEditorModel");

            htmlEditorModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
        }

		/// <summary>
		/// Renders a html editor widget with the specified id and options in the model.
		/// </summary>
		/// <param name="id">The id of the div that will be created for the html editor widget.</param>
		/// <param name="htmlEditorModel">The model containing the options for the widget.</param>
		/// <returns>A HTML div with a script tag bellow it that adds the html editor widget to the div.</returns>
		public HtmlString HtmlEditor(string id, HtmlEditorModel htmlEditorModel)
		{
			if (id == null)
				throw new System.ArgumentNullException("id");

			if (id == string.Empty)
				throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

			if (htmlEditorModel == null)
				throw new System.ArgumentNullException("htmlEditorModel");

			htmlEditorModel.ID = id;
			return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
		}

        /// <summary>
        /// Renders a html editor widget with the specified id and options in the model and the specified html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="htmlEditorModel">The HTML editor model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString HtmlEditor(string id, HtmlEditorModel htmlEditorModel, IDictionary<string, object> htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (htmlEditorModel == null)
                throw new System.ArgumentNullException("htmlEditorModel");

            htmlEditorModel.ID = id;
            htmlEditorModel.HtmlAttributes = htmlAttributes;
            return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
        }

        /// <summary>
        /// Renders a html editor widget with the specified id and options in the model and the specified html attributes.
        /// </summary>
        /// <param name="id">The id.</param>
        /// <param name="htmlEditorModel">The HTML editor model.</param>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlString HtmlEditor(string id, HtmlEditorModel htmlEditorModel, object htmlAttributes)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (htmlEditorModel == null)
                throw new System.ArgumentNullException("htmlEditorModel");

            htmlEditorModel.ID = id;
            htmlEditorModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return new HtmlString(new HtmlEditorRenderer(this.Helper, htmlEditorModel).Render());
        }

		/// <summary>
		/// Creates a wrapper that can be used to chain a number of methods 
		/// to produce a html editor widget with the required options.
		/// </summary>
		/// <returns>A wrapper object for the html editor model.</returns>
		public HtmlEditorWrapper HtmlEditor()
		{
			return new HtmlEditorWrapper(this.Helper);
		}

        /// <summary>
        /// Creates a wrapper that can be used to chain a number of methods 
        /// to produce a html editor widget with the required options.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlEditorWrapper HtmlEditor(IDictionary<string, object> htmlAttributes)
        {
            return new HtmlEditorWrapper(this.Helper).HtmlAttributes(htmlAttributes);
        }

        /// <summary>
        /// Creates a wrapper that can be used to chain a number of methods 
        /// to produce a html editor widget with the required options.
        /// </summary>
        /// <param name="htmlAttributes">The HTML attributes.</param>
        /// <returns></returns>
        public HtmlEditorWrapper HtmlEditor(object htmlAttributes)
        {
            return new HtmlEditorWrapper(this.Helper).HtmlAttributes(htmlAttributes as IDictionary<string, object>);
        }

		/// <summary>
		/// Helper to configure the HTML Editor widget for a specific property of the model.
		/// </summary>
		/// <typeparam name="TProperty">The Type of the property.</typeparam>
		/// <param name="expression">An expression that identifies the object that contains the properties to render.</param>
		/// <returns>New instance of <see cref="HtmlEditorWrapper"/></returns>
		public HtmlEditorWrapper HtmlEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
		{
			if (expression == null)
				throw new System.ArgumentNullException("expression");

			string name;
			object value;
			Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            return this.InternalHtmlEditor(name, ExpressionHelper.GetExpressionText(expression), (string)value);
        }

        private HtmlEditorWrapper InternalHtmlEditor(string fullName, string name, string value)
        {
            HtmlEditorWrapper wrapper = new HtmlEditorWrapper(this.Helper).InputName(fullName).Value(value).ID(name);
            return wrapper;
        }
	}
}