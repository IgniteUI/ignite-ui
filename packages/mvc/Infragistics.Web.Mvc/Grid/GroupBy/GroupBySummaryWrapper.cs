using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// class wrapping the summary object
    /// </summary>
    public class GroupBySummaryWrapper
    {
        #region Members
        private GroupBySummary s = new GroupBySummary();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped GroupBySummary object
        /// </summary>
        public GroupBySummary Summary
        {
            get
            {
                return s;
            }
        }
        #endregion // Summary

        #region Text
        /// <summary>
        /// 
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public GroupBySummaryWrapper Text(string text)
        {
            this.s.Text = text;
            return this;
        }
        #endregion Text

        #region SummaryFunction
        /// <summary>
        /// 
        /// </summary>
        /// <param name="function"></param>
        /// <returns></returns>
        public GroupBySummaryWrapper SummaryFunction(SummaryFunction? function)
        {
            this.s.SummaryFunction = function;
            return this;
        }
        #endregion

        #region CustomSummary
        /// <summary>
        /// custom summary function name
        /// </summary>
        /// <param name="customSummary"></param>
        /// <returns></returns>
        public GroupBySummaryWrapper CustomSummary(string customSummary)
        {
            this.s.CustomSummary = customSummary;
            return this;
        }
        #endregion
    }
}