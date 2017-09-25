using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;
using System.Collections.Specialized;
using System.Threading;
#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
using System.Windows.Threading;
#endif

namespace Infragistics.Olap
{

    /// <summary>
    /// Base implementation of view model responsible for filter functionality 
    /// </summary>
    public class FilterViewModelBase : ViewModelBase, IFilterViewModel
    {
        #region Constants

        /// <summary>
        /// Constant for the name of FilterMembers property to be used in PropertyChanged event 
        /// </summary>
        public const string FilterMembersPropertyName = "FilterMembers";

        /// <summary>
        /// Constant for the name of IsExpanded property to be used in PropertyChanged event 
        /// </summary>
        public const string IsExpandedPropertyName = "IsExpanded";

        #endregion // Constants

        #region Members
        private ObservableCollection<IFilterMember> _filterMembersCollection;
        private ReadOnlyObservableCollection<IFilterMember> _filterMembers;
        private IDictionary<int, IFilterMember> _memberFilterMembers = new Dictionary<int, IFilterMember>();

        private int _providerSimultaneouslyCalls;

        private bool _isLoadingMembers;
        private bool? _isAllSelected;
        private ManualResetEvent _waitToLoad = new ManualResetEvent(false);

        private bool _hasPendingChanges;

        private bool _hierarchyIsLoaded = false;
        private bool _hierarchyIsLoading = false;
        private DispatcherTimer _selectTimer = null;
        private EventHandler _selectTimerHandler = null;

        #endregion // Members

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="FilterViewModelBase"/> class.
        /// </summary>
        /// <param name="olapViewModel">The olap view model.</param>
        /// <param name="provider">The model provider which will be used to get the data.</param>
        /// <param name="cube">The cube in which the hierarchy to be filtered belongs.</param>
        /// <param name="hierarchy">The hierarchy to be displayed in the filter.</param>
        //// <param name="parentInFront">if set to <c>true</c> totals are shown in front.</param>
        public FilterViewModelBase(IOlapViewModel olapViewModel, IDataProvider provider, ICube cube, IHierarchy hierarchy) :
            this()
        {
            this.ViewModel = olapViewModel;
            this.DataProvider = provider;
            this.Cube = cube;
            this.Hierarchy = hierarchy;

            ISupportFilters filterableViewModel = olapViewModel as ISupportFilters;
            if (filterableViewModel != null)
            {
                this.AdvancedFilterViewModel = new AdvancedFilterViewModel(this, olapViewModel, hierarchy);
            }
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="FilterViewModelBase"/> class.
        /// The purpose of protected default constructor in this implementation is to hide the default constructor.
        /// </summary>
        protected FilterViewModelBase()
        {
            // this.HasPendingChanges = true;
            this.ParentInFront = true;

            // this.LoadedLevels = new List<ILevel>();
        }

        #endregion //Constructors

        #region Events

        /// <summary>
        /// Fired when asynchronous loading of filter members is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadFilterMembersCompleted;

        /// <summary>
        /// Fired when selection of any of child <see cref="FilterMember"/> changes.
        /// </summary>
        public event EventHandler<EventArgs> SelectionChanged;

        #endregion //Events

        #region Properties

        #region Public

        /// <summary>
        /// The <see cref="IOlapViewModel"/>  for this filter item.
        /// </summary>
        public IOlapViewModel ViewModel { get; private set; }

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
                return this._hasPendingChanges;

            }

            protected set
            {
                if (this._hasPendingChanges != value)
                {
                    this._hasPendingChanges = value;
                    //this.OnPropertyChanged("IsSelectedStateCommited");
                    this.OnPropertyChanged("HasPendingChanges");
                }
            }
        }

        /// <summary>
        /// Gets the string representation for the filter.
        /// </summary>
        /// <value>The caption.</value>
        public string Caption
        {
            get
            {
                return this.Hierarchy != null ? this.Hierarchy.Caption : null;
            }
        }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
        public object CompareKey
        {
            get { return this.Hierarchy; }
        }

        /// <summary>
        /// Gets or sets a value indicating whether this instance has pending changes.
        /// </summary>
        /// <value></value>
        public bool IsDirty
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the filter members. The collection contains all the members in the root level
        /// </summary>
        /// <value>The filter members.</value>
        public ReadOnlyObservableCollection<IFilterMember> FilterMembers
        {
            get
            {
                return this._filterMembers;
            }

            private set
            {
                this._filterMembers = value;
                this.OnPropertyChanged(FilterMembersPropertyName);
            }
        }

