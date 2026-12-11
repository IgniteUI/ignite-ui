#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewSortingWrapper
    /// <summary>
    /// wrapper around the list view sorting object
    /// </summary>
	public class ListViewSortingWrapper<T> where T : class
    {
        #region Members
        private ListViewSorting s = new ListViewSorting();
        #endregion //Members

        #region Chained Methods
        /// <summary>
        /// Sorting presets
        /// </summary>
        /// <param name="builder"></param>
        /// <returns></returns>
        public ListViewSortingWrapper<T> Presets(Action<SortingPresetBuilder<T>> builder)
        {
			var b = new SortingPresetBuilder<T>();
            builder(b);
            this.s.Presets = b.Presets;
            return this;
        }


        /// <summary>
        /// operation type 
        /// <see cref="ListViewSorting.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
		public ListViewSortingWrapper<T> Type(OpType type)
        {
            s.Type = type;
            return this;
        }

        /// <summary>
        /// case sensitive
        /// <see cref="ListViewSorting.CaseSensitive"/>
        /// </summary>
		/// <param name="caseSensitive"></param>
        /// <returns></returns>
		public ListViewSortingWrapper<T> CaseSensitive(bool caseSensitive)
        {
            s.CaseSensitive = caseSensitive;
            return this;
        }


        /// <summary>
        /// <see cref="ListViewSorting.SortUrlKey"/>
        /// </summary>
        /// <param name="sortUrlKey"></param>
        /// <returns></returns>
		public ListViewSortingWrapper<T> SortUrlKey(string sortUrlKey)
        {
            s.SortUrlKey = sortUrlKey;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewSorting.SortUrlKeyAscValue"/>
        /// </summary>
        /// <param name="sortUrlKeyAscValue"></param>
        /// <returns></returns>
		public ListViewSortingWrapper<T> SortUrlAscValueKey(string sortUrlKeyAscValue)
        {
            s.SortUrlKeyAscValue = sortUrlKeyAscValue;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewSorting.SortUrlKeyDescValue"/>
        /// </summary>
        /// <param name="sortUrlKeyDescValue"></param>
        /// <returns></returns>
		public ListViewSortingWrapper<T> SortUrlKeyDescValue(string sortUrlKeyDescValue)
        {
            s.SortUrlKeyDescValue = sortUrlKeyDescValue;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewSorting.SortState"/>
		/// </summary>
		/// <param name="sortState"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> SortState(string sortState)
		{
			s.SortState = sortState;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.AutoGenerateSortPresets"/>
		/// </summary>
		/// <param name="autoGenerateSortPresets"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> AutoGenerateSortPresets(bool autoGenerateSortPresets)
		{
			s.AutoGenerateSortPresets = autoGenerateSortPresets;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.ShowGrouping"/>
		/// </summary>
		/// <param name="showGrouping"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> ShowGrouping(bool showGrouping)
		{
			s.ShowGrouping = showGrouping;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.GroupComparerFunction"/>
		/// </summary>
		/// <param name="groupComparerFunction">The name of the function</param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> GroupComparerFunction(string groupComparerFunction)
		{
			s.GroupComparerFunction = groupComparerFunction;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.GroupNameFunction"/>
		/// </summary>
		/// <param name="groupNameFunction">The name of the function</param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> GroupNameFunction(string groupNameFunction)
		{
			s.GroupNameFunction = groupNameFunction;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.DividerTemplate"/>
		/// </summary>
		/// <param name="dividerTemplate"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> DividerTemplate(string dividerTemplate)
		{
			s.DividerTemplate = dividerTemplate;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.DividerTemplateContainerSelector"/>
		/// </summary>
		/// <param name="dividerTemplateContainerSelector"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> DividerTemplateContainerSelector(string dividerTemplateContainerSelector)
		{
			s.DividerTemplateContainerSelector = dividerTemplateContainerSelector;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.SortPresetsLabel"/>
		/// </summary>
		/// <param name="sortPresetsLabel"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> SortPresetsLabel(string sortPresetsLabel)
		{
			s.SortPresetsLabel = sortPresetsLabel;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewSorting.SortedFields"/>
		/// </summary>
		/// <param name="fieldsBuilder"></param>
		/// <returns></returns>
		public ListViewSortingWrapper<T> SortedFields(Action<SortingSortedFieldsBuilder<T>> fieldsBuilder)
		{
			var b = new SortingSortedFieldsBuilder<T>();
			fieldsBuilder(b);
			this.s.SortedFields = b.SortedFields;
			return this;
		}

		/// <summary>
		/// Sets the PageCaptionModel model <see cref="PageCaptionModel.FixedOptions"/>.
		/// </summary>
		/// <param name="builder">The PageCaptionModel FixedOptions.</param>
		/// <returns>self</returns>
		public ListViewSortingWrapper<T> GroupingSettings(Action<GroupingSettingsWrapper> builder)
		{
			var b = new GroupingSettingsWrapper();
			builder(b);
			this.s.GroupingSettings = b.GroupingSettings;
			return this;
		}

        #endregion // Chained Methods

        #region Reference to ListViewSorting
        /// <summary>
        /// <see cref="ListViewSorting"/>
        /// </summary>
        public ListViewSorting Sorting
        {
            get
            {
                return this.s;
            }
        }
        #endregion // Reference to ListViewSorting
    }
    #endregion //ListViewSortingWrapper
}