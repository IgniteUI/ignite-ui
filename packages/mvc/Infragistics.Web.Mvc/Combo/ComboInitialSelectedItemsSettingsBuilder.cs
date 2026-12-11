#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion 

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the ComboInitialSelectedItemsSettings collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ComboInitialSelectedItemsSettingsBuilder<T> : ICollection<ComboInitialSelectedItemsSettings> where T: class
    {
        #region Members
        private List<ComboInitialSelectedItemsSettings> settings = new List<ComboInitialSelectedItemsSettings>();
        #endregion 

        #region Settings
        /// <summary>
        /// list of ComboInitialSelectedItemsSettings objects 
        /// </summary>
        public List<ComboInitialSelectedItemsSettings> Settings
        {
            get
            {
                return this.settings;
            }
        }
        #endregion 

        #region InitialSelectedItemsSettings
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public ComboInitialSelectedItemsSettingsWrapper<T> InitialSelectedItemsSettings()
        {
            var initialSelectedItemsSettingsWrapper = new ComboInitialSelectedItemsSettingsWrapper<T>();
            settings.Add(initialSelectedItemsSettingsWrapper.Settings);
            return initialSelectedItemsSettingsWrapper;
        }
        #endregion

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ComboInitialSelectedItemsSettings> GetEnumerator()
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
        void ICollection<ComboInitialSelectedItemsSettings>.Add(ComboInitialSelectedItemsSettings s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<ComboInitialSelectedItemsSettings>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<ComboInitialSelectedItemsSettings>.Remove(ComboInitialSelectedItemsSettings s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ComboInitialSelectedItemsSettings>.IsReadOnly
        {
            get
            {
                return false;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<ComboInitialSelectedItemsSettings>.Count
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
        bool ICollection<ComboInitialSelectedItemsSettings>.Contains(ComboInitialSelectedItemsSettings s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ComboInitialSelectedItemsSettings>.CopyTo(ComboInitialSelectedItemsSettings[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion
    }
}