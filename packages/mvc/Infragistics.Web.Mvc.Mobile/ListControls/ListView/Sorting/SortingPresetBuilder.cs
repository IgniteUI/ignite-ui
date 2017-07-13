#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region SortingPresetBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the SortingPreset collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SortingPresetBuilder<T> : ICollection<SortingPreset> where T : class
    {
        #region Members
        private List<SortingPreset> presets = new List<SortingPreset>();
        #endregion

        #region Presets
        /// <summary>
        /// list of custom column presets
        /// </summary>
        public List<SortingPreset> Presets
        {
            get
            {
                return this.presets;
            }
        }
        #endregion // presets

        #region  Chained Methods
        /// <summary>
        /// returns an object of SortingPresetWrapper which can be chained
        /// </summary>
        /// <returns></returns>
		public SortingPresetWrapper<T> Preset()
        {
			var sortingPresetWrapper = new SortingPresetWrapper<T>();
			presets.Add(sortingPresetWrapper.Preset);
			return sortingPresetWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<SortingPreset> GetEnumerator()
        {
            return presets.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return presets.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<SortingPreset>.Add(SortingPreset s)
        {
            presets.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<SortingPreset>.Clear()
        {
            presets.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SortingPreset>.Remove(SortingPreset s)
        {
            return presets.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<SortingPreset>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<SortingPreset>.Count
        {
            get
            {
                return presets.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SortingPreset>.Contains(SortingPreset s)
        {
            return presets.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<SortingPreset>.CopyTo(SortingPreset[] array, int arrayIndex)
        {
            presets.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //SortingPresetBuilder
}