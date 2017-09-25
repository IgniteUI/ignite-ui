using System;
using System.Collections.ObjectModel;
using System.Collections.Specialized;
using System.ComponentModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// Class used for filter collections used by <see cref="IOlapViewModel"/>.
    /// </summary>
    public class AreaItemsCollection : SwapCollection<IAreaItemViewModel>
    {
        #region Members

        private UniqueItemsCollectionsGroup<AreaItemsCollection> _uniqueGroup;

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="AreaItemsCollection"/> class.
        /// </summary>
        /// <param name="uniqueGroup">The unique group that this collection belongs to.</param>
        public AreaItemsCollection(UniqueItemsCollectionsGroup<AreaItemsCollection> uniqueGroup)
        {
            this.IsEditable = true;
            this.UniqueGroup = uniqueGroup;
        }

        #endregion // Constructor

        #region Properties

        /// <summary>
        /// Gets or sets the initial value.
        /// </summary>
        /// <value>String separated string containing the unique names of the members, for later initialization.</value>
        public string InitialValue { get; set; }

        /// <summary>
        /// Gets or sets the <see cref="UniqueItemsCollectionsGroup{T}"/> this instance is related to
        /// </summary>
        public UniqueItemsCollectionsGroup<AreaItemsCollection> UniqueGroup
        {
            get
            {
                return this._uniqueGroup;
            }

            set
            {
                this._uniqueGroup = value;
                this.UniqueGroup.Collections.Add(this);
            }
        }

        private bool _isEditable;

        /// <summary>
        /// Gets or sets a value indicating whether this instance can be assumed as editable.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is editable; otherwise, <c>false</c>.
        /// </value>
        /// <remarks>
        /// Setting this property to <c>false</c> does not disable the editing of the collection itself, it is
        /// used more as indication about if this collection can be considered as editable or not. For example UI
        /// element bound to this instance can reads this value in order to provide a visual indication about its current 
        /// editing behavior.
        /// </remarks>
        public bool IsEditable
        {
            get { return this._isEditable; }
            
            set
            {
                if (this._isEditable != value)
                {
                    this._isEditable = value;
                    PropertyChangedEventArgs args = new PropertyChangedEventArgs("IsEditable");
                    this.OnPropertyChanged(args);
                }
            }
        }

        #endregion // Properties

        #region Overrides

        /// <summary>
        /// Inserts the item at the specified index.
        /// </summary>
        /// <param name="index">The index item is added at.</param>
        /// <param name="item">The item.</param>
        protected override void InsertItem(int index, IAreaItemViewModel item)
        {
            if (!this.IsEditable)
            {
                //throw new InvalidOperationException(SR.GetString("AreaItemCollectionIsReadOnly"));
            }

            base.InsertItem(index, item);
        }

        /// <summary>
        /// Removes the item at the specified index.
        /// </summary>
        /// <param name="index">The index.</param>
        protected override void RemoveItem(int index)
        {
            if (!this.IsEditable)
            {
                //throw new InvalidOperationException(SR.GetString("AreaItemCollectionIsReadOnly"));
            }

            base.RemoveItem(index);
        }

        /// <summary>
        /// Raises the <see cref="SwapCollection{T}.CollectionChanging"/> event.
        /// </summary>
        /// <param name="e">The <see cref="NotifyCollectionChangedEventArgs"/> instance containing the event data.</param>
        protected override void OnCollectionChanging(System.Collections.Specialized.NotifyCollectionChangedEventArgs e)
        {
            base.OnCollectionChanging(e);

            if (!this.CancelCollectionChanging)
            {
                if (e.Action == System.Collections.Specialized.NotifyCollectionChangedAction.Add)
                {
                    foreach (var item in e.NewItems)
                    {
                        if (item is IComparable)
                        {
                            foreach (AreaItemsCollection filtersCollection in this.UniqueGroup.Collections)
                            {
                                foreach (IAreaItemViewModel areaMember in filtersCollection)
                                {
                                    IComparable member = areaMember;
                                    if (member != null && member.CompareTo(item) == 0)
                                    {
                                        throw new ArgumentException(OlapResources.GetString("ItemAlreadyAdded"));
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }

        #endregion // Overrides
    }    
}