        /// <summary>
        /// Gets the model provider which is responsible for providing the data.
        /// </summary>
        /// <value>The model provider.</value>
        public IDataProvider DataProvider { get; private set; }

        /// <summary>
        /// Gets the hierarchy which will be used for filling the filter members.
        /// </summary>
        /// <value>The hierarchy.</value>
        public IHierarchy Hierarchy { get; private set; }

        /// <summary>
        /// Gets or sets a value indicating whether parent is in front of children.
        /// </summary>
        /// <value>
        ///     <c>true</c> if parent is in front of children; otherwise, <c>false</c>.
        /// </value>
        /// <remarks>
        /// If ParentInFront is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If ParentInFront is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        public bool ParentInFront { get; set; }

        /// <summary>
        /// Gets a value indicating whether the loading of <see cref="FilterMembers"/> is in progress.
        /// </summary>
        public bool IsLoadingMembers
        {
            get
            {
                return this._isLoadingMembers;
            }

            private set
            {
                if (this._isLoadingMembers != value)
                {
                    this._isLoadingMembers = value;
                    this.OnPropertyChanged("IsLoadingMembers");
                }
            }
        }

        private bool _setAllItems = true;
        /// <summary>
        /// Gets or sets a value indicating whether all <see cref="IFilterMember"/> instances 
        /// of <see cref="FilterMembers"/> collection are selected.
        /// </summary>
        public bool? IsAllSelected
        {
            get
            {
                return this._isAllSelected;
            }

            set
            {
                if (this._isAllSelected != value)
                {
                    this._isAllSelected = value;

                    if (this._isAllSelected.HasValue && this._setAllItems)
                    {
                        this.SelectAll(this._isAllSelected == true);
                    }

                    this.OnPropertyChanged("IsAllSelected");
                }
            }
        }

        /// <summary>
        /// Gets the view model for the advanced filtering.
        /// </summary>
        public IAdvancedFilterViewModel AdvancedFilterViewModel { get; private set; }

        #endregion // Public

        #region Internal

        internal ObservableCollection<IFilterMember> FilterMembersCollection
        {
            get
            {
                return this._filterMembersCollection;
            }
        }

        #endregion // Internal

        #region Private

        /// <summary>
        /// Gets or sets the cube in which the hierarchy to be filtered belongs.
        /// </summary>
        /// <value>The cube in which the hierarchy to be filtered belongs.</value>
        private ICube Cube { get; set; }

        #endregion // Private

        #endregion // Properties

        #region Methods

        #region Implementation of IFilterViewModel

        /// <summary>
        /// Blocks current thread until load of the members finish.
        /// </summary>
        public void WaitToLoad()
        {
            this._waitToLoad.Reset();
            this._waitToLoad.WaitOne();
        }

        /// <summary>
        /// Loads the filter members asynchronously.
        /// </summary>
        public void LoadFilterMembersAsync()
        {
            if (this.Hierarchy != null)
            {
                this.AttachToProvider();
                this.DataProvider.LoadMembersAsync(this.Cube, this.Hierarchy.Levels[0]);
            }
        }

        /// <summary>
        /// Disconnects this <see cref="FilterViewModelBase"/> from particular <see cref="IDataProvider"/>.
        /// </summary>
        public virtual void DetachFromProvider()
        {
            if (this._providerSimultaneouslyCalls > 0)
            {
                this._providerSimultaneouslyCalls--;
            }

            if (this._providerSimultaneouslyCalls == 0)
            {
                this.IsLoadingMembers = false;
                this.DataProvider.LoadMembersCompleted -= this.ProviderLoadMembersCompleted;
            }
        }

        /// <summary>
        /// Connects this <see cref="FilterViewModelBase"/> with particular <see cref="IDataProvider"/>.
        /// </summary>
        public virtual void AttachToProvider()
        {
            if (this._providerSimultaneouslyCalls == 0)
            {
                this.IsLoadingMembers = true;
                this.DataProvider.LoadMembersCompleted += this.ProviderLoadMembersCompleted;
            }

            this._providerSimultaneouslyCalls++;
        }

        /// <summary>
        /// Called in order to rollback the pending changes.
        /// </summary>
        public void RollbackChanges()
        {
            if (this.HasPendingChanges)
            {
                if (this.FilterMembers != null)
                {
                    foreach (IFilterMember filterMember in this.FilterMembers)
                    {
                        filterMember.RollbackChanges();
                    }
                }

                this.HasPendingChanges = false;
            }
        }

