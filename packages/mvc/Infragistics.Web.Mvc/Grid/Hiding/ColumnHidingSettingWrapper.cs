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
    /// class used to wrap the ColumnHidingSetting, so that methods with the same names as props can be exposed
    /// </summary>
    public class ColumnHidingSettingWrapper
    {
        #region Members
        private ColumnHidingSetting s = new ColumnHidingSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnHidingSetting object
        /// </summary>
        public ColumnHidingSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="ColumnHidingSetting.AllowHiding"/>
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnHidingSettingWrapper AllowHiding(bool allow)
        {
            this.s.AllowHiding = allow;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnHidingSetting.Hidden"/>
        /// </summary>
        /// <param name="hidden"></param>
        /// <returns></returns>
        public ColumnHidingSettingWrapper Hidden(bool hidden)
        {
            this.s.Hidden = hidden;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnHidingSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnHidingSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnHidingSettingWrapper
}