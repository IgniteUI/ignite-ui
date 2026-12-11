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
    /// Class defining basic column responsive configuration
    /// </summary>
    public class ResponsiveColumnConfiguration : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// Should column be hidden in this mode
        /// </summary>
        public bool? Hidden
        {
            get { return GetBool("hidden"); }
            set { SetBool("hidden", value); }
        }
        /// <summary>
        /// Column template for this mode
        /// </summary>
        public string Template
        {
            get { return GetString("template"); }
            set { SetString("template", value); }
        }
        /// <summary>
        /// Column formatter for this mode
        /// </summary>
        public string Formatter
        {
            get { return GetString("formatter"); }
            set { SetString("formatter", value); }
        }
        #endregion //Public Properties
    }
    #endregion //ResponsiveMode
}
