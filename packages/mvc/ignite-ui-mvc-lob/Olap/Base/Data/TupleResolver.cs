using System;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Core;

namespace Infragistics.Olap.Data.Base
{
    using System.Collections.Generic;
#if TINYCLR
    using System.IGLinq;
#else
    using System.Linq;
#endif
    /// <summary>
    /// Provides an access to tuples and relationships between the members within an <see cref="IResultAxis"/>
    /// </summary>
    public class TupleResolver : PositionResolver<string, object>
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="TupleResolver"/> class.
        /// </summary>
        /// <param name="tuples">The tuples this instance is working with.</param>
        /// <param name="membersCount">The count of members in each tuple.</param>
        /// <param name="supportsMembersHierarchy">The value passed to constructor of <see cref="TupleIndexInfo"/> when <see cref="RootTupleIndexInfo"/> is initialized.</param>
        internal TupleResolver(IEnumerable<Tuple> tuples, int membersCount) :
            base(tuples, membersCount)
        {
        }
        
        /// <summary>
        /// Gets the number of members in a tuple.
        /// </summary>
        public int MembersCount { get { return base.PositionSize;  } }

        /// <summary>
        /// Gets the root <see cref="TupleIndexInfo"/> item.
        /// </summary>
        public TupleIndexInfo RootTupleIndexInfo
        {
            get { return (TupleIndexInfo)base.RootPositionInfo; }
        }

        /// <summary>
        /// Resolves the parent member of specified tuple member.
        /// </summary>
        /// <param name="member">The member whose parent is resolved.</param>
        /// <returns>The parent tuple member.</returns>
        public IMember ResolveParentTupleMember(IMember member)
        {
            int parentTupleIndex;
            return (IMember)base.ResolveParentPositionItem((Member)member, out parentTupleIndex);
        }

        /// <summary>
        /// Resolves the parent member of specified tuple member.
        /// </summary>
        /// <param name="member">The member whose parent is resolved.</param>
        /// <param name="parentTupleIndex">Index of the tuple where parent member participates.</param>
        /// <returns>
        /// The parent tuple member.
        /// </returns>
        public IMember ResolveParentTupleMember(IMember member, out int parentTupleIndex)
        {
            return (IMember)base.ResolveParentPositionItem((Member)member, out parentTupleIndex);
        }

        /// <summary>
        /// Determines whether the specified tuple member is expanded in the context of <see cref="TupleResolver.Positions"/>. collection.
        /// </summary>
        /// <param name="tupleMember">The tuple member.</param>
        /// <returns><c>true</c> if the member is expanded; <c>false</c> if the member is collapsed; <c>null</c> this <see cref="IMember.Tuple"/> does not belong to <see cref="Tuples"/> collection.</returns>
        public bool? IsMemberExpanded(IMember tupleMember)
        {
            return base.IsMemberExpanded((Member) tupleMember);
        }        
        
        /// <summary>
        /// Gets the index of the specified tuple.
        /// </summary>
        /// <param name="tuple">The tuple.</param>
        /// <returns>The index of tuple in <see cref="Tuples"/> collection.</returns>
        public int GetTupleIndex(ITuple tuple)
        {
            return base.GetPositionIndex((Tuple) tuple);
        }

        /// <summary>
        /// Gets the index of the specified tuple.
        /// </summary>
        /// <param name="tuple">The tuple.</param>
        public void GetTupleIndexAsync(ITuple tuple)
        {
            base.GetPositionIndexAsync((Tuple)tuple);
        }

