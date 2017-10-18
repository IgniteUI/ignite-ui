#region
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;

using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    #region ResponsiveMode
    /// <summary>
    /// Class defining basic responsive mode configuration
    /// </summary>
    public class ResponsiveMode : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// Minimal width of the window to activate the mode
        /// </summary>
        public int? MinWidth
        {
            get { return GetInt("minWidth"); }
            set { SetInt("minWidth", value); }
        }

        /// <summary>
        /// Maximal width of the window to activate the mode
        /// </summary>
        public int? MaxWidth
        {
            get { return GetInt("maxWidth"); }
            set { SetInt("maxWidth", value); }
        }

        /// <summary>
        /// Minimal height of the window to activate the mode
        /// </summary>
        public int? MinHeight
        {
            get { return GetInt("minHeight"); }
            set { SetInt("minHeight", value); }
        }

        /// <summary>
        /// Maximal height of the window to activate the mode
        /// </summary>
        public int? MaxHeight
        {
            get { return GetInt("maxHeight"); }
            set { SetInt("maxHeight", value); }
        }
        #endregion //Public Properties
    }
    #endregion //ResponsiveMode
}
