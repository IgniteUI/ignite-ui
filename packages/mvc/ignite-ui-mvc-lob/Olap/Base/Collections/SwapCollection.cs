using System;
using System.Collections;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Collections.Specialized;
using System.ComponentModel;


namespace Infragistics.Olap
{
#if TINYCLR
    using System.IGLinq;
#else
    using System.Linq;
#endif
    #region SwapCollection<T>

    /// <summary>
    /// Provides base class for collections used by <see cref="DataSourceBase"/>.
    /// </summary>
    /// <typeparam name="T">Type of objects contained in collection</typeparam>
    public class SwapCollection<T> : Collection<T>, INotifyCollectionChanged, INotifyPropertyChanged
    {
        #region Members

        private bool _busy;

        private PropertyChangedEventHandler _propertyChangedEventHandler;

        private NotifyCollectionChangedEventHandler _collectionChangedEventHandler;
        private NotifyCollectionChangedEventHandler _collectionChangingEventHandler;

        #endregion // Members

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="SwapCollection{T}"/> class.
        /// </summary>
        public SwapCollection()
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="SwapCollection{T}"/> class.
        /// </summary>
        /// <param name="collection">The collection whose elements are copied to the new list.</param>
        public SwapCollection(IEnumerable<T> collection)
        {
            if (collection == null)
            {
                throw new ArgumentNullException("collection");
            }

            this.AddRange(collection);
        }

        #endregion // Constructors

        #region Events

        #region CollectionChanged

        /// <summary>
        /// Occurs when an item in the collection changes, or the entire collection changes.
        /// </summary>
        public event NotifyCollectionChangedEventHandler CollectionChanged
        {
            add
            {
                this._collectionChangedEventHandler =
                    (NotifyCollectionChangedEventHandler)Delegate.Combine(this._collectionChangedEventHandler, value);
            }

            remove
            {
                this._collectionChangedEventHandler =
                    (NotifyCollectionChangedEventHandler)Delegate.Remove(this._collectionChangedEventHandler, value);
            }
        }

        /// <summary>
        /// Occurs when an item in the collection is going to change, or the entire collection is going to change.
        /// </summary>
        public event NotifyCollectionChangedEventHandler CollectionChanging
        {
            add
            {
                this._collectionChangingEventHandler =
                    (NotifyCollectionChangedEventHandler)Delegate.Combine(this._collectionChangingEventHandler, value);
            }

            remove
            {
                this._collectionChangingEventHandler =
                    (NotifyCollectionChangedEventHandler)Delegate.Remove(this._collectionChangingEventHandler, value);
            }
        }

        #endregion // CollectionChanged

        #region PropertyChanged

        /// <summary>
        /// Occurs when a property value changes.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged
        {
            add
            {
                this._propertyChangedEventHandler = (PropertyChangedEventHandler)Delegate.Combine(this._propertyChangedEventHandler, value);
            }

            remove
            {
                this._propertyChangedEventHandler = (PropertyChangedEventHandler)Delegate.Remove(this._propertyChangedEventHandler, value);
            }
        }

        #endregion // PropertyChanged

        #endregion // Events

        #region Properties

        /// <summary>
        /// Gets or sets a value indicating whether change action is canceled by the end user.
        /// </summary>
        public bool CancelCollectionChanging
        {
            get; set;
        }

        /// <summary>
        /// Gets a value indicating whether <see cref="INotifyPropertyChanged"/> notifications will be suppresed.
        /// </summary>
        /// <value>
        ///   <c>true</c> if <see cref="INotifyPropertyChanged"/> notifications will be suppresed; otherwise, <c>false</c>.
        /// </value>
        protected bool SuppressMessages
        {
            get;
            private set;
        }

        #endregion // Properties

        #region Methods

        #region Public Methods

        #region AddRange

