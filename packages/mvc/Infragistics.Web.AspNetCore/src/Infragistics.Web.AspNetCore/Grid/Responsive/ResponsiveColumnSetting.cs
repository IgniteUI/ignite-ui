#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ResponsiveColumnSetting
    /// <summary>
    /// custom settings per column (igGrid Responsive)
    /// </summary>
    public class ResponsiveColumnSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ResponsiveColumnSetting()
            : base()
        {
            this.Classes = String.Empty;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        ///  A list of predefined classes to decide element's visibility on
        /// </summary>
        public string Classes
        {
            get { return GetString("classes"); }
            set { SetString("classes", value); }
        }

        /// <summary>
        /// A list of responsive settings determining hidden and template values per mode
        /// </summary>
        [HtmlAttributeNotBound]
        public ResponsiveSetting Configuration
        {
            get { return GetModel<ResponsiveSetting>("configuration"); }
            set { SetModel<ResponsiveSetting>("configuration", value); }
        }
        #endregion // Properties
    }
    #endregion //ResponsiveColumnSetting
}