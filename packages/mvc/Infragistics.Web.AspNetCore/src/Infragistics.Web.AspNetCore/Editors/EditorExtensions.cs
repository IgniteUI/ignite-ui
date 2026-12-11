#region using
using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.Collections;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Reflection;
using System.Text;
using Microsoft.AspNetCore.Html;
#endregion

namespace Infragistics.Web.Mvc
{
    #region example to use
    // To use that file, it should be included into a MVC project
    // View should contain links to js and css files. Example:
    /*
    <%@ Import Namespace="Infragistics.Web.Mvc" %>

    <head runat="server">
         <title></title>
         <link href="../../Content/Site.css" rel="stylesheet" type="text/css" />
         <link href="../../Content/ui.theme.css" rel="stylesheet" type="text/css" />
         <link href="../../Content/ig.ui.editors.css" rel="stylesheet" type="text/css" />
         <script src="http://code.jquery.com/jquery-1.4.2.js" type="text/javascript"></script>
         <script src="http://ajax.googleapis.com/ajax/libs/jqueryui/1.8.2/jquery-ui.js" type="text/javascript"></script>
         <script src="../../Scripts/ig.ui.editors.js" type="text/javascript"></script>
    </head>

    <body>
         <div class="page">
            <%= Html.Infragistics().TextEditor().ID("igEditor1").Render() %>
         </div>
    </body>
    */
    #endregion

