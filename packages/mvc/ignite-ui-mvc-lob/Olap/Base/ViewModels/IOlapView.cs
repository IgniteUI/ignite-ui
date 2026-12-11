using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using Infragistics.Olap.Data;
using System.ComponentModel;
using System.Linq;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides methods and information about how the result data should be sorted. 
    /// </summary>
    public interface ISortableOlapDatasource
    {
        #region Events

        #endregion // Events

        #region Properties

        /// <summary>
        /// Collection of <see cref="KeyValuePair{TKey,TValue}"/> where <see cref="ITuple"/> instance is used as key and <see cref="SortDirection"/>
        /// is used as value that indicates how the data related to the key is odered.
        /// </summary>
        SortDescriptionCollection SortDescriptors
        {
            get;
        }

        #endregion // Properties

        #region Methods

        /// <summary>
        /// Sorts the underlaying data.
        /// </summary>
        /// <param name="sortedTuple">The <see cref="ITuple"/> that have to be considered 
        /// when sort operation is processed.</param>
        /// <param name="sortDirection">The sort direction applied to <paramref name="sortedTuple"/> item.</param>
        /// <param name="removeExistingSortings">Indicates wether all previously applied sortings will be removed.</param>
        void Sort(ITuple sortedTuple, SortDirection sortDirection, bool removeExistingSortings);

        /// <summary>
        /// Sorts the order of appearance of children members of the specified member.
        /// </summary>
        /// <param name="member">The member which children order is sorted.</param>
        void SwitchMemberSortDirection(IMember member);

        #endregion // Methods
    }

    /// <summary>
    ///  A collection of KeyValuePair objects which define how sorting will be applied to the grid.
    /// </summary>
    public class SortDescriptionCollection : Collection<KeyValuePair<ITuple, SortDirection>>
    {
        private int _membersCount;

        /// <summary>
        /// Inserts an element into the <see cref="SortDescriptionCollection"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which item should be inserted.</param>
        /// <param name="item">The object to insert.</param>
        protected override void InsertItem(int index, KeyValuePair<ITuple, SortDirection> item)
        {
            if (this.Count == 0)
            {
                this._membersCount = item.Key.Members.Count;
            }
            else
            {
                if (this._membersCount != item.Key.Members.Count)
                {
                    throw new ArgumentException("The count of the members for all tuples should be the same.", "item");
                }
            }

            base.InsertItem(index, item);
        }

        /// <summary>
        /// Determines whether the <paramref name="tuple"/> exists as a key in the <see cref="SortDescriptionCollection"/>.
        /// </summary>
        /// <param name="tuple">The <see cref="ITuple"/> to locate as a key in the <see cref="SortDescriptionCollection"/>.</param>
        /// <returns><b>true</b> when the specified <see cref="ITuple"/> is found as a key in the <see cref="SortDescriptionCollection"/>, otherwise returns <b>false</b>.</returns>
        public bool Contains(ITuple tuple)
        {
            if (tuple == null || tuple.Members.Count != this._membersCount)
            {
                return false;
            }

            foreach (KeyValuePair<ITuple, SortDirection> pair in this)
            {
                ITuple memberTuple = pair.Key;

                bool membersMached = true;

                for (int i = 0; i < memberTuple.Members.Count; i++)
                {
                    IMember member = memberTuple.Members[i];
                    if (member.UniqueName != tuple.Members[i].UniqueName)
                    {
                        membersMached = false;
                        break;
                    }
                }

                if (membersMached)
                {
                    return true;
                }
            }

            return false;
        }

        /// <summary>
        /// Remove the key from collection
        /// </summary>
        /// <param name="tuple">The <see cref="ITuple"/> to locate as a key in the <see cref="SortDescriptionCollection"/>.</param>
        /// <returns><b>true</b> when the specified <see cref="ITuple"/> is found as a key in the <see cref="SortDescriptionCollection"/>, otherwise returns <b>false</b>.</returns>
        public bool Remove(ITuple tuple)
        {
            if (tuple == null || tuple.Members.Count != this._membersCount)
            {
                return false;
            }

            for (int index = 0; index < this.Count; index++)
            {
                KeyValuePair<ITuple, SortDirection> pair = this[index];
                ITuple memberTuple = pair.Key;

                bool membersMached = true;

                for (int i = 0; i < memberTuple.Members.Count; i++)
                {
                    IMember member = memberTuple.Members[i];
                    if (member.UniqueName != tuple.Members[i].UniqueName)
                    {
                        membersMached = false;
                        break;
                    }
                }

                if (membersMached)
                {
                    this.RemoveAt(index);
                    return true;
                }
            }

            return false;
        }

        /// <summary>
        /// Gets or sets the collection with the specified tuple.
        /// </summary>
        /// <value></value>
        public KeyValuePair<ITuple, SortDirection> this[ITuple tuple]
        {
            get
            {
                if (tuple == null)
                {
                    throw new ArgumentNullException("tuple");
                }

                if (tuple.Members.Count != this._membersCount)
                {
                    throw new ArgumentException("The count of members of passed tuple does not match the count of members for this collection.", "tuple");
                }

                foreach (KeyValuePair<ITuple, SortDirection> pair in this)
                {
                    ITuple memberTuple = pair.Key;

                    bool membersMached = true;

                    for (int i = 0; i < memberTuple.Members.Count; i++)
                    {
                        IMember member = memberTuple.Members[i];
                        if (member.UniqueName != tuple.Members[i].UniqueName)
                        {
                            membersMached = false;
                            break;
                        }
                    }

                    if (membersMached)
                    {
                        return pair;
                    }
                }

                throw new ArgumentException("Key not found.", "tuple");
            }

            set
            {
                if (tuple == null)
                {
                    throw new ArgumentNullException("tuple");
                }

                if (tuple.Members.Count != this._membersCount)
                {
                    throw new ArgumentException("The count of members of passed tuple does not match the count of members for this collection.", "tuple");
                }

                for (int k = 0; k < this.Count; k++)
                {
                    KeyValuePair<ITuple, SortDirection> pair = this[k];
                    ITuple memberTuple = pair.Key;

                    bool membersMached = true;

                    for (int i = 0; i < memberTuple.Members.Count; i++)
                    {
                        IMember member = memberTuple.Members[i];
                        if (member.UniqueName != tuple.Members[i].UniqueName)
                        {
                            membersMached = false;
                            break;
                        }
                    }

                    if (membersMached)
                    {
                        this[k] = value;
                        return;
                    }
                }

                throw new ArgumentException("Key not found.", "tuple");
            }
        }
    }

    /// <summary>
    /// A collection of KeyValuePair objects which define how label sorting will be applied to the members of a level.
    /// </summary>
    public class LevelSortDirectionCollection : Collection<KeyValuePair<string, ListSortDirection>>
    {
        // optimize search for a levelName by keeping a dictionary of level unique names and their index in the collection
        private Dictionary<string, int> indexMap;

        /// <summary>
        /// Initializes a new instance of the <see cref="LevelSortDirectionCollection" /> class.
        /// </summary>
        public LevelSortDirectionCollection()
            : base()
        {
            indexMap = new Dictionary<string, int>();
        }

        /// <summary>
        /// Replaces the item at the specified index.
        /// </summary>
        /// <param name="index">The index.</param>
        /// <param name="item">The item.</param>
        protected override void SetItem(int index, KeyValuePair<string, ListSortDirection> item)
        {
            var currentKvp = this[index];
            indexMap.Remove(currentKvp.Key);

            base.SetItem(index, item);

            indexMap[item.Key] = index;
        }

        /// <summary>
        /// Inserts a new item at the specified index.
        /// </summary>
        /// <param name="index">The index.</param>
        /// <param name="item">The item.</param>
        /// <remarks>
        /// Duplicate keys are not allowed. If a KeyValuePair with the same key is present it will be removed, before the new one is inserted.
        /// </remarks>
        protected override void InsertItem(int index, KeyValuePair<string, ListSortDirection> item)
        {
            if (indexMap.ContainsKey(item.Key))
            {
                int currentIndex = indexMap[item.Key];
                if (index == currentIndex)
                {
                    this.SetItem(index, item);
                }
                else
                {
                    base.InsertItem(index, item);
                    if (currentIndex < index)
                    {
                        base.RemoveAt(currentIndex);
                    }
                    else
                    {
                        base.RemoveAt(++currentIndex);
                    }
                }
            }
            else
            {
                base.InsertItem(index, item);
                UpdateIndexMap();
            }
        }

        /// <summary>
        /// Clears the items in the collection.
        /// </summary>
        protected override void ClearItems()
        {
            base.ClearItems();
            indexMap.Clear();
        }

        /// <summary>
        /// Removes the item at the specified index.
        /// </summary>
        /// <param name="index">The index.</param>
        protected override void RemoveItem(int index)
        {
            base.RemoveItem(index);
            UpdateIndexMap();
        }

        /// <summary>
        /// Gets or sets the <see cref="ListSortDirection" /> with the specified level unique name.
        /// </summary>
        /// <value>
        /// The <see cref="ListSortDirection" />.
        /// </value>
        /// <param name="levelUniqueName">The UniqueName of the level.</param>
        public ListSortDirection this[string levelUniqueName]
        {
            get
            {
                return this[indexMap[levelUniqueName]].Value;
            }
            set
            {
                this.Add(new KeyValuePair<string, ListSortDirection>(levelUniqueName, value));
            }
        }

        /// <summary>
        /// Determines whether the collection contains a level with the specified unique name.
        /// </summary>
        /// <param name="levelUniqueName">UniqueName of the level.</param>
        /// <returns>
        ///   <c>true</c> if the specified level unique name is present; otherwise, <c>false</c>.
        /// </returns>
        public bool ContainsKey(string levelUniqueName)
        {
            return this.indexMap.ContainsKey(levelUniqueName);
        }

        /// <summary>
        /// Removes the KeyValuePair with the specified level unique name.
        /// </summary>
        /// <param name="levelUniqueName">UniqueName of the level.</param>
        public void Remove(string levelUniqueName)
        {
            base.RemoveAt(indexMap[levelUniqueName]);
        }

        /// <summary>
        /// Gets all the level unique names.
        /// </summary>
        /// <value>
        /// The level unique names.
        /// </value>
        public ICollection<string> Keys
        {
            get
            {
                return indexMap.Keys;
            }
        }

        private void UpdateIndexMap()
        {
            indexMap.Clear();
            for (int i = 0; i < this.Count; i++)
            {
                indexMap[this[i].Key] = i;
            }
        }
    }
}
