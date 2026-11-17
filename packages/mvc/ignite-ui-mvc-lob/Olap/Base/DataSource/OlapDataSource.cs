using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.ThreadingTasks;
using System.IGLinq;
#else
using System.Threading.Tasks;
using System.Linq;
#endif

namespace Infragistics.Olap
{
#if TINYCLR
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

#if WINFORMS
    internal abstract class OlapDataSourceInternal : IOlapDataSource
#else
    internal abstract class OlapDataSource : IOlapDataSource
#endif
    {
        #region Members

        private IList<PositionInfo> _positionsToExpand = new List<PositionInfo>();
        private IList<PositionInfo> _positionsToCollapse = new List<PositionInfo>();
        private List<string> _hierarchiesToLoad = new List<string>();     

        private int _measureListIndex;
        private MeasureListLocation _measureListLocation;
        private IOlapDataProviderFactory _dataProviderFactory;

        #endregion

        #region Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="OlapDataSource"/> class.
        /// </summary>
        /// <param name="options">The options.</param>
#if WINFORMS
        protected OlapDataSourceInternal(DataSourceBaseOptions options)
#else
        protected OlapDataSource(DataSourceBaseOptions options)
#endif
        {
            this.ColumnFilters = new List<AxisElement>();
            this.RowFilters  = new List<AxisElement>();
            this.FilterFilters = new List<AxisElement>();
            this.IsInitializing = false;
            this.InitializeTask = null;
            this.IsUpdating = false;
            this.UpdateTask = null;

            this.IsInitialized = false;
            this.IsColumnsAxisChanged = false;
            this.IsRowsAxisChanged = false;
            this.IsFiltersAxisChanged = false;
            this.IsMeasuresAxisChanged = false;
            this.IsMeasureListLocationChanged = false;
            this.IsMeasureListIndexChanging = false;

            this.Catalogs = new ArrayListCollection<Catalog>();
            this.Cubes = new ArrayListCollection<Cube>();
            this.MeasureGroups = new ArrayListCollection<MeasureGroup>();

            this.RowAxis = new ArrayListCollection<ICoreOlapElement>();
            this.ColumnAxis = new ArrayListCollection<ICoreOlapElement>();
            this.Filters = new ArrayListCollection<Hierarchy>();
            this.Measures = new ArrayListCollection<Measure>();

            // set default location of the measure list
            this.MeasureListLocation = MeasureListLocation.Columns;
            this.MeasureListIndex = -1;

            this.SourceOptions = options;

            this.Result = new Result() { IsEmpty = true };
        }

        #endregion

        #region Properties

        #region Public
        public bool IsInitialized { get; protected set; }

        public IList<Catalog> Catalogs { get; protected set; }

        public ArrayListCollection<Cube> Cubes { get; protected set; }

        public Cube Cube { get; protected set; }

        public MeasureGroup MeasureGroup { get; protected set; }

        public IList<MeasureGroup> MeasureGroups { get; protected set; }

        public DataSourceBaseOptions SourceOptions { get; protected set; }

        public IOlapDataProviderFactory DataProviderFactory
        {
            get
            {
                if (this._dataProviderFactory == null)
                {
                    this._dataProviderFactory = this.CreateOlapDataProviderFactory();
                }

                return this._dataProviderFactory;
            }

            set
            {
                this._dataProviderFactory = value;
            }
        }

        public MetadataTreeItem MetadataTree { get; protected set; }

        public IList<ICoreOlapElement> RowAxis { get; private set; }

        public IList<ICoreOlapElement> ColumnAxis { get; private set; }

        public IList<Hierarchy> Filters { get; private set; }

        public IList<Measure> Measures { get; private set; }

        public int MeasureListIndex
        {
            get { return this._measureListIndex; }
            set
            {
                if (this._measureListIndex != value)
                {
                    this.IsMeasureListIndexChanging = true;
                    this._measureListIndex = value;
                    this.UpdateMeasureList();
                    this.IsMeasureListIndexChanging = false;
                }
            }
        }

        public MeasureListLocation MeasureListLocation
        {
            get { return this._measureListLocation; }

            set
            {
                if (this._measureListLocation != value)
                {
                    this.RemoveMeasureList();
                    this._measureListLocation = value;
                    this.UpdateMeasureList();
                }
            }
        }
        
        /// <summary>
        /// Gets the result for current state of data source.
        /// </summary>
        public Result Result { get; protected set; }

        #endregion

        #region Protected
        protected ResultView ResultView { get; set; }

        protected CubeMetaItemsCache CubeCache { get; set; }

        protected IList<AxisElement> ColumnFilters { get; set; }
        protected IList<AxisElement> RowFilters { get; set; }
        protected IList<AxisElement> FilterFilters { get; set; }

        protected IList<string> MembersSelectionChangedList = new List<string>();

        protected bool IsInitializing { get; set; }
        protected Task<MetadataTreeItem> InitializeTask { get; set; }

        protected bool IsUpdating { get; set; }
        protected Task<Result> UpdateTask { get; set; }

        protected bool IsColumnsAxisChanged { get; set; }
        protected bool IsRowsAxisChanged { get; set; }
        protected bool IsFiltersAxisChanged { get; set; }
        protected bool IsMeasuresAxisChanged { get; set; }
        protected bool IsMeasureListLocationChanged { get; set; }
        protected bool IsMeasureListIndexChanging { get; set; }

        #endregion // Protected

        #endregion // Properties

        #region Methods

        #region Public Methods
        public abstract Task<IEnumerable<Member>> GetMembersOfLevel(string levelUniqueName);

        public abstract Task<IEnumerable<Member>> GetMembersOfHierarchy(string hierarchyUniqueName);

        public abstract Task<IEnumerable<Member>> GetMembersOfMember(string memberUniqueName);

        /// <summary>
        /// Sets the current cube for the data source and updates <see cref="Cube"/>, <see cref="MeasureGroup"/> and <see cref="MetadataTree"/> properties.
        /// </summary>
        /// <param name="cubeName">Name of the cube.</param>
        /// <returns>An instance of <see cref="Task{TResult}"/> which is completed when the metadata tree for the specified cube is loaded.</returns>
        public Task<MetadataTreeItem> SetCube(string cubeName)
        {
            if (!this.IsInitialized)
            {
                throw new InvalidOperationException("Data source is not initialized.");
            }

            return this.OnSetCube(cubeName);
        }

        /// <summary>
        /// Sets the current measure group for the data source and updates <see cref="MeasureGroup"/> and <see cref="MetadataTree"/> properties.
        /// </summary>
        /// <param name="measureGroupName">Name of the measure group.</param>
        /// <returns>An instance of <see cref="Task{TResult}"/> which is completed when the metadata tree for the specified measure group is loaded.</returns>
        public Task<MetadataTreeItem> SetMeasureGroup(string measureGroupName)
        {
            if (!this.IsInitialized)
            {
                throw new InvalidOperationException("Data source is not initialized.");
            }

            return this.OnSetMeasureGroup(measureGroupName);
        }

        /// <summary>
        /// Gets first core element which satisfies the specified condition.
        /// </summary>
        /// <param name="predicate">The predicate which specifies the condition.</param>
        /// <param name="elementType">Type of the element.</param>
        /// <returns>
        /// The core element which satisfies the specified condition.
        /// </returns>
        public virtual ICoreOlapElement GetCoreElement(Func<ICoreOlapElement, bool> predicate, Type elementType)
        {
            if (elementType == typeof(MeasureList))
            {
                IList<ICoreOlapElement> measureListAxis;
                if (this.MeasureListLocation == MeasureListLocation.Columns)
                {
                    measureListAxis = this.ColumnAxis;
                }
                else
                {
                    measureListAxis = this.RowAxis;
                }

                MeasureList measureList = null;
                foreach (ICoreOlapElement coreOlapElement in measureListAxis)
                {
                    measureList = coreOlapElement as MeasureList;
                    if (measureList != null)
                    {
                        break;
                    }
                }

                return measureList;
            }
            else
            {
                return this.GetCoreElements(predicate, elementType).FirstOrDefault();
            }
        }

        public virtual IEnumerable<ICoreOlapElement> GetCoreElements(Func<ICoreOlapElement, bool> predicate, Type elementType)
        {
            if (elementType == typeof(Dimension))
            {
                return this.ToArrayListCollection(this.CubeCache.DimensionItems.Where(d => predicate(d)));
            }

            if (elementType == typeof(Hierarchy))
            {
                return this.ToArrayListCollection(this.CubeCache.HierarchyItems.Where(d => predicate(d)));
            }

            if (elementType == typeof(Level))
            {
                return this.ToArrayListCollection(this.CubeCache.LevelItems.Where(d => predicate(d)));
            }

            if (elementType == typeof(Measure))
            {
                return this.ToArrayListCollection(this.CubeCache.Measures.Where(d => predicate(d)));
            }

            if (elementType == typeof(KpiMeasure))
            {
                return this.ToArrayListCollection(this.CubeCache.KpiMeasures.Where(d => predicate(d)));
            }

            if (elementType == typeof(Kpi))
            {
                return this.ToArrayListCollection(this.CubeCache.Kpis.Where(d => predicate(d)));
            }

            throw new NotSupportedException("Supported types are Dimension, Hierarchy, Level and Measure");
        }

        /// <summary>
        /// Expands a tuple member.
        /// </summary>
        /// <param name="axisName">Name of the axis the expanded member belongs to.</param>
        /// <param name="tupleIndex">Index of the tuple the expanded member belongs to.</param>
        /// <param name="memberIndex">Index of the expanded member.</param>
        public virtual void ExpandTupleMember(string axisName, int tupleIndex, int memberIndex)
        {
            Axis resultAxis = this.GetResultAxis(axisName, this.Result);
            if (resultAxis == null)
            {
                throw new InvalidOperationException("No axis found for the specified index.");
            }

            // DD - 11/14/2017 - TFS243481
            // Verify that the axis member actually exists and is expandable
            var axisMemberIsValid = VerifyAxisMember(tupleIndex, memberIndex, resultAxis);

            if (axisMemberIsValid == false)
                return;

            PositionInfo positionInfo = this._positionsToExpand.
                Where(pi => pi.AxisName == axisName && pi.TupleIndex == tupleIndex && pi.MemberIndex == memberIndex).
                FirstOrDefault();

            if (positionInfo == null)
            {
                positionInfo = new PositionInfo { AxisName = axisName, MemberIndex = memberIndex, TupleIndex = tupleIndex };
                this._positionsToExpand.Add(positionInfo);
            }
            else
            {
                this._positionsToExpand.Remove(positionInfo);
            }
        }        

        /// <summary>
        /// Collapses a tuple member.
        /// </summary>
        /// <param name="axisName">Name of the axis the collapsed member belongs to.</param>
        /// <param name="tupleIndex">Index of the tuple the collapsed member belongs to.</param>
        /// <param name="memberIndex">Index of the collapsed member.</param>
        public virtual void CollapseTupleMember(string axisName, int tupleIndex, int memberIndex)
        {
            Axis resultAxis = this.GetResultAxis(axisName, this.Result);
            if (resultAxis == null)
            {
                throw new InvalidOperationException("No axis found for the specified index.");
            }

            // DD - 11/14/2017 - TFS243481
            // Verify that the axis member actually exists and is expandable
            var axisMemberIsValid = VerifyAxisMember(tupleIndex, memberIndex, resultAxis);

            if (axisMemberIsValid == false)
                return;

            PositionInfo positionInfo = this._positionsToExpand.
                Where(pi => pi.AxisName == axisName && pi.TupleIndex == tupleIndex && pi.MemberIndex == memberIndex).
                FirstOrDefault();

            if (positionInfo == null)
            {
                positionInfo = new PositionInfo { AxisName = axisName, MemberIndex = memberIndex, TupleIndex = tupleIndex };
                this._positionsToCollapse.Add(positionInfo);
            }
            else
            {
                this._positionsToExpand.Remove(positionInfo);
            }

            //if (this.SourceOptions != null &&
            //    this.SourceOptions.Support != null &&
            //    this.SourceOptions.Support.ResultCache == true)
            //{
            //    this.CollapseTupleMembersImpl();
            //    this._positionsToCollapse.Clear();
            //}
        }

        /// <summary>
        /// Clears all pending changes.
        /// </summary>
        public virtual void ClearPendingChanges()
        {
            this._positionsToCollapse.Clear();
            this._positionsToExpand.Clear();
        }

        /// <summary>
        /// Performs an update with the list of pending changes and updates the data source result.
        /// </summary>
        /// <returns>An instance of <see cref="Task{TResult}"/> which is completed when the new result for a data source is ready.</returns>
        public Task<Result> Update()
        {
            if (this.IsUpdating)
            {
                return this.UpdateTask;
            }

            this.IsUpdating = true;

            Task task = null;
            if (this._positionsToExpand.Count > 0)
            {
                task = this.LoadExpandedMemberSiblings(this._positionsToExpand);
            }

            if (this._hierarchiesToLoad.Count > 0)
            {
                TaskCompletionSource<Task[]> tcs = new TaskCompletionSource<Task[]>();
                Task[] tasks = new Task[this._hierarchiesToLoad.Count];
                for (int i = 0; i < tasks.Length; i++)
                {
                    tasks[i] = this.GetMembersOfHierarchy(this._hierarchiesToLoad[i]);
                }

                this._hierarchiesToLoad.Clear();
                TaskFactory tf= new TaskFactory();
                tf.ContinueWhenAll(tasks, tcs.SetResult);
                if (task != null)
                {
                    task = task.ContinueWithTask(t => tcs.Task);
                }
                else
                {
                    task = tcs.Task;
                }
            }

            if (task != null)
            {
                task = task.ContinueWithTask(t => this.OnUpdate());
            }
            else
            {
                task = this.OnUpdate();
            }

            this.UpdateTask = (Task<Result>)task;
            this.UpdateTask.ContinueWith(t =>
            {
                this.IsUpdating = false;
                this.UpdateTask = null;
            });

            return (Task<Result>)task;
        }

        /// <summary>
        /// Initializes the data source with the initialization values specified by <see cref="SourceOptions"/> and updates <see cref="Catalogs"/>, <see cref="Catalog"/>, 
        /// <see cref="Cubes"/>, <see cref="Cube"/>, <see cref="MeasureGroups"/>, <see cref="MeasureGroup"/> and <see cref="MetadataTree"/> properties. 
        /// If <see cref="SourceOptions"/> have specified initialization values for columns/rows/filters/measures then the <see cref="Result"/> property will be updated as well.
        /// </summary>
        /// <returns>An instance of <see cref="Task{TResult}"/>.</returns>
        public Task<MetadataTreeItem> Initialize()
        {
            if (this.IsInitializing)
            {
                return this.InitializeTask;
            }

            this.IsInitializing = true;
            this.InitializeTask = this.OnInitialize();

            Task<MetadataTreeItem> task = this.InitializeTask;

            this.InitializeTask.ContinueWith(t =>
            {
                this.IsInitializing = false;
                this.InitializeTask = null;
            });

            return task;
        }

        /// <summary>
        /// Adds a member to list of filter members that will be present in result.
        /// If a member of given hierarchy is added to this filter list then only those members which are present in this filter list will be present for that hierarchy in the result.
        /// </summary>
        /// <param name="hierarchyUniqueName">Hierarchy unique name.</param>
        /// <param name="memberUniqueName">Unique name of a member.</param>
        public void AddFilterMember(string hierarchyUniqueName, string memberUniqueName)
        {
            IList<AxisElement> axisElementsCollection;
            AxisElement axisElement = this.FindAxisElement(hierarchyUniqueName, out axisElementsCollection);
            if (axisElement == null)
            {
                axisElement = new AxisElement(hierarchyUniqueName, new ArrayListCollection<string>() { memberUniqueName });
                axisElementsCollection.Add(axisElement);
            }

            if (!axisElement.MemberNames.Contains(memberUniqueName))
            {
                axisElement.MemberNames.Add(memberUniqueName);
                if (this.MembersSelectionChangedList.Contains(memberUniqueName))
                {
                    this.MembersSelectionChangedList.Remove(memberUniqueName);
                }
                else
                {
                    this.MembersSelectionChangedList.Add(memberUniqueName);
                }
            }

            Member member;
            if (!this.CubeCache.TryGetMember(memberUniqueName, out member) && !this._hierarchiesToLoad.Contains(hierarchyUniqueName))
            {
                this._hierarchiesToLoad.Add(hierarchyUniqueName);
            }
        }

        public IEnumerable<string> GetFilterMemberNames(string hierarchyUniqueName)
        {
            IList<AxisElement> axisElementsCollection;
            AxisElement axisElement = this.FindAxisElement(hierarchyUniqueName, out axisElementsCollection);
            if (axisElement != null)
            {
                return this.ToArrayListCollection(axisElement.MemberNames);
            }

            return new ArrayListCollection<string>();
        }

        /// <summary>
        /// Removes a member from the list of filter members that will be present in result.
        /// </summary>
        /// <param name="hierarchyUniqueName">Hierarchy unique name.</param>
        /// <param name="memberUniqueName">Unique name of a member.</param>
        public void RemoveFilterMember(string hierarchyUniqueName, string memberUniqueName)
        {
            IList<AxisElement> axisElementsCollection;
            AxisElement axisElement = this.FindAxisElement(hierarchyUniqueName, out axisElementsCollection);
            if (axisElement == null)
            {
                return;
            }

            if (axisElement.MemberNames.Remove(memberUniqueName))
            {
                if (this.MembersSelectionChangedList.Contains(memberUniqueName))
                {
                    this.MembersSelectionChangedList.Remove(memberUniqueName);
                }
                else
                {
                    this.MembersSelectionChangedList.Add(memberUniqueName);
                }
            }
        }

        /// <summary>
        /// Removes all members from the list of filter members and the filter for the specified hierarchy is cleared.
        /// </summary>
        /// <param name="hierarchyUniqueName">Hierarchy unique name.</param>
        public void RemoveAllFilterMembers(string hierarchyUniqueName)
        {
            IList<AxisElement> axisElementsCollection;
            AxisElement axisElement = this.FindAxisElement(hierarchyUniqueName, out axisElementsCollection);
            if (axisElement == null)
            {
                return;
            }

            //axisElement.MemberNames.Clear();
            for (int i = axisElement.MemberNames.Count - 1; i >= 0; i--)
            {
                string memberName = axisElement.MemberNames[i];
                axisElement.MemberNames.RemoveAt(i);
                if (this.MembersSelectionChangedList.Contains(memberName))
                {
                    this.MembersSelectionChangedList.Remove(memberName);
                }
                else
                {
                    this.MembersSelectionChangedList.Add(memberName);
                }
            }
        }

        public virtual IList<KeyValueItem> GetProviderDefaultProperties()
        {
            IList<KeyValueItem> properties = new List<KeyValueItem>();
            return properties;
        }

        public virtual IList<KeyValueItem> GetProviderDefaultRestrictions()
        {
            IList<KeyValueItem> restrictions = new List<KeyValueItem>();
            return restrictions;
        }        

        public bool TryGetMember(string memberUniqueName, out Member member)
        {
            return this.CubeCache.TryGetMember(memberUniqueName, out member);
        }

        public bool TryGetMembersForLevel(string levelUniqueName, out IList<Member> members)
        {
            return this.CubeCache.TryGetMembersForLevel(levelUniqueName, out members);
        }

        #endregion

        #region Protected
        protected abstract Task<MetadataTreeItem> OnInitialize();

        protected abstract Task<Result> OnUpdate();        

        protected abstract IOlapDataProviderFactory CreateOlapDataProviderFactory();
        
        protected abstract Task CacheCubeMetaItems();

        protected virtual Task<MetadataTreeItem> OnSetCube(string cubeName)
        {
            if (string.IsNullOrEmpty(cubeName))
            {
                if (cubeName == null)
                {
                    throw new ArgumentNullException("cubeName");
                }

                throw new InvalidOperationException("cubeName cannot be empty.");
            }

            TaskCompletionSource<MetadataTreeItem> setCubeCompleted = new TaskCompletionSource<MetadataTreeItem>();
            if (this.Cube != null)
            {
                if (this.Cube.Name == cubeName)
                {
                    setCubeCompleted.SetResult(this.MetadataTree);
                    return setCubeCompleted.Task;
                }

                this.ClearCubeCache();
            }

            foreach (Cube cube in this.Cubes)
            {
                if (cube.Name == cubeName)
                {
                    this.Cube = cube;
                    break;
                }
            }

            Task cacheCubeItemsTask = this.CacheCubeMetaItems();

            // set the source options measure group only during initialization
            if (!IsInitialized)
            {
                string measureGroupName = this.SourceOptions.MeasureGroup;
                if (!string.IsNullOrEmpty(measureGroupName))
                {
                    return cacheCubeItemsTask.
                        ContinueWithTask(t => this.OnSetMeasureGroup(measureGroupName));//.
                        //ContinueWithTask(t => this.InitializeAxes());
                }
            }

            return cacheCubeItemsTask.
                ContinueWithTask(t1 => this.OnSetMeasureGroup(null));
        }

        protected virtual Task<MetadataTreeItem> InitializeAxes()
        {
            IList<AxisElement> columnElements = null;
            IList<AxisElement> rowElements = null;
            IList<AxisElement> filterElements = null;
            IList<AxisElement> hierarchiesWithFilters = new List<AxisElement>();

            if (!string.IsNullOrEmpty(this.SourceOptions.Columns))
            {
                AxisDefinitionParser columnsParser = new AxisDefinitionParser(this.SourceOptions.Columns);
                columnElements = columnsParser.Parse();

            }
            if (!string.IsNullOrEmpty(this.SourceOptions.Rows))
            {
                AxisDefinitionParser rowsParser = new AxisDefinitionParser(this.SourceOptions.Rows);
                rowElements = rowsParser.Parse();

            }
            if (!string.IsNullOrEmpty(this.SourceOptions.Filters))
            {
                AxisDefinitionParser filtersParser = new AxisDefinitionParser(this.SourceOptions.Filters);
                filterElements = filtersParser.Parse();
            }

            if (columnElements != null && columnElements.Count > 0)
            {
                foreach (AxisElement axisElement in columnElements)
                {
                    this.AddCoreElementToAxis<ICoreOlapElement>(axisElement.Name, this.ColumnAxis, typeof(Hierarchy));
                    this.ColumnFilters.Add(axisElement);

                    if (axisElement.MemberNames.Count > 0)
                    {
                        hierarchiesWithFilters.Add(axisElement);
                        foreach (string memberName in axisElement.MemberNames)
                        {
                            this.MembersSelectionChangedList.Add(memberName);
                        }
                    }
                }
            }
            if (rowElements != null && rowElements.Count > 0)
            {
                foreach (AxisElement axisElement in rowElements)
                {
                    this.AddCoreElementToAxis<ICoreOlapElement>(axisElement.Name, this.RowAxis, typeof(Hierarchy));
                    this.RowFilters.Add(axisElement);

                    if (axisElement.MemberNames.Count > 0)
                    {
                        hierarchiesWithFilters.Add(axisElement);
                        foreach (string memberName in axisElement.MemberNames)
                        {
                            this.MembersSelectionChangedList.Add(memberName);
                        }
                    }
                }
            }
            if (filterElements != null && filterElements.Count > 0)
            {
                foreach (AxisElement axisElement in filterElements)
                {
                    this.AddCoreElementToAxis<Hierarchy>(axisElement.Name, this.Filters, typeof(Hierarchy));
                    this.FilterFilters.Add(axisElement);

                    if (axisElement.MemberNames.Count > 0)
                    {
                        hierarchiesWithFilters.Add(axisElement);
                        foreach (string memberName in axisElement.MemberNames)
                        {
                            this.MembersSelectionChangedList.Add(memberName);
                        }
                    }
                }
            }

            IList<AxisElement> measureElements = null;
            if (!string.IsNullOrEmpty(this.SourceOptions.Measures))
            {
                AxisDefinitionParser measuresParser = new AxisDefinitionParser(this.SourceOptions.Measures);
                measureElements = measuresParser.Parse();
            }

            if (measureElements != null && measureElements.Count > 0)
            {
                foreach (AxisElement measureElement in measureElements)
                {
                    this.AddCoreElementToAxis<Measure>(measureElement.Name, this.Measures, typeof(Measure));
                }
            }

            if (this.IsColumnsAxisChanged || this.IsRowsAxisChanged ||
                this.IsFiltersAxisChanged || this.IsMeasuresAxisChanged || this.IsMeasureListIndexChanging)
            {
                if (hierarchiesWithFilters.Count > 0)
                {
                    Task[] tasksToComplete = new Task[hierarchiesWithFilters.Count];

                    for (int i = 0; i < hierarchiesWithFilters.Count; i++)
                    {
                        string hierarchyName = hierarchiesWithFilters[i].Name;
                        tasksToComplete[i] = this.GetMembersOfHierarchy(hierarchyName);
                    }

                    TaskCompletionSource<MetadataTreeItem> tcs1 = new TaskCompletionSource<MetadataTreeItem>();
                    TaskFactory tf = new TaskFactory();
                    tf.ContinueWhenAll(tasksToComplete, t =>
                    {
                        this.OnUpdate().ContinueWith(t1 =>
                        {
                            this.InitializeCompleted();
                            tcs1.SetResult(this.MetadataTree);
                        });
                    });

                    return tcs1.Task;
                }

                return this.OnUpdate().ContinueWithTask(t =>
                {
                    this.InitializeCompleted();

                    TaskCompletionSource<MetadataTreeItem> tcs1 = new TaskCompletionSource<MetadataTreeItem>();
                    tcs1.SetResult(this.MetadataTree);
                    return tcs1.Task;
                });
            }

            this.InitializeCompleted();
            TaskCompletionSource<MetadataTreeItem> tcs = new TaskCompletionSource<MetadataTreeItem>();
            tcs.SetResult(this.MetadataTree);
            return tcs.Task;
        }

        protected virtual Task<IList<Cube>> LoadCubes(string catalogName)
        {
            IOlapDiscoverDataProvider provider = this.DataProviderFactory.CreateDataProvider();
            IList<KeyValueItem> restrictions = this.GetProviderDefaultRestrictions();
            IList<KeyValueItem> properties = this.GetProviderDefaultProperties();
            Task<IList<Cube>> task =
                provider.DiscoverCubesAsync(properties, restrictions)
                .ContinueWith(
                    (t) =>
                    {
                        this.Cubes = ToArrayListCollection(t.Result);
                        return (IList<Cube>)this.Cubes;
                    });
            return task;
        }

        protected virtual Task<IList<MeasureGroup>> LoadMeasureGroups()
        {
            IOlapDiscoverDataProvider provider = this.DataProviderFactory.CreateDataProvider();
            IList<KeyValueItem> restrictions = this.GetProviderDefaultRestrictions();
            IList<KeyValueItem> properties = this.GetProviderDefaultProperties();
            Task<IList<MeasureGroup>> task =
                provider.DiscoverMeasureGroupsAsync(properties, restrictions)
                    .ContinueWith(
                        (t) =>
                        {
                            this.MeasureGroups = ToArrayListCollection(t.Result);
                            return this.MeasureGroups;
                        });
            return task;
        }

        protected virtual void InitializeCompleted()
        {
            this.IsInitialized = true;
        }

        protected virtual void ClearCubeCache()
        {
            this.Cube = null;
            this.MeasureGroups = new ArrayListCollection<MeasureGroup>();
            this.Filters.Clear();
            this.RowAxis.Clear();
            this.ColumnAxis.Clear();
            this.Measures.Clear();
            this.CubeCache = null;
            this.ClearMeasureGroupCache();
        }

        protected virtual void ClearMeasureGroupCache()
        {
            this.MeasureGroup = null;
            this.MetadataTree = null;
        }

        protected virtual Task<MetadataTreeItem> OnSetMeasureGroup(string measureGroupName)
        {
            if (this.Cube == null)
            {
                throw new InvalidOperationException("Data source has no Cube set.");
            }

            TaskCompletionSource<MetadataTreeItem> setMeasueGroupCompleted = new TaskCompletionSource<MetadataTreeItem>();
            if (this.MeasureGroup != null)
            {
                if (this.MeasureGroup.Name == measureGroupName)
                {
                    setMeasueGroupCompleted.SetResult(this.MetadataTree);
                    return setMeasueGroupCompleted.Task;
                }

                this.ClearMeasureGroupCache();
            }

            if (!string.IsNullOrEmpty(measureGroupName) && this.MeasureGroups.Count == 0)
            {
                Task<MetadataTreeItem> setMeasureGroupTask = this.LoadMeasureGroups().
                    ContinueWithTask(t =>
                    {
                        if (this.MeasureGroups.Count == 0)
                        {
                            // skip loading and set measure groups
                            return this.OnSetMeasureGroup(null);                            
                        }
                        return this.OnSetMeasureGroup(measureGroupName);
                    });
                return setMeasureGroupTask;
            }

            foreach (MeasureGroup measureGroup in this.MeasureGroups)
            {
                if (measureGroup.Name == measureGroupName)
                {
                    this.MeasureGroup = measureGroup;
                    break;
                }
            }

            this.MetadataTree = this.CreateMetadataTree(measureGroupName);
            setMeasueGroupCompleted.SetResult(this.MetadataTree);
            return setMeasueGroupCompleted.Task;
        }

        protected virtual MetadataTreeItem CreateMetadataTree(string measureGroupName)
        {
            MetadataTreeItem cubeRoot = new MetadataTreeItem
            {
                Type = MetadataTreeItemType.Cube,
                Caption = this.Cube.Caption,
                Item = this.Cube
            };

            IEnumerable<Dimension> dimensions;
            IEnumerable<Measure> measures;
            IEnumerable<Kpi> kpis;

            bool createMeasureGroupFolders = true;
            if (string.IsNullOrEmpty(measureGroupName) || this.MeasureGroups == null)
            {
                dimensions = this.CubeCache.DimensionItems;
                measures = this.CubeCache.Measures;
                kpis = this.CubeCache.Kpis;
            }
            else
            {
                // do not create folder for the measure group
                createMeasureGroupFolders = false;
                dimensions = this.CubeCache.MeasureGroupDimensionsCache.GetMeasureGroupDimensions(measureGroupName);
                measures = this.CubeCache.MeasureGroupDimensionsCache.GetMeasureGroupMeasures(measureGroupName);
                kpis = this.CubeCache.MeasureGroupDimensionsCache.GetMeasureGroupKpis(measureGroupName);
            }

            IList<MetadataTreeItem> dimensionMetaItems =
                MetaTreeHelper.GetDimensionMetaItems(
                dimensions,
                measures,
                kpis,
                this.CubeCache.HierarchyItems,
                this.CubeCache.LevelItems,
                createMeasureGroupFolders,
                this.CubeCache);

            MetaTreeHelper.SetMetaItemChildren(cubeRoot, dimensionMetaItems);

            return cubeRoot;
        }

        protected Axis GetResultAxis(string axisName, Result result)
        {
            if (result != null && result.Axes.Count > 0)
            {
                return result.Axes.Where(ax => ax.Name == axisName).FirstOrDefault();
            }

            return null;
        }                

        protected void UpdateAxisState(NotifyCollectionChangedEventArgs changedEventArgs, IList<AxisElement> filters)
        {
            switch (changedEventArgs.Action)
            {
                case NotifyCollectionChangedAction.Add:

                    foreach (object newItem in changedEventArgs.NewItems)
                    {
                        Hierarchy hierarchy = newItem as Hierarchy;
                        if (hierarchy != null)
                        {
                            if (this.IsInitialized)
                            {
                                filters.Add(new AxisElement(hierarchy.UniqueName, new ArrayListCollection<string>()));
                            }
                        }
                    }
                    break;

                case NotifyCollectionChangedAction.Remove:
                    foreach (object oldItem in changedEventArgs.OldItems)
                    {
                        Hierarchy hierarchy = oldItem as Hierarchy;
                        if (hierarchy != null)
                        {
                            AxisElement axisElement = filters.Where(ae => ae.Name == hierarchy.UniqueName).FirstOrDefault();
                            if (axisElement != null)
                            {
                                IList<string> memberNames = new List<string>();
                                for (int i = 0; i < axisElement.MemberNames.Count; i++)
                                {
                                    memberNames.Add(axisElement.MemberNames[i]);
                                }

                                for (int i = 0; i < memberNames.Count; i++)
                                {
                                    var memberName = memberNames[i];
                                    this.RemoveFilterMember(axisElement.Name, memberName);
                                }

                                filters.Remove(axisElement);
                            }
                        }
                        else
                        {
                            MeasureList measureList = oldItem as MeasureList;
                            if (measureList != null)
                            {
                                if (!this.IsMeasuresAxisChanged &&
                                    !this.IsMeasureListLocationChanged &&
                                    !this.IsMeasureListIndexChanging)
                                {
                                    this.Measures.Clear();
                                }
                            }
                        }
                    }
                    break;
            }
        }

        protected void UpdateMeasureListIndex(NotifyCollectionChangedEventArgs changedEventArgs, IList<ICoreOlapElement> filters)
        {
            switch (changedEventArgs.Action)
            {
                case NotifyCollectionChangedAction.Add:

                    foreach (object newItem in changedEventArgs.NewItems)
                    {
                        Hierarchy hierarchy = newItem as Hierarchy;
                        if (hierarchy != null)
                        {
                            MeasureList measureList = filters.Where(x => x is MeasureList).FirstOrDefault() as MeasureList;
                            if (measureList != null && this.MeasureListIndex >= changedEventArgs.NewStartingIndex)
                            {
                                this.MeasureListIndex = this.MeasureListIndex + 1;
                            }
                        }
                    }
                    break;

                case NotifyCollectionChangedAction.Remove:
                    foreach (object oldItem in changedEventArgs.OldItems)
                    {
                        Hierarchy hierarchy = oldItem as Hierarchy;
                        if (hierarchy != null)
                        {
                            MeasureList measureList = filters.Where(x => x is MeasureList).FirstOrDefault() as MeasureList;
                            if (measureList != null && this.MeasureListIndex > changedEventArgs.OldStartingIndex)
                            {
                                this.MeasureListIndex = this.MeasureListIndex - 1;
                            }
                        }
                    }
                    break;
            }
        }

        protected void UpdateMeasureList()
        {
            IList<ICoreOlapElement> measureListAxis;
            if (this.MeasureListLocation == MeasureListLocation.Columns)
            {
                measureListAxis = this.ColumnAxis;
            }
            else
            {
                measureListAxis = this.RowAxis;
            }

            MeasureList measureList = null;
            int measureListIndex = 0;
            foreach (ICoreOlapElement coreOlapElement in measureListAxis)
            {
                measureList = coreOlapElement as MeasureList;
                if (measureList != null)
                {
                    break;
                }

                measureListIndex++;
            }

            if (this.Measures.Count > 1)
            {
                if (measureList == null)
                {
                    measureList = new MeasureList() { Measures = this.Measures };
                    if (this.MeasureListIndex < 0 || this.MeasureListIndex > measureListAxis.Count)
                    {
                        this._measureListIndex = measureListAxis.Count;
                        measureListAxis.Add(measureList);
                    }
                    else
                    {
                        measureListAxis.Insert(this.MeasureListIndex, measureList);
                    }
                }
                else
                {
                    if (measureListIndex != this.MeasureListIndex)
                    {
                        measureListAxis.RemoveAt(measureListIndex);
                        if (this.MeasureListIndex > measureListAxis.Count)
                        {
                            this._measureListIndex = measureListAxis.Count;
                            measureListAxis.Add(measureList);
                        }
                        else
                        {
                            measureListAxis.Insert(this.MeasureListIndex, measureList);
                        }
                    }
                }
            }
            else
            {
                if (measureList != null)
                {
                    measureListAxis.RemoveAt(measureListIndex);
                }
            }
        }

        protected IList<PositionInfo> GetPositionsToExpand()
        {
            return this._positionsToExpand;
        }

        protected IList<PositionInfo> GetPositionsToCollapse()
        {
            return this._positionsToCollapse;
        }
        #endregion // Protected

        #region Private Methods
        private void AddCoreElementToAxis<TItem>(string elementUniqueName, IList<TItem> axisItems, Type elementType)
            where TItem : class, ICoreOlapElement
        {
            Func<object, bool> predicate = ce => ((TItem)ce).UniqueName == elementUniqueName;
            object coreElement = this.GetCoreElement(predicate, elementType);
            if (coreElement != null && !axisItems.Contains(coreElement))
            {
                axisItems.Add((TItem)coreElement);
            }
        }

        private Task<Task[]> LoadExpandedMemberSiblings(IList<PositionInfo> positionsToExpand)
        {
            IList<string> levelNames = new List<string>();
            foreach (PositionInfo positionInfo in positionsToExpand)
            {
                var axisMember = this.GetResultAxis(positionInfo.AxisName, this.Result)
                    .Tuples[positionInfo.TupleIndex].Members[positionInfo.MemberIndex];
                Level nextLevel = (Level)GetCoreElement(l =>
                        ((Level)l).HierarchyUniqueName == axisMember.HierarchyUniqueName &&
                        ((Level)l).Depth == axisMember.LevelNumber + 1, typeof(Level));
                if (nextLevel != null &&
                    !this.CubeCache.IsLevelLoaded(nextLevel.UniqueName) &&
                    !levelNames.Contains(nextLevel.UniqueName))
                {
                    levelNames.Add(nextLevel.UniqueName);
                }
            }

            if (levelNames.Count > 0)
            {
                Task[] loadLevelTasks = new Task[levelNames.Count];
                for (int i = 0; i < levelNames.Count; i++)
                {
                    loadLevelTasks[i] = GetMembersOfLevel(levelNames[i]);
                }

                return new TaskFactory().ContinueWhenAll(loadLevelTasks, t => t);
            }

            TaskCompletionSource<Task[]> tcs = new TaskCompletionSource<Task[]>();
            tcs.SetResult(new Task[0]);
            return tcs.Task;
        }

        private void RemoveMeasureList()
        {
            IList<ICoreOlapElement> measureListAxis;
            if (this.MeasureListLocation == MeasureListLocation.Columns)
            {
                measureListAxis = this.ColumnAxis;
            }
            else
            {
                measureListAxis = this.RowAxis;
            }

            // no axis at this location yet
            if (measureListAxis == null)
            {
                return;
            }

            MeasureList measureList = null;
            int measureListIndex = 0;
            foreach (ICoreOlapElement coreOlapElement in measureListAxis)
            {
                measureList = coreOlapElement as MeasureList;
                if (measureList != null)
                {
                    break;
                }

                measureListIndex++;
            }

            if (measureList != null)
            {
                this.IsMeasureListLocationChanged = true;
                measureListAxis.RemoveAt(measureListIndex);
            }
        }
        
        private ArrayListCollection<T> ToArrayListCollection<T>(IEnumerable<T> enumerable)
        {
            ArrayListCollection<T> res = new ArrayListCollection<T>();
            foreach (var item in enumerable)
            {
                res.Add(item);
            }
            return res;
        }                                

        private AxisElement FindAxisElement(string hierarchyUniqueName, out IList<AxisElement> filtersCollection)
        {
            AxisElement axisElement = this.ColumnFilters.Where(ae => ae.Name == hierarchyUniqueName).FirstOrDefault();
            if (axisElement != null)
            {
                filtersCollection = this.ColumnFilters;
                return axisElement;
            }

            axisElement = this.RowFilters.Where(ae => ae.Name == hierarchyUniqueName).FirstOrDefault();
            if (axisElement != null)
            {
                filtersCollection = this.RowFilters;
                return axisElement;
            }

            axisElement = this.FilterFilters.Where(ae => ae.Name == hierarchyUniqueName).FirstOrDefault();
            if (axisElement != null)
            {
                filtersCollection = this.FilterFilters;
                return axisElement;
            }

            filtersCollection = null;
            return null;
        }

        // DD - 11/14/2017 - TFS243481
        private static bool VerifyAxisMember(int tupleIndex, int memberIndex, Axis resultAxis)
        {
            if (tupleIndex < 0 || tupleIndex >= resultAxis.Tuples.Count)
                throw new ArgumentOutOfRangeException("tupleIndex");
            else
            {
                var tuple = resultAxis.Tuples[tupleIndex];
                if (memberIndex < 0 || memberIndex >= tuple.Members.Count)
                    throw new ArgumentOutOfRangeException("tupleIndex");

                AxisMember member = tuple.Members[memberIndex];

                if (member.IsExpandable == false)
                    return false;
            }

            return true;
        }

        #endregion

        #endregion // Methods

#if WINFORMS
        internal delegate void InitializationErrorHandler(Exception exception);
        internal event InitializationErrorHandler InitializationError;

        internal void RaiseInitializationError(Exception exception)
        {
            if ( this.InitializationError != null )
                this.InitializationError(exception);
        }
#endif

    }

    internal class PositionInfo
    {
        public string AxisName { get; set; }
        public int TupleIndex { get; set; }
        public int MemberIndex { get; set; }
    }
}