
using System.Runtime.CompilerServices;

namespace Infragistics.Olap.Xmla
{
    using System.Collections.Generic;
    using System.Collections;

    /// <summary>
    /// Collection of <see cref="XmlaQueryProperty"/> items.
    /// </summary>
    public class XmlaPropertiesCollection : IList<XmlaQueryProperty>, IList
    {
        private System.Collections.Generic.IDictionary<string, XmlaQueryProperty> _internalDictionary;
        private System.Collections.Generic.IDictionary<string, int> _itemsMap;

        private IList<XmlaQueryProperty> _items;

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaPropertiesCollection"/> class.
        /// </summary>
        public XmlaPropertiesCollection()
        {
            this._internalDictionary = new Dictionary<string, XmlaQueryProperty>();
            this._itemsMap = new Dictionary<string, int>();
            this._items = new List<XmlaQueryProperty>();
        }

        /// <summary>
        /// Gets the property with the specified name.
        /// </summary>
        /// <param name="name">The name.</param>
        /// <param name="value">The value.</param>
        /// <returns>
        ///     <c>true</c> if a property with the specified name if found; otherwise, <c>false</c>
        /// </returns>
        public bool TryGetValue(string name, out XmlaQueryProperty value)
        {
            return this._internalDictionary.TryGetValue(name, out value);
        }

        /// <summary>
        /// Determines whether the collection contains a property with the specified name.
        /// </summary>
        /// <param name="name">The name.</param>
        /// <returns>
        ///   <c>true</c> if the collection contains a property with the specified name; otherwise, <c>false</c>.
        /// </returns>
        public bool Contains(string name)
        {
            return this._internalDictionary.ContainsKey(name);
        }

        /// <summary>
        /// Determines the index of a specific item in the <see cref="T:System.Collections.Generic.IList`1"/>.
        /// </summary>
        /// <param name="item">The object to locate in the <see cref="T:System.Collections.Generic.IList`1"/>.</param>
        /// <returns>
        /// The index of <paramref name="item"/> if found in the list; otherwise, -1.
        /// </returns>
        public int IndexOf(XmlaQueryProperty item)
        {
            return this._items.IndexOf(item);
        }

        /// <summary>
        /// Inserts an item to the <see cref="T:System.Collections.Generic.IList`1"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which <paramref name="item"/> should be inserted.</param>
        /// <param name="item">The object to insert into the <see cref="T:System.Collections.Generic.IList`1"/>.</param>
        /// <exception cref="T:System.ArgumentOutOfRangeException"><paramref name="index"/> is not a valid index in the <see cref="T:System.Collections.Generic.IList`1"/>.</exception>
        ///   
        /// <exception cref="T:System.NotSupportedException">The <see cref="T:System.Collections.Generic.IList`1"/> is read-only.</exception>
        public void Insert(int index, XmlaQueryProperty item)
        {
            this._internalDictionary.Add(item.PropertyName, item);
            this._items.Insert(index, item);
        }

        /// <summary>
        /// Removes the <see cref="T:System.Collections.Generic.IList`1"/> item at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index of the item to remove.</param>
        /// <exception cref="T:System.ArgumentOutOfRangeException"><paramref name="index"/> is not a valid index in the <see cref="T:System.Collections.Generic.IList`1"/>.</exception>
        ///   
        /// <exception cref="T:System.NotSupportedException">The <see cref="T:System.Collections.Generic.IList`1"/> is read-only.</exception>
        public void RemoveAt(int index)
        {
            if (index < this._items.Count)
            {
                XmlaQueryProperty item = this._items[index];
                if (this._internalDictionary.Remove(item.PropertyName))
                {
                    this._items.RemoveAt(index);
                }
            }
        }

        /// <summary>
        /// Gets or sets the element at the specified index.
        /// </summary>
        /// <returns>The element at the specified index.</returns>
        ///   
        /// <exception cref="T:System.ArgumentOutOfRangeException"><paramref name="index"/> is not a valid index in the <see cref="T:System.Collections.Generic.IList`1"/>.</exception>
        ///   
        /// <exception cref="T:System.NotSupportedException">The property is set and the <see cref="T:System.Collections.Generic.IList`1"/> is read-only.</exception>
        public XmlaQueryProperty this[int index]
        {
            get
            {
                return this._items[index];
            }

            set
            {
                XmlaQueryProperty item = this._items[index];
                this._internalDictionary.Remove(item.PropertyName);
                this._internalDictionary.Add(value.PropertyName, value);

                this._items[index] = value;
            }
        }

        /// <summary>
        /// Adds an item to the <see cref="T:System.Collections.Generic.ICollection`1"/>.
        /// </summary>
        /// <param name="item">The object to add to the <see cref="T:System.Collections.Generic.ICollection`1"/>.</param>
        /// <exception cref="T:System.NotSupportedException">The <see cref="T:System.Collections.Generic.ICollection`1"/> is read-only.</exception>
#if TINYCLR
        [ClientName("add$1")]
#endif
        public void Add(XmlaQueryProperty item)
        {
            this._internalDictionary.Add(item.PropertyName, item);
            this._items.Add(item);
        }

