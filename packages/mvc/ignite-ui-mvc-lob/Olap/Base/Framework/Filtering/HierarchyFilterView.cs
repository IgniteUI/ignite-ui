using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Core.Data;
using System.Runtime.CompilerServices;

namespace Infragistics.Olap.Core
{
    /// <summary>
    /// Provides a view about the visual state of the members of a <see cref="Hierarchy"/> as each member of the
    /// hierarchy is reflected by instance of <see cref="FilterMember"/> class.
    /// </summary>
#if TINYCLR    
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
    [DontObfuscate]
#endif
    internal class HierarchyFilterView
    {
        private IDictionary<string, FilterMember> _filterItems;
        private IDictionary<int, IList<FilterMember>> _filterLevels;
        private IDictionary<string, FilterMember> _selectedFilterItems = new Dictionary<string, FilterMember>();

        /// <summary>
        /// Initializes a new instance of the <see cref="HierarchyFilterView"/> class.
        /// </summary>
        /// <param name="hierarchy">The hierarchy this instance is working with.</param>
        public HierarchyFilterView(Hierarchy hierarchy)
        {
            this.Hierarchy = hierarchy;
            this._filterLevels = new Dictionary<int, IList<FilterMember>>();
            this._filterItems = new Dictionary<string, FilterMember>();
        }

        /// <summary>
        /// Occurs when expansion state of a filter member of this view is changed.
        /// </summary>
        public event EventHandler<FilterMemberStateChangedEventArgs> FilterMemberExpansionChanged;

        /// <summary>
        /// Occurs when selection state of a filter member of this view is changed.
        /// This event is fired just for the very first filter member in the hierarchy that changes its selection state.
        /// </summary>
        public event EventHandler<FilterMemberStateChangedEventArgs> FilterMemberSelectionChanged;

        /// <summary>
        /// Gets the hierarchy this filter view instance is working with.
        /// </summary>
        public Hierarchy Hierarchy { get; private set; }

        /// <summary>
        /// Creates filter members for the specified members and attach them to this filter view.
        /// </summary>
        /// <param name="members">The members.</param>
        public void AddFiltersForMembers(IEnumerable<Member> members)
        {
            foreach (Member member in members)
            {
                this.AddFilterForMember(member);
            }
        }

        /// <summary>
        /// Creates filter member for the specified member and attach it to this filter view.
        /// </summary>
        /// <param name="member">The member.</param>
        public void AddFilterForMember(Member member)
        {
            if (!this._filterItems.ContainsKey(member.UniqueName))
            {
                FilterMember filterItem = new FilterMember(member);
                filterItem.PropertyChanged += this.FilterItem_PropertyChanged;
                filterItem.SelectionChanged += this.FilterItem_SelectionChanged;
                IList<FilterMember> levelItems;
                if (!this._filterLevels.TryGetValue(member.LevelDepth, out levelItems))
                {
                    levelItems = new List<FilterMember>();
                    this._filterLevels.Add(member.LevelDepth, levelItems);
                }

                this._filterItems.Add(member.UniqueName, filterItem);
                this._selectedFilterItems.Add(member.UniqueName, filterItem);
                levelItems.Add(filterItem);

                this.AddChildren(filterItem);
                this.AttachToParent(filterItem);

            }
        }

        /// <summary>
        /// Gets the filter member for the specified unique name.
        /// </summary>
        /// <param name="memberUniqueName">The unique name of the member.</param>
        /// <returns>The filter member.</returns>
        public FilterMember TryGetFilterMember(string memberUniqueName)
        {
            if (this._filterItems.ContainsKey(memberUniqueName))
            {
                return this._filterItems[memberUniqueName];
            }

            return null;
        }

        /// <summary>
        /// Gets the list of the filter members which appear at the root of the hierarchy.
        /// </summary>
        /// <returns></returns>
        public IList<FilterMember> GetRootFilterMembers()
        {
            int minIndex = -1;
            foreach (int key in this._filterLevels.Keys)
            {
                if (minIndex == -1)
                {
                    minIndex = key;
                }
                else
                {
                    minIndex = Math.Min(key, minIndex);
                }
            }

            if (minIndex == -1)
            {
                // no entries added yet
                return null;
            }

            return this._filterLevels[minIndex];
        }

        /// <summary>
        /// Gets a list of selected filter members sufficient to represent the current selection state of the hierarchy.
        /// </summary>
        /// <returns></returns>
        public IList<FilterMember> GetSelectedFilterItems()
        {
            IList<FilterMember> rootLevelItems = this.GetRootFilterMembers();
            IList<FilterMember> filterItems = new List<FilterMember>();
            int selectedRootLevelItemsCount = 0;

            foreach (FilterMember rootLevelItem in rootLevelItems)
            {
                if (rootLevelItem.IsSelected.HasValue == true && rootLevelItem.IsSelected.Value == true)
                {
                    selectedRootLevelItemsCount++;
                }
            }

            if (selectedRootLevelItemsCount == rootLevelItems.Count)
            {
                return filterItems;
            }

            foreach (FilterMember rootLevelItem in rootLevelItems)
            {
                if (rootLevelItem.IsSelected.HasValue == false)
                {
                    this.FillSelectedItems(rootLevelItem, filterItems);
                }
                else if (rootLevelItem.IsSelected.HasValue == true && rootLevelItem.IsSelected.Value == true)
                {
                    // possible scenario when there is more than one root item
                    filterItems.Add(rootLevelItem);
                }
            }

            return filterItems;
        }