        /// <summary>
        /// Called in order to commit the pending changes.
        /// </summary>
        public void CommitChanges()
        {
            if (this.HasPendingChanges)
            {
                IList<IFilterMember> nonCommitedMembers = this._nonCommitedSelectionStateMembers.
                    OrderBy(fm => fm.Member.LevelDepth).ToList();

                this.CommitChangesForMemberHierarchy(nonCommitedMembers);
                this._nonCommitedSelectionStateMembers.Clear();
                this.HasPendingChanges = false;
            }
        }

        private void CommitChangesForMemberHierarchy(IList<IFilterMember> filterMembers)
        {
            if (filterMembers.Count > 0)
            {
                IFilterMember filterMember = filterMembers[0];
                filterMembers.Remove(filterMember);
                this.RemoveMemberChildrenFromList(filterMember, filterMembers);

                filterMember.CommitChanges();
                this.CommitChangesForMemberHierarchy(filterMembers);
            }
        }

        private void RemoveMemberChildrenFromList(IFilterMember parentFilterMember, IList<IFilterMember> filterMembers)
        {
            if (parentFilterMember.FilterMembers != null)
            {
                foreach (IFilterMember filterMember in parentFilterMember.FilterMembers)
                {
                    if (filterMember.HasPendingChanges)
                    {
                        filterMembers.Remove(filterMember);
                        this.RemoveMemberChildrenFromList(filterMember, filterMembers);
                    }
                }
            }
        }

        #endregion // Implementation of IFilterViewModel

        /// <summary>
        /// Gets the filter member related to given <see cref="IMember"/>.
        /// </summary>
        /// <param name="member">The member.</param>
        /// <returns>
        /// The instance of <see cref="IFilterMember"/> associated to the <paramref name="member"/>
        /// </returns>
        public IFilterMember GetFilterMember(IMember member)
        {
            int memberUniqueId = member.UniqueId;
            IFilterMember filterMember;
            this._memberFilterMembers.TryGetValue(memberUniqueId, out filterMember);

            return filterMember;
        }

        /// <summary>
        /// Gets the filter member for the given unique id.
        /// </summary>
        /// <param name="memberUniqueId">The member.</param>
        /// <returns>
        /// The instance of <see cref="IFilterMember"/> associated to the <paramref name="memberUniqueId"/>
        /// </returns>
        public IFilterMember GetFilterMember(int memberUniqueId)
        {
            IFilterMember filterMember;
            this._memberFilterMembers.TryGetValue(memberUniqueId, out filterMember);

            return filterMember;
        }

        /// <summary>
        /// Determines whether a filter member is found in children filter members of this instance for the specified member.
        /// </summary>
        /// <param name="member">The member.</param>
        /// <returns>
        /// 	<c>true</c> if children filter members hiearchy contains a filter member related to the specified member; otherwise, <c>false</c>.
        /// </returns>
        public bool ContainsFilterMember(IMember member)
        {
            return this._memberFilterMembers.ContainsKey(member.UniqueId);
        }

        /// <summary>
        /// See <see cref="IFilterViewModel.SelectMatchingFilterMembers(string)"/>.
        /// </summary>
        /// <param name="search"></param>
        public void SelectMatchingFilterMembers(string search)
        {
            if (!this._hierarchyIsLoaded && !this._hierarchyIsLoading)
            {
                EventHandler<AsyncCompletedEventArgs> loadCompletedHandler = null;
                loadCompletedHandler = (s, e) =>
                {

                    this.DataProvider.LoadMembersCompleted -= loadCompletedHandler;
                    if (e.Cancelled)
                    {
                        ClearSelect();
                    }
                    else
                    {
                        this._hierarchyIsLoaded = true;
                    }
                };
                this.DataProvider.LoadMembersCompleted += loadCompletedHandler;
                this.DataProvider.LoadMembersAsync(this.Cube, this.Hierarchy);
                this._hierarchyIsLoading = true;
            }

            PushSelect(search);
        }

        #region IComparable

        /// <summary>
        /// Compares the current instance with another object of the same type and returns an integer that indicates whether the current instance precedes, follows, or occurs in the same position in the sort order as the other object.
        /// </summary>
        /// <param name="obj">An object to compare with this instance.</param>
        /// <returns>
        /// A 32-bit signed integer that indicates the relative order of the objects being compared. The return value has these meanings: Value Meaning Less than zero This instance is less than <paramref name="obj"/>. Zero This instance is equal to <paramref name="obj"/>. Greater than zero This instance is greater than <paramref name="obj"/>.
        /// </returns>
        /// <exception cref="T:System.ArgumentException">
        /// <paramref name="obj"/> is not the same type as this instance. </exception>
        public virtual int CompareTo(object obj)
        {
            IAreaItemViewModel comparedInstance = obj as IAreaItemViewModel;
            if (comparedInstance != null && comparedInstance.CompareKey != null &&
                comparedInstance.CompareKey.Equals(this.CompareKey))
            {
                return 0;
            }

            return -1;
        }

