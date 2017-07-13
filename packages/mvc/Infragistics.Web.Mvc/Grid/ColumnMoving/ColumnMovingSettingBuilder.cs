#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region ColumnMovingSettingBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ColumnMovingSetting collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnMovingSettingBuilder<T> : ICollection<ColumnMovingSetting> where T : class
    {
        #region Members
        private List<ColumnMovingSetting> settings = new List<ColumnMovingSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<ColumnMovingSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of ColumnMovingSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public ColumnMovingSettingWrapper ColumnSetting()
        {
            var columnMovingSettingWrapper = new ColumnMovingSettingWrapper();
            settings.Add(columnMovingSettingWrapper.Setting);
            return columnMovingSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ColumnMovingSetting> GetEnumerator()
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
        void ICollection<ColumnMovingSetting>.Add(ColumnMovingSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ColumnMovingSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ColumnMovingSetting>.Remove(ColumnMovingSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ColumnMovingSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ColumnMovingSetting>.Count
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
        bool ICollection<ColumnMovingSetting>.Contains(ColumnMovingSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ColumnMovingSetting>.CopyTo(ColumnMovingSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
	}
	#endregion //ColumnMovingSettingBuilder
}