        /// <summary>
        /// Removes all items from the <see cref="T:System.Collections.Generic.ICollection`1"/>.
        /// </summary>
        /// <exception cref="T:System.NotSupportedException">The <see cref="T:System.Collections.Generic.ICollection`1"/> is read-only. </exception>
        public void Clear()
        {
            this._items.Clear();
            this._internalDictionary.Clear();
        }

        /// <summary>
        /// Determines whether the <see cref="T:System.Collections.Generic.ICollection`1"/> contains a specific value.
        /// </summary>
        /// <param name="item">The object to locate in the <see cref="T:System.Collections.Generic.ICollection`1"/>.</param>
        /// <returns>
        /// true if <paramref name="item"/> is found in the <see cref="T:System.Collections.Generic.ICollection`1"/>; otherwise, false.
        /// </returns>
        public bool Contains(XmlaQueryProperty item)
        {
            return this._items.Contains(item);
        }

        /// <summary>
        /// Copies the elements to the specified array.
        /// </summary>
        /// <param name="array">The array.</param>
        /// <param name="arrayIndex">Index of the array.</param>
#if TINYCLR        
        [ClientName("copyTo$1")]
#endif
        public void CopyTo(XmlaQueryProperty[] array, int arrayIndex)
        {
            this._items.CopyTo(array, arrayIndex);
        }

        /// <summary>
        /// Gets the number of elements contained in the <see cref="T:System.Collections.Generic.ICollection`1"/>.
        /// </summary>
        /// <returns>The number of elements contained in the <see cref="T:System.Collections.Generic.ICollection`1"/>.</returns>
        public int Count
        {
            get
            {
                return this._items.Count;
            }
        }

        /// <summary>
        /// Gets a value indicating whether the <see cref="T:System.Collections.Generic.ICollection`1"/> is read-only.
        /// </summary>
        /// <returns>true if the <see cref="T:System.Collections.Generic.ICollection`1"/> is read-only; otherwise, false.</returns>
        public bool IsReadOnly
        {
            get
            {
                return this._items.IsReadOnly;
            }
        }

        /// <summary>
        /// Removes the first occurrence of a specific object from the <see cref="T:System.Collections.Generic.ICollection`1"/>.
        /// </summary>
        /// <param name="item">The object to remove from the <see cref="T:System.Collections.Generic.ICollection`1"/>.</param>
        /// <returns>
        /// true if <paramref name="item"/> was successfully removed from the <see cref="T:System.Collections.Generic.ICollection`1"/>; otherwise, false. This method also returns false if <paramref name="item"/> is not found in the original <see cref="T:System.Collections.Generic.ICollection`1"/>.
        /// </returns>
        /// <exception cref="T:System.NotSupportedException">The <see cref="T:System.Collections.Generic.ICollection`1"/> is read-only.</exception>
        public bool Remove(XmlaQueryProperty item)
        {
            if (this._items.Remove(item))
            {
                return this._internalDictionary.Remove(item.PropertyName);
            }

            return false;
        }

        /// <summary>
        /// Returns an enumerator that iterates through the collection.
        /// </summary>
        /// <returns>
        /// A <see cref="T:System.Collections.Generic.IEnumerator`1"/> that can be used to iterate through the collection.
        /// </returns>
        public IEnumerator<XmlaQueryProperty> GetEnumerator()
        {
            return this._items.GetEnumerator();
        }

        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator()
        {
            return this._items.GetEnumerator();
        }

        int IList.Add(object value)
        {
            this.Add((XmlaQueryProperty)value);
            return this.Count - 1;
        }

        void IList.Clear()
        {
            this.Clear();
        }

        bool IList.Contains(object value)
        {
            return this.Contains((XmlaQueryProperty)value);
        }

        int IList.IndexOf(object value)
        {
            return this.IndexOf((XmlaQueryProperty)value);
        }

        void IList.Insert(int index, object value)
        {
            this.Insert(index, (XmlaQueryProperty)value);
        }

        bool IList.IsFixedSize
        {
            get
            {
                return false;
            }
        }

        bool IList.IsReadOnly
        {
            get
            {
                return this.IsReadOnly;
            }
        }

        void IList.Remove(object value)
        {
            this.Remove((XmlaQueryProperty)value);
        }

        void IList.RemoveAt(int index)
        {
            this.RemoveAt(index);
        }

        object IList.this[int index]
        {
            get
            {
                return this._items[index];
            }

            set
            {
                this._items[index] = (XmlaQueryProperty)value;
            }
        }

        void ICollection.CopyTo(System.Array array, int index)
        {
            throw new System.NotImplementedException();
        }

        int ICollection.Count
        {
            get
            {
                return this.Count;
            }
        }

        bool ICollection.IsSynchronized
        {
            get
            {
                return ((ICollection)this._items).IsSynchronized;
            }
        }

        object ICollection.SyncRoot
        {
            get
            {
                return ((ICollection)this._items).SyncRoot;
            }
        }
    }
}
