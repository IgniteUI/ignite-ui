#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSummariesSetting
    /// <summary>
    /// custom settings per column (igGrid Summaries)
    /// </summary>
    public class ColumnSummariesSetting : ColumnSetting
    {
        #region Constructor
        /// <summary>
        /// default constructor
        /// </summary>
        public ColumnSummariesSetting()
            : base()
        {
            this.AllowSummaries = true;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// List of all summary methods
        /// </summary>
        public List<SummaryOperand> Operands
        {
            get { return GetIEnumerable<List<SummaryOperand>>("summaryOperands"); }
            set { SetIEnumerable<List<SummaryOperand>>("summaryOperands", value); }
        }
        /// <summary>
        /// Allow/disallow summaries for the column
        /// </summary>
        public bool? AllowSummaries
        {
            get { return GetBool("allowSummaries"); }
            set { SetBool("allowSummaries", value); }
        }
        #endregion // Properties
    }
    #endregion //ColumnSummariesSetting
}