using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region GroupByGroupSummary
    /// <summary>
    /// configures a group by group summary
    /// </summary>
    public class GroupByGroupSummary : ModelBase
    {
        #region Constructors
        /// <summary>
        /// default constructor
        /// </summary>
        public GroupByGroupSummary()
        {
        }
        /// <summary>
        /// constructor with parameters
        /// </summary>
        public GroupByGroupSummary(string summaryFunction, string label = null, string summaryTemplate = null, string format = null)
        {
            this.SummaryFunction = summaryFunction;
            if (label != null)
            {
                this.Label = label;
            }
            if (summaryTemplate != null)
            {
                this.SummaryTemplate = summaryTemplate;
            }
            if (format != null)
            {
                this.Format = format;
            }
        }
        #endregion // Constructors

        #region Properties
        /// <summary>
        /// Specifies the summary name or function name that will be applied.
        /// </summary>
        public string SummaryFunction
        {
            get { return GetString("summaryFunction"); }
            set { SetString("summaryFunction", value); }
        }

        /// <summary>
        /// Label for the summary result.
        /// </summary>
        public string Label
        {
            get { return GetString("label"); }
            set { SetString("label", value); }
        }

        /// <summary>
        /// Template specifying how the label and the result from the summary should be displayed.
        /// </summary>
        public string SummaryTemplate
        {
            get { return GetString("summaryTemplate"); }
            set { SetString("summaryTemplate", value); }
        }

        /// <summary>
        /// Enables/disables the use of formatted result depending on the column the summary is applied to. 
        /// If a column doesn't have formmater specified, no formatter will be applied to the summary result as well.
        /// </summary>
        public string Format
        {
            get { return GetString("format"); }
            set { SetString("format", value); }
        }
        #endregion // Properties

    }
    #endregion //GroupByGroupSummary
}