    #region EditorHelpers
    /// <summary>
    /// Container of TextEditor
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region TextEditor
        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor()
        {
            return new TextEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalTextEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalTextEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTextEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTextEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a TextEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTextEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a TextEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.TextEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a TextEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.TextEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a TextEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TextEditorWrapper</returns>
        public TextEditorWrapper TextEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;
            return this.InternalTextEditor(name, name, value, htmlAttributes, metadata);
        }
        private TextEditorWrapper InternalTextEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            TextEditorWrapper wrapper = new TextEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);
            string convertedValue;
            if (ConvertUtils.TryChangeType(value, out convertedValue))
                wrapper.Value(convertedValue);
            object mode = AdjustForDataAnnotations(Helper, wrapper.Model, id, true, false, false, metadata);
            if (mode != null && mode is TextEditorTextMode)
                wrapper.Model.TextMode = (TextEditorTextMode)mode;
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render TextEditor.
        /// </summary>
        /// <param name="model">Instance of TextEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString TextEditor(TextEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<TextEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render TextEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of TextEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString TextEditor(string id, TextEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            object mode = AdjustForDataAnnotations(Helper, model, id, true, false, false, null);
            if (mode != null && mode is TextEditorTextMode)
                model.TextMode = (TextEditorTextMode)mode;
            return new HtmlString(new BaseEditorRenderer<TextEditorModel>(this.Helper, model).Render());
        }
        #endregion // TextEditor

        #region MaskEditor
        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor()
        {
            return new MaskEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalMaskEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalMaskEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalMaskEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalMaskEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a MaskEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalMaskEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a MaskEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.MaskEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a MaskEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.MaskEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a MaskEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of MaskEditorWrapper</returns>
        public MaskEditorWrapper MaskEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;

            return this.InternalMaskEditor(name, name, value, htmlAttributes, metadata);
        }
        private MaskEditorWrapper InternalMaskEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            MaskEditorWrapper wrapper = new MaskEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);
            string convertedValue;
            if (ConvertUtils.TryChangeType(value, out convertedValue))
                wrapper.Value(convertedValue);
            object mode = AdjustForDataAnnotations(Helper, wrapper.Model, id, true, false, false, metadata);
            if (mode != null && mode is TextEditorTextMode)
                wrapper.Model.TextMode = (TextEditorTextMode)mode;
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render MaskEditor.
        /// </summary>
        /// <param name="model">Instance of MaskEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString MaskEditor(MaskEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<MaskEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render MaskEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of MaskEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString MaskEditor(string id, MaskEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            object mode = AdjustForDataAnnotations(Helper, model, id, true, false, false, null);
            if (mode != null && mode is TextEditorTextMode)
                model.TextMode = (TextEditorTextMode)mode;
            return new HtmlString(new BaseEditorRenderer<MaskEditorModel>(this.Helper, model).Render());
        }
        #endregion // MaskEditor

        #region NumericEditor
        /// <summary>
        /// Helper to configure and render NumericEditor.
        /// </summary>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor()
        {
            return new NumericEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a NumericEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalNumericEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a NumericEditor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalNumericEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a NumericEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalNumericEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a NumericEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalNumericEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a NumericEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalNumericEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a NumericEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.NumericEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a NumericEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.NumericEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a NumericEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of NumericEditorWrapper</returns>
        public NumericEditorWrapper NumericEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;

            return this.InternalNumericEditor(name, name, value, htmlAttributes, metadata);
        }
        private NumericEditorWrapper InternalNumericEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            NumericEditorWrapper wrapper = new NumericEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);
            string convertedValue;
            if (ConvertUtils.TryChangeType(value, out convertedValue))
                wrapper.Value(convertedValue);
            AdjustForDataAnnotations(Helper, wrapper.Model, id, true, true, false, metadata);
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render NumericEditor.
        /// </summary>
        /// <param name="model">Instance of NumericEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString NumericEditor(NumericEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<NumericEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render NumericEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of NumericEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString NumericEditor(string id, NumericEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            AdjustForDataAnnotations(Helper, model, id, true, true, false, null);
            return new HtmlString(new BaseEditorRenderer<NumericEditorModel>(this.Helper, model).Render());
        }
        #endregion // NumericEditor

        #region PercentEditor
        /// <summary>
        /// Helper to configure and render PercentEditor.
        /// </summary>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor()
        {
            return new PercentEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a PercentEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalPercentEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a PercentEditor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalPercentEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a PercentEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalPercentEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a PercentEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalPercentEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a PercentEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalPercentEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a PercentEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.PercentEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a PercentEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.PercentEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a PercentEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of PercentEditorWrapper</returns>
        public PercentEditorWrapper PercentEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;

            return this.InternalPercentEditor(name, name, value, htmlAttributes, metadata);
        }
        private PercentEditorWrapper InternalPercentEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            PercentEditorWrapper wrapper = new PercentEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);
            string convertedValue;
            if (ConvertUtils.TryChangeType(value, out convertedValue))
                wrapper.Value(convertedValue);
            AdjustForDataAnnotations(Helper, wrapper.Model, id, true, true, false, metadata);
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render PercentEditor.
        /// </summary>
        /// <param name="model">Instance of PercentEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString PercentEditor(PercentEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<PercentEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render PercentEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of PercentEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString PercentEditor(string id, PercentEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            AdjustForDataAnnotations(Helper, model, id, true, true, false, null);
            return new HtmlString(new BaseEditorRenderer<PercentEditorModel>(this.Helper, model).Render());
        }
        #endregion // PercentEditor

        #region CurrencyEditor
        /// <summary>
        /// Helper to configure and render CurrencyEditor.
        /// </summary>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor()
        {
            return new CurrencyEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalCurrencyEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalCurrencyEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalCurrencyEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalCurrencyEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalCurrencyEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a CurrencyEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.CurrencyEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a CurrencyEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.CurrencyEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a CurrencyEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of CurrencyEditorWrapper</returns>
        public CurrencyEditorWrapper CurrencyEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;

            return this.InternalCurrencyEditor(name, name, value, htmlAttributes, metadata);
        }
        private CurrencyEditorWrapper InternalCurrencyEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            CurrencyEditorWrapper wrapper = new CurrencyEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);
            string convertedValue;
            if (ConvertUtils.TryChangeType(value, out convertedValue))
                wrapper.Value(convertedValue);
            AdjustForDataAnnotations(Helper, wrapper.Model, id, true, true, false, metadata);
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render CurrencyEditor.
        /// </summary>
        /// <param name="model">Instance of CurrencyEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString CurrencyEditor(CurrencyEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<CurrencyEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render CurrencyEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of CurrencyEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString CurrencyEditor(string id, CurrencyEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            AdjustForDataAnnotations(Helper, model, id, true, true, false, null);
            return new HtmlString(new BaseEditorRenderer<CurrencyEditorModel>(this.Helper, model).Render());
        }
        #endregion // CurrencyEditor

        #region DateEditor
        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor()
        {
            return new DateEditorWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalDateEditor(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalDateEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDateEditor(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDateEditor(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a Date Editor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditor(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDateEditor(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a DateEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.DateEditorFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a DateEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.DateEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a DateEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DateEditorWrapper</returns>
        public DateEditorWrapper DateEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metaData = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata;
            return this.InternalDateEditor(name, name, value, htmlAttributes, metaData);
        }
        private DateEditorWrapper InternalDateEditor(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            DateEditorWrapper wrapper = new DateEditorWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);

            wrapper.Value(value);

            object mode = AdjustForDataAnnotations(Helper, wrapper.Model, id, true, false, false, metadata);
            if (mode != null && mode is TextEditorTextMode)
                wrapper.Model.TextMode = (TextEditorTextMode)mode;
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render DateEditor.
        /// </summary>
        /// <param name="model">Instance of DateEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString DateEditor(DateEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<DateEditorModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render DateEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of DateEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString DateEditor(string id, DateEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            object mode = AdjustForDataAnnotations(Helper, model, id, true, false, false, null);
            if (mode != null && mode is TextEditorTextMode)
                model.TextMode = (TextEditorTextMode)mode;
            return new HtmlString(new BaseEditorRenderer<DateEditorModel>(this.Helper, model).Render());
        }
        #endregion // DateEditor

        #region DatePicker
        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker()
        {
            return new DatePickerWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalDatePicker(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalDatePicker(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDatePicker(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDatePicker(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a Date Picker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePicker(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalDatePicker(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a DatePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.DatePickerFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a DatePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.DatePickerFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a DatePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of DatePickerWrapper</returns>
        public DatePickerWrapper DatePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, this.Helper.ViewData, this.Helper.MetadataProvider).Metadata;

            return this.InternalDatePicker(name, name, value, htmlAttributes, metadata);
        }
        private DatePickerWrapper InternalDatePicker(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            DatePickerWrapper wrapper = new DatePickerWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);

            wrapper.Value(value);

            object mode = AdjustForDataAnnotations(Helper, wrapper.Model, id, true, false, false, metadata);
            if (mode != null && mode is TextEditorTextMode)
                wrapper.Model.TextMode = (TextEditorTextMode)mode;
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render DatePicker.
        /// </summary>
        /// <param name="model">Instance of DatePickerModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString DatePicker(DatePickerModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<DatePickerModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render DatePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of DatePickerModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString DatePicker(string id, DatePickerModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            object mode = AdjustForDataAnnotations(Helper, model, id, true, false, false, null);
            if (mode != null && mode is TextEditorTextMode)
                model.TextMode = (TextEditorTextMode)mode;
            return new HtmlString(new BaseEditorRenderer<DatePickerModel>(this.Helper, model).Render());
        }
        #endregion // DatePicker

        #region CheckBoxEditor
        /// <summary>
        /// Helper to configure and render CheckBoxEditor.
        /// </summary>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor()
        {
            return new CheckBoxEditorWrapper(this.Helper);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor with ID.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id)
        {
            object value = Helper.ViewData.Eval(id);
            if (!(value is bool))
            {
                value = null;
            }
            return this.InternalCheckBoxEditor(id, Helper.GetFullName(id), (bool?)value, null, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name)
        {
            return this.InternalCheckBoxEditor(id, Helper.GetFullName(name), null, null, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <param name="isChecked">Checked state of the editor.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name, bool isChecked)
        {
            return this.InternalCheckBoxEditor(id, Helper.GetFullName(name), isChecked, null, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="htmlAttributes">Anonymous object that contains the HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, object htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, null, null, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="htmlAttributes">Dictionary HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, IDictionary<string, object> htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, null, null, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <param name="htmlAttributes">Anonymous object that contains the HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name, object htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, name, null, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <param name="htmlAttributes">Dictionary HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name, IDictionary<string, object> htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, name, null, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <param name="isChecked">Checked state of the editor.</param>
        /// <param name="htmlAttributes">Anonymous object that contains the HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name, bool isChecked, object htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, name, isChecked, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor for name.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">The name of the form field input.</param>
        /// <param name="isChecked">Checked state of the editor.</param>
        /// <param name="htmlAttributes">Dictionary HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditor(string id, string name, bool isChecked, IDictionary<string, object> htmlAttributes)
        {
            return this.InternalCheckBoxEditor(id, name, isChecked, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.CheckBoxEditorFor(expression, null);
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Anonymous object that contains the HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.CheckBoxEditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }

        /// <summary>
        /// Helper to configure a CheckBoxEditor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Dictionary HTML attributes to set for the element.</param>
        /// <returns>New instance of CheckBoxEditorWrapper</returns>
        public CheckBoxEditorWrapper CheckBoxEditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            if (!(value is bool))
            {
                value = null;
            }
            return this.InternalCheckBoxEditor(name, ExpressionHelper.GetExpressionText(expression), (bool?)value, htmlAttributes, ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata);
        }

        private CheckBoxEditorWrapper InternalCheckBoxEditor(string id, string name, bool? isChecked, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            CheckBoxEditorWrapper wrapper = new CheckBoxEditorWrapper(this.Helper).ID(id);

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);

            if (isChecked != null)
                wrapper.Checked((bool)isChecked);

            if (!string.IsNullOrEmpty(name))
            {
                wrapper.InputName(Helper.GetFullName(name));
                AdjustForDataAnnotations(Helper, wrapper.Model, name, true, false, false, metadata);
            }

            if (metadata != null && metadata.IsNullableValueType)
            {
                wrapper.AllowNullValue(true);
            }

            return wrapper;
        }

        /// <summary>
        /// Helper to configure and render CheckBoxEditor.
        /// </summary>
        /// <param name="model">Instance of CheckBoxEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString CheckBoxEditor(CheckBoxEditorModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<CheckBoxEditorModel>(this.Helper, model).Render());
        }

        /// <summary>
        /// Helper to configure and render CheckBoxEditor.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of CheckBoxEditorModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString CheckBoxEditor(string id, CheckBoxEditorModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.ID = id;
            if (!string.IsNullOrEmpty(model.InputName))
                AdjustForDataAnnotations(Helper, model, model.InputName, true, false, false, null);

            return new HtmlString(new BaseEditorRenderer<CheckBoxEditorModel>(this.Helper, model).Render());
        }
        #endregion // CheckBoxEditor

        #region TimePicker
        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker()
        {
            return new TimePickerWrapper(this.Helper);
        }
        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker(string id)
        {
            object value = Helper.ViewData.Eval(id);
            return this.InternalTimePicker(Helper.GetFullName(id), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <param name="id">ID of control.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker(string id, string name)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            object value = Helper.ViewData.Eval(name);
            return this.InternalTimePicker(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker(string id, string name, object value)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTimePicker(Helper.GetFullName(name), id, value, null, null);
        }

        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker(string id, string name, object value, IDictionary<string, object> htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTimePicker(Helper.GetFullName(name), id, value, htmlAttributes, null);
        }

        /// <summary>
        /// Helper to configure a TimePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="name">Name of the filed input.</param>
        /// <param name="value">Editor value</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePicker(string id, string name, object value, object htmlAttributes)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");
            return this.InternalTimePicker(Helper.GetFullName(name), id, value, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes), null);
        }

        /// <summary>
        /// Helper to configure a TimePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.TimePickerFor(expression, null);
        }
        /// <summary>
        /// Helper to configure a TimePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes)
        {
            return this.TimePickerFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a TimePicker widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>New instance of TimePickerWrapper</returns>
        public TimePickerWrapper TimePickerFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            ModelMetadata metaData = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata;
            return this.InternalTimePicker(name, name, value, htmlAttributes, metaData);
        }
        private TimePickerWrapper InternalTimePicker(string fullName, string id, object value, IDictionary<string, object> htmlAttributes, ModelMetadata metadata)
        {
            TimePickerWrapper wrapper = new TimePickerWrapper(this.Helper);
            if (!string.IsNullOrEmpty(id))
            {
                wrapper.ID(id);
            }
            if (!string.IsNullOrEmpty(fullName))
            {
                wrapper.InputName(fullName);
            }

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);

            wrapper.Value(value);

            object mode = AdjustForDataAnnotations(Helper, wrapper.Model, id, true, false, false, metadata);
            if (mode != null && mode is TextEditorTextMode)
                wrapper.Model.TextMode = (TextEditorTextMode)mode;
            return wrapper;
        }
        /// <summary>
        /// Helper to configure and render TimePicker.
        /// </summary>
        /// <param name="model">Instance of TimePickerModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString TimePicker(TimePickerModel model)
        {
            if (model == null)
                throw new ArgumentNullException("model");

            return new HtmlString(new BaseEditorRenderer<TimePickerModel>(this.Helper, model).Render());
        }
        /// <summary>
        /// Helper to configure and render TimePicker.
        /// </summary>
        /// <param name="id">ID of control and name of field.</param>
        /// <param name="model">Instance of TimePickerModel</param>
        /// <returns>String that represents control</returns>
        public HtmlString TimePicker(string id, TimePickerModel model)
        {
            if (string.IsNullOrEmpty(id))
                throw new ArgumentNullException("id");

            if (model == null)
                throw new ArgumentNullException("model");

            model.InputName = Helper.GetFullName(id);
            model.ID = id;
            object mode = AdjustForDataAnnotations(Helper, model, id, true, false, false, null);
            if (mode != null && mode is TextEditorTextMode)
                model.TextMode = (TextEditorTextMode)mode;
            return new HtmlString(new BaseEditorRenderer<TimePickerModel>(this.Helper, model).Render());
        }
        #endregion // TimePicker

        #region EditorFor

        private static readonly Dictionary<string, string> _typeMap = new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase)
        {
            { "Collection", "Collection" },
            { "EmailAddress", "Text" },
            { "HiddenInput", "Skip" },
            { "MultilineText", "Text" },
            { "Password", "Text" },
            { "PhoneNumber", "Text" },
            { "Text", "Text" },
            { "Url", "Text" },
            { "Date", "Date" },
            { "DateTime", "DateTime" },
            { "DateTime-local", "DateTime" },
            { "Time", "DateTime" },
            { typeof(byte).Name, "Numeric" },
            { typeof(sbyte).Name, "Numeric" },
            { typeof(short).Name, "Numeric" },
            { typeof(ushort).Name, "Numeric" },
            { typeof(int).Name, "Numeric" },
            { typeof(uint).Name, "Numeric" },
            { typeof(long).Name, "Numeric" },
            { typeof(ulong).Name, "Numeric" },
            { typeof(float).Name, "Numeric" },
            { typeof(double).Name, "Numeric" },
            { typeof(bool).Name, "Bool" },
            { typeof(decimal).Name, "Numeric" },
            { typeof(string).Name, "Text" },
            { typeof(object).Name, "Skip" },
        };
        /// <summary>
        /// Helper to configure a strongly typed editor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>Html string that will render igEditor or igCombo control based on the type</returns>
        public HtmlString EditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, object htmlAttributes = null)
        {
            return EditorFor(expression, HtmlHelper.AnonymousObjectToHtmlAttributes(htmlAttributes));
        }
        /// <summary>
        /// Helper to configure a strongly typed editor widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes property</param>
        /// <returns>Html string that will render igEditor or igCombo control based on the type</returns>
        public HtmlString EditorFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new ArgumentNullException("expression");

            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata;
            string type = string.Empty, id = string.Empty;

            type = TryEvaluateType(metadata);

            if (type != null)
            {
                return RenderEditorByType(expression, htmlAttributes, type, out id);
            }
            else
            {
                StringBuilder builder = new StringBuilder();
                foreach (var metaModel in metadata.Properties)
                {
                    type = TryEvaluateType(metaModel);
                    if (type != null && type != "Siip")
                    {
                        //build internal lambda:
                        Type func = typeof(Func<,>);
                        Type genericFunc = func.MakeGenericType(typeof(TModel), metaModel.ModelType);
                        Expression property = Expression.Property(expression.Body, metaModel.PropertyName);
                        var propertyExpression = Expression.Lambda(genericFunc, property, expression.Body as ParameterExpression);
                        System.Reflection.MethodInfo method = GetType()
                                .GetMethod("RenderEditorByType", System.Reflection.BindingFlags.NonPublic | System.Reflection.BindingFlags.Instance)
                                .MakeGenericMethod(new Type[] { metaModel.ModelType });
                        object[] parameters = new object[] { propertyExpression, htmlAttributes, type, id };
                        HtmlString result = method.Invoke(this, parameters) as HtmlString;
                        // get back out param
                        id = parameters[3].ToString();

                        if (result == null)
                        {
                            continue;
                        }
                        builder.Append("<div class='igeditor-label'><label for='" + id + "'>" + id + "</label></div><div class='igeditor-field'>");
                        builder.Append(result);
                        builder.AppendLine("</div>");
                    }
                }
                return new HtmlString(builder.ToString());
            }
        
        }

        internal static string TryEvaluateType(ModelMetadata metadata)
        {
            string type = null;
            Type fieldType = Nullable.GetUnderlyingType(metadata.ModelType) ?? metadata.ModelType;
            if (!metadata.IsComplexType)
            {
                if ("HttpPostedFileBase" == fieldType.Name)
                {
                    return "File";
                }
                _typeMap.TryGetValue(fieldType.Name, out type);
                if (type != null)
                {
                    // Stop stings from being parsed as enumerable of char....
                    return type;
                }
            }

            if (typeof(IEnumerable).IsAssignableFrom(fieldType))
            {
                Type inner = null;
                // simple arrays
                if (fieldType.HasElementType)
                {
                    // not a generic interface? 
                    inner = fieldType.GetElementType();
                }
                else
                {
                    // Use interface instead the type directly (for SelectList/MultiSelectList)
                    foreach (Type interfaceType in fieldType.GetInterfaces())
                    {
                        if (interfaceType.IsGenericParameter && interfaceType.GetGenericTypeDefinition() == typeof(IEnumerable<>) && interfaceType.GetGenericArguments().Length == 1)
                        {
                            inner = interfaceType.GetGenericArguments()[0];
                            inner = Nullable.GetUnderlyingType(inner) ?? inner;
                        }
                    }
                }

                //// TODO: No file collections? Expand?
                //// inner != typeof(System.Web.HttpPostedFileBase)
                if (inner != null)
                {
                    if (inner.IsAssignableFrom(typeof(SelectListItem)))
                    {
                        return "Collection";
                    }
                    if (_typeMap.TryGetValue(inner.Name, out type) && (type == "Numeric" || type == "Text"))
                    {
                        return "Collection";
                    }
                }

                type = "Skip";
            }
            return type;
        }
        private HtmlString RenderEditorByType<TProperty>(Expression<Func<TModel, TProperty>> expression, IDictionary<string, object> htmlAttributes, string type, out string id)
        {
            switch (type)
            {
                case "Date":
                case "DateTime":
                    DateEditorWrapper dateWrapper = DateEditorFor(expression).HtmlAttributes(htmlAttributes);
                    // grap ID from render and expose it
                    id = dateWrapper.Model.ID;
                    return dateWrapper.Render();
                case "Numeric":
                    NumericEditorWrapper numericWrapper = NumericEditorFor(expression).HtmlAttributes(htmlAttributes);
                    id = numericWrapper.Model.ID;
                    return numericWrapper.Render();
                case "Bool":
                    CheckBoxEditorWrapper checkWrapper = CheckBoxEditorFor(expression).HtmlAttributes(htmlAttributes);
                    id = checkWrapper.Model.ID;
                    return checkWrapper.Render();
                case "Text":
                    // Leaving to data annotation to possibly assign passworn/multiline mode
                    TextEditorWrapper textWrapper = TextEditorFor(expression).HtmlAttributes(htmlAttributes);
                    id = textWrapper.Model.ID;
                    return textWrapper.Render();
                case "Collection":
                    ComboWrapper comboWrapper = ComboFor(expression).HtmlAttributes(htmlAttributes);
                    id = comboWrapper.Model.ID;
                    return comboWrapper.Render();
                //case "File":
                //    // TODO: Replace with BrowseButton wrapper
                //    UploadModel upload = new UploadModel();
                //    upload.HtmlAttributes = htmlAttributes;
                //    return Upload(upload);
                default:
                    id = string.Empty;
                    return null;
            }
        }

        #endregion // EditorFor
    }
    #endregion
}
