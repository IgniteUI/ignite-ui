#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnFixingSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ColumnFixingSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnFixingSettingBuilder<T> : ICollection<ColumnFixingSetting> where T : class
    {
        #region Members
        private List<ColumnFixingSetting> settings = new List<ColumnFixingSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<ColumnFixingSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of ColumnFixingSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public ColumnFixingSettingWrapper ColumnSetting()
        {
            var columnFixingSettingWrapper = new ColumnFixingSettingWrapper();
            settings.Add(columnFixingSettingWrapper.Setting);
            return columnFixingSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnFixingSetting> GetEnumerator()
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
        void ICollection<ColumnFixingSetting>.Add(ColumnFixingSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ColumnFixingSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnFixingSetting>.Remove(ColumnFixingSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ColumnFixingSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ColumnFixingSetting>.Count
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
        bool ICollection<ColumnFixingSetting>.Contains(ColumnFixingSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnFixingSetting>.CopyTo(ColumnFixingSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
	}
	#endregion //ColumnFixingSettingBuilder
}