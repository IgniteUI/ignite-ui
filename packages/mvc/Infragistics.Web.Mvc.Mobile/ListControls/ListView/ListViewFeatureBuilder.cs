#region usings
using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewFeatureBuilder
    /// <summary>
    /// builder class allowing fluent syntax for list view features such as load on demand, sorting, filtering, etc. 
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ListViewFeatureBuilder<T>: ICollection<ListViewFeature> where T : class
    {
        #region Members
        private List<ListViewFeature> features = new List<ListViewFeature>();
        #endregion // Members

        #region Features access
        /// <summary>
        /// paging constructor
        /// </summary>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper LoadOnDemand()
        {
			var pagingWrapper = new ListViewLoadOnDemandWrapper();
            features.Add(pagingWrapper.LoadOnDemand);
            return pagingWrapper;
        }

        /// <summary>
        /// Configure the Sorting feature. 
        /// </summary>
        /// <returns></returns>
		public ListViewSortingWrapper<T> Sorting()
        {
			var sortingWrapper = new ListViewSortingWrapper<T>();
            features.Add(sortingWrapper.Sorting);
            return sortingWrapper;
        }
        /// <summary>
        /// configure the Filtering feature
        /// </summary>
        /// <returns></returns>
		public ListViewFilteringWrapper<T> Filtering()
        {
			var filteringWrapper = new ListViewFilteringWrapper<T>();
            features.Add(filteringWrapper.Filtering);
            return filteringWrapper;
        }

        #endregion


        #region Overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<ListViewFeature> GetEnumerator()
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
        void ICollection<ListViewFeature>.Add(ListViewFeature f)
        {
            features.Add(f);
        }
        /// <summary>
        /// 
        /// </summary>
        void ICollection<ListViewFeature>.Clear()
        {
            features.Clear();
        }
        /// <summary>
        /// 
        /// </summary>
        public List<ListViewFeature> Features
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
        bool ICollection<ListViewFeature>.Remove(ListViewFeature f)
        {
            return features.Remove(f);
        }
        /// <summary>
        /// 
        /// </summary>
        bool ICollection<ListViewFeature>.IsReadOnly
        {
            get
            {

                return false;

            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<ListViewFeature>.Count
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
        bool ICollection<ListViewFeature>.Contains(ListViewFeature f)
        {
            return features.Contains(f);
        }
        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<ListViewFeature>.CopyTo(ListViewFeature[] array, int arrayIndex)
        {
            features.CopyTo(array, arrayIndex);
        }
        #endregion

    }
    #endregion //ListViewFeatureBuilder
}
