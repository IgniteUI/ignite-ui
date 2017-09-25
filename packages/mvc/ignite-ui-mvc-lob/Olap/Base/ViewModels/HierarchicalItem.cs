using System.Collections.ObjectModel;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides convinient way different varios items to be dispalayed in hierarchycal structure.
    /// </summary>
    public class HierarchicalItem : ViewModelBase
    {
        private string _caption;
        private ObservableCollection<HierarchicalItem> _items = new ObservableCollection<HierarchicalItem>();
        private object _dataObject;
        private ItemTypes _itemType;

        /// <summary>
        /// Gets or sets the text that is dispalyed in UI.
        /// </summary>
        public string Caption
        {
            get
            {
                return this._caption;
            }

            set
            {
                if (this._caption != value)
                {
                    this._caption = value;
                    this.OnPropertyChanged("Caption");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the UI should expand this instance by default.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if in the UI this instance is expanded by default; otherwise, <c>false</c>.
        /// </value>
        public bool ExpandWhenInitialized { get; set; }

        /// <summary>
        /// Gets or sets the instance of the meta item that this <see cref="HierarchicalItem"/> represents.
        /// </summary>
        public object DataObject
        {
            get
            {
                return this._dataObject;
            }

            set
            {
                if (this._dataObject != value)
                {
                    this._dataObject = value;
                    this.OnPropertyChanged("DataObject");
                }
            }
        }

        /// <summary>
        /// Gets the collection of child items of this <see cref="HierarchicalItem"/>.
        /// </summary>
        public ObservableCollection<HierarchicalItem> Items
        {
            get
            {
                return this._items;
            }
        }

        /// <summary>
        /// Gets or sets the <see cref="ItemTypes"/> of the meta item.
        /// </summary>
        public ItemTypes ItemType
        {
            get
            {
                return this._itemType;
            }

            set
            {
                if (this._itemType != value)
                {
                    this._itemType = value;
                    this.OnPropertyChanged("ItemType");
                }
            }
        }
    }
}