        /// <summary>
        /// Adds the elements of the specified collection to the end of the <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="collection">The collection whose elements should be added to the end of the <see cref="SwapCollection{T}"/>.
        /// The collection itself cannot be null, but it can contain elements that are null, if type T is a reference type.</param>
        public void AddRange(IEnumerable<T> collection)
        {
            this.AddRangeInternal(collection, false);
        }

        #endregion // AddRange

        #region InsertRange

        /// <summary>
        /// Inserts the elements of a collection into the <see cref="SwapCollection{T}"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which the new elements should be inserted.</param>
        /// <param name="collection">The collection whose elements should be added to the end of the <see cref="SwapCollection{T}"/>.
        /// The collection itself cannot be null, but it can contain elements that are null, if type T is a reference type.</param>
        public void InsertRange(int index, IEnumerable<T> collection)
        {
            this.InsertRangeInternal(index, collection, false);
        }

        #endregion // InsertRange

        #region RemoveRange

        /// <summary>
        /// Removes the spcified items from <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="collection">Items to be removed.</param>
        public void RemoveRange(IEnumerable<T> collection)
        {
            this.RemoveRangeInternal(collection, false);
        }

        #endregion // RemoveRange

        #region SwapItems

        /// <summary>
        /// Swaps the positions of two items from the <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="items">List of items that should be swapped.</param>
        /// <param name="index">The index of the position where items will be moved.</param>
        public void SwapItems(IEnumerable<T> items, int index)
        {
            this.SwapItemsInternal(items, index, false);
        }

        /// <summary>
        /// Swaps the positions of two items from the <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="items">List of items that should be swapped.</param>
        /// <param name="item">The item on whiche position items will be moved.</param>
        public void SwapItems(IEnumerable<T> items, T item)
        {
            this.SwapItemsInternal(items, item, false);
        }

        #endregion // SwapItems

        #endregion // Public Methods

        #region Protected Methods

        #region AddRangeInternal

        /// <summary>
        /// Adds an range of items to a <see cref="SwapCollection{T}"/> object.
        /// </summary>
        /// <param name="collection">Collection of items to be added to the end of the <see cref="SwapCollection{T}"/>.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void AddRangeInternal(IEnumerable<T> collection, bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;

            this.InsertRange(this.Count, collection);

            this.SuppressMessages = false;
        }

        #endregion // AddRangeInternal

        #region ClearItemsInternal

        /// <summary>
        /// Removes all elements from the <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void ClearItemsInternal(bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;

            this.CheckReentrancy();
            
