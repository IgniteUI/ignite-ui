#region using
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq.Expressions;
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
         <link href="../../Content/Site.css" rel="stylesheet" Type="text/css" />
         <link href="../../Content/ui.theme.css" rel="stylesheet" Type="text/css" />
         <link href="../../Content/ig.ui.combo.css" rel="stylesheet" Type="text/css" />
         <script src="../../Scripts/jquery-1.4.1.js" Type="text/javascript"></script>
         <script src="../../Scripts/jquery.ui.core.js" Type="text/javascript"></script>
         <script src="../../Scripts/jquery.ui.widget.js" Type="text/javascript"></script>
         <script src="../../Scripts/ig.ui.combo.js" Type="text/javascript"></script>
    </head>

    <body>
         <div class="page">
            <% Html.Infragistics.Combo().ID("igCombo1").Render() %>
         </div>
    </body>
    */
    #endregion

    /// <summary>
    /// Container of Combo.
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region ComboExtensions
        /// <summary>
        /// Setup main properties of the combo and databind
        /// </summary>
        /// <param name="comboModel"></param>
        /// <returns></returns>
        private HtmlString SetupCombo(ComboModel comboModel)
        {
            comboModel.Helper = this.Helper;
            comboModel.DataBind();
            ComboRenderer renderer = new ComboRenderer(this.Helper, comboModel);
            return (renderer.Render());
        }

        #endregion

        #region igCombo extensions (HtmlString)
        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view
        /// </summary>
        /// <param name="comboModel"></param>
        /// <returns></returns>
        public HtmlString Combo(ComboModel comboModel)
        {
            if (comboModel == null)
                throw new System.ArgumentNullException("comboModel");

            return this.SetupCombo(comboModel);
        }

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="comboModel"></param>
        /// <returns></returns>
        public HtmlString Combo(string id, ComboModel comboModel)
        {
            if (id == null)
                throw new System.ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (comboModel == null)
                throw new System.ArgumentNullException("gridViewModel");

            comboModel.ID = id;
            return this.SetupCombo(comboModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="comboModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Combo(ComboModel comboModel, IDictionary<string, object> htmlAttributes)
        {
            if (comboModel == null)
                throw new System.ArgumentNullException("comboModel");

            comboModel.HtmlAttributes = htmlAttributes;
            return this.SetupCombo(comboModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <param name="comboModel"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns></returns>
        public HtmlString Combo(ComboModel comboModel, object htmlAttributes)
        {
            if (comboModel == null)
                throw new System.ArgumentNullException("comboModel");

            comboModel.HtmlAttributes = htmlAttributes as IDictionary<string, object>;
            return this.SetupCombo(comboModel);
        }
        
        #endregion

        #region ComboWrapper
        /// <summary>
        /// Helper to configure a Combo widget.
        /// </summary>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper Combo()
        {
            return new ComboWrapper(this.Helper);
        }

        /// <summary>
        /// Helper to configure a Combo widget for name.
        /// </summary>
        /// <param name="id">ID of control and name of field. If that is evaluated IEnumerable&lt;SelectListItem&gt;, 
        /// then it is used to set SelectedValues to string. If is evaluated to IEnumerable, then it is used to set DataSource.</param>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper Combo(string id)
        {
            if (string.IsNullOrEmpty(id))
                throw new System.ArgumentNullException("id");
            object value = Helper.ViewData.Eval(id);
            return this.InternalSetter(Helper.GetFullName(id), id, value, null, null, null, null, null, null);
        }

        /// <summary>
        /// Helper to configure a Combo widget for name and data source.
        /// </summary>
        /// <param name="id">ID of control and name of field. If that is evaluated IEnumerable&lt;SelectListItem&gt;, then it is used to set SelectedValues to string. If is evaluated to IEnumerable, then it is used to set DataSource.</param>
        /// <param name="dataSource">Setter for DataSource of ComboWrapper</param>
        /// <returns>New instance of ComboWrapper</returns>
        /// Old
        //public ComboWrapper Combo(string id, IEnumerable dataSource)
        //{
        //    if (string.IsNullOrEmpty(id))
        //        throw new System.ArgumentNullException("expression");
        //    object value = Helper.ViewData.Eval(id);
        //    return this.InternalSetter(Helper.GetFullName(id), id, value, dataSource, null, null, null, null, null);
        //}

        public ComboWrapper Combo(string id, IEnumerable dataSource)
        {
            if (string.IsNullOrEmpty(id))
                throw new System.ArgumentNullException("expression");

            ComboWrapper wrapper = new ComboWrapper(this.Helper);
            wrapper.ID(id);

            wrapper.DataSource(dataSource);

            return wrapper;
        }

        /// <summary>
        /// Helper to configure a Combo widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The Type of the property.</typeparam>
        /// <param name="expression">An expression that identifies the object that contains the properties to render.</param>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper ComboFor<TProperty>(Expression<Func<TModel, TProperty>> expression)
        {
            return this.ComboFor(expression, null, null, null, null);
        }

        /// <summary>
        /// Helper to configure a Combo widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The Type of the property.</typeparam>
        /// <param name="expression">An expression that identifies the object that contains the properties to render.</param>
        /// <param name="dataSource">Data source for Combo such as IEnumerable or IQueryable</param>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper ComboFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IEnumerable dataSource)
        {
            return this.ComboFor(expression, dataSource, null, null, null);
        }

        /// <summary>
        /// Helper to configure a Combo widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The Type of the property.</typeparam>
        /// <param name="expression">The expression for a property of the model.</param>
        /// <param name="multiSelection">Setter for MultiSelection of ComboWrapper</param>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper ComboFor<TProperty>(Expression<Func<TModel, TProperty>> expression, ComboMultiSelectionSettings multiSelection)
        {
            return this.ComboFor(expression, null, multiSelection, null, null);
        }

        /// <summary>
        /// Helper to configure a Combo widget for a specific property of the model.
        /// </summary>
        /// <typeparam name="TProperty">The Type of the property.</typeparam>
        /// <param name="expression">An expression that identifies the object that contains the properties to render.</param>
        /// <param name="dataSource">Setter for DataSource of ComboWrapper</param>
        /// <param name="multiSelection">Setter for MultiSelection of ComboWrapper</param>
        /// <param name="nullTextLabel">Setter for NullText of ComboWrapper</param>
        /// <param name="htmlAttributes">Setter for HtmlAttributes of ComboWrapper</param>
        /// <returns>New instance of ComboWrapper</returns>
        public ComboWrapper ComboFor<TProperty>(Expression<Func<TModel, TProperty>> expression, IEnumerable dataSource, ComboMultiSelectionSettings multiSelection, string nullTextLabel, IDictionary<string, object> htmlAttributes)
        {
            if (expression == null)
                throw new System.ArgumentNullException("expression");
            string name;
            object value;
            Helper.GetNameValueFromExpression<TModel, TProperty>(expression, out name, out value);
            return this.InternalSetter(name, ExpressionHelper.GetExpressionText(expression), value, dataSource, multiSelection, nullTextLabel, htmlAttributes, null, ExpressionMetadataProvider.FromLambdaExpression<TModel, TProperty>(expression, Helper.ViewData, Helper.MetadataProvider).Metadata);
        }
        #endregion

        #region InternalSetter
        private ComboWrapper InternalSetter(string fullName, string name, object value, IEnumerable dataSource, ComboMultiSelectionSettings multiSelection, string nullTextLabel, IDictionary<string, object> htmlAttributes, ComboModel model, ModelMetadata metadata)
        {
            if (string.IsNullOrEmpty(fullName))
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (dataSource == null && !(value is string))
            {
                dataSource = value as IEnumerable;
            }
            ComboWrapper wrapper = null;
            if (model == null)
            {
                wrapper = new ComboWrapper(this.Helper);
                model = wrapper.Model;
            }
            // N.A. 02/11/2013 Bug #161670: For no reason the ModelMetadata.FromLambdaExpression method converts 
            // isRequired to true, even its false and validates those properties that are not required.
            // N.A. 03/25/2013 Bug #168161: Check metadata for null.
          
           // if (metadata != null && Helper.ViewData.ModelMetadata.IsRequired == false)
           // {
           //     metadata.IsRequired = false;
           // }
            AdjustForDataAnnotations(Helper, model, name, false, false, false, metadata);
            model.InputName = fullName;
            model.ID = name;
            if (wrapper != null)
            {
                if (multiSelection != null)
                {
                    wrapper.Model.MultiSelectionSettings = multiSelection;
                }

                //removing the Text parameter 
                //if (customText != null)
                //    wrapper.Text(customText);

                //PlaceHolder is equivalent for NullText
                if (!string.IsNullOrEmpty(nullTextLabel))
                    wrapper.PlaceHolder(nullTextLabel);
                if (htmlAttributes != null)
                    wrapper.HtmlAttributes(htmlAttributes);
                if (dataSource != null)
                    wrapper.DataSource(dataSource);
            }
            // try to get selection from value or dataSource
            IEnumerable<SelectListItem> selectList = value as IEnumerable<SelectListItem>;
            bool hasSelection = selectList != null;
            if (!hasSelection)
                selectList = dataSource as IEnumerable<SelectListItem>;
            List<object> selection = null;
            object val;

            if (selectList != null)
            {
                // Z.K September 14, 2015 Fixing Bug #206375 - MVC igCombo should be able to be bound to select list
                // Default keys
                wrapper.Model.ValueKey = "Value";
                wrapper.Model.TextKey = "Text";

                foreach (SelectListItem current in selectList)
                {
                    if (current == null)
                        selection = new List<object>();
                    else if (current.Selected)
                    {
                        val = current.Value;
                        if (val == null)
                            val = current.Text;
                        if (val != null)
                        {
                            if (selection == null)
                                selection = new List<object>();
                            selection.Add(val);
                        }
                    }
                }
            }
            if (selection != null)
            {
                if (hasSelection)
                    model.SelectedValues = selection;
                else
                    model.SetInitialSelectedValues(selection, this.Helper);
            }
            // Z.K Fixing Bug #206840 and #207002 - When ComboFor with only one parameter (combo model) is used, unnecessary initialSelectedItems option is created
            if (value != null)
            {
                if (!hasSelection && !value.GetType().IsGenericParameter)
                {
                    if (value is IEnumerable)
                    {
                        // Z.K. Fixing Bug October 29, 2015 #208693 - ComboFor() does not work if there are one or more alpha characters exist in the datasource's ValueKey.
                        if (value.GetType() == typeof(string))
                        {
                            model.SelectedValues = new object[] { value };
                        }
                        else
                        {
                            model.SelectedValues = (IEnumerable)value;
                        }
                    }
                    else model.SelectedValues = new object[] { value };
                }
            }
            return wrapper;
        }
        #endregion
    }
}