        /// <summary>
        /// Gets the member children tuples indexes.
        /// </summary>
        /// <param name="areaItems">The area items.</param>
        /// <param name="tupleMember">The tuple member.</param>
        /// <param name="sortDirection">The sort direction.</param>
        /// <returns></returns>
        internal IEnumerable<int> GetMemberChildTuplesIndexes(IList<IAreaItemViewModel> areaItems, IMember tupleMember, ListSortDirection sortDirection)
        {
            if (this.RootTupleIndexInfo.Count == 0)
            {
                return null;
            }

            PositionItemInfo<string, object> indexInfo = this.RootTupleIndexInfo;

            int index = tupleMember.Tuple.Members.IndexOf(tupleMember);
            for (int i = 0; i < index; i++)
            {
                PositionItemInfo<string, object> nextTupleIndexInfo;
                if (indexInfo.TryGetValue(tupleMember.Tuple.Members[i].UniqueName, out nextTupleIndexInfo))
                {
                    //if (nextTupleIndexInfo.HierarchyDepth == i)
                    //{
                    //    // stop here because we are interested in getting 
                    //    // the TupleIndexInfo that is currenly checked
                    //    break;
                    //}

                    indexInfo = nextTupleIndexInfo;
                }
                else
                {
                    indexInfo = null;
                    break;
                }
            }

            if (indexInfo == null)
            {
                return null;
            }

            if (!indexInfo.ContainsKey(tupleMember.UniqueName))
            {
                return null;
            }

            IList<int> resultList = new List<int>();
            this.GetMemberChildTuplesIndexes(areaItems, tupleMember.UniqueName, indexInfo, resultList);

            if (sortDirection == ListSortDirection.Descending)
            {
                return resultList.OrderByDescending(tupleIndex => tupleIndex);
            }

            return resultList.OrderBy(tupleIndex => tupleIndex);
        }

        protected override PositionItemInfo<string, object> ResolverRootPositionInfo(int positionSize)
        {
            return new TupleIndexInfo(null, -1, -1, positionSize);
        }

        private void GetMemberChildTuplesIndexes(IList<IAreaItemViewModel> areaItems, string parentUniqueName, PositionItemInfo<string, object> indexInfo, IList<int> resultList)
        {
            foreach (TupleIndexInfo tupleIndexInfo in indexInfo.Values.Where(tii => tii.ParentKey == parentUniqueName))
            {
                if (tupleIndexInfo.Count == 0)
                {
                    // add the bottom most indexes only
                    resultList.Add(tupleIndexInfo.PositionIndex);
                }
                else
                {
                    this.FillMemberTuplesIndexes(areaItems, tupleIndexInfo, resultList);
                }

                IFilterViewModel filterViewModel = (IFilterViewModel)areaItems[tupleIndexInfo.HierarchyDepth];
                ILevel level = filterViewModel.Hierarchy.Levels[tupleIndexInfo.MemberLevelDepth];
                IMember member;
                if (!level.TryGetMember(tupleIndexInfo.Key, out member))
                {
                    continue;
                }

                IFilterMember filterMember = filterViewModel.GetFilterMember(member);
                if (filterMember == null || !filterMember.IsExpanded)
                {
                    continue;
                }

                if (tupleIndexInfo.MemberLevelDepth < indexInfo.PositionItemDepthMax)
                {
                    this.GetMemberChildTuplesIndexes(areaItems, tupleIndexInfo.Key, indexInfo, resultList);
                }
            }
        }

        private void FillMemberTuplesIndexes(IList<IAreaItemViewModel> areaItems, TupleIndexInfo indexInfo, IList<int> resultList)
        {
            foreach (TupleIndexInfo tupleIndexInfo in indexInfo.Values.Where(tii => tii.ParentKey == string.Empty))
            {
                // TupleIndexInfo tupleIndexInfo = indexInfo.Values.First(tii => tii.ParentKey == string.Empty);
                if (tupleIndexInfo.Count == 0)
                {
                    // add the bottom most indexes only
                    resultList.Add(tupleIndexInfo.PositionIndex);
                }
                else
                {
                    this.FillMemberTuplesIndexes(areaItems, tupleIndexInfo, resultList);
                }

                if (tupleIndexInfo.MemberLevelDepth < indexInfo.PositionItemDepthMax)
                {
                    this.GetMemberChildTuplesIndexes(areaItems, tupleIndexInfo.Key, indexInfo, resultList);
                }

            }
        }
    }
}