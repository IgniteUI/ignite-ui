using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// expression builder for groupby groupSummaries
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GroupByGroupSummariesBuilder<T> : ICollection<GroupByGroupSummary> where T : class
    {
        #region Members
        private List<GroupByGroupSummary> groupSummaries = new List<GroupByGroupSummary>();
        #endregion

        #region GroupSummaries
        /// <summary>
        /// List of custom group summaries
        /// </summary>
        public List<GroupByGroupSummary> GroupSummaries
        {
            get
            {
                return this.groupSummaries;
            }
        }
        #endregion // GroupSummaries

        #region  Chained Methods
        /// <summary>
        /// returns an object of GroupByGroupSummaryWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public GroupByGroupSummaryWrapper GroupSummary()
        {
            var groupSummaryWrapper = new GroupByGroupSummaryWrapper();
            groupSummaries.Add(groupSummaryWrapper.GroupSummary);
            return groupSummaryWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<GroupByGroupSummary> GetEnumerator()
        {
            return groupSummaries.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return groupSummaries.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<GroupByGroupSummary>.Add(GroupByGroupSummary s)
        {
            groupSummaries.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<GroupByGroupSummary>.Clear()
        {
            groupSummaries.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<GroupByGroupSummary>.Remove(GroupByGroupSummary s)
        {
            return groupSummaries.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<GroupByGroupSummary>.IsReadOnly
        {
            get
            {
                return false;
            }
        }
        /// <summary>
        /// 
        /// </summary>
        int ICollection<GroupByGroupSummary>.Count
        {
            get
            {
                return groupSummaries.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<GroupByGroupSummary>.Contains(GroupByGroupSummary s)
        {
            return groupSummaries.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<GroupByGroupSummary>.CopyTo(GroupByGroupSummary[] array, int arrayIndex)
        {
            groupSummaries.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
}