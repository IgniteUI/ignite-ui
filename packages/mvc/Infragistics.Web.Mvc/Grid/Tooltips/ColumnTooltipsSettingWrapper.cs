#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSortingSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnTooltipsSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnTooltipsSettingWrapper
    {
        #region Members
        private ColumnTooltipsSetting s = new ColumnTooltipsSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnTooltipsSetting object
        /// </summary>
        public ColumnTooltipsSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="ColumnTooltipsSetting.AllowTooltips"/>
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnTooltipsSettingWrapper AllowTooltips(bool allow)
        {
            this.s.AllowTooltips = allow;
            return this;
        }
		/// <summary>
		/// <see cref="ColumnTooltipsSetting.MaxWidth"/>
		/// </summary>
		/// <param name="maxWidth"></param>
		/// <returns></returns>
		public ColumnTooltipsSettingWrapper MaxWidth(int maxWidth)
		{
			this.s.MaxWidth = maxWidth;
			return this;
		}
        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnTooltipsSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnTooltipsSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnTooltipsSettingWrapper
}