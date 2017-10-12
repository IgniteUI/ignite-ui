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
    /// Model used by PercentEditor.
    /// </summary>
    public class PercentEditorModel : NumericEditorModel
    {
        public PercentEditorModel() :
            base()
        {

        }

        public PercentEditorModel(IHtmlHelper htmlHelper) :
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
        /// Sets percent symbol used when editor has no focus. 
        /// Default value is defined by current culture/regional.
        /// </summary>
        public string PercentSymbol
        {
            get { return this.GetString("percentSymbol"); }
            set { this.SetString("percentSymbol", value); }
        }

        /// <summary>
        /// Sets the factor which used for the get and set of the "value" method. 
        /// On get the number (string) entered by user is divided by that factor and on the set 
        /// the number (string) displayed in editor is multiplied by that factor. 
        /// For example if factor is 100 and the "value" is set to 0.123, then editor will show string "12.3".
        /// </summary>
        /// <remarks>
        /// The value should be a power of 10. 
        /// If another value is supplied the biggest number that is a power of 10 and is less than the supplied value will be used.
        /// Values less than or equal to 0 will be ignored.
        /// Note: this option has priority over possible regional settings.
        /// </remarks>
        public int? DisplayFactor
        {
            get { return this.GetInt("displayFactor"); }
            set { this.SetInt("displayFactor", value); }
        }
        #endregion

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igPercentEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "PercentEditor"; }
        }
    }
}