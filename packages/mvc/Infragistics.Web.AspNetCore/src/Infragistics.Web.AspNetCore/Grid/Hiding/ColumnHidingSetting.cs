#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnHidingSetting
    /// <summary>
    /// custom settings per column (igGrid Hiding)
    /// </summary>
    public class ColumnHidingSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnHidingSetting()
            : base()
        {
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// enables/disables hiding for this column
        /// </summary>
        public bool? AllowHiding
        {
            get { return GetBool("allowHiding"); }
            set { SetBool("allowHiding", value); }
        }

        /// <summary>
        /// Sets the initial visibility of the column.
        /// </summary>
        public bool? Hidden
        {
            get { return GetBool("hidden"); }
            set { SetBool("hidden", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnHidingSetting
}