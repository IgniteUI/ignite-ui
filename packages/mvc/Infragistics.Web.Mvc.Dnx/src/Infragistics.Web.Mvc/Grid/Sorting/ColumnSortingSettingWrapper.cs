#region usings
using System;
using System.Collections.Generic;
using System.Linq;

#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSortingSettingWrapper
    /// <summary>
    /// class used to wrap the ColumnSortingSetting, so that methods with the same names as props can be exposed
    /// and we can configure the MVC igGrid via Lambda expressions in the View
    /// </summary>
    public class ColumnSortingSettingWrapper
    {
        #region Members
        private ColumnSortingSetting s = new ColumnSortingSetting();
        #endregion // Members

        #region Setting
        /// <summary>
        /// returns the wrapped ColumnFilteringSetting object
        /// </summary>
        public ColumnSortingSetting Setting
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods
        /// <summary>
        /// see ColumnSortingSetting.FirstSortDirection
        /// </summary>
        /// <param name="direction"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper FirstSortDirection(string direction)
        {
            this.s.FirstSortDirection = direction;
            return this;
        }
        /// <summary>
        /// see ColumnSortingSetting.AllowSorting
        /// </summary>
        /// <param name="allow"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper AllowSorting(bool allow)
        {
            this.s.AllowSorting = allow;
            return this;
        }
        /// <summary>
        /// see ColumnSortingSetting.CompareFunc
        /// </summary>
        /// <param name="funcName"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper CompareFunc(string funcName)
        {
            this.s.CompareFunc = funcName;
            return this;
        }
        /// <summary>
        /// see ColumnSortingSetting.CurrentSortDirection
        /// </summary>
        /// <param name="direction"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper CurrentSortDirection(string direction)
        {
            this.s.CurrentSortDirection = direction;
            return this;
        }
        /// <summary>
        /// see ColumnSortingSetting.ColumnIndex
        /// </summary>
        /// <param name="index"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper ColumnIndex(int index)
        {
            this.s.ColumnIndex = index;
            return this;
        }
        /// <summary>
        /// see ColumnSortingSetting.ColumnKey
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ColumnSortingSettingWrapper ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this;
        }
        #endregion // wrapped methods
    }
    #endregion //ColumnSortingSettingWrapper
}