#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GroupByColumnSettingsWrapper
    /// <summary>
    /// class used to wrap the GroupByColumnSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class GroupByColumnSettingWrapper
    {
        #region Members
        private GroupByColumnSetting s = new GroupByColumnSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped GroupByColumnSetting object
        /// </summary>
        public GroupByColumnSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        #region AllowGrouping
        /// <summary>
        /// see GroupByColumnSetting.AllowGrouping
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper AllowGrouping(bool allow)
        {
            this.s.AllowGrouping = allow;
            return this;
        }
        #endregion // AllowGrouping

        #region IsGroupBy
        /// <summary>
        /// 
        /// </summary>
        /// <param name="isGroupBy"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper IsGroupBy(bool isGroupBy)
        {
            this.s.IsGroupBy = isGroupBy;
            return this;
        }
        #endregion //IsGroupBy

		#region Dir
		/// <summary>
		/// 
		/// </summary>
		/// <param name="dir"></param>
		/// <returns></returns>
		public GroupByColumnSettingWrapper Dir(string dir)
		{
			this.s.Dir = dir;
			return this;
		}
		#endregion //Dir

		#region CompareFunc		
		/// <summary>
		/// The name of the function as a string located in the global window object - used for custom comparison.
		/// The function accepts the following arguments:
		/// val1 - the first value to compare
		/// val2 - the second value to compare
		/// recordsData (optional) - an object having three properties: fieldName - the name of the sorted field; record1 - first record to compare; record2 - second record to compare
		/// The function returns the following numeric value:
		/// 0 - indicating that values are equal
		/// 1 - indicating that val1 $gt; val2
		/// -1 - indicating that val1 $lt; val2
		/// </summary>
		/// <param name="compareFunc">The compare function.</param>
		/// <returns></returns>
		public GroupByColumnSettingWrapper CompareFunc(string compareFunc)
		{
			this.s.CompareFunc = compareFunc;
			return this;
		}
		#endregion

		#region GroupByComparerFunction
		/// <summary>
        /// 
        /// </summary>
        /// <param name="groupByComparerFunction"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper GroupByComparerFunction(string groupByComparerFunction)
        {
            this.s.GroupComparerFunction = groupByComparerFunction;
            return this;
        }
        #endregion

		#region GroupLabelFormatter
		/// <summary>
		/// 
		/// </summary>
		/// <param name="groupLabelFormatter"></param>
		/// <returns></returns>
		public GroupByColumnSettingWrapper GroupLabelFormatter(string groupLabelFormatter)
		{
			this.s.GroupLabelFormatter = groupLabelFormatter;
			return this;
		}
		#endregion

        #region Summaries
        /// <summary>
        /// summary column settings 
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper Summaries(Action<GroupBySummariesBuilder<GroupBySummary>> builder)
        {
            var b = new GroupBySummariesBuilder<GroupBySummary>();
            builder(b);
            this.s.Summaries = b.Summaries;
            return this;
        }
        #endregion

        #region GroupSummaries
        /// <summary>
        /// Enables/disable default group summaries applied to all columns
        /// </summary>
        /// <param name="enable"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper GroupSummaries(bool enable)
        {
            var gs = new GroupByGroupSummaries(enable);
            this.s.GroupSummaries = gs;
            return this;
        }

        /// <summary>
        /// Explicitly set default group summaries applied to all columns
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper GroupSummaries(Action<GroupByGroupSummariesBuilder<GroupByGroupSummary>> builder)
        {
            var b = new GroupByGroupSummariesBuilder<GroupByGroupSummary>();
            builder(b);

            var gs = new GroupByGroupSummaries(b.GroupSummaries);
            this.s.GroupSummaries = gs;
            return this;
        }
        #endregion

        /// <summary>
        /// see GroupByColumnSetting.ColumnIndex
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        /// <summary>
        /// see GroupByColumnSetting.ColumnKey
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public GroupByColumnSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //GroupByColumnSettingsWrapper
}