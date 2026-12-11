#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnMovingSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnMovingSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnMovingSettingWrapper
    {
        #region Members
		private ColumnMovingSetting s = new ColumnMovingSetting();
        #endregion // Members

        #region Setting
        /// <summary>
		/// returns the wrapped ColumnMovingSetting object
        /// </summary>
        public ColumnMovingSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// <see cref="ColumnMovingSetting.AllowMoving"/>
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
		public ColumnMovingSettingWrapper AllowMoving(bool allow)
        {
            this.s.AllowMoving = allow;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnMovingSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        /// <summary>
        /// <see cref="ColumnSetting.ColumnIndex"/>
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnMovingSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnMovingSettingWrapper
}