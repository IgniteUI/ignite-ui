using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    #region GroupBySummary
    /// <summary>
    /// configures a group by summary
    /// </summary>
    public class GroupBySummary : ModelBase
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public GroupBySummary()
        {

        }
        #endregion // Constructor

        #region Properties
        /// <summary>
        /// Type of the summary 
        /// </summary>
        public SummaryFunction? SummaryFunction
        {
            get { return GetString("summaryFunction") == null ? null : (SummaryFunction?)Enum.Parse(typeof(SummaryFunction), GetString("summaryFunction"), true); }
            set { SetString("summaryFunction", value == null ? null : value.ToString()); }
        }

        /// <summary>
        /// custom summary function name
        /// </summary>
        public string CustomSummary
        {
            get { return GetJSLiteral("customSummary"); }
            set { SetJSLiteral("customSummary", value); }
        }

        /// <summary>
        /// Text to show before the summary value
        /// </summary>
        public string Text
        {
            get { return GetString("text"); }
            set { SetString("text", value); }
        }
        #endregion // Properties

    }
    #endregion //GroupBySummary
}