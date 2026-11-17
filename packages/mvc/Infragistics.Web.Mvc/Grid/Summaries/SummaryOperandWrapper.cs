#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region SummaryOperandWrapper
    /// <summary>
    /// class used to wrap the SummaryOperand, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class SummaryOperandWrapper
    {
        #region Members
        private SummaryOperand sm = new SummaryOperand();
        #endregion // Members

        #region Method
        /// <summary>
        /// returns the wrapped ColumnSummariesSetting object
        /// </summary>
        public SummaryOperand Operand
        {
            get
            {
                return sm;
            }
        }
        #endregion // Method

        #region Wrapped methods
        /// <summary>
        /// Set the text for summary method
        /// </summary>
        /// <param name="text"></param>
        /// <returns></returns>
        public SummaryOperandWrapper RowDisplayLabel(string text)
        {
            this.sm.RowDisplayLabel = text;
            return this;
        }

        /// <summary>
        /// Sets the type of the summary operand - min, max, count, etc
        /// </summary>
        /// <param name="methodName"></param>
        /// <returns></returns>
        public SummaryOperandWrapper Type(SummaryFunction methodName) 
        {
            this.sm.Type = methodName;
            return this;
        }

        /// <summary>
        /// Set whether current method is selected
        /// </summary>
        /// <param name="active"></param>
        /// <returns></returns>
        public SummaryOperandWrapper Active(bool active)
        {
            this.sm.Active = active;
            return this;
        }

        /// <summary>
        /// Order for column summaries
        /// </summary>
        /// <param name="order"></param>
        /// <returns></returns>
        public SummaryOperandWrapper Order(int order)
        {
            this.sm.Order = order;
            return this;
        }

        /// <summary>
        /// The format applied to the summary value
        /// </summary>
        /// <param name="format"></param>
        /// <returns></returns>
        public SummaryOperandWrapper Format(string format)
        {
            this.sm.Format = format;
            return this;
        }

        /// <summary>
        /// Set custom client javascript function
        /// </summary>
        /// <param name="summaryCalculator"></param>
        /// <returns></returns>
        public SummaryOperandWrapper SummaryCalculator(string summaryCalculator)
        {
            this.sm.SummaryCalculator = summaryCalculator;
            return this;
        }

        #endregion // wrapped methods
    }
    #endregion //ColumnSummariesSettingWrapper
}