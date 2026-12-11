using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    public class PositionResolver<TKey, TSortKey> where TKey : class
    {
        private int _registeredPositionsCount = 0;
        private PositionItemInfo<TKey, TSortKey> _rootPositionInfo;
        private TKey _rootTupleInfoKey;
        private TKey _rootTupleInfoParentKey;
        
        /// <summary>
        /// Initializes a new instance of the <see cref="PositionResolver{TKey,TSortKey}"/> class.
        /// </summary>
        /// <param name="positions">The list of positions this instance is working with.</param>
        /// <param name="positionSize">The number of the items in a position.</param>
        internal PositionResolver(IEnumerable<IPosition<TKey, TSortKey>> positions, int positionSize)
        {
            this.Positions = positions.ToList();
            this.PositionSize = positionSize;
        }

        /// <summary>
        /// Occurs when asynchronous operation of getting index of position is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> GetPositionIndexCompleted;

        /// <summary>
        /// Gets the list of the positions this instance is working with.
        /// </summary>
        public List<IPosition<TKey, TSortKey>> Positions { get; private set; }

        /// <summary>
        /// Gets the number of the items in a position.
        /// </summary>
        public int PositionSize { get; private set; }

        /// <summary>
        /// Gets the root <see cref="PositionItemInfo{TKey,TSortKey}"/> item.
        /// </summary>
        public PositionItemInfo<TKey, TSortKey> RootPositionInfo
        {
            get
            {
                if (this._rootPositionInfo == null)
                {
                    this._rootPositionInfo = this.ResolverRootPositionInfo(this.PositionSize);
                }

                return this._rootPositionInfo;
            }
        }

        protected virtual PositionItemInfo<TKey, TSortKey> ResolverRootPositionInfo(int positionSize)
        {
            return new PositionItemInfo<TKey, TSortKey>(null, -1, -1, positionSize);
        }

        /// <summary>
        /// Gets a value indicating whether this instance has unregisterd positions.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has unregisterd positions; otherwise, <c>false</c>.
        /// </value>
        public bool HasUnregisterdPositions
        {
            get
            {
                return this._registeredPositionsCount < this.Positions.Count;
            }
        }

        /// <summary>
        /// Registers all position items found in <see cref="Positions"/> collection.
        /// </summary>
        public void CompleteRegisterPositions()
        {
            if (this.HasUnregisterdPositions)
            {
                this.RegisterAndGetPositionIndex(null);
            }
        }

        /// <summary>
        /// Resolves the parent member of specified position item.
        /// </summary>
        /// <param name="positionItem">The position item whose parent is resolved.</param>
        /// <param name="parentPositionIndex">Index of the parent position.</param>
        /// <returns>
        /// The parent position item.
        /// </returns>
        public IPositionItem<TKey, TSortKey> ResolveParentPositionItem(IPositionItem<TKey, TSortKey> positionItem, out int parentPositionIndex)
        {
            parentPositionIndex = -1;
            IHierarchicalPositionItem<TKey, TSortKey> hierarchicalPosition =
                positionItem as IHierarchicalPositionItem<TKey, TSortKey>;
            if (hierarchicalPosition == null || hierarchicalPosition.ParentKey == null)
            {
                return null;
            }

            int memberIndex = hierarchicalPosition.Position.IndexOf(hierarchicalPosition);
            TKey[] keys = new TKey[hierarchicalPosition.Position.ItemsCount];
            for (int i = 0; i < hierarchicalPosition.Position.ItemsCount; i++)
            {
                keys[i] = hierarchicalPosition.Position[i].Key;
            }

            keys[memberIndex] = hierarchicalPosition.ParentKey;

            parentPositionIndex = this.RootPositionInfo.GetIndex(keys);
            if (parentPositionIndex == -1)
            {
                return null;
            }

            IPosition<TKey, TSortKey> parentPosition = this.Positions[parentPositionIndex];
            IPositionItem<TKey, TSortKey> parentMember = parentPosition[memberIndex];
            return parentMember;
        }

        public PositionItemInfo<TKey, TSortKey> GetHostPositionItemInfo(IPosition<TKey, TSortKey> position, int positionItemIndex)
        {
            PositionItemInfo<TKey, TSortKey> indexInfo = this.RootPositionInfo;
            IPositionItem<TKey, TSortKey> positionItem = position[positionItemIndex];
            for (int i = 0; i < positionItemIndex; i++)
            {
                PositionItemInfo<TKey, TSortKey> nextPositionItemInfo;
                if (indexInfo.TryGetValue(position[i].Key, out nextPositionItemInfo))
                {
                    indexInfo = nextPositionItemInfo;
                }
                else
                {
                    indexInfo = null;
                    break;
                }
            }

            if (indexInfo == null)
            {
                // this position item does not belong to this axis
                return null;
            }

            if (!indexInfo.ContainsKey(positionItem.Key))
            {
                return null;
            }

            return indexInfo;
        }

        /// <summary>
        /// Gets the member children tuples indexes.
        /// </summary>
        /// <param name="positionItem">The tuple member.</param>
        /// <param name="sortDirection">The sort direction.</param>
        /// <returns></returns>
        internal IEnumerable<int> GetChildPositionsIndexes(IPositionItem<TKey, TSortKey> positionItem, ListSortDirection sortDirection)
        {
            if (this.RootPositionInfo.Count == 0)
            {
                return null;
            }

            PositionItemInfo<TKey, TSortKey> indexInfo = this.RootPositionInfo;

            int index = positionItem.Position.IndexOf(positionItem);
            for (int i = 0; i < index; i++)
            {
                PositionItemInfo<TKey, TSortKey> nextPositionItemInfo;
                if (indexInfo.TryGetValue(positionItem.Position[i].Key, out nextPositionItemInfo))
                {
                    //if (nextTupleIndexInfo.HierarchyDepth == i)
                    //{
                    //    // stop here because we are interested in getting 
                    //    // the TupleIndexInfo that is currenly checked
                    //    break;
                    //}

                    indexInfo = nextPositionItemInfo;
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

            if (!indexInfo.ContainsKey(positionItem.Key))
            {
                return null;
            }

            List<int> resultList = new List<int>();
            this.GetChildPositionsIndexes(positionItem.Key, indexInfo, resultList);

            if (sortDirection == ListSortDirection.Descending)
            {
                resultList.Sort(
                    (x, y) =>
                        {
                            if (x == y)
                            {
                                return 0;
                            }

                            if (x > y)
                            {
                                return -1;
                            }

                            return 1;
                        });

                return resultList;
            }

            resultList.Sort(
                    (x, y) =>
                    {
                        if (x == y)
                        {
                            return 0;
                        }

                        if (x > y)
                        {
                            return 1;
                        }

                        return -1;
                    });

            return resultList;
            //return resultList.OrderBy(tupleIndex => tupleIndex);
        }

        private void GetChildPositionsIndexes(TKey parentUniqueName, PositionItemInfo<TKey, TSortKey> indexInfo, IList<int> resultList)
        {
            foreach (PositionItemInfo<TKey, TSortKey> positionInfo in indexInfo.Values.Where(tii => parentUniqueName.Equals(tii.ParentKey)))
            {
                if (positionInfo.Count == 0)
                {
                    // add the bottom most indexes only
                    resultList.Add(positionInfo.PositionIndex);
                }
                else
                {
                    this.FillMemberTuplesIndexes(positionInfo, resultList);
                }

                if (!positionInfo.IsExpanded)
                {
                    continue;
                }                

                if (positionInfo.PositionItemDepth < indexInfo.PositionItemDepthMax)
                {
                    this.GetChildPositionsIndexes(positionInfo.Key, indexInfo, resultList);
                }
            }
        }

        private void FillMemberTuplesIndexes(PositionItemInfo<TKey, TSortKey> indexInfo, IList<int> resultList)
        {
            foreach (PositionItemInfo<TKey, TSortKey> positionItemInfo in indexInfo.Values.Where(tii => tii.ParentKey == null))
            {
                // TupleIndexInfo tupleIndexInfo = indexInfo.Values.First(tii => tii.ParentKey == string.Empty);
                if (positionItemInfo.Count == 0)
                {
                    // add the bottom most indexes only
                    resultList.Add(positionItemInfo.PositionIndex);
                }
                else
                {
                    this.FillMemberTuplesIndexes(positionItemInfo, resultList);
                }

                if (!positionItemInfo.IsExpanded)
                {
                    continue;
                }

                if (positionItemInfo.PositionItemDepth < indexInfo.PositionItemDepthMax)
                {
                    this.GetChildPositionsIndexes(positionItemInfo.Key, indexInfo, resultList);
                }
            }
        }

        public IEnumerable<PositionItemInfo<TKey, TSortKey>> GetChildren(IPosition<TKey, TSortKey> position, int positionItemIndex)
        {
            if (this.HasUnregisterdPositions)
            {
                this.CompleteRegisterPositions();
            }

            PositionItemInfo<TKey, TSortKey> indexInfo = this.GetHostPositionItemInfo(position, positionItemIndex);
            IPositionItem<TKey, TSortKey> positionItem = position[positionItemIndex];

            return indexInfo.Values.Where(pi => positionItem.Key.Equals(pi.ParentKey));
        }

        /// <summary>
        /// Determines whether the specified position item has children items in the context of <see cref="Positions"/>. collection.
        /// </summary>
        /// <param name="positionItem">The position item.</param>
        /// <returns><c>true</c> if the member is expanded; <c>false</c> if the member is collapsed; <c>null</c> this <see cref="IPositionItem{TKey,TSortKey}.Position"/> does not belong to <see cref="Positions"/> collection.</returns>
        public bool? IsMemberExpanded(IPositionItem<TKey, TSortKey> positionItem)
        {
            if (this.HasUnregisterdPositions)
            {
                this.CompleteRegisterPositions();
            }

            int positionIndex = this.GetPositionIndex(positionItem.Position);
            if (positionIndex == -1 || this.RootPositionInfo.Count == 0)
            {
                return null;
            }

            int index = positionItem.Position.IndexOf(positionItem);
            PositionItemInfo<TKey, TSortKey> indexInfo = this.RootPositionInfo;
            for (int i = 0; i < index; i++)
            {
                PositionItemInfo<TKey, TSortKey> nextPositionItemInfo;
                if (indexInfo.TryGetValue(positionItem.Position[i].Key, out nextPositionItemInfo))
                {
                    indexInfo = nextPositionItemInfo;
                }
                else
                {
                    indexInfo = null;
                    break;
                }
            }

            if (indexInfo == null)
            {
                // this member does not belong to this axis
                return null;
            }

            if (!indexInfo.ContainsKey(positionItem.Key))
            {
                return null;
            }

            PositionItemInfo<TKey, TSortKey> childMember = null;
            IEnumerator<PositionItemInfo<TKey,TSortKey>> e = indexInfo.Values.GetEnumerator();
            while (e.MoveNext())
            {
                if (positionItem.Key.Equals(e.Current.ParentKey))
                {
                    childMember = e.Current;
                    break;
                }
            }

            //PositionItemInfo<TKey, TSortKey> childMember = indexInfo.Values.FirstOrDefault(m => positionItem.Key.Equals(m.ParentKey));
            return childMember != null;
        }

        /// <summary>
        /// Gets the index of the specified position.
        /// </summary>
        /// <param name="position">The position.</param>
        /// <returns>The index of the position in <see cref="Positions"/> collection.</returns>
        public int GetPositionIndex(IPosition<TKey, TSortKey> position)
        {
            if (position == null)
            {
                return -1;
            }

            if (position.ItemsCount != this.PositionSize)
            {
                return -1;
            }

            if (position.IsEmpty && this.Positions.Count == 1 && this.Positions[0].IsEmpty)
            {
                return 0;
            }

            // we have already registered some subset
            if (this._registeredPositionsCount > 0)
            {
                // try to find position within the registered subset
                int positionIndex = this.GetPositionIndexImpl(position);

                if (positionIndex > -1)
                {
                    // position is found
                    return positionIndex;
                }

                // all positions are registered but no such position is found 
                if (this._registeredPositionsCount == this.Positions.Count)
                {
                    return -1;
                }
            }

            // call this for very first time or continue from the last registered index
            return this.RegisterAndGetPositionIndex(position);
        }

#if !TINYCLR
        /// <summary>
        /// Gets the index of the specified position.
        /// </summary>
        /// <param name="position">The position.</param>
        public void GetPositionIndexAsync(IPosition<TKey, TSortKey> position)
        {
            BackgroundWorker worker = new BackgroundWorker();
            worker.DoWork += this.DoWork;
            worker.RunWorkerCompleted += this.RunWorkerCompleted;

            worker.RunWorkerAsync(position);
        }

        /// <summary>
        /// Raises the <see cref="GetPositionIndexCompleted"/> event.
        /// </summary>
        /// <param name="args">The <see cref="GetPositionIndexCompletedEventArgs"/> instance containing the event data.</param>
        protected void OnGetPositionIndexCompleted(GetPositionIndexCompletedEventArgs args)
        {
            if (this.GetPositionIndexCompleted != null)
            {
                this.GetPositionIndexCompleted(this, args);
            }
        }

        private void RunWorkerCompleted(object sender, RunWorkerCompletedEventArgs e)
        {
            int positionIndex = -1;
            IPosition<TKey, TSortKey> position = null;
            if (e.Error == null && !e.Cancelled)
            {
                positionIndex = (int)e.Result;
                if (positionIndex != -1)
                {
                    position = this.Positions[positionIndex];
                }
            }

            GetPositionIndexCompletedEventArgs args =
                new GetPositionIndexCompletedEventArgs(positionIndex, e.Error, e.Cancelled, position);
            this.OnGetPositionIndexCompleted(args);
        }

        private void DoWork(object sender, DoWorkEventArgs e)
        {
            IPosition<TKey, TSortKey> position = (IPosition<TKey, TSortKey>)e.Argument;

            int positionIndex = this.GetPositionIndex(position);
            e.Result = positionIndex;
        }
#endif
        private int GetPositionIndexImpl(IPosition<TKey, TSortKey> position)
        {
            if (position.IsEmpty && this.Positions.Count == 1 && this.Positions[0].IsEmpty)
            {
                return 0;
            }

            return this.RootPositionInfo.GetIndex(position.GetItems().ToList());
        }

        private int RegisterAndGetPositionIndex(IPosition<TKey, TSortKey> lookupPosition)
        {
            bool registerAll = lookupPosition == null;
            int positionIndex = -1;
            for (int i = this._registeredPositionsCount; i < this.Positions.Count; i++)
            {
                IPosition<TKey, TSortKey> position = this.Positions[i];
                bool positionFound = this.RootPositionInfo.AddChildObject(position, i, lookupPosition);
                this._registeredPositionsCount++;

                if (positionIndex == -1 && positionFound)
                {
                    positionIndex = i;
                    if (!registerAll)
                    {
                        break;
                    }
                }
            }

            return positionIndex;
        }
    }
}