        #endregion // IComparable

        #region Protected

        /// <summary>
        /// Generates list of filter members based on <see cref="members"/> collection.
        /// </summary>
        /// <param name="members">The source members.</param>
        /// <param name="parent">The parent of this instance.</param>
        /// <returns>Collection of filter members.</returns>
        protected virtual ObservableCollection<IFilterMember> GenerateFilterMembers(IEnumerable<IMember> members, IFilterMember parent)
        {
            ObservableCollection<IFilterMember> filterMembers = new ObservableCollection<IFilterMember>();
            foreach (IMember member in members.OrderBy(m => m.OrderByKey))
            {
                IFilterMember filterMember = this.GetFilterMember(member.UniqueId);
                if (filterMember == null)
                {
                    IFilterSource filterSource = this.GetMemberFilterSource(member);
                    filterMember = (IFilterMember) filterSource;
                }

                filterMembers.Add(filterMember);
            }

            return filterMembers;
        }

        /// <summary>
        /// Gets the filter source instance for the <paramref name="member"/>.
        /// </summary>
        /// <param name="member">The member.</param>
        /// <returns>The filter source.</returns>
        protected virtual IFilterSource GetMemberFilterSource(IMember member)
        {
            IFilterMember parentFilterMember = null;
            if (member.ParentMember != null)
            {
                parentFilterMember = this.GetFilterMember(member.ParentMember);
            }

            IFilterMember filterMember = 
                ((DataSourceBase)this.ViewModel).CreateFilterMember(this, parentFilterMember, member, null);
            return filterMember.FilterSource;
        }

        /// <summary>
        /// Raises the <see cref="SelectionChanged"/> event.
        /// </summary>
        protected virtual void OnSelectionChanged()
        {
            if (this.SelectionChanged != null)
            {
                this.SelectionChanged(this, EventArgs.Empty);
            }
        }

        #endregion // Protected

        #region Private

        internal void RegisterFilterMembers(IEnumerable<IFilterMember> filterMembers)
        {
            foreach (IFilterMember filterMember in filterMembers)
            {
                int memberId = filterMember.Member.UniqueId;
                if (!this._memberFilterMembers.ContainsKey(memberId))
                {
                    this._memberFilterMembers.Add(memberId, filterMember);
                }
            }
        }

        private void SelectAll(bool select)
        {
            if (this.FilterMembers != null)
            {
                foreach (IFilterMember filterMember in this.FilterMembers)
                {
                    filterMember.IsSelected = select;
                    // filterMember.CommitIsSelectedState();
                }
            }
        }

        private bool? GetSelectAllCurrentValue()
        {
            if (this.FilterMembers != null)
            {
                int selectedCount = this.FilterMembers.Where(fm => fm.IsSelected == true).Count();
                int unselectedCount = this.FilterMembers.Where(fm => fm.IsSelected == false).Count();
                if (selectedCount == this.FilterMembers.Count)
                {
                    return true;
                }

                if (unselectedCount == this.FilterMembers.Count)
                {
                    return false;
                }
            }

            return null;
        }

        #region ProviderLoadMembersCompleted

        internal void FillFromFilterMemberMembers(IFilterMember filterMemberToFill, bool drillDown = false)
        {
            bool isLoaded = filterMemberToFill.IsLoaded;

            ObservableCollection<IFilterMember> filterMembers =
                this.GenerateFilterMembers(filterMemberToFill.Member.Members, filterMemberToFill);
            this.RegisterFilterMembers(filterMembers);

            // if it is still not loaded
            if (!isLoaded && !filterMemberToFill.IsLoaded)
            {
                filterMemberToFill.ClearFilterMembers();
                filterMemberToFill.AddFilterMembers(filterMembers);
                filterMemberToFill.IsLoaded = true;
            }

            if (drillDown)
            {
                foreach (IFilterMember childFilterMember in filterMemberToFill.FilterMembers)
                {
                    this.FillFromFilterMemberMembers(childFilterMember, true);
                }
            }
        }

