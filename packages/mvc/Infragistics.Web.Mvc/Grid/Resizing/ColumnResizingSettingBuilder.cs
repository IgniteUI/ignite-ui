#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnResizingSettingBuilder
    /// <summary>
    /// helper class to build the ColumnResizingSetting collection in the MVC View
    /// </summary>
    public class ColumnResizingSettingBuilder : ICollection<ColumnResizingSetting>
    {
        #region Members
        private List<ColumnResizingSetting> settings = new List<ColumnResizingSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<ColumnResizingSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of ColumnResizingSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public ColumnResizingSettingWrapper ColumnSetting()
        {
            var columnSortingSettingWrapper = new ColumnResizingSettingWrapper();
            settings.Add(columnSortingSettingWrapper.Setting);
            return columnSortingSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnResizingSetting> GetEnumerator()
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
        void ICollection<ColumnResizingSetting>.Add(ColumnResizingSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ColumnResizingSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnResizingSetting>.Remove(ColumnResizingSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ColumnResizingSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ColumnResizingSetting>.Count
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
        bool ICollection<ColumnResizingSetting>.Contains(ColumnResizingSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnResizingSetting>.CopyTo(ColumnResizingSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //ColumnSortingSettingBuilder
}