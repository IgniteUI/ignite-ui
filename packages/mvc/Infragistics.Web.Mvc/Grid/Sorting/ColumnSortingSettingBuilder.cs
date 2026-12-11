#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSortingSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ColumnSortingSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnSortingSettingBuilder<T> : ICollection<ColumnSortingSetting> where T : class
    {
        #region Members
        private List<ColumnSortingSetting> settings = new List<ColumnSortingSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<ColumnSortingSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of ColumnSortingSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public ColumnSortingSettingWrapper ColumnSetting()
        {
            var columnSortingSettingWrapper = new ColumnSortingSettingWrapper();
            settings.Add(columnSortingSettingWrapper.Setting);
            return columnSortingSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnSortingSetting> GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<ColumnSortingSetting>.Add(ColumnSortingSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ColumnSortingSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnSortingSetting>.Remove(ColumnSortingSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ColumnSortingSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ColumnSortingSetting>.Count
        {
            get
            {
                return settings.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnSortingSetting>.Contains(ColumnSortingSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnSortingSetting>.CopyTo(ColumnSortingSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //ColumnSortingSettingBuilder
}