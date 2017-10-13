using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Contains the icon classes for a set of extensions.
    /// </summary>
    public class UploadExtensionIcon : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public UploadExtensionIcon()
        {
        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Set the extensions for this icon.
        /// </summary>
        /// <remarks>
        /// The extensions should be specified without '.' infront. 
        /// For example "exe", "tiff" etc.
        /// </remarks>
        public List<string> Extensions
        {
            get { return GetIEnumerable<List<string>>("ext"); }
            set { SetIEnumerable("ext", value); }
        }

        /// <summary>
        /// Sets the css that should be applied to the span that is rendered for the icon.
        /// </summary>
        public string CSS
        {
            get { return GetString("css"); }
            set { SetString("css", value); }
        }

        /// <summary>
        /// Sets whether this ExtensionIcon is used as the default for all extensions without specific icon.
        /// </summary>
        public bool? Default
        {
            get { return GetBool("def"); }
            set { SetBool("def", value); }
        }
        #endregion // Public Properties
    }
}