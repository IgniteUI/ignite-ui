using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// GroupBySummarySettings
    /// </summary>
    public class GroupBySummarySettings : ModelBase
    {
        #region Properties
        #region MultiSummaryDelimiter
        /// <summary>
        /// MultiSummaryDelimiter
        /// </summary>
        public string MultiSummaryDelimiter
        {
            get { return GetString("multiSummaryDelimiter"); }
            set { SetString("multiSummaryDelimiter", value); }
        }
        #endregion //MultiSummaryDelimiter

        #region SummaryFormat
        /// <summary>
        /// SummaryFormat
        /// </summary>
        public string SummaryFormat
        {
            get { return GetString("summaryFormat"); }
            set { SetString("summaryFormat", value); }
        }
        #endregion //SummaryFormat

        #endregion //Properties
    }
}