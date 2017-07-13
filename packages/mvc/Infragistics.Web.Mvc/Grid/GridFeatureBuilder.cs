#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region GridFeatureBuilder
    /// <summary>
    /// builder class allowing fluent syntax for grid features such as paging, sorting, filtering, etc. 
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GridFeatureBuilder<T>: ICollection<GridFeature> where T : class
    {
        #region Members
		/// <summary>
		/// list of grid features
		/// </summary>
        protected List<GridFeature> features = new List<GridFeature>();
        #endregion // Members

        #region Features access
        /// <summary>
        /// paging constructor
        /// </summary>
        /// <returns></returns>
        public GridPagingWrapper Paging()
        {
            var pagingWrapper = new GridPagingWrapper();
            features.Add(pagingWrapper.Paging);
            return pagingWrapper;
        }

        /// <summary>
        /// Configure the Sorting feature. 
        /// </summary>
        /// <returns></returns>
        public GridSortingWrapper Sorting()
        {
            var sortingWrapper = new GridSortingWrapper();
            features.Add(sortingWrapper.Sorting);
            return sortingWrapper;
        }
        /// <summary>
        /// configure the Filtering feature
        /// </summary>
        /// <returns></returns>
        public GridFilteringWrapper Filtering()
        {
            var filteringWrapper = new GridFilteringWrapper();
            features.Add(filteringWrapper.Filtering);
            return filteringWrapper;
        }

        /// <summary>
        /// configure the Updating feature
        /// </summary>
        /// <returns></returns>
        public GridUpdatingWrapper Updating()
        {
            var updatingWrapper = new GridUpdatingWrapper();
            features.Add(updatingWrapper.Updating);
            return updatingWrapper;
        }

        /// <summary>
        /// configure the Selection/Activation feature
        /// </summary>
        /// <returns></returns>
        public GridSelectionWrapper Selection()
        {
            var selectionWrapper = new GridSelectionWrapper();
            features.Add(selectionWrapper.Selection);
            return selectionWrapper;
        }

        /// <summary>
        /// configure the Tooltips feature
        /// </summary>
        /// <returns></returns>
        public GridTooltipsWrapper Tooltips()
        {
            var tooltipsWrapper = new GridTooltipsWrapper();
            features.Add(tooltipsWrapper.Tooltips);
            return tooltipsWrapper;
        }

        /// <summary>
        /// configure the RowSelectors feature
        /// </summary>
        /// <returns></returns>
        public GridRowSelectorsWrapper RowSelectors()
        {
            var rowSelectorsWrapper = new GridRowSelectorsWrapper();
            features.Add(rowSelectorsWrapper.RowSelectors);
            return rowSelectorsWrapper;
        }

        /// <summary>
        /// configure the CellMerging feature
        /// </summary>
        /// <returns></returns>
        public GridCellMergingWrapper CellMerging()
        {
            var cellMergingWrapper = new GridCellMergingWrapper();
			features.Add(cellMergingWrapper.CellMerging);
			return cellMergingWrapper;
        }

		/// <summary>
		/// configure the ColumnMoving feature
		/// </summary>
		/// <returns></returns>
		public GridColumnMovingWrapper ColumnMoving()
		{
			var columnMovingWrapper = new GridColumnMovingWrapper();
			features.Add(columnMovingWrapper.ColumnMoving);
			return columnMovingWrapper;
		}

		/// <summary>
		/// configure the Responsive feature
		/// </summary>
		/// <returns></returns>
		public GridResponsiveWrapper Responsive()
		{
			var responsiveWrapper = new GridResponsiveWrapper();
			features.Add(responsiveWrapper.GridResponsive);
			return responsiveWrapper;
		}

        /// <summary>
        /// configure the ColumnFixing feature
        /// </summary>
        /// <returns></returns>
        public GridColumnFixingWrapper ColumnFixing()
        {
            var columnFixingWrapper = new GridColumnFixingWrapper();
            features.Add(columnFixingWrapper.ColumnFixing);
            return columnFixingWrapper;
        }

        /// <summary>
        /// configure the Resizing feature
        /// </summary>
        /// <returns></returns>
        public GridResizingWrapper Resizing()
        {
            var resizingWrapper = new GridResizingWrapper();
            features.Add(resizingWrapper.Resizing);
            return resizingWrapper;
        }

        /// <summary>
        /// configure the Hiding feature
        /// </summary>
        /// <returns></returns>
        public GridHidingWrapper Hiding()
        {
            var hidingWrapper = new GridHidingWrapper();
            features.Add(hidingWrapper.Hiding);
            return hidingWrapper;
        }

        /// <summary>
        /// configure the Summaries feature
        /// </summary>
        /// <returns></returns>
        public GridSummariesWrapper Summaries()
        {
            var summariesWrapper = new GridSummariesWrapper();
            features.Add(summariesWrapper.Summaries);
            return summariesWrapper;
        }
        /// <summary>
        /// configure the MultiColumn headers feature
        /// </summary>
        /// <returns></returns>
        public GridMultiColumnHeadersWrapper MultiColumnHeaders()
        {
            var multiColumnHeadersWrapper = new GridMultiColumnHeadersWrapper();
            features.Add(multiColumnHeadersWrapper.MultiColumns);
            return multiColumnHeadersWrapper;
        }

        /// <summary>
        /// configure the AppendRowsOnDemand feature
        /// </summary>
        /// <returns></returns>
        public GridAppendRowsOnDemandWrapper AppendRowsOnDemand()
        {
            var gridLoadOnDemandWrapper = new GridAppendRowsOnDemandWrapper();
            features.Add(gridLoadOnDemandWrapper.AppendRowsOnDemand);
            return gridLoadOnDemandWrapper;
        }
        #endregion

        #region Grid GroupBy
        /// <summary>
        /// configure the GroupBy feature
        /// </summary>
        /// <returns></returns>
        public GridGroupByWrapper GroupBy()
        {
            var groupByWrapper = new GridGroupByWrapper();
            features.Add(groupByWrapper.GroupBy);
            return groupByWrapper;
        }
        #endregion

        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<GridFeature> GetEnumerator()
        {
            return features.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return features.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="f"></param>
        void ICollection<GridFeature>.Add(GridFeature f)
        {
            features.Add(f);
        }
        /// <summary>
        /// 
        /// </summary>
        void ICollection<GridFeature>.Clear()
        {
            features.Clear();
        }
        /// <summary>
        /// 
        /// </summary>
        public List<GridFeature> Features
        {
            get
            {
                return this.features;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="f"></param>
        /// <returns></returns>
        bool ICollection<GridFeature>.Remove(GridFeature f)
        {
            return features.Remove(f);
        }
        /// <summary>
        /// 
        /// </summary>
        bool ICollection<GridFeature>.IsReadOnly
        {
            get
            {

                return false;

            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<GridFeature>.Count
        {
            get
            {
                return features.Count;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="f"></param>
        /// <returns></returns>
        bool ICollection<GridFeature>.Contains(GridFeature f)
        {
            return features.Contains(f);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<GridFeature>.CopyTo(GridFeature[] array, int arrayIndex)
        {
            features.CopyTo(array, arrayIndex);
        }
        #endregion

    }
    #endregion //GridFeatureBuilder
}
