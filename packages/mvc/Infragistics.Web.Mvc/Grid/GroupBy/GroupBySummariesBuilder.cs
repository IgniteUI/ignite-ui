using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// expression builder for groupby summaries
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GroupBySummariesBuilder<T> : ICollection<GroupBySummary> where T : class
    {
        #region Members
        private List<GroupBySummary> summaries = new List<GroupBySummary>();
        #endregion

        #region Summaries
        /// <summary>
        /// list of custom summaries
        /// </summary>
        public List<GroupBySummary> Summaries
        {
            get
            {
                return this.summaries;
            }
        }
        #endregion // Summaries

        #region  Chained Methods
        /// <summary>
        /// returns an object of GroupByColumnSettingWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public GroupBySummaryWrapper Summary()
        {
            var summaryWrapper = new GroupBySummaryWrapper();
            summaries.Add(summaryWrapper.Summary);
            return summaryWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<GroupBySummary> GetEnumerator()
        {
            return summaries.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return summaries.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<GroupBySummary>.Add(GroupBySummary s)
        {
            summaries.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<GroupBySummary>.Clear()
        {
            summaries.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<GroupBySummary>.Remove(GroupBySummary s)
        {
            return summaries.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<GroupBySummary>.IsReadOnly
        {
            get
            {
                return false;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<GroupBySummary>.Count
        {
            get
            {
                return summaries.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<GroupBySummary>.Contains(GroupBySummary s)
        {
            return summaries.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<GroupBySummary>.CopyTo(GroupBySummary[] array, int arrayIndex)
        {
            summaries.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
}