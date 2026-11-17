using System;
using System.Collections.Generic;
using System.Linq;
using Infragistics.Web.Mvc.TagHelpers.Combo;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// ComboGrouping model
    /// </summary>
    public class ComboGrouping : ModelBase
    {
        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public ComboGrouping() { }

        /// <summary>
        /// ComboGroupingSettings constructor
        /// </summary>
        /// <param name="key">Name of column by which the records to be grouped</param>
        public ComboGrouping(string key)
        {
            this.Key = key;
        }

        /// <summary>
        /// ComboGroupingSettings constructor
        /// </summary>
        /// <param name="key">Name of column by which the records to be grouped</param>
        /// <param name="direction">Sort order - ascending or descending</param>
        public ComboGrouping(string key, ComboGroupingDirection direction)
        {
            this.Key = key;
            this.Dir = direction;
        }
        #endregion

        #region Properties
        /// <summary>
        /// Gets sets name of column by which the records to be grouped. Setting this option enables the grouping.
        /// </summary>
        public string Key
        {
            get { return GetString("key"); }
            set { SetString("key", value); }
        }

        /// <summary>
        /// Specifies the sort order - ascending or descending
        /// </summary>
        public ComboGroupingDirection? Dir
        {
            get { return GetStringEnum<ComboGroupingDirection>("dir"); }
            set { SetStringEnum<ComboGroupingDirection>("dir", value); }
        }
        #endregion
    }
}