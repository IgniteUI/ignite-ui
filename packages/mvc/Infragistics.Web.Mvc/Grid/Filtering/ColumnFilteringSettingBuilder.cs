#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFilterSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ColumnFilterSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnFilteringSettingBuilder<T> : ICollection<ColumnFilteringSetting> where T : class
    {
        #region Members
        private List<ColumnFilteringSetting> settings = new List<ColumnFilteringSetting>();
        #endregion // Members

        #region Settings
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public List<ColumnFilteringSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion //Settings

        #region ColumnSetting
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public ColumnFilteringSettingWrapper ColumnSetting()
        {
            var columnFilteringSettingWrapper = new ColumnFilteringSettingWrapper();
            settings.Add(columnFilteringSettingWrapper.Setting);
            return columnFilteringSettingWrapper;
        }
        #endregion //ColumnSetting

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnFilteringSetting> GetEnumerator()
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
        void ICollection<ColumnFilteringSetting>.Add(ColumnFilteringSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ColumnFilteringSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnFilteringSetting>.Remove(ColumnFilteringSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ColumnFilteringSetting>.IsReadOnly
        {
            get
            {
                return false;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ColumnFilteringSetting>.Count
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
        bool ICollection<ColumnFilteringSetting>.Contains(ColumnFilteringSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnFilteringSetting>.CopyTo(ColumnFilteringSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion
}