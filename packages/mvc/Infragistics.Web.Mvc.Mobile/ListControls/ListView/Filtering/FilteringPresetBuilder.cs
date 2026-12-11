#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region FilteringPresetBuilder
	/// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the FilteringPreset collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class FilteringPresetBuilder<T> : ICollection<FilteringPreset> where T : class
    {
        #region Members
        private List<FilteringPreset> presets = new List<FilteringPreset>();
        #endregion // Members

        #region presets
        /// <summary>
		/// list of FilteringPreset objects 
        /// </summary>
        public List<FilteringPreset> Presets
        {
            get
            {
                return this.presets;
            }
        }
        #endregion //presets

		#region Preset
		/// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
		public FilteringPresetWrapper<T> Preset()
        {
			var filteringPresetWrapper = new FilteringPresetWrapper<T>();
			presets.Add(filteringPresetWrapper.Preset);
			return filteringPresetWrapper;
        }
		#endregion //Preset

		#region Overrides
		/// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<FilteringPreset> GetEnumerator()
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
        void ICollection<FilteringPreset>.Add(FilteringPreset s)
        {
            presets.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<FilteringPreset>.Clear()
        {
            presets.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<FilteringPreset>.Remove(FilteringPreset s)
        {
            return presets.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<FilteringPreset>.IsReadOnly
        {
            get
            {
                return false;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<FilteringPreset>.Count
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
        bool ICollection<FilteringPreset>.Contains(FilteringPreset s)
        {
            return presets.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<FilteringPreset>.CopyTo(FilteringPreset[] array, int arrayIndex)
        {
            presets.CopyTo(array, arrayIndex);
        }
        #endregion // Overrides
    }
    #endregion
}