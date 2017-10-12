#region using
using System;
using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by CurrencyEditor
    /// </summary>
    public class CurrencyEditorModel : NumericEditorModel
    {
        public CurrencyEditorModel() :
            base()
        {

        }

        public CurrencyEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }

        #region Public Properties
        /// <summary>
        /// Sets the string which is used to display positive numbers in no focus state. 
        /// Format used for positive numbers. Default value is defined by current culture/regional.
        /// </summary>
        public string PositivePattern
        {
            get { return this.GetString("positivePattern"); }
            set { this.SetString("positivePattern", value); }
        }

        /// <summary>
        /// Sets currency symbol used when editor has no focus. 
        /// Default value is defined by current culture/regional.
        /// </summary>
        public string CurrencySymbol
        {
            get { return this.GetString("currencySymbol"); }
            set { this.SetString("currencySymbol", value); }
        }
        #endregion

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igCurrencyEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "CurrencyEditor"; }
        }
    }
}