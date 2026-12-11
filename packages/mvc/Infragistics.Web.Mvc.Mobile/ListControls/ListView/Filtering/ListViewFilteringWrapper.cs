#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewFilteringWrapper
    /// <summary>
    /// wrapper around ListViewFiltering, allows for chained calls and fluent syntax
    /// </summary>
	public class ListViewFilteringWrapper<T> where T : class
    {
        #region Members
		private ListViewFiltering f = new ListViewFiltering();
        #endregion // Members

        #region Chained methods
		/// <summary>
		/// <see cref="ListViewFiltering.Presets"/>
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> Presets(Action<FilteringPresetBuilder<T>> builder)
		{
			var b = new FilteringPresetBuilder<T>();
			builder(b);
			this.f.Presets = b.Presets;
			return this;
		}

        /// <summary>
        /// <see cref="ListViewFiltering.FilterExprUrlKey"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
		public ListViewFilteringWrapper<T> FilterExprUrlKey(string key)

        {
            f.FilterExprUrlKey = key;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewFiltering.CaseSensitive"/>
        /// </summary>
        /// <param name="caseSensitive"></param>
        /// <returns></returns>
		public ListViewFilteringWrapper<T> CaseSensitive(bool caseSensitive)
        {
            f.CaseSensitive = caseSensitive;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewFiltering.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
		public ListViewFilteringWrapper<T> Type(OpType type)
        {
            f.Type = type;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewFiltering.FilterState"/>
		/// </summary>
		/// <param name="filterState"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> FilterState(string filterState)
		{
			f.FilterState = filterState;
			return this;
		}


		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarEnabled"/>
		/// </summary>
		/// <param name="searchBarEnabled"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarEnabled(bool searchBarEnabled)
		{
			f.SearchBarEnabled = searchBarEnabled;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarPlaceHolder"/>
		/// </summary>
		/// <param name="searchBarPlaceHolder"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarPlaceHolder(string searchBarPlaceHolder)
		{
			f.SearchBarPlaceHolder = searchBarPlaceHolder;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarFields"/>
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarFields(Action<SearchBarFieldBuilder<T>> builder)
		{
			var b = new SearchBarFieldBuilder<T>();
			builder(b);
			this.f.SearchBarFields = b.SearchBarFields;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarFieldName"/>
		/// </summary>
		/// <param name="searchBarFieldName"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarFieldName(string searchBarFieldName)
		{
			f.SearchBarFieldName = searchBarFieldName;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarCondition"/>
		/// </summary>
		/// <param name="searchBarCondition"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarCondition(string searchBarCondition)
		{
			f.SearchBarCondition = searchBarCondition;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.SearchBarAllFieldsCondition"/>
		/// </summary>
		/// <param name="searchBarAllFieldsCondition"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> SearchBarAllFieldsCondition(string searchBarAllFieldsCondition)
		{
			f.SearchBarAllFieldsCondition = searchBarAllFieldsCondition;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewFiltering.FilterPresetsLabel"/>
		/// </summary>
		/// <param name="filterPresetsLabel"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> FilterPresetsLabel(string filterPresetsLabel)
		{
			f.FilterPresetsLabel = filterPresetsLabel;
			return this;
		}

		/// <summary>
		/// see FilteringPresetWrapper.FilteredFields
		/// </summary>
		/// <param name="fieldsBuilder"></param>
		/// <returns></returns>
		public ListViewFilteringWrapper<T> FilteredFields(Action<FilteringFilteredFieldsBuilder<T>> fieldsBuilder)
		{
			var b = new FilteringFilteredFieldsBuilder<T>();
			fieldsBuilder(b);
			f.FilteredFields = b.FilteredFields;
			return this;
		}



        #endregion //Chained methods

		#region reference to the ListViewFiltering object
		/// <summary>
		/// reference to the ListViewFiltering object
        /// </summary>
        public ListViewFiltering Filtering
        {
            get
            {
                return this.f;
            }
		}
		#endregion // reference to the ListViewFiltering object
	}
    #endregion //ListViewFilteringWrapper
}