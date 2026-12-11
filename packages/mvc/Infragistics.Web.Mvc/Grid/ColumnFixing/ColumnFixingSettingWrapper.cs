#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFixingSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnFixingSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnFixingSettingWrapper
    {
        #region Members
		private ColumnFixingSetting s = new ColumnFixingSetting();
        #endregion // Members

        #region Setting
        /// <summary>
		/// returns the wrapped ColumnFixingSetting object
        /// </summary>
        public ColumnFixingSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="ColumnFixingSetting.AllowFixing"/>
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
		public ColumnFixingSettingWrapper AllowFixing(bool allow)
        {
            this.s.AllowFixing = allow;
            return this;
        }
        /// <summary>
        /// Specifies whether the column to be fixed or not
        /// </summary>
        /// <param name="isFixed"></param>
        /// <returns></returns>
        public ColumnFixingSettingWrapper IsFixed(bool isFixed)
        {
            this.s.IsFixed = isFixed;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnFixingSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnFixingSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnFixingSettingWrapper
}