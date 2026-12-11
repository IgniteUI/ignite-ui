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
    /// custom settings per column (igGrid Sorting)
    /// </summary>
    public class ColumnSortingSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnSortingSetting() : base()
        {
            this.AllowSorting = true;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// the sorting direction applied when the column header is clicked for the first time 
        /// </summary>
        public string FirstSortDirection
        {
            get { return GetString("firstSortDirection"); }
            set { SetString("firstSortDirection", value); }
        }
        /// <summary>
        /// the initial predefined sorting direction that will show data sorted as soon as teh control is rendered 
        /// </summary>
        public string CurrentSortDirection
        {
            get { return GetString("currentSortDirection"); }
            set { SetString("currentSortDirection", value); }
        }
        /// <summary>
        /// enables/disables sorting for this 
        /// </summary>
        public bool? AllowSorting
        {
            get { return GetBool("allowSorting"); }
            set { SetBool("allowSorting", value); }
        }
        /// <summary>
        /// reference to a function (string) used for custom comparison.
        /// </summary>
        public string CompareFunc
        {
            get { return GetString("compareFunc"); }
            set { SetString("compareFunc", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnSortingSetting
}