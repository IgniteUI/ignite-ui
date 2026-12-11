#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSortingSetting
    /// <summary>
    /// custom settings per column (igGrid Tooltips)
    /// </summary>
    public class ColumnTooltipsSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnTooltipsSetting()
            : base()
        {
            this.AllowTooltips = true;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// enables/disables tooltips for this 
        /// </summary>
        public bool? AllowTooltips
        {
            get { return GetBool("allowTooltips"); }
            set { SetBool("allowTooltips", value); }
        }

        /// <summary>
        /// specifies the maximum width (in pixels) of the tooltip when shown for this column
        /// </summary>
        public int? MaxWidth
        {
            get { return GetInt("maxWidth"); }
            set { SetInt("maxWidth", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnSortingSetting
}