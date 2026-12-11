using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region GroupByGroupSummaries
    /// <summary>
    /// Configures groupSummaries
    /// </summary>
    public class GroupByGroupSummaries
    {
        #region Members
        public bool? enable = null;
        public List<GroupByGroupSummary> summaries = new List<GroupByGroupSummary>();
        #endregion

        #region Constructors
        /// <summary>
        /// Default constructor
        /// </summary>
        public GroupByGroupSummaries()
        {
        }

        /// <summary>
        /// Constructor that sets groupSummaries as bool
        /// </summary>
        public GroupByGroupSummaries(bool? enable)
        {
            this.enable = enable;
        }

        /// <summary>
        /// Constructor that sets groupSummaries as list of summaries
        /// </summary>
        public GroupByGroupSummaries(List<GroupByGroupSummary> summaries)
        {
            this.summaries = summaries;
        }
        #endregion // Constructors
    }
    #endregion //GroupByGroupSummaries
}