        private void FilterItem_SelectionChanged(object sender, EventArgs e)
        {
            if (this.FilterMemberSelectionChanged != null)
            {
                this.FilterMemberSelectionChanged(this, new FilterMemberStateChangedEventArgs((FilterMember)sender));
            }
        }

        private void FilterItem_PropertyChanged(object sender, PropertyChangedEventArgs e)
        {
            if (e.PropertyName == "IsExpanded")
            {
                if (this.FilterMemberExpansionChanged != null)
                {
                    this.FilterMemberExpansionChanged(this, new FilterMemberStateChangedEventArgs((FilterMember)sender));
                }
            }
        }        

        private void FillSelectedItems(FilterMember filterItem, IList<FilterMember> filterItems)
        {
            if (filterItem.IsSelected.HasValue == true && filterItem.IsSelected.Value == true)
            {
                filterItems.Add(filterItem);
            }
            else
            {
                if (filterItem.Children == null)
                {
                    return;
                }

                foreach (FilterMember child in filterItem.Children)
                {
                    this.FillSelectedItems(child, filterItems);
                }
            }
        }

        private void AttachToParent(FilterMember filterItem)
        {
            string parentName = filterItem.Member.ParentUniqueName;
            if (string.IsNullOrEmpty(parentName))
            {
                return;
            }

            FilterMember parentItem;
            if (this._filterItems.TryGetValue(parentName, out parentItem))
            {
                parentItem.AddChildItem(filterItem);
                if (parentItem.IsSelected.HasValue == true && parentItem.IsSelected.Value == false)
                {
                    filterItem.IsSelected = false;
                }
            }
        }

        private void AddChildren(FilterMember filterItem)
        {
            int levelIndex = filterItem.Member.LevelDepth;
            IList<FilterMember> nextLevelMembers;
            if (this._filterLevels.TryGetValue(levelIndex + 1, out nextLevelMembers))
            {
                foreach (FilterMember nextLevelMember in nextLevelMembers)
                {
                    if (nextLevelMember.Member.ParentUniqueName == filterItem.Member.UniqueName)
                    {
                        filterItem.AddChildItem(nextLevelMember);
                    }
                }
            }
        }
    }

    /// <summary>
    /// Provides an information about expansion and selection state of a <see cref="Data.Member"/> of hierarchy.
    /// </summary>
#if TINYCLR
    [DontObfuscate]
#endif
    internal class FilterMember : INotifyPropertyChanged
    {
        // private ObservableCollection<FilterMember> _childrenList;
        private bool? _isSelected;
        private bool _isExpanded;
        private bool _skipParentUpdate = false;
        private bool _skipChildrenUpdate = false;

        /// <summary>
        /// Initializes a new instance of the <see cref="FilterMember"/> class.
        /// </summary>
        /// <param name="member">The member.</param>
        internal FilterMember(Member member)
        {
            bool? trueValue = true;
            this._isSelected = trueValue;
            this.Member = member;

            this.UnselectedChildrenCount = 0;
            this.NullChildrenCount = 0;
        }

        /// <summary>
        /// Occurs when <see cref="IsSelected"/> changes.
        /// </summary>
        public event EventHandler<EventArgs> SelectionChanged;

        /// <summary>
        /// Occurs when a property value has changed.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        /// <summary>
        /// Gets the parent filter member.
        /// </summary>
        public FilterMember Parent { get; private set; }

        /// <summary>
        /// Gets the member this filter member is working with.
        /// </summary>
        public Member Member { get; private set; }

        /// <summary>
        /// Gets a value indicating whether this instance is expandable.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is expandable; otherwise, <c>false</c>.
        /// </value>
        public bool IsExpandable { get { return this.Member.ChildrenCardinality > 0; } }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is expanded.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is expanded; otherwise, <c>false</c>.
        /// </value>
        public bool IsExpanded
        {
            get { return this._isExpanded; }
            set
            {
                if (this._isExpanded != value)
                {
                    this._isExpanded = value;
                    this.OnPropertyChanged("IsExpanded");
                }
            }
        }        

