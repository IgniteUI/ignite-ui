using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Linq;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a wrapper for IMember to add a functionality for setting filter properties
    /// </summary>
    public class FilterMember : IFilterMember, IFilterSource, ICoreMember
    {
        #region Constants

        private const string FilterMembersPropertyName = "FilterMembers";
        private const string HasChildrenPropertyName = "HasChildren";
        private const string IsExpandedPropertyName = "IsExpanded";
        private const string IsLoadedPropertyName = "IsLoaded";

        #endregion // Constants

        #region Members

        private bool _isExpanded;
        private bool _isLoaded;
        private bool? _isSelected;
        private bool? _isSelectedOriginalValue;

        private ObservableCollection<IFilterMember> _internalFilterMembers;
        private ReadOnlyObservableCollection<IFilterMember> _filterMembers;
        private bool _suppressPropertyChanged;

        private bool _isUpdatingChildrenState;
        private bool _skipChildrenUpdate;
        private bool _isFilterSourceSelectionChanged;
        private bool _isModifiedByHiearchyChange;

        protected bool CommitsIsSelected { get; private set; }

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="FilterMember"/> class.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> instance that owns the filter members hierarchy.</param>
        /// <param name="parent">The parent of this member in members hierarchy.</param>
        /// <param name="member">The member that will be wrapped.</param>
        /// <param name="filterSource">The filter source.</param>
        public FilterMember(IFilterViewModel filterViewModel, IFilterMember parent, IMember member, IFilterSource filterSource)
        {
            this._internalFilterMembers = new ObservableCollection<IFilterMember>();
            this._filterMembers = new ReadOnlyObservableCollection<IFilterMember>(this._internalFilterMembers);

            this._isSelected = true;
            this._isSelectedOriginalValue = true;
            this.FilterViewModel = filterViewModel;
            this.ParentMember = parent;
            this.Member = member;

            if (parent != null)
            {                
                if (parent.HasPendingChanges)
                {
                    this._isSelected = parent.IsSelected != false;
                    this._isSelectedOriginalValue = parent.FilterSource.IsSelected ?? true;
                }
                else
                {
                    // select this member if parent is into intermediate selection state 
                    this._isSelected = parent.IsSelected ?? true;
                    this._isSelectedOriginalValue = this._isSelected;
                }
            }
        }

        #endregion

        #region Events

        #region Implementation of INotifyPropertyChanged

        /// <summary>
        /// Occurs when a property value changes.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        #endregion // Implementation of INotifyPropertyChanged

        /// <summary>
        /// Occurs when <see cref="IsSelected"/> property changes.
        /// </summary>
        public event EventHandler<EventArgs> SelectionChanged;

        /// <summary>
        /// Occurs when selection changes are commited.
        /// </summary>
        public event EventHandler<EventArgs> SelectionChangeCommited;

        #endregion Events

        #region Properties

        #region Implementation of IFilterMember
        /// <summary>
        /// Gets a value indicating whether data source should skip loading of children members.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance should skip loading; otherwise, <c>false</c>.
        /// </value>
        public bool DelayLoading { get; set; }

        /// <summary>
        /// Gets or sets the underlaying filter source.
        /// </summary>
        /// <value></value>
        public IFilterSource FilterSource
        {
            get { return this; }
        }

        /// <summary>
        /// Gets a value indicating whether this instance has uncommited changes.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has any uncommited changes; otherwise, <c>false</c>.
        /// </value>
        public bool HasPendingChanges
        {
            get
            {
                return this.IsSelected != this.FilterSource.IsSelected;
                //return this.IsSelected != this.IsSelectedOriginalValue;
            }
        }

        /// <summary>
        /// Gets the name of the element.
        /// </summary>
        /// <value>The name of the element.</value>
        public string Name
        {
            get
            {
                return this.Member.Name;
            }
        }

        /// <summary>
        /// Gets the unique name of the element.
        /// </summary>
        /// <value>The unique name of the element.</value>
        public string UniqueName
        {
            get
            {
                return this.Member.UniqueName;
            }
        }

        /// <summary>
        /// Gets the caption of the element.
        /// </summary>
        /// <value>The caption of the element.</value>
        public string Caption
        {
            get
            {
                return this.Member.Caption;
            }
        }

        /// <summary>
        /// Gets the member for which we will set filter properties.
        /// </summary>
        /// <value>The member.</value>
        public IMember Member { get; private set; }

        /// <summary>
        /// Gets the filter members. The collection contains all the child members of current member.
        /// </summary>
        /// <value>The filter members.</value>
        public ReadOnlyObservableCollection<IFilterMember> FilterMembers
        {
            get
            {                
                return this._filterMembers;
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the child of this member should be visible.
        /// </summary>
        /// <value><c>true</c> if this member is expanded; otherwise, <c>false</c>.</value>
        public bool IsExpanded
        {
            get
            {
                return this._isExpanded;
            }

            set
            {
                //  TFS203258
                //  I externalized this so the caller can conditionally
                //  expand a filter member.
                #region Refactored
                //if (this._isExpanded != value)
                //{
                //    this._isExpanded = value;
                //    if (this._isExpanded && this.ParentMember != null)
                //    {
                //        this.ParentMember.IsExpanded = true;
                //    }

                //    this.OnPropertyChanged(IsExpandedPropertyName);
                //}
                #endregion Refactored

                this.SetExpandedState(value, null);
            }
        }

        //  TFS203258
        #region SetExpandedState
#if DEBUG
        /// <summary>
        /// Expands or collapses this FilterMember. If specified, the
        /// 'shouldExpandCallback' method is called and if false is returned
        /// this FilterMember is not expanded.
        /// </summary>
        /// <param name="value">The vew value for the IsExpanded property</param>
        /// <param name="shouldExpandCallback">Callback that allows caller to 'cancel' expansion.</param>
#endif
        internal void SetExpandedState(
            bool value,
            Func<IFilterMember, bool> shouldExpandCallback)
        {
            if (this._isExpanded != value)
            {
                if (value && shouldExpandCallback != null)
                {
                    if (shouldExpandCallback(this) == false)
                        return;
                }

                this._isExpanded = value;

                if (this._isExpanded && this.ParentMember != null)
                {
                    FilterMember parent = this.ParentMember as FilterMember;
                    parent.SetExpandedState(this._isExpanded, shouldExpandCallback);
                }

                this.OnPropertyChanged(IsExpandedPropertyName);
            }
        }
        #endregion SetExpandedState

        /// <summary>
        /// Gets or sets a value indicating whether this instance is the original initiator of the selection change.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is change source; otherwise, <c>false</c>.
        /// </value>
        public bool IsChangeSource
        {
            get; protected set;
        }

        private bool _isReferenceExcluded;
        private IList<object> _listenersList = new List<object>();
        /// <summary>
        /// Gets or sets the selection state of this instance in the context of <see cref="IFilterSource"/>.
        /// </summary>
        bool? IFilterSource.IsSelected
        {
            get
            {
                return this._isSelectedOriginalValue;
            }

            set
            {
                if (this._isSelectedOriginalValue != value)
                {
                    this._isSelectedOriginalValue = value;

                    if (!this.CommitsIsSelected)
                    {
                        this._isFilterSourceSelectionChanged = true;
                        this.IsSelected = value;
                        this._isFilterSourceSelectionChanged = false;
                    }

                    this.OnSelectionChangeCommited();
                    this.OnPropertyChanged("IsSelected");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is excluded by the changes provoked by another <see cref="IFilterSource"/> instance.
        /// </summary>
        bool IFilterSource.IsReferenceExcluded
        {
            get { return this.IsReferenceExcluded; }
            set { this.IsReferenceExcluded = value; }
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance is excluded by the changes provoked by another <see cref="IFilterMember"/> instance
        /// connected to the same data as this instance does.
        /// </summary>
        protected bool IsReferenceExcluded
        {
            get
            {
                return this._isReferenceExcluded;
            }

            set
            {
                if (this._isReferenceExcluded != value)
                {
                    this._isReferenceExcluded = value;
                    this.OnPropertyChanged("IsReferenceExcluded");
                }
            }
        }

        /// <summary>
        /// Gets the collection of all filter source listeners currently attached to this instance.
        /// </summary>
        /// <value>The filter source listeners.</value>
        IList<object> IFilterSource.FilterSourceListeners
        {
            get
            {
                return this._listenersList;
            }
        }

        /// <summary>
        /// Gets the view model instance which this instance is related to.
        /// </summary>
        public IOlapViewModel ViewModel
        {
            get { return this.FilterViewModel.ViewModel; }
        }

        /// <summary>
        /// Adds a filter source listener to this filter source.
        /// </summary>
        /// <param name="listener">The filter source listener object.</param>
        void IFilterSource.AddFilterSourceListener(object listener)
        {
            if (!this._listenersList.Contains(listener))
            {
                this._listenersList.Add(listener);
            }
        }

        /// <summary>
        /// Removes a filter source listener.
        /// </summary>
        /// <param name="listener">The filter source listener object.</param>
        void IFilterSource.RemoveFilterSourceListener(object listener)
        {
            this._listenersList.Remove(listener);
            if (this._listenersList.Count == 0)
            {
                this.OnReleaseFilterSource();
            }
        }

        /// <summary>
        /// Called when filter source usage is released.
        /// </summary>
        protected virtual void OnReleaseFilterSource()
        {            
        }

        /// <summary>
        /// Gets or sets a value indicating whether this member is selected.
        /// </summary>
        /// <value><c>true</c> if this member is selected; otherwise, <c>false</c>.</value>
        public bool? IsSelected
        {
            get
            {
                return this._isSelected;
            }

            set
            {
                if (this._isSelected != value)
                {                    
                    if (!this._isModifiedByHiearchyChange)
                    {
                        this.IsChangeSource = true;
                    }

                    this._isSelected = value;

                    this.OnSelectionChanged();
                    this.OnPropertyChanged("IsSelected");
                    if (this.SelectionChanged != null)
                    {
                        this.SelectionChanged(this, EventArgs.Empty);
                    }

                    this.IsChangeSource = false;
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether the children of this member are loaded.
        /// </summary>
        /// <value>
        ///     <c>true</c> if the children of this member are loaded; otherwise, <c>false</c>.
        /// </value>
        public bool IsLoaded
        {
            get
            {
                return this._isLoaded;
            }

            set
            {
                if (this._isLoaded != value)
                {
                    this._isLoaded = value;
                    this.OnPropertyChanged(IsLoadedPropertyName);
                    this.OnPropertyChanged(HasChildrenPropertyName);
                }
            }
        }

        /// <summary>
        /// Gets a value indicating whether this member has children.
        /// </summary>
        /// <value>
        ///     <c>true</c> if this instance has children; otherwise, <c>false</c>.
        /// </value>
        public bool HasChildren
        {
            get
            {
                if (this.Member.LevelDepth >= Member.ParentLevel.ParentHierarchy.Levels.Count - 1)
                {
                    return false;
                }

                if (!this.IsLoaded)
                {
                    return true;
                }

                return
                    (this.FilterMembers != null && this.FilterMembers.Count > 0); // ||
                //this.Member.ChildCount > 0;
            }
        }

        /// <summary>
        /// Gets the parent <see cref="IFilterMember"/> of this filter member.
        /// </summary>
        public IFilterMember ParentMember
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets the <see cref="IFilterViewModel"/> that owns the filter members hierarchy.
        /// </summary>
        public IFilterViewModel FilterViewModel { get; internal set; }

        #endregion // Implementation of IFilterMember

        #region Internal

        internal ObservableCollection<IFilterMember> InternalFilterMembers
        {
            get
            {                
                return this._internalFilterMembers;
            }
        }

        #endregion // Internal

        #region Proptected

        //protected internal bool? IsSelectedOriginalValue
        //{
        //    get
        //    {
        //        return this._isSelectedOriginalValue;
        //    }

        //    set
        //    {
        //        if (this._isSelectedOriginalValue != value)
        //        {
        //            this._isSelectedOriginalValue = value;
        //            this.OnSelectionChangeCommited();
        //        }
        //    }
        //}

        /// <summary>
        /// Gets or sets a value indicating whether the change of <see cref="IsSelected"/> will be
        /// reflected by the selection state of to its parents and of its children.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is hierarchy update suppressed; otherwise, <c>false</c>.
        /// </value>
        protected bool IsHierarchyUpdateSuppressed
        {
            get;
            set;
        }

        #endregion

        #endregion // Properties

        #region Methods

        #region Public

        /// <summary>
        /// Called in order to commit the pending changes.
        /// </summary>
        public virtual void CommitChanges()
        {
            this.CommitsIsSelected = true;

            this.FilterSource.IsSelected = this.IsSelected;
            if (this.FilterMembers != null)
            {
                foreach (IFilterMember childMember in this.FilterMembers)
                {
                    childMember.CommitChanges();
                }
            }

            this.CommitsIsSelected = false;
        }

        /// <summary>
        /// Called in order to rollback the pending changes.
        /// </summary>
        public virtual void RollbackChanges()
        {
            this.IsHierarchyUpdateSuppressed = true;
            this.IsSelected = this.GetCurrentIsSelectedState();
            this.IsHierarchyUpdateSuppressed = false;

            if (this.FilterMembers != null)
            {
                foreach (IFilterMember childMember in this.FilterMembers)
                {
                    childMember.RollbackChanges();
                }
            }
        }

        #region AddFilterMember

        /// <summary>
        /// Adds a new filter member to <see cref="FilterMembers"/> collection.
        /// </summary>
        /// <param name="filterMember">The filter member to be added.</param>
        public void AddFilterMember(IFilterMember filterMember)
        {
            if (filterMember == null)
            {
                throw new ArgumentNullException("filterMember");
            }

            lock (this.InternalFilterMembers)
            {
                this.InternalFilterMembers.Add(filterMember);
                this.OnAddFilterMember(filterMember);

                this.OnPropertyChanged(FilterMembersPropertyName);
                this.OnPropertyChanged(HasChildrenPropertyName);
            }
        }

        #endregion // AddFilterMember

        #region AddFilterMembers
        /// <summary>
        /// Adds filter members to FilterMembers collection
        /// </summary>
        /// <param name="filterMembers">The filter members to be added.</param>
        public void AddFilterMembers(ObservableCollection<IFilterMember> filterMembers)
        {
            if (filterMembers == null)
            {
                throw new ArgumentNullException("filterMembers");
            }

            lock (this.InternalFilterMembers)
            {
                this._suppressPropertyChanged = true;
                foreach (IFilterMember filterMember in filterMembers)
                {
                    this.AddFilterMember(filterMember);
                }

                this._suppressPropertyChanged = false;
                //this.OnPropertyChanged(FilterMembersPropertyName);
                //this.OnPropertyChanged(HasChildrenPropertyName);

                if (filterMembers.Count > 0)
                {
                    this.OnPropertyChanged(FilterMembersPropertyName);
                }
            }
        }

        #endregion // AddFilterMembers

        #region ClearFilterMembers

        /// <summary>
        /// Removes all children from FilterMembers collection.
        /// </summary>
        public void ClearFilterMembers()
        {
            lock (this.InternalFilterMembers)
            {
                if (this.InternalFilterMembers != null && this.InternalFilterMembers.Count > 0)
                {
                    // this.InternalFilterMembers.Clear();
                    this._suppressPropertyChanged = true;
                    for (int i = this.InternalFilterMembers.Count - 1; i >= 0; i--)
                    {
                        IFilterMember filterMember = this.InternalFilterMembers[i];
                        this.RemoveFilterMember(filterMember);
                    }

                    this._suppressPropertyChanged = false;
                    this.OnPropertyChanged(FilterMembersPropertyName);
                }
            }
        }

        #endregion //ClearFilterMembers

        #region RemoveFilterMember
        /// <summary>
        /// Removes filter member from <see cref="FilterMembers"/> collection.
        /// </summary>
        /// <param name="filterMember">The filter member to be added.</param>
        public void RemoveFilterMember(IFilterMember filterMember)
        {
            if (filterMember == null)
            {
                throw new ArgumentNullException("filterMember");
            }

            lock (this.InternalFilterMembers)
            {
                this.InternalFilterMembers.Remove(filterMember);
                this.OnRemoveFiterMember(filterMember);

                this.OnPropertyChanged(FilterMembersPropertyName);
            }
        }

        #endregion // RemoveFilterMember

        #endregion Public

        /// <summary>
        /// Called when a <paramref name="filterMember"/> is added to <see cref="FilterMembers"/> collection.
        /// </summary>
        /// <param name="filterMember">The filter member.</param>
        protected virtual void OnAddFilterMember(IFilterMember filterMember)
        {
        }

        /// <summary>
        /// Called when a <paramref name="filterMember"/> is removed from <see cref="FilterMembers"/> collection.
        /// </summary>
        /// <param name="filterMember">The filter member.</param>
        protected virtual void OnRemoveFiterMember(IFilterMember filterMember)
        {
        }

        /// <summary>
        /// Gets the value which refers to the actual selection state of this instance.
        /// </summary>
        /// <returns></returns>
        protected virtual bool? GetCurrentIsSelectedState()
        {
            return this.FilterSource.IsSelected;
        }

        /// <summary>
        /// Called when <see cref="IsSelected"/> value changes.
        /// </summary>
        protected virtual void OnSelectionChanged()
        {
            if (!this.IsHierarchyUpdateSuppressed)
            {
                this.UpdateChildrenState(this._isSelected);
                this.UpdateParentState();
            }
        }

        /// <summary>
        /// Called when pending selection changes are commited.
        /// </summary>
        protected virtual void OnSelectionChangeCommited()
        {            
            if (this.SelectionChangeCommited != null)
            {
                this.SelectionChangeCommited(this, EventArgs.Empty);
            }
        }

        /// <summary>
        /// Should be called when the value of the property is changed
        /// </summary>
        /// <param name="propertyName">Tha name of the changed property.</param>
        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this._suppressPropertyChanged)
            {
                return;
            }

            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }

        private void UpdateChildrenState(bool? isSelected)
        {
            if (this._skipChildrenUpdate)
            {
                return;
            }

            this._isUpdatingChildrenState = true;

            if (this.FilterMembers != null && isSelected != null)
            {
                foreach (FilterMember filterMember in this.FilterMembers)
                {
                    filterMember._isModifiedByHiearchyChange = true;
                    if (this._isFilterSourceSelectionChanged)
                    {
                        filterMember.FilterSource.IsSelected = isSelected;
                    }
                    else
                    {
                        filterMember.IsSelected = isSelected;
                    }
                    filterMember._isModifiedByHiearchyChange = false;
                }
            }

            this._isUpdatingChildrenState = false;
        }

        private void UpdateParentState()
        {
            FilterMember parentFilterMember = (FilterMember)this.ParentMember;
            if (parentFilterMember != null && !parentFilterMember._isUpdatingChildrenState)
            {
                parentFilterMember._isModifiedByHiearchyChange = true;
                if (this.IsSelected == null)
                {
                    if (this._isFilterSourceSelectionChanged)
                    {
                        this.ParentMember.FilterSource.IsSelected = null;
                    }
                    else
                    {
                        this.ParentMember.IsSelected = null;
                    }
                }
                else
                {
                    foreach (IFilterMember filterMember in this.ParentMember.FilterMembers)
                    {
                        if (filterMember.IsSelected != this.IsSelected)
                        {
                            if (this._isFilterSourceSelectionChanged)
                            {
                                this.ParentMember.FilterSource.IsSelected = null;
                            }
                            else
                            {
                                this.ParentMember.IsSelected = null;
                            }

                            parentFilterMember._isModifiedByHiearchyChange = false;
                            return;
                        }
                    }

                    parentFilterMember._skipChildrenUpdate = true;
                    if (this._isFilterSourceSelectionChanged)
                    {
                        this.ParentMember.FilterSource.IsSelected = this.IsSelected;
                    }
                    else
                    {
                        this.ParentMember.IsSelected = this.IsSelected;
                    }
                    
                    parentFilterMember._skipChildrenUpdate = false;
                }

                parentFilterMember._isModifiedByHiearchyChange = false;
            }
        }

        //private void FilterSource_PropertyChanged(object sender, PropertyChangedEventArgs e)
        //{
        //    if (e.PropertyName == "IsSelected")
        //    {
        //        this._isFilterSourceSelectionChanged = true;

        //        this.IsSelectedOriginalValue = this.FilterSource.IsSelected;
        //        this.IsSelected = this.FilterSource.IsSelected;

        //        if (this.FilterSource.IsChangeSource && !this._commitsIsSelected)
        //        {
        //            IMember parentMember = this.Member.ParentMember;
        //            if (parentMember == null)
        //            {
        //                this.CommitChanges();
        //            }
        //            else
        //            {
        //                while (true)
        //                {
        //                    if (parentMember.ParentMember == null)
        //                    {
        //                        IFilterMember lookupMember = this.FilterViewModel.GetFilterMember(parentMember);
        //                        if (lookupMember != null)
        //                        {
        //                            lookupMember.CommitChanges();
        //                        }

        //                        break;
        //                    }

        //                    parentMember = parentMember.ParentMember;
        //                }
        //            }
        //        }

        //        this._isFilterSourceSelectionChanged = false;
        //    }
        //}

        #endregion Methods

        IEnumerable<ICoreMember> ICoreMember.GetChildren()
        {
            return this._internalFilterMembers.OfType<ICoreMember>();
        }

        string ICoreMember.HierarchyUniqueName
        {
            get { return this.FilterViewModel.Hierarchy.UniqueName; }
        }

        int ICoreMember.LevelDepth
        {
            get { return this.Member.LevelDepth; }
        }
    }
}