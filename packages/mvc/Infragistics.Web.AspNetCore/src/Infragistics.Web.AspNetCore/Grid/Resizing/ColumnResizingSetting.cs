#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnResizingSetting
    /// <summary>
    /// custom settings per column (igGrid Resizing)
    /// </summary>
    public class ColumnResizingSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnResizingSetting()
            : base()
        {
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// enables/disables resizing for this column
        /// </summary>
        public bool? AllowResizing
        {
            get { return GetBool("allowResizing"); }
            set { SetBool("allowResizing", value); }
        }

        /// <summary>
        /// sets minimum width in pixels for this column
        /// </summary>
        public int? MinimumWidth
        {
            get { return GetInt("minimumWidth"); }
            set { SetInt("minimumWidth", value); }
        }

        /// <summary>
        /// sets maximum width in pixels for this column
        /// </summary>
        public int? MaximumWidth
        {
            get { return GetInt("maximumWidth"); }
            set { SetInt("maximumWidth", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnResizingSetting
}