        private void ClearSelect()
        {
            if (this._selectTimer == null)
            {
                return;
            }

            if (this._selectTimer.IsEnabled)
            {
                this._selectTimer.Stop();
            }

            if (this._selectTimerHandler != null)
            {
                this._selectTimer.Tick -= this._selectTimerHandler;
                this._selectTimerHandler = null;
            }
        }


        private void PushSelect(string search)
        {
            if (this._selectTimer == null)
            {
                this._selectTimer = new DispatcherTimer() { Interval = new TimeSpan(0, 0, 0, 0, 150) };
            }

            ClearSelect();

            this._selectTimerHandler = (s, e) =>
                {
                    if (this._hierarchyIsLoaded)
                    {
                        ClearSelect();
                        SelectLoadedMatchingFilterMembers(search);
                    }
                };
            this._selectTimer.Tick += this._selectTimerHandler;
            this._selectTimer.Start();
        }

        private void SelectLoadedMatchingFilterMembers(string search)
        {
            this._postponeHasPendingChangesUpdate = true;
            if (search == null || search.Length == 0)
            {
                foreach (var filterMember in this.FilterMembers)
                {
                    filterMember.IsSelected = true;
                    filterMember.IsExpanded = false;
                }
            }
            else if (this.Hierarchy != null && this.Hierarchy.Levels != null && this.Hierarchy.Levels.Count > 0)
            {
                MemberWrapper[] matchingMembers = this.FindMatchingMembers(this.Hierarchy.Levels[0].Members, search);
                if (matchingMembers != null)
                {
                    this.SelectLoadedMatchingFilterMembersImpl(matchingMembers, this.FilterMembers);
                }
                else
                {
                    foreach (var filterMember in this.FilterMembers)
                    {
                        filterMember.IsSelected = false;
                        filterMember.IsExpanded = false;
                    }
                }
            }
            this._postponeHasPendingChangesUpdate = false;

            foreach (var filterMember in this.FilterMembers)
            {
                this.ProcessIsSelectedStateCommited(filterMember);
                this.HasPendingChanges = this._nonCommitedSelectionStateMembers.Count > 0;
            }
        }

        private void SelectLoadedMatchingFilterMembersImpl(
            MemberWrapper[] matchingMembers, 
            IEnumerable<IFilterMember> filterMembers)
        {
            foreach (var filterMember in filterMembers)
            {
                var member = matchingMembers.FirstOrDefault(m => m.Member == filterMember.Member);
                if (member != null)
                {
                    if (member.Children != null && member.Children.Length > 0)
                    {
                        filterMember.IsExpanded = true;
                        SelectLoadedMatchingFilterMembersImpl(member.Children, filterMember.FilterMembers);
                    }
                    else
                    {
                        filterMember.IsSelected = member.IsMatch;
                        filterMember.IsExpanded = false;
                    }
                }
                else
                {
                    filterMember.IsSelected = false;
                    filterMember.IsExpanded = false;
                }
            }
        }

        private class MemberWrapper
        {
            public IMember Member { get; set; }
            public MemberWrapper[] Children { get; set; }
            public bool IsMatch { get;set; }
        }

        private MemberWrapper[] FindMatchingMembers(IEnumerable<IMember> members, string search)
        {
            return FindMatchingMembersImpl(members, search, new Stack<MemberWrapper>());
        }

        private MemberWrapper[] FindMatchingMembersImpl(IEnumerable<IMember> members, string search, Stack<MemberWrapper> workingStack)
        {
            int count = 0;
            foreach (var member in members)
            {
                MemberWrapper[] matchingChildren = null;
                if (member.Members != null && member.Members.Count > 0)
                {
                    matchingChildren = FindMatchingMembersImpl(member.Members, search, workingStack);
                }

                bool isMatch = member.Caption.ToUpperInvariant().Contains(search.ToUpperInvariant());
                if (matchingChildren != null || isMatch)
                {
                    MemberWrapper mw = new MemberWrapper();
                    mw.Member = member;
                    mw.IsMatch = isMatch;
                    mw.Children = matchingChildren;

                    workingStack.Push(mw);
                    count++;
                }
            }

            MemberWrapper[] result = null;
            if (count > 0)
            {
                result = new MemberWrapper[count];
                for (int i = count - 1; i >= 0; i--)
                {
                    result[i] = workingStack.Pop();
                }
            }

            return result;
        }

