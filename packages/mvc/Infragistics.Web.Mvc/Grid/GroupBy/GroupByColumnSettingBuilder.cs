using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;

namespace Infragistics.Web.Mvc
{
    #region GroupByColumnSettingsBuilder
    /// <summary>
    /// 
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GroupByColumnSettingBuilder<T> : ICollection<GroupByColumnSetting> where T : class
    {
        #region Members
        private List<GroupByColumnSetting> settings = new List<GroupByColumnSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<GroupByColumnSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of GroupByColumnSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public GroupByColumnSettingWrapper ColumnSetting()
        {
            var groupByColumnSettingWrapper = new GroupByColumnSettingWrapper();
            settings.Add(groupByColumnSettingWrapper.Setting);
            return groupByColumnSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<GroupByColumnSetting> GetEnumerator()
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
        void ICollection<GroupByColumnSetting>.Add(GroupByColumnSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<GroupByColumnSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<GroupByColumnSetting>.Remove(GroupByColumnSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<GroupByColumnSetting>.IsReadOnly
        {
            get
            {
                return false;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<GroupByColumnSetting>.Count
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
        bool ICollection<GroupByColumnSetting>.Contains(GroupByColumnSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<GroupByColumnSetting>.CopyTo(GroupByColumnSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //GroupByColumnSettingsBuilder
}