        /// <summary>
        /// Gets or sets a value indicating whether this instance is selected.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is selected; otherwise, <c>false</c>.
        /// </value>
        public bool? IsSelected
        {
            get { return this._isSelected; }
            set
            {
                bool? newValue = value;
                bool? nullValue = null;
                if ((this._isSelected == newValue) == false)
                {
                    bool? oldValue = this._isSelected;
                    this._isSelected = value;
                    if (!this._skipChildrenUpdate)
                    {
                        if (this._isSelected.HasValue == true)
                        {
                            if (this.Children != null)
                            {
                                foreach (FilterMember filterItem in this.Children)
                                {
                                    filterItem._skipParentUpdate = true;
                                    filterItem.IsSelected = this._isSelected;
                                    filterItem._skipParentUpdate = false;
                                }
                            }
                        }
                    }

                    if (this.Parent != null)
                    {
                        // keep this if-else blocks in this way because js translator
                        // does not translate OR-state properly for nullable types
                        if (oldValue.HasValue == true && oldValue.Value == false)
                        {
                            if (this._isSelected.HasValue == false)
                            {
                                // unselected -> null
                                this.UpdateNullChildrenCount(true);
                            }

                            this.UpdateUnselectedChildrenCount(false);
                        }
                        else if (oldValue.HasValue == false)
                        {
                            if (this._isSelected.HasValue == true && this._isSelected.Value == false)
                            {
                                // null -> unselected
                                this.UpdateUnselectedChildrenCount(true);
                            }

                            this.UpdateNullChildrenCount(false);
                        }
                        else
                        {
                            // old value is true
                            if (this._isSelected.HasValue == true && this._isSelected.Value == false)
                            {
                                // selected -> unselected
                                this.UpdateUnselectedChildrenCount(true);
                            }
                            else if (this._isSelected.HasValue == false)
                            {
                                // selected -> null
                                this.UpdateNullChildrenCount(true);
                            }
                        }

                        if (!this._skipParentUpdate)
                        {                            
                            this.Parent._skipChildrenUpdate = true;
                            int unselected = this.Parent.UnselectedChildrenCount;
                            int nullSelected = this.Parent.NullChildrenCount;

                            int total = this.Parent.Children.Count;

                            if (nullSelected == 0)
                            {
                                if (unselected == 0)
                                {
                                    this.Parent.IsSelected = true;
                                }
                                else if (unselected == total)
                                {
                                    this.Parent.IsSelected = false;
                                }
                                else
                                {
                                    this.Parent.IsSelected = nullValue;                                    
                                }
                            }
                            else
                            {
                                this.Parent.IsSelected = nullValue;
                            }

                            this.Parent._skipChildrenUpdate = false;
                        }
                    }

                    this.OnPropertyChanged("IsSelected");
                    if (!this._skipParentUpdate && !this._skipChildrenUpdate)
                    {
                        if (this.SelectionChanged != null)
                        {
                            this.SelectionChanged(this, EventArgs.Empty);
                        }
                    }
                }
            }
        }

        private void UpdateUnselectedChildrenCount(bool increaseUnselected)
        {
            if (increaseUnselected)
            {
                this.Parent.UnselectedChildrenCount =
                    this.Parent.UnselectedChildrenCount + 1;
            }
            else
            {
                this.Parent.UnselectedChildrenCount =
                    this.Parent.UnselectedChildrenCount - 1;
            }
        }

        private void UpdateNullChildrenCount(bool increaseUnselected)
        {
            if (increaseUnselected)
            {
                this.Parent.NullChildrenCount =
                    this.Parent.NullChildrenCount + 1;
            }
            else
            {
                this.Parent.NullChildrenCount =
                    this.Parent.NullChildrenCount - 1;
            }
        }

        /// <summary>
        /// Gets the children filter members of this instance.
        /// </summary>
        public IList<FilterMember> Children { get; private set; }

        internal void AddChildItem(FilterMember filterItem)
        {
            if (this.Children == null)
            {
                this.Children = new List<FilterMember>();
                // this.Children = new ReadOnlyObservableCollection<FilterMember>(this._childrenList);
            }

            filterItem.Parent = this;
            this.Children.Add(filterItem);
            this.OnPropertyChanged("Children");
        }

        internal int UnselectedChildrenCount { get; set; }
        internal int NullChildrenCount { get; set; }

        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }
    }

    /// <summary>
    /// Provides event arguments for <see cref="HierarchyFilterView.FilterMemberSelectionChanged"/> and
    /// <see cref="HierarchyFilterView.FilterMemberExpansionChanged"/> events.
    /// </summary>
#if TINYCLR
    [DontObfuscate]
#endif
    internal class FilterMemberStateChangedEventArgs : EventArgs
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="FilterMemberStateChangedEventArgs"/> class.
        /// </summary>
        /// <param name="filterMember">The filter member.</param>
        public FilterMemberStateChangedEventArgs(FilterMember filterMember)
        {
            this.FilterMember = filterMember;
        }

        /// <summary>
        /// Gets the filter member which state has changed.
        /// </summary>
        public FilterMember FilterMember { get; private set; }
    }
}
