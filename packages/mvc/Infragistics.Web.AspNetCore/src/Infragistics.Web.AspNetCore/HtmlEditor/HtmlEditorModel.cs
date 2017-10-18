using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for the HtmlEditor widget.
    /// </summary>
    public class HtmlEditorModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public HtmlEditorModel()
        {
        }

        public HtmlEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }
        #endregion //Constructor

        #region Public Properties
        /// <summary>
        /// Set the ID of the div on which the VideoPlayer widget will be created.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes of the div on which the HtmlEditor widget will be created.
        /// </summary>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Set the width of the control. 
        /// </summary>
        public string Width
        {
            get { return GetString("width"); }
            set { SetString("width", value); }
        }

        /// <summary>
        /// Set the height of the control. 
        /// </summary>
        public string Height
        {
            get { return GetString("height"); }
            set { SetString("height", value); }
        }

        /// <summary>
        /// Shows and hides the Formatting Toolbar.
        /// </summary>
        public bool? ShowFormattingToolbar
        {
            get { return GetBool("showFormattingToolbar"); }
            set { SetBool("showFormattingToolbar", value); }
        }

        /// <summary>
        /// Shows and hides the Text Toolbar.
        /// </summary>
        public bool? ShowTextToolbar
        {
            get { return GetBool("showTextToolbar"); }
            set { SetBool("showTextToolbar", value); }
        }

        /// <summary>
        /// Shows and hides the Insert Object Toolbar.
        /// </summary>
        public bool? ShowInsertObjectToolbar
        {
            get { return GetBool("showInsertObjectToolbar"); }
            set { SetBool("showInsertObjectToolbar", value); }
        }

        /// <summary>
        /// Shows and hides the Copy Paste Toolbar.
        /// </summary>
        public bool? ShowCopyPasteToolbar
        {
            get { return GetBool("showCopyPasteToolbar"); }
            set { SetBool("showCopyPasteToolbar", value); }
        }

        /// <summary>
        /// An array of settings for the default toobars.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<IToolbarModel> ToolbarSettings
        {
            get { return GetIEnumerable<List<IToolbarModel>>("toolbarSettings"); }
            set { SetIEnumerable<List<IToolbarModel>>("toolbarSettings", value); }
        }

        /// <summary>
        /// An array of custom toolbar objects.
        /// </summary>
        [HtmlAttributeNotBound]
        public List<IToolbarModel> CustomToolbars
        {
            get { return GetIEnumerable<List<IToolbarModel>>("customToolbars"); }
            set { SetIEnumerable<List<IToolbarModel>>("customToolbars", value); }
        }

        /// <summary>
        /// Gets or sets the value. This property is used only by MVC wrapper
        /// </summary>
        /// <value>
        /// The value.
        /// </value>
        public string Value
        {
            get { return GetString("value"); }
            set { SetString("value", value); }
        }

        /// <summary>
        /// Gets or sets the name of the input field. This property is used only by MVC wrapper.
        /// </summary>
        /// <value>
        /// The name of the input field.
        /// </value>
        public string InputName
        {
            get { return GetString("inputName"); }
            set { SetString("inputName", value); }
        }
        #endregion
    }
}