        private void FillFromLevelMembers(ILevel levelToFill)
        {
            this._filterMembersCollection = this.GenerateFilterMembers(levelToFill.Members, null);
            this.RegisterFilterMembers(this._filterMembersCollection);

            foreach (FilterMember filterMember in this._filterMembersCollection)
            {
                filterMember.PropertyChanged += this.FilterMemberPropertyChanged;
                filterMember.InternalFilterMembers.CollectionChanged += this.FilterMembersCollectionChanged;
            }

            this._filterMembersCollection.CollectionChanged += this.FilterMembersCollectionChanged;

            this.FilterMembers = new ReadOnlyObservableCollection<IFilterMember>(this._filterMembersCollection);

            this._setAllItems = false;
            this.IsAllSelected = this.GetSelectAllCurrentValue();
            this._setAllItems = true;
        }

        private void FillFromHierarchyMembers(IHierarchy hierarchy)
        {
            ILevel rootLevel = hierarchy.Levels[0];
            this.FillFromLevelMembers(rootLevel);

            foreach (IFilterMember filterMember in this.FilterMembers)
            {
                this.FillFromFilterMemberMembers(filterMember, true);
            }
        }

        private void ProviderLoadMembersCompleted(IFilterMember filterMember)
        {
            // remove data provider notifications
            var args = new AsyncCompletedEventArgs(null, false, filterMember);
            this.DetachFromProvider();
            if (this.LoadFilterMembersCompleted != null)
            {
                this.LoadFilterMembersCompleted(this, args);
            }


            if (!this.IsLoadingMembers)
            {
                this._waitToLoad.Set();
            }
        }

        private void ProviderLoadMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            Hierarchy hierarchyToFill = e.UserState as Hierarchy;
            Level levelToFill = e.UserState as Level;
            FilterMember parentFilterMember = e.UserState as FilterMember;
            bool notify = false;

            if (!e.Cancelled)
            {
                if (levelToFill != null && this.Hierarchy.Levels[0] == levelToFill)
                {
                    this.FillFromLevelMembers(levelToFill);
                    notify = true;
                }

                if (parentFilterMember != null && parentFilterMember.Member.ParentLevel.ParentHierarchy == this.Hierarchy)
                {
                    this.FillFromFilterMemberMembers(parentFilterMember);
                    notify = true;
                }

                if (hierarchyToFill != null)
                {
                    this.FillFromHierarchyMembers(hierarchyToFill);
                    notify = true;
                }
            }

            // remove data provider notifications
            if (notify)
            {
                this.DetachFromProvider();
                if (this.LoadFilterMembersCompleted != null)
                {
                    this.LoadFilterMembersCompleted(this, e);
                }
            }

