using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the igCheckBoxEditor widget
    /// </summary>
    public class CheckBoxEditorModel : BaseEditorModel
    {

        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public CheckBoxEditorModel()
        {
        }


        /// <summary>
        /// Constructor for injecting IHtmlHelper into TagHelper
        /// </summary>
        /// <param name="htmlHelper">The html helper</param>
        public CheckBoxEditorModel(IHtmlHelper htmlHelper) : 
            base(htmlHelper)
        {
        }
        #endregion

        /// <summary>
        /// Gets/sets the checked state of the check box. 
        /// If no explicit Value is defined, then the submitted value will also match the check state.
        /// </summary>
        public bool Checked
        {
            get { return this.GetValue<bool>("checked"); }
            set { this.SetValue<bool>("checked", value); }
        }
        /// <summary>
        /// Sets the checkbox size to one of the predefined styles.
        /// </summary>
        public CheckBoxEditorSize? Size
        {
            get { return GetStringEnum<CheckBoxEditorSize>("size"); }
            set { SetStringEnum<CheckBoxEditorSize>("size", value); }
        }

        /// <summary>
        /// Gets/sets the checkbox jQuery UI Icon class name.
        /// Classes that can be used http://api.jqueryui.com/theming/icons/
        /// </summary>
        public string IconClass
        {
            get { return this.GetString("iconClass"); }
            set { this.SetString("iconClass", value); }
        }

        /// <summary>
        /// The name of the widget to be instantiated.
        /// </summary>
        public override string WidgetName
        {
            get { return "igCheckboxEditor"; }
        }

        /// <summary>
        /// The base ID string that will be used to auto-generate ID of the widget if the ID option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "CheckboxEditor"; }
        }
    }
}