#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSummariesSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ColumnSummariesSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnSummariesSettingBuilder<T> : ICollection<ColumnSummariesSetting> where T : class
    {
        #region Members
        /// <summary>
        /// list of column summaries settings
        /// </summary>
        private List<ColumnSummariesSetting> settings = new List<ColumnSummariesSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<ColumnSummariesSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of ColumnSummariesSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public ColumnSummariesSettingWrapper ColumnSetting()
        {
            var columnSummariesSettingWrapper = new ColumnSummariesSettingWrapper();
            settings.Add(columnSummariesSettingWrapper.Setting);
            return columnSummariesSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// Get the enumerator for column summaries setting
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnSummariesSetting> GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// get the enumerator for the column summaries setting collection
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// add column summaries setting to the collection
        /// </summary>
        /// <param name="s"></param>
        void ICollection<ColumnSummariesSetting>.Add(ColumnSummariesSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// clear collection of column summaries settings
        /// </summary>
        void ICollection<ColumnSummariesSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// remove from the collection of column summaries setting
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnSummariesSetting>.Remove(ColumnSummariesSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// returns whether collection is read only
        /// </summary>
        bool ICollection<ColumnSummariesSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// get the count of column summaries settings collection
        /// </summary>
        int ICollection<ColumnSummariesSetting>.Count
        {
            get
            {
                return settings.Count;
            }
        }

        /// <summary>
        /// check whether specified column summaries setting exists in the collection
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnSummariesSetting>.Contains(ColumnSummariesSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// Copies the entire column summaries setting to a one-dimensional array of column settings
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnSummariesSetting>.CopyTo(ColumnSummariesSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //ColumnSummariesSettingBuilder
}