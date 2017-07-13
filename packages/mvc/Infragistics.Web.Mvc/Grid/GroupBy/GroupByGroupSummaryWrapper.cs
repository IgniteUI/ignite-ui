using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// class wrapping the group summary object
    /// </summary>
    public class GroupByGroupSummaryWrapper
    {
        #region Members
        private GroupByGroupSummary s = new GroupByGroupSummary();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped GroupByGroupSummary object
        /// </summary>
        public GroupByGroupSummary GroupSummary
        {
            get
            {
                return s;
            }
        }
        #endregion // Summary

        #region SummaryFunction
        /// <summary>
        /// Specifies the name of a default summary method will be applied.
        /// </summary>
        /// <param name="function"></param>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper SummaryFunction(SummaryFunction function)
        {
            this.s.SummaryFunction = function.ToString();
            return this;
        }
        /// <summary>
        /// Specifies the function that will be applied.
        /// </summary>
        /// <param name="customFunction"></param>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper SummaryFunction(string customFunction)
        {
            this.s.SummaryFunction = customFunction;
            return this;
        }
        #endregion

        #region Label
        /// <summary>
        /// Label for the summary result.
        /// </summary>
        /// <param name="label"></param>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper Label(string label)
        {
            this.s.Label = label;
            return this;
        }
        #endregion Label

        #region SummaryTemplate
        /// <summary>
        /// Template specifying how the label and the result from the summary should be displayed.
        /// </summary>
        /// <param name="summaryTemplate"></param>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper SummaryTemplate(string summaryTemplate)
        {
            this.s.SummaryTemplate = summaryTemplate;
            return this;
        }
        #endregion SummaryTemplate

        #region Format
        /// <summary>
        /// Enables/disables the use of formatted result depending on the column the summary is applied to. 
        ///	If a column doesn't have formmater specified, no formatter will be applied to the summary result as well.
        /// </summary>
        /// <param name="format"></param>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper Format(string format)
        {
            this.s.Format = format;
            return this;
        }
        #endregion Format
    }
}