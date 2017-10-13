#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFixingSetting
    /// <summary>
    /// custom settings per column (igGrid Column Fixing)
    /// </summary>
    public class ColumnFixingSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnFixingSetting()
            : base()
        {
            this.AllowFixing = true;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// enables/disables Fixing for the specified column
        /// </summary>\
        public bool? AllowFixing
        {
            get { return GetBool("allowFixing"); }
            set { SetBool("allowFixing", value); }
        }
        /// <summary>
        /// set fixing/unfixing for the specified column
        /// </summary>\
        public bool? IsFixed
        {
            get { return GetBool("isFixed"); }
            set { SetBool("isFixed", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnFixingSetting
}