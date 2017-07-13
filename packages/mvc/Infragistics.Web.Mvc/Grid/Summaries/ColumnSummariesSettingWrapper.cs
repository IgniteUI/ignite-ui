#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSummariesSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnSummariesSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnSummariesSettingWrapper
    {
        #region Members
        private ColumnSummariesSetting s = new ColumnSummariesSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnSummariesSetting object
        /// </summary>
        public ColumnSummariesSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// allow summaries for the current column
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnSummariesSettingWrapper AllowSummaries(bool allow)
        {
            this.s.AllowSummaries = allow;
            return this;
        }
        /// <summary>
        /// see ColumnSummariesSetting.ColumnIndex
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnSummariesSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        /// <summary>
        /// see ColumnSummariesSetting.ColumnKey
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnSummariesSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }

        /// <summary>
        /// Summary methods
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public ColumnSummariesSettingWrapper SummaryOperands(Action<SummaryOperandBuilder<SummaryOperand>> builder) {
            var b = new SummaryOperandBuilder<SummaryOperand>();
            builder(b);
            this.s.Operands = b.Operands;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnSummariesSettingWrapper
}