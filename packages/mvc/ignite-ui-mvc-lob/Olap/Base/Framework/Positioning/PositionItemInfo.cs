using System.Collections.Generic;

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
    public class PositionItemInfo<TKey, TSortKey> : Dictionary<TKey, PositionItemInfo<TKey, TSortKey>> where TKey : class
    {
        internal PositionItemInfo(IHierarchicalPositionItem<TKey, TSortKey> positionItem, int positionIndex, int positionItemIndex, int positionSize)
        {
            this._parentsToExpand = new Dictionary<TKey, object>();
            this.PositionItem = positionItem;
            this.PositionIndex = positionIndex;
            this.PositionItemIndex = positionItemIndex;
            this.PositionItemDepth = 0;
            this.PositionItemDepthMin = -1;
            this.PositionItemDepthMax = int.MaxValue;
            this.PositionSize = positionSize;

            if (positionItem != null)
            {
                this.PositionItemDepth = this.PositionItem.Depth;
                this.Key = this.PositionItem.Key;
                this.ParentKey = this.PositionItem.ParentKey;
                this.HierarchyKey = this.PositionItem.HierarchyKey;
                this.HierarchyLevelKey = this.PositionItem.HierarchyLevelKey;
                this.SortKey = this.PositionItem.SortKey;
                this.Caption = this.PositionItem.Caption;
            }
        }

        protected virtual PositionItemInfo<TKey, TSortKey> CreateInstance(IHierarchicalPositionItem<TKey, TSortKey> positionItem, int index, int memberIndex, int positionSize)
        {
            return new PositionItemInfo<TKey, TSortKey>(positionItem, index, memberIndex, positionSize);
        }

        public int PositionItemDepthMin { get; private set; }
        public int PositionItemDepthMax { get; private set; }

        public IHierarchicalPositionItem<TKey, TSortKey> PositionItem { get; private set; }

        /// <summary>
        /// Gets the index of a position related to this instance within axis. In order this index to be valid one, this instance
        /// should be at most bottom level in the hierarchy of <see cref="PositionItemInfo{TKey,TSortKey}"/> objects.
        /// </summary>
        public int PositionIndex { get; private set; }

        /// <summary>
        /// Gets the level depth of the <see cref="IPositionItem{TKey,TSortKey}"/> from the position item this instance is connected to.
        /// </summary>
        public int PositionItemDepth { get; private set; }

        /// <summary>
        /// Gets the depth of the hierarchy this instance is related to, in the axis/>.
        /// </summary>
        public int PositionItemIndex { get; private set; }

        /// <summary>
        /// Gets the number of the items in a position.
        /// </summary>
        public int PositionSize { get; private set; }

        /// <summary>
        /// Gets the key used to identify this instance.
        /// </summary>
        public TKey Key { get; private set; }

        /// <summary>
        /// Gets the key used to identify the parent of this instance.
        /// </summary>
        public TKey ParentKey { get; private set; }

        public TKey HierarchyKey { get; private set; }

        public TKey HierarchyLevelKey { get; private set; }

        public string Caption { get; private set; }

        private TSortKey _sortKey;
        public TSortKey SortKey
        { 
            get { return this._sortKey; }
            set { this._sortKey = value; }
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is expandable.
        /// </summary>
        public bool IsExpandable { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is expanded.
        /// </summary>
        public bool IsExpanded { get; set; }

        internal bool AddChildObject(IPosition<TKey, TSortKey> position, int index, IPosition<TKey, TSortKey> lookupPosition)
        {
            bool membersMatch = false;
            if (this.PositionItemIndex == -1)
            {
                membersMatch = true;
            }
            else
            {
                if (lookupPosition != null)
                {
                    if (position[this.PositionItemIndex].Key != null)
                    {
                        IPositionItem<TKey, TSortKey> lookupPositionItem = lookupPosition[this.PositionItemIndex];
                        membersMatch = position[this.PositionItemIndex].Key.Equals(lookupPositionItem.Key);
                    }
                }
            }

            if (this.PositionItemIndex + 1 == this.PositionSize)
            {
                return membersMatch;
            }

            bool childMemberMatch = this.AddChildObject(position, index, this.PositionItemIndex + 1, lookupPosition);
            return membersMatch && childMemberMatch;
        }

        protected virtual void OnChildAdded(IPosition<TKey, TSortKey> position, PositionItemInfo<TKey, TSortKey> childItemInfo)
        {
        }

        private IDictionary<TKey,object> _parentsToExpand;
        private bool AddChildObject(IPosition<TKey, TSortKey> position, int index, int positionItemIndex, IPosition<TKey, TSortKey> lookupPosition)
        {
            bool membersMatch;
            IHierarchicalPositionItem<TKey, TSortKey> positionItem = (IHierarchicalPositionItem<TKey, TSortKey>)position[positionItemIndex];
            if (!this.ContainsKey(positionItem.Key))
            {
                PositionItemInfo<TKey, TSortKey> linkedNode = this.CreateInstance(positionItem, index, positionItemIndex, this.PositionSize);
                linkedNode.IsExpandable = positionItem.IsExpandable;

                //var deeperPositionInfo = this.Values.Where(pi => pi.PositionItemDepth == linkedNode.PositionItemDepth + 1
                //    && linkedNode.Key.Equals(pi.ParentKey)).FirstOrDefault();
                //if(deeperPositionInfo != null)
                //{
                //    linkedNode.IsExpanded = true;
                //}

                if (this._parentsToExpand.ContainsKey(linkedNode.Key))
                {
                    this._parentsToExpand.Remove(linkedNode.Key);
                    linkedNode.IsExpanded = true;
                }
                
                if (positionItem.ParentKey != null)
                {
                    PositionItemInfo<TKey, TSortKey> parentPositionInfo = null;
                    if (TryGetValue(positionItem.ParentKey, out parentPositionInfo))
                    {
                        parentPositionInfo.IsExpanded = true;
                    }
                    else
                    {
                        if (!this._parentsToExpand.ContainsKey(positionItem.ParentKey))
                        {
                            this._parentsToExpand.Add(positionItem.ParentKey, null);
                        }
                    }
                }

                membersMatch = linkedNode.AddChildObject(position, index, lookupPosition);
                this.Add(positionItem.Key, linkedNode);

                if (this.PositionItemDepthMin == -1)
                {
                    this.PositionItemDepthMin = positionItem.Depth;
                }
                else
                {
                    this.PositionItemDepthMin = System.Math.Min(this.PositionItemDepthMin, positionItem.Depth);
                }

                if (this.PositionItemDepthMax == int.MaxValue)
                {
                    this.PositionItemDepthMax = positionItem.Depth;
                }
                else
                {
                    this.PositionItemDepthMax = System.Math.Max(this.PositionItemDepthMax, positionItem.Depth);
                }

                this.OnChildAdded(position, linkedNode);
            }
            else
            {
                PositionItemInfo<TKey, TSortKey> positionItemInfo = this[positionItem.Key];
                membersMatch = positionItemInfo.AddChildObject(position, index, lookupPosition);
            }

            return membersMatch;
        }

        public int GetIndex(IList<IPositionItem<TKey, TSortKey>> positionItems)
        {
            TKey[] keys = new TKey[positionItems.Count];
            for (int i = 0; i < keys.Length; i++)
            {
                keys[i] = positionItems[i].Key;
            }

            return this.GetIndex(keys);
        }

        public int GetIndex(TKey[] keys)
        {
            return this.GetIndex(keys, keys.Length);
        }

        private int GetIndex(TKey[] keys, int itemsCount)
        {
            if (this.PositionItemIndex == itemsCount - 1)
            {
                return this.PositionIndex;
            }

            PositionItemInfo<TKey, TSortKey> positionItemInfo;
            if (!this.TryGetValue(keys[this.PositionItemIndex + 1], out positionItemInfo))
            {
                return -1;
            }

            if (positionItemInfo.Count == 0)
            {
                return positionItemInfo.PositionIndex;
            }

            // go down through members
            return positionItemInfo.GetIndex(keys, itemsCount);
        }
    }
}
