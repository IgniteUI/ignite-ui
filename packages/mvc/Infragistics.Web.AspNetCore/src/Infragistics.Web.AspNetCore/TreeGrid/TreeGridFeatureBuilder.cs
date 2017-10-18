#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;

#endregion // usings

namespace Infragistics.Web.Mvc
{
	#region TreeGridFeatureBuilder
	/// <summary>
	/// builder class allowing fluent syntax for grid features such as paging, sorting, filtering, etc. 
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class TreeGridFeatureBuilder<T> : GridFeatureBuilder<T> where T : class
	{
		#region Features access

		/// <summary>
		/// configure the Filtering feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridFilteringWrapper Filtering()
		{
			var filteringWrapper = new TreeGridFilteringWrapper();
			features.Add(filteringWrapper.Filtering);
			return filteringWrapper;
		}
		/// <summary>
		/// configure the Sorting feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridSortingWrapper Sorting()
		{
			var sortingWrapper = new TreeGridSortingWrapper();
			features.Add(sortingWrapper.Sorting);
			return sortingWrapper;
		}
		/// <summary>
		/// configure the Paging feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridPagingWrapper Paging()
		{
			var pagingWrapper = new TreeGridPagingWrapper();
			features.Add(pagingWrapper.Paging);
			return pagingWrapper;
		}

		/// <summary>
		/// configure the Resizing feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridResizingWrapper Resizing()
		{
			var resizingWrapper = new TreeGridResizingWrapper();
			features.Add(resizingWrapper.Resizing);
			return resizingWrapper;
		}

		/// <summary>
		/// configure the ColumnMoving feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridColumnMovingWrapper ColumnMoving()
		{
			var resizingWrapper = new TreeGridColumnMovingWrapper();
			features.Add(resizingWrapper.ColumnMoving);
			return resizingWrapper;
		}

		/// <summary>
		/// configure the RowSelectors feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridRowSelectorsWrapper RowSelectors()
		{
			var rowSelectorsWrapper = new TreeGridRowSelectorsWrapper();
			features.Add(rowSelectorsWrapper.RowSelectors);
			return rowSelectorsWrapper;
		}
		/// <summary>
		/// configure the Selection feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridSelectionWrapper Selection()
		{
			var selectionWrapper = new TreeGridSelectionWrapper();
			features.Add(selectionWrapper.Selection);
			return selectionWrapper;
		}

        /// <summary>
		/// configure the Updating feature
		/// </summary>
		/// <returns></returns>
		public new TreeGridUpdatingWrapper Updating()
        {
            var updatingWrapper = new TreeGridUpdatingWrapper();
            features.Add(updatingWrapper.Updating);
            return updatingWrapper;
        }

        #endregion

        #region Overrides

        #endregion

    }
	#endregion //TreeGridFeatureBuilder
}
