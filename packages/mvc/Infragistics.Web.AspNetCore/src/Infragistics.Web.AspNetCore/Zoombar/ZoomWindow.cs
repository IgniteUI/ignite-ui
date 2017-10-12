#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion usings

namespace Infragistics.Web.Mvc
{
    #region ZoomWindow
    /// <summary>
    /// Class representing a zoom window by position left and width
    /// </summary>
    public class ZoomWindow : ModelBase
    {
        #region Public Properties
        /// <summary>
        /// The left position of the zoom window in percentage
        /// </summary>
        public int? Left
        {
            get { return GetInt("left"); }
            set { SetInt("left", value); }
        }
        /// <summary>
        /// The width of the zoom window in percentage
        /// </summary>
        public int? Width
        {
            get { return GetInt("width"); }
            set { SetInt("width", value); }
        }
        #endregion //Public Properties
    }
    #endregion //ZoomWindow
}