            if (!this.IsLoadingMembers)
            {
                this._waitToLoad.Set();
            }
        }

        #region Internal Properties

        //internal IList<ILevel> LoadedLevels
        //{
        //    get;
        //    private set;
        //}

        #endregion // Internal Properties

        private void FilterMembersCollectionChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            if (e.Action == NotifyCollectionChangedAction.Remove)
            {
                foreach (FilterMember filterMember in e.OldItems)
                {
                    filterMember.ClearFilterMembers();
                    filterMember.InternalFilterMembers.CollectionChanged -= this.FilterMembersCollectionChanged;
                    filterMember.PropertyChanged -= this.FilterMemberPropertyChanged;

                    int memberId = filterMember.Member.UniqueId;
                    if (this._memberFilterMembers.ContainsKey(memberId))
                    {
                        this._memberFilterMembers.Remove(filterMember.Member.UniqueId);
                    }
                }
            }

            if (e.Action == NotifyCollectionChangedAction.Add)
            {
                foreach (FilterMember filterMember in e.NewItems)
                {
                    filterMember.InternalFilterMembers.CollectionChanged += this.FilterMembersCollectionChanged;
                    filterMember.PropertyChanged += this.FilterMemberPropertyChanged;

                    int memberId = filterMember.Member.UniqueId;
                    if (!this._memberFilterMembers.ContainsKey(memberId))
                    {
                        this._memberFilterMembers.Add(memberId, filterMember);
                    }
                }
            }
        }

        #endregion // ProviderLoadMembersCompleted

        #region GenerateFilterMembers

        #endregion // GenerateFilterMembers

        #region FilterMemberPropertyChanged

        private void FilterMemberPropertyChanged(object sender, PropertyChangedEventArgs e)
        {
            IFilterMember filterMember = sender as IFilterMember;
            if (filterMember == null)
            {
                return;
            }

            if (e.PropertyName == IsExpandedPropertyName)
            {
                if (filterMember.IsExpanded && !filterMember.IsLoaded && !this.IsLoadingMembers)
                {
                    Member parentMember = (Member)filterMember.Member;
                    if (parentMember.IsLoaded)
                    {
                        this.FillFromFilterMemberMembers(filterMember);

                        // notify listeners about load is completed
                        if (this.LoadFilterMembersCompleted != null)
                        {
                            this.LoadFilterMembersCompleted(this, new AsyncCompletedEventArgs(null, false, parentMember));
                        }
                    }
                    else
                    {
                        // only one instance will be notified at time
                        this.AttachToProvider();
                        this.DataProvider.LoadMembersAsync(this.Cube, filterMember);

                        //filterMember.IsLoaded = true;
                        //ProviderLoadMembersCompleted(filterMember);
                        
                        //this.DataProvider.LoadTopMembersAsync(this.Cube, filterMember, 100);
                        //this.DataProvider.LoadTopMembersAsyncFake(this.Cube, filterMember, 100);
                    }
                }
            }

            if (e.PropertyName == "IsSelected")
            {
                if (!this._postponeHasPendingChangesUpdate)
                {
                    this.ProcessIsSelectedStateCommited(filterMember);
                    this.HasPendingChanges = this._nonCommitedSelectionStateMembers.Count > 0;
                }

                // change source IsSelected is fired last
                if (filterMember.IsChangeSource)
                {
                    this._setAllItems = false;
                    this.IsAllSelected = this.GetSelectAllCurrentValue();
                    this._setAllItems = true;

                    this.OnSelectionChanged();
                }
            }
        }

        private bool _postponeHasPendingChangesUpdate = false;
        private IList<IFilterMember> _nonCommitedSelectionStateMembers = new List<IFilterMember>();

        private void ProcessIsSelectedStateCommited(IFilterMember filterMember)
        {
            this._nonCommitedSelectionStateMembers.Remove(filterMember);
            if (filterMember.HasPendingChanges)
            {
                this._nonCommitedSelectionStateMembers.Add(filterMember);                
            }
        }

        #endregion // FilterMemberPropertyChanged

        #endregion // Private

        #endregion // Methods
    }

    //public class FilterSource : IFilterSource
    //{
    //    private bool _isReferenceExcluded;
    //    private bool? _isSelected;
    //    private IList<object> _listenersList = new List<object>();

    //    private bool _isUpdatingChildrenState;
    //    private bool _skipChildrenUpdate;
    //    private IList<FilterSource> _childrenList;

    //    /// <summary>
    //    /// Initializes a new instance of the <see cref="FilterSource"/> class.
    //    /// </summary>
    //    /// <param name="viewModel">The view model instance which this instance is related to.</param>
    //    /// <param name="parent">The parent <see cref="IFilterSource"/> of this instance.</param>
    //    /// <param name="member">The member instance which this instance is related to.</param>
    //    /// <param name="isSelected">The initial value which <see cref="IsSelected"/> property is set to.</param>
    //    public FilterSource(IOlapViewModel viewModel, FilterSource parent, IMember member, bool? isSelected)
    //    {
    //        this.ViewModel = viewModel;
    //        this.Member = member;
    //        this._isSelected = isSelected;
    //        this._listenersList = new List<object>();

    //        this._childrenList = new List<FilterSource>();
    //        this.Children = new ReadOnlyCollection<FilterSource>(this._childrenList);

    //        this.Parent = parent;
    //        if (parent != null)
    //        {
    //            parent._childrenList.Add(this);
    //        }
    //    }

    //    /// <summary>
    //    /// Occurs when a property value changes.
    //    /// </summary>
    //    public event PropertyChangedEventHandler PropertyChanged;

    //    /// <summary>
    //    /// Gets the view model instance which this instance is related to.
    //    /// </summary>
    //    public IOlapViewModel ViewModel
    //    {
    //        get;
    //        private set;
    //    }

    //    /// <summary>
    //    /// Gets or sets the parent filter source of this instance.
    //    /// </summary>
    //    public FilterSource Parent
    //    {
    //        get;
    //        private set;
    //    }

    //    /// <summary>
    //    /// Gets the member instance which this instance is related to.
    //    /// </summary>
    //    public IMember Member
    //    {
    //        get;
    //        private set;
    //    }

    //    /// <summary>
    //    /// Gets or sets the children filter source items if they are oraganized in such structure.
    //    /// </summary>
    //    public ReadOnlyCollection<FilterSource> Children
    //    {
    //        get;
    //        private set;
    //    }

    //    /// <summary>
    //    /// Gets a value indicating whether this instance is source of change that may affect other filter source instances.
    //    /// </summary>
    //    /// <value></value>
    //    public bool IsChangeSource
    //    {
    //        get;
    //        private set;
    //    }

    //    /// <summary>
    //    /// Gets or sets the selection state of this instance.
    //    /// </summary>
    //    public bool? IsSelected
    //    {
    //        get
    //        {
    //            return this._isSelected;
    //        }

    //        set
    //        {
    //            if (this._isSelected != value)
    //            {
    //                if (!this._isModifiedByHiearchyChange)
    //                {
    //                    this.IsChangeSource = true;
    //                }

    //                this._isSelected = value;

    //                this.OnSelectionChanged();
    //                this.OnPropertyChanged("IsSelected");

    //                this.IsChangeSource = false;
    //            }
    //        }
    //    }

    //    private bool _isModifiedByHiearchyChange;
    //    protected virtual void OnSelectionChanged()
    //    {
    //        this.UpdateChildrenState(this._isSelected);
    //        this.UpdateParentState();
    //    }

    //    private void UpdateChildrenState(bool? isSelected)
    //    {
    //        if (this._skipChildrenUpdate)
    //        {
    //            return;
    //        }

    //        this._isUpdatingChildrenState = true;

    //        if (isSelected != null)
    //        {
    //            foreach (FilterSource filterSource in this._childrenList)
    //            {
    //                filterSource._isModifiedByHiearchyChange = true;
    //                filterSource.IsSelected = isSelected;
    //                filterSource._isModifiedByHiearchyChange = false;
    //            }
    //        }

    //        this._isUpdatingChildrenState = false;
    //    }

    //    private void UpdateParentState()
    //    {
    //        if (this.Parent != null && !this.Parent._isUpdatingChildrenState)
    //        {
    //            this.Parent._isModifiedByHiearchyChange = true;

    //            if (this.IsSelected == null)
    //            {
    //                this.Parent.IsSelected = null;
    //            }
    //            else
    //            {
    //                foreach (IFilterSource filterSource in this.Parent._childrenList)
    //                {
    //                    if (filterSource.IsSelected != this.IsSelected)
    //                    {
    //                        this.Parent.IsSelected = null;
    //                        this.Parent._isModifiedByHiearchyChange = false;
    //                        return;
    //                    }
    //                }

    //                this.Parent._skipChildrenUpdate = true;
    //                this.Parent.IsSelected = this.IsSelected;
    //                this.Parent._skipChildrenUpdate = false;
    //            }

    //            this.Parent._isModifiedByHiearchyChange = false;
    //        }
    //    }

    //    /// <summary>
    //    /// Gets or sets a value indicating whether this instance is excluded by the changes provoked by another <see cref="IFilterSource"/>.
    //    /// </summary>
    //    public bool IsReferenceExcluded
    //    {
    //        get
    //        {
    //            return this._isReferenceExcluded;
    //        }

    //        set
    //        {
    //            if (this._isReferenceExcluded != value)
    //            {
    //                this._isReferenceExcluded = value;
    //                this.OnPropertyChanged("IsReferenceExcluded");
    //            }
    //        }
    //    }

    //    /// <summary>
    //    /// Gets the count of the metadata items that are currently no excluded.
    //    /// </summary>
    //    /// <value>The selected items count.</value>
    //    public int SelectedItemsCount
    //    {
    //        get;
    //        protected set;
    //    }

    //    /// <summary>
    //    /// Gets the collection of all filter source listeners currently attached to this instance.
    //    /// </summary>
    //    /// <value>The filter source listeners.</value>
    //    public IList<object> FilterSourceListeners
    //    {
    //        get
    //        {
    //            return this._listenersList;
    //        }
    //    }

    //    /// <summary>
    //    /// Adds the filter source listener.
    //    /// </summary>
    //    /// <param name="listener">The filter source listener object.</param>
    //    public void AddFilterSourceListener(object listener)
    //    {
    //        if (!this._listenersList.Contains(listener))
    //        {
    //            this._listenersList.Add(listener);
    //        }
    //    }

    //    /// <summary>
    //    /// Removes the filter source listener.
    //    /// </summary>
    //    /// <param name="listener">The filter source listener object.</param>
    //    public void RemoveFilterSourceListener(object listener)
    //    {
    //        this._listenersList.Remove(listener);
    //    }

    //    protected virtual void OnPropertyChanged(string propertyName)
    //    {
    //        if (this.PropertyChanged != null)
    //        {
    //            this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
    //        }
    //    }
    //}
}
