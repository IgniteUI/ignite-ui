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
    /// class used to wrap the ColumnResizingSetting, so that methods with the same names as props can be exposed
    /// </summary>
    public class ColumnResizingSettingWrapper
    {
        #region Members
        private ColumnResizingSetting s = new ColumnResizingSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnResizingSetting object
        /// </summary>
        public ColumnResizingSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="ColumnResizingSetting.AllowResizing"/>
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnResizingSettingWrapper AllowResizing(bool allow)
        {
            this.s.AllowResizing = allow;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnResizingSetting.MinimumWidth"/>
        /// </summary>
        /// <param name="minimumWidth"></param>
        /// <returns></returns>
        public ColumnResizingSettingWrapper MinimumWidth(int? minimumWidth)
        {
            this.s.MinimumWidth = minimumWidth;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnResizingSetting.MaximumWidth"/>
        /// </summary>
        /// <param name="maximumWidth"></param>
        /// <returns></returns>
        public ColumnResizingSettingWrapper MaximumWidth(int? maximumWidth)
        {
            this.s.MaximumWidth = maximumWidth;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnResizingSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnResizingSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnResizingSettingWrapper
}