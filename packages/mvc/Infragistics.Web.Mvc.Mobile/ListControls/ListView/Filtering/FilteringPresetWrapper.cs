#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region FilteringPresetWrapper
    /// <summary>
    /// class used to wrap the FilteringPreset, so that methods with the same names as props can be exposed
	/// and we can configure the MVC mobile listView via Lambda expressions in the View
    /// </summary>
	public class FilteringPresetWrapper<T> where T : class
    {
        #region Members
        private FilteringPreset f = new FilteringPreset();
        #endregion

		#region Preset
		/// <summary>
        /// returns the wrapped FilteringPreset object
        /// </summary>
		public FilteringPreset Preset
        {
            get
            {
                return f;
            }
        }
        #endregion

        #region Chained methods

		/// <summary>
		/// see FilteringPresetWrapper.Text
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public FilteringPresetWrapper<T> Text(string text)
		{
			this.f.Text = text;
			return this;
		}

		/// <summary>
		/// see FilteringPresetWrapper.FilteredFields
		/// </summary>
		/// <param name="fieldsBuilder"></param>
		/// <returns></returns>
		public FilteringPresetWrapper<T> FilteredFields(Action<FilteringFilteredFieldsBuilder<T>> fieldsBuilder)
		{
			var b = new FilteringFilteredFieldsBuilder<T>();
			fieldsBuilder(b);
			this.f.FilteredFields = b.FilteredFields;
			return this;
		}
        #endregion

    }
    #endregion
}