using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the options for HtmlEditor's FontSizes feature.
    /// </summary>
    public class HtmlEditorFontSizes : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public HtmlEditorFontSizes()
        {
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// The combo item value.
        /// </summary>
        public string Text
        {
            get { return GetString("text"); }
            set { SetString("text", value); }
        }

        /// <summary>
        /// The text which is displayed in the combo.
        /// </summary>
        public string Value
        {
            get { return GetString("value"); }
            set { SetString("value", value); }
        }
        #endregion
    }
}