            this.OnCollectionChanging(new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Reset));

            if (!this.CancelCollectionChanging)
            {
                while (this.Count > 0)
                {
                    this.RemoveAt(this.Items.Count - 1);
                }

                this.OnPropertyChanged("Count");
                this.OnPropertyChanged("Item[]");

                this.OnCollectionChanged(new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Reset));
            }

            this.CancelCollectionChanging = false;
            this.SuppressMessages = false;
        }

        #endregion // ClearItemsInternal

        #region InsertItemInternal

        /// <summary>
        /// Inserts an element into the <see cref="SwapCollection{T}"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which item should be inserted.</param>
        /// <param name="item">The object to insert. The value can be null for reference types.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void InsertItemInternal(int index, T item, bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;

            this.CheckReentrancy();

            this.OnCollectionChanging(new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Add, item, index));

            if (!this.CancelCollectionChanging)
            {
                base.InsertItem(index, item);
                this.OnPropertyChanged("Count");
                this.OnPropertyChanged("Item[]");
                this.OnCollectionChanged(
                    new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Add, item, index));
            }

            this.CancelCollectionChanging = false;
            this.SuppressMessages = false;
        }

        #endregion // InsertItemInternal

        #region InsertRangeInternal

        /// <summary>
        /// Inserts an range of elements into the <see cref="SwapCollection{T}"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which item should be inserted.</param>
        /// <param name="collection">The collection whose elements should be inserted.
        /// The collection itself cannot be null, but it can contain elements that are null, if type T is a reference type.</param>        
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void InsertRangeInternal(int index, IEnumerable<T> collection, bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;

            if (collection == null)
            {
                throw new ArgumentNullException("collection");
            }

            if (index > this.Count)
            {
                throw new ArgumentOutOfRangeException("index");
            }

            if (collection == this)
            {
                T[] items = collection.ToArray();
                foreach (T item in items)
                {
                    this.InsertItem(index, item);
                    index++;
                }
            }
            else
            {
                foreach (T item in collection)
                {
                    this.InsertItem(index, item);
                    index++;
                }
            }

            this.SuppressMessages = false;
        }

        #endregion // InsertRangeInternal

        #region RemoveInternal

        /// <summary>
        /// Removes the specified item from the collection.
        /// </summary>
        /// <param name="item">The removed item.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void RemoveInternal(T item, bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;

            if (Contains(item))
            {
                this.RemoveItem(this.IndexOf(item));
            }

            this.SuppressMessages = false;
        }

        #endregion // RemoveInternal

        #region RemoveRangeInternal

        /// <summary>
        /// Removes the range of specified items as notification messages are suppressed.
        /// </summary>
        /// <returns><see cref="IEnumerable{T}"/> with removed items.</returns>
        /// <param name="collection">Collection of items to be removed.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal IEnumerable<T> RemoveRangeInternal(IEnumerable<T> collection, bool suppressMessages)
        {
            this.SuppressMessages = suppressMessages;
            List<T> removedItems = new List<T>();
            foreach (T item in collection)
            {
                if (Contains(item))
                {
                    removedItems.Add(item);
                    this.RemoveItem(this.IndexOf(item));
                }
            }

            this.SuppressMessages = false;

            return removedItems.AsEnumerable();
        }

        #endregion // RemoveRangeInternal

        #region SwapItemsInternal

        /// <summary>
        /// Swaps the items of <paramref name="items"/> as push them on the spefied <paramref name="index"/>.
        /// </summary>
        /// <param name="items">The items that will pushed along from spefied <paramref name="index"/></param>
        /// <param name="index">The index where items will pushed in.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void SwapItemsInternal(IEnumerable<T> items, int index, bool suppressMessages)
        {
            long minIndex = long.MaxValue;
            int indexOffset = items.Count();

            foreach (T item in items)
            {
                if (Contains(item))
                {
                    int itemIndex = this.IndexOf(item);
                    if (itemIndex >= index)
                    {
                        indexOffset--;
                    }

                    minIndex = Math.Min(minIndex, itemIndex);
                }
            }

            if (index > -1 && !(index > this.Count))
            {
                this.RemoveRangeInternal(items, suppressMessages);
                int newStartingIndex = index;

                if (index > minIndex)
                {
                    newStartingIndex = index - indexOffset;
                }

                this.InsertRangeInternal(newStartingIndex, items, suppressMessages);

                this.OnPropertyChanged("Count");
                this.OnPropertyChanged("Item[]");

                this.OnCollectionChanged(new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Reset));
            }
        }

        /// <summary>
        /// Swaps the items of <paramref name="items"/> as push them at the position of the specified <paramref name="item"/>.
        /// </summary>
        /// <param name="items">The items that will pushed along from spefied <paramref name="item"/></param>
        /// <param name="item">The item from which index items will pushed in.</param>
        /// <param name="suppressMessages">Determines whether notification messages are suppressed.</param>
        protected internal void SwapItemsInternal(IEnumerable<T> items, T item, bool suppressMessages)
        {
            if (this.Contains(item))
            {
                int index = this.IndexOf(item);

                this.SwapItemsInternal(items, index, suppressMessages);
            }
        }

        #endregion // SwapItemsInternal

        #region Overrides

        #region ClearItems

        /// <summary>
        /// Removes all elements from the <see cref="SwapCollection{T}"/>.
        /// </summary>
        protected override void ClearItems()
        {
            this.ClearItemsInternal(false);
        }

        #endregion // ClearItems

        #region InsertItem

        /// <summary>
        /// Inserts an element into the <see cref="SwapCollection{T}"/> at the specified index.
        /// </summary>
        /// <param name="index">The zero-based index at which <paramref name="item"/> should be inserted.</param>
        /// <param name="item">The object to insert. The value can be null for reference types.</param>
        /// <exception cref="T:System.ArgumentOutOfRangeException"><paramref name="index"/> is less than zero.-or-<paramref name="index"/> is greater than <see cref="Collection{T}.Count"/>.</exception>
        protected override void InsertItem(int index, T item)
        {
            this.InsertItemInternal(index, item, false);
        }

        #endregion // InsertItem

        #region RemoveItem

        /// <summary>
        /// Removes the element at the specified index of the <see cref="SwapCollection{T}"/>.
        /// </summary>
        /// <param name="index">The zero-based index of the element to remove.</param>
        /// <exception cref="T:System.ArgumentOutOfRangeException"><paramref name="index"/> is less than zero.-or-<paramref name="index"/> is equal to or greater than <see cref="Collection{T}.Count"/>.</exception>
        protected override void RemoveItem(int index)
        {
            this.CheckReentrancy();
            T changedItem = this[index];

            this.OnCollectionChanging(new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Remove, changedItem, index));

            if (!this.CancelCollectionChanging)
            {
                base.RemoveItem(index);
                this.OnPropertyChanged("Count");
                this.OnPropertyChanged("Item[]");
                this.OnCollectionChanged(
                    new NotifyCollectionChangedEventArgs(NotifyCollectionChangedAction.Remove, changedItem, index));
            }

            this.CancelCollectionChanging = false;
        }

        #endregion // RemoveItem

        #endregion // Overrides

        /// <summary>
        /// Raises <see cref="PropertyChanged"/> event. 
        /// Called when one or more of the properties that exist on the element have had their effective values changed.
        /// </summary>
        /// <param name="e">Arguments for the associated event.</param>
        protected virtual void OnPropertyChanged(PropertyChangedEventArgs e)
        {
            if (this._propertyChangedEventHandler != null)
            {
                this._busy = true;
                try
                {
                    this._propertyChangedEventHandler(this, e);
                }
                finally
                {
                    this._busy = false;
                }
            }
        }

        /// <summary>
        /// Raises the <see cref="CollectionChanged"/> event.
        /// </summary>
        /// <param name="e">The <see cref="NotifyCollectionChangedEventArgs"/> object to pass to the event handler.</param>
        protected virtual void OnCollectionChanged(NotifyCollectionChangedEventArgs e)
        {
            if (this._collectionChangedEventHandler != null)
            {
                this._busy = true;
                try
                {
                    if (!this.SuppressMessages)
                    {
                        this._collectionChangedEventHandler(this, e);
                    }
                }
                finally
                {
                    this._busy = false;
                }
            }
        }

        /// <summary>
        /// Raises the <see cref="CollectionChanging"/> event.
        /// </summary>
        /// <param name="e">The <see cref="NotifyCollectionChangedEventArgs"/> object to pass to the event handler.</param>
        protected virtual void OnCollectionChanging(NotifyCollectionChangedEventArgs e)
        {
            if (this._collectionChangingEventHandler != null)
            {
                if (!this.SuppressMessages)
                {
                    this._collectionChangingEventHandler(this, e);
                }
            }
        }

        #endregion // Protected Methods

        #region Private Methods

        #region OnPropertyChanged

        private void OnPropertyChanged(string propertyName)
        {
            if (!this.SuppressMessages)
            {
                this.OnPropertyChanged(new PropertyChangedEventArgs(propertyName));
            }
        }

        #endregion // OnPropertyChanged

        #region CheckReentrancy

        private void CheckReentrancy()
        {
            if (this._busy)
            {
                throw new InvalidOperationException("SwapCollection is busy!");
            }
        }

        #endregion // CheckReentrancy

        #endregion // Private Methods

        #endregion // Methods
    }

    #endregion // SwapCollection<T>
}