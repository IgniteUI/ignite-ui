#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnMovingSetting
    /// <summary>
    /// custom settings per column (igGrid Column Moving)
    /// </summary>
    public class ColumnMovingSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnMovingSetting()
            : base()
        {
            this.AllowMoving = true;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// enables/disables moving for this 
        /// </summary>
        public bool? AllowMoving
        {
            get { return GetBool("allowMoving"); }
            set { SetBool("allowMoving", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnMovingSetting
}