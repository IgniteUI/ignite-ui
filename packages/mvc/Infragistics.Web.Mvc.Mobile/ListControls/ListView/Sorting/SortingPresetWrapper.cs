#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region SortingPresetWrapper
    /// <summary>
    /// class used to wrap the SortingPreset, so that methods with the same names as props can be exposed
    /// and we can configure the MVC mobile listView via Lambda expressions in the View
    /// </summary>
    public class SortingPresetWrapper<T> where T : class
    {
        #region Members
        private SortingPreset s = new SortingPreset();
        #endregion // Members

		#region Preset
		/// <summary>
        /// returns the wrapped ColumnFilteringSetting object
        /// </summary>
        public SortingPreset Preset
        {
            get
            {
                return s;
            }
        }
        #endregion // Setting

        #region Wrapped methods

        /// <summary>
		/// see SortingPreset.ShowGrouping
        /// </summary>
		/// <param name="showGrouping"></param>
        /// <returns></returns>
		public SortingPresetWrapper<T> ShowGrouping(bool showGrouping)
        {
			this.s.ShowGrouping = showGrouping;
            return this;
        }
		/// <summary>
		/// see SortingPreset.GroupComparerFunction
		/// </summary>
		/// <param name="groupComparerFunction">The name of the function</param>
		/// <returns></returns>
		public SortingPresetWrapper<T> GroupComparerFunction(string groupComparerFunction)
		{
			this.s.GroupComparerFunction = groupComparerFunction;
			return this;
		}
		/// <summary>
		/// see SortingPreset.GroupNameFunction
		/// </summary>
		/// <param name="groupNameFunction">The name of the function</param>
		/// <returns></returns>
		public SortingPresetWrapper<T> GroupNameFunction(string groupNameFunction)
		{
			this.s.GroupNameFunction = groupNameFunction;
			return this;
		}
		/// <summary>
		/// see SortingPreset.Text
		/// </summary>
		/// <param name="text"></param>
		/// <returns></returns>
		public SortingPresetWrapper<T> Text(string text)
		{
			this.s.Text = text;
			return this;
		}

		/// <summary>
		/// see SortingPresetWrapper.SortedFields
		/// </summary>
		/// <param name="fieldsBuilder"></param>
		/// <returns></returns>
		public SortingPresetWrapper<T> SortedFields(Action<SortingSortedFieldsBuilder<T>> fieldsBuilder)
		{
			var b = new SortingSortedFieldsBuilder<T>();
			fieldsBuilder(b);
			this.s.SortedFields = b.SortedFields;
			return this;
		}
        #endregion // wrapped methods
    }
    #endregion //SortingPresetWrapper
}