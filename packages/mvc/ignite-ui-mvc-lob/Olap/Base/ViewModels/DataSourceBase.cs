using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Collections.Specialized;
using System.ComponentModel;
using System.Globalization;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
using System.Windows.Markup;
using System.Windows.Media;
using Infragistics.Olap.Core;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base; 

namespace Infragistics.Olap
{
    /// <summary>
    /// Implements base methods of the controller that contains the data extracted from OLAP analysis server.
    /// </summary>
    [ContentProperty("ConnectionSettings")]
    public abstract class DataSourceBase : IOlapViewModel, ISortableOlapDatasource, ISupportInitialize
    {
        #region Constants

        /// <summary>
        /// Constant for the name of Result property to be used in PropertyChanged event 
        /// </summary>
        public const string ResultPropertyName = "Result";


        /// <summary>
        /// The identifier of the <see cref="Work"/> started when <see cref="RefreshGrid"/> is called.
        /// </summary>
        protected const string RefreshGridWorkId = "RefreshGrid";

        /// <summary>
        /// The identifier of the <see cref="Work"/> started when an item is added/removed to any of the axes of <see cref="IOlapViewModel"/>.
        /// </summary>
        protected const string AxisChangedWorkId = "AxisChanged";

        /// <summary>
        /// The identifier of the <see cref="Work"/> started when <see cref="SwitchAxisMember"/> is called.
        /// </summary>
        protected const string SwitchMemberWorkId = "SwitchMember";

        #endregion // Constants

        #region Members

        private readonly UniqueItemsCollectionsGroup<AreaItemsCollection> _filtersUniqueGroup = new UniqueItemsCollectionsGroup<AreaItemsCollection>();
        private readonly UniqueItemsCollectionsGroup<AreaItemsCollection> _measuresUniqueGroup = new UniqueItemsCollectionsGroup<AreaItemsCollection>();
        private readonly ObservableCollection<HierarchicalItem> _metadata = new ObservableCollection<HierarchicalItem>();

        private readonly AreaItemsCollection _filters;
        private readonly AreaItemsCollection _columns;
        private readonly AreaItemsCollection _rows;
        private readonly AreaItemsCollection _rowsGroups;
        private readonly AreaItemsCollection _rowsCollection;
        private readonly AreaItemsCollection _measures;

        private OlapElementCollection<ICube> _cubes;
        private List<ICube> _cubesList;

        private OlapElementCollection<IMeasureGroup> _measureGroups;

        private ICube _cube;
        private IMeasureGroup _measureGroup;

        private IDataProvider _dataProvider;

        private bool _processing;
        private BackgroundWorker _currentWorker;

        private bool _parentInFrontForColumns;
        private bool _parentInFrontForRows;
        private bool _deferredLayoutUpdate;
        private bool _isMetadaLoaded;
        private bool _loadSchemaPending;

        private bool _cubeChanged;

        private ICube _initialCubeValue;
        private IMeasureGroup _initialMeasureGroupValue;
        private bool _cubesLoaded;

        private SortDescriptionCollection _sortDescriptors;
        // private IDictionary<string, ListSortDirection> _membersSortDirections = new Dictionary<string, ListSortDirection>();
        private LevelSortDirectionCollection _membersSortDirections = new LevelSortDirectionCollection();
        private List<LevelSortDirection> _levelDefaultSortDirections = new List<LevelSortDirection>();

        private IList<ITuple> _visibleColumnsTuples = new List<ITuple>();
        private IList<ITuple> _visibleRowsTuples = new List<ITuple>();

        private IList<ITuple> _columnsTuplesCache = new List<ITuple>();
        private IList<ITuple> _rowsTuplesCache = new List<ITuple>();

        /// <summary>
        /// Gets a value indicating whether the location of the items in <see cref="Rows"/> and <see cref="Columns"/> changes
        /// because <see cref="PivotGrid"/> is called.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if <see cref="PivotGrid"/> is currently executed; otherwise, <c>false</c>.
        /// </value>
        protected bool IsPivoting { get; private set; }
        private bool _isMeasureListVisible;

        private Work _currentWork;
        private object _workLocker = new object();

        private AreaFieldSettings _areaFieldSettings;

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="DataSourceBase"/> class.
        /// </summary>
        protected DataSourceBase()
        {
            this.SkipRefreshGrid = true; // hold refresh until DataProvider is set
            this._filters = new AreaItemsCollection(this._filtersUniqueGroup);
            this._columns = new AreaItemsCollection(this._filtersUniqueGroup);
            this._rows = new AreaItemsCollection(this._filtersUniqueGroup);
            this._rowsGroups = new AreaItemsCollection(this._filtersUniqueGroup);
            this._rowsCollection = new AreaItemsCollection(new UniqueItemsCollectionsGroup<AreaItemsCollection>());
            this._measures = new AreaItemsCollection(this._measuresUniqueGroup);
#pragma warning disable 436
            this.MeasureListViewModel = new MeasureListViewModel(SR.GetString("Measures"), this._measures);
#pragma warning restore 436
            this.MeasureListViewModel.MeasureListLocation = this.MeasureListLocation;
            this.MeasureListIndex = -1;

            this.Columns.CollectionChanged += this.OnColumnsChanged;
            this.Rows.CollectionChanged += this.OnRowsChanged;
            this.Filters.CollectionChanged += this.OnFiltersChanged;
            this.Measures.CollectionChanged += this.OnMeasuresChanged;

            this.PreserveMembersOrder = true;

            this.FullResult = Data.Base.Result.Empty;
            this.RawResult = Data.Base.Result.Empty;
            this.HierarchizedResult = Data.Base.Result.Empty;
            this.Result = Data.Base.Result.Empty;
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="DataSourceBase"/> class.
        /// </summary>
        /// <param name="provider">The data provider.</param>
        protected DataSourceBase(IDataProvider provider)
            : this()
        {
            this.DataProvider = provider;
        }

        #endregion

        #region Events

        #region Implementation of INotifyPropertyChanged

        /// <summary>
        /// Occurs when a property value has changed.
        /// </summary>
        public event PropertyChangedEventHandler PropertyChanged;

        #endregion // Implementation of INotifyPropertyChanged

        #region Implementation of IOlapViewModel

        /// <summary>
        /// Occurs when asynchronous call for loading schema is completed.
        /// </summary>
        public event EventHandler<LoadSchemaCompletedEventArgs> LoadSchemaCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading cubes is completed.
        /// </summary>
        public event EventHandler<LoadCubesCompletedEventArgs> LoadCubesCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading measures is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadMeasuresCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading of measure groups is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadMeasureGroupsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading dimensions is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadDimensionsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading members is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadMembersCompleted;

        /// <summary>
        /// Occurs when the Result is changed.
        /// </summary>
        public event EventHandler<ResultChangedEventArgs> ResultChanged;

        /// <summary>
        /// Occurs when initialization of metadata is finished.
        /// </summary>
        public event EventHandler<EventArgs> Initialized;

        #endregion // Implementation of IOlapViewModel

        /// <summary>
        /// Occurs when a new item is added to <see cref="Metadata"/> property hierarchy.
        /// </summary>
        public event EventHandler<MetadataTreeEventArgs> MetadataTreeItemAdding;

        #endregion // Events

        #region Properties

        #region Public Properties

        #region HierarchyExpansionMode
        /// <summary>
        /// Gets or sets the hierarchy expansion mode used to create the visual members hierarchy.
        /// </summary>
        public HierarchyExpansionMode HierarchyExpansionMode
        {
            get;
            set;
        }

        #endregion // HierarchyExpansionMode

        #region Cubes

        /// <summary>
        /// Gets or sets collection of available <see cref="ICube"/> items.
        /// </summary>
        public OlapElementCollection<ICube> Cubes
        {
            get
            {
                if (this._cubes == null)
                {
                    this._cubes = new OlapElementCollection<ICube>(this.CubesList);
                }

                return this._cubes;
            }

            protected set
            {
                this._cubes = value;
                this.OnPropertyChanged("Cubes");
            }
        }

        #endregion // Cubes

        #region Cube
        /// <summary>
        /// Gets or sets the currently selected <see cref="ICube"/> object that contains the particular data slices.
        /// </summary>
        [TypeConverter(typeof(StringToCubeConverter))]
        public ICube Cube
        {
            get
            {
                return this._cube;
            }

            set
            {
                if (this.IsInitializing)
                {
                    this._initialCubeValue = value;
                    return;
                }

                if (value is StringCube)
                {
                    // setting new cube from code behind before reload schema
                    // schema reloading might be user initiated or can be spceific to data provider
                    this._initialCubeValue = value;

                    // cubes are loaded before initial cube value is set
                    if (this._cubesLoaded)
                    {
                        this.Cube = this.Cubes[this._initialCubeValue.Name];
                    }

                    return;
                }

                if (this._cubesLoaded)
                {
                    if (value != null && !this.Cubes.Contains(value))
                    {
                        throw new ArgumentException(OlapResources.WrongCubeStringConstant);
                    }

                    if (this._cube != value)
                    {
                        if (this._cube != null)
                        {
                            this.ClearAreaItemsCollections();
                        }

                        this._cube = value;
                        this.OnCubeChanged();
                        this.OnPropertyChanged("Cube");
                    }
                }
            }
        }

        #endregion // Cube

        #region MeasureGroup
        /// <summary>
        /// Gets or sets the currently selected <see cref="IMeasureGroup"/> object.
        /// When <see cref="MeasureGroup"/> is different than null the hierarchy of cube is filtered and
        /// just dimensions from the selected measure group are available for processing.
        /// </summary>
        [TypeConverter(typeof(StringToMeasureGroupConverter))]
        public IMeasureGroup MeasureGroup
        {
            get
            {
                return this._measureGroup;
            }

            set
            {
                if (this.IsInitializing)
                {
                    this._initialMeasureGroupValue = value;
                    return;
                }

                if (value is StringMeasureGroup)
                {
                    this._initialMeasureGroupValue = value;
                    if (this.Cube != null && ((Cube)this.Cube).MeasureGroupDimensionsLoaded)
                    {
                        this.MeasureGroup = this.MeasureGroups[this._initialMeasureGroupValue.Name];
                    }

                    return;
                }

                if (this._measureGroup != value)
                {
                    this._measureGroup = value;
                    this.OnPropertyChanged("MeasureGroup");

                    // rebuild because user is set different measure
                    if (!this._cubeChanged)
                    {
                        this.CreateMetadataTree();
                        ////this.Dispatcher.Invoke(this.CreateMetadataTree);                        
                    }
                }
            }
        }

        #endregion // MeasureGroup

        #region MeasureGroups
        /// <summary>
        /// Gets collection of available <see cref="IMeasureGroup"/> items.
        /// </summary>
        public OlapElementCollection<IMeasureGroup> MeasureGroups
        {
            get
            {
                return this._measureGroups;
            }

            private set
            {
                if (this._measureGroups != value)
                {
                    this._measureGroups = value;
                    this.OnPropertyChanged("MeasureGroups");
                }
            }
        }

        #endregion // MeasureGroups

        #region Metadata
        /// <summary>
        /// Gets collection with hierarchical structure where are loaded all <see cref="ICube.Dimensions"/> and <see cref="ICube.Measures"/> 
        /// of the instance if <see cref="ICube"/> that is set to <see cref="Cube"/> property. The loaded in the collection items may varie
        /// depends on the choosen <see cref="MeasureGroup"/>.
        /// </summary>
        /// <value>The root item.</value>
        public ObservableCollection<HierarchicalItem> Metadata
        {
            get
            {
                return this._metadata;
            }
        }

        #endregion // Metadata

        #region Filters

        /// <summary>
        /// Gets or sets collection of <see cref="IAreaItemViewModel"/> items that represents the selected filters of model.
        /// </summary>
        /// <value></value>
        [TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        public AreaItemsCollection Filters
        {
            get
            {
                return this._filters;
            }

            set
            {
                this._filters.InitialValue = value.InitialValue;
            }
        }

        #endregion // Filters

        #region Columns

        /// <summary>
        /// Gets or sets collection of <see cref="IFilterViewModel"/> items that represents the columns of model.
        /// </summary>        
        [TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        public AreaItemsCollection Columns
        {
            get
            {
                return this._columns;
            }

            set
            {
                this._columns.InitialValue = value.InitialValue;
            }
        }

        #endregion // Columns

        #region Rows

        /// <summary>
        /// Gets or sets collection of <see cref="IFilterViewModel"/> items that represents the rows of model.
        /// </summary>
        [TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        public AreaItemsCollection Rows
        {
            get
            {
                return this._rows;
            }

            set
            {
                this._rows.InitialValue = value.InitialValue;
            }
        }

        #endregion // Rows

        //#region RowsGroups

        ///// <summary>
        ///// Gets or sets collection of <see cref="IFilterViewModel"/> items that represents the rows of model.
        ///// </summary>
        //[TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        //public AreaItemsCollection RowsGroups
        //{
        //    get
        //    {
        //        return this._rowsGroups;
        //    }

        //    set
        //    {
        //        this._rowsGroups.InitialValue = value.InitialValue;
        //    }
        //}

        //#endregion // RowsGroups

        //#region RowsCollection

        ///// <summary>
        ///// Gets or sets collection of <see cref="IFilterViewModel"/> items that represents the rows of model.
        ///// </summary>
        //[TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        //protected AreaItemsCollection RowsCollection
        //{
        //    get
        //    {
        //        return this._rowsCollection;
        //    }
        //}

        //#endregion // RowsCollection

        #region Measures

        /// <summary>
        /// Gets or sets collection of <see cref="IMeasureViewModel"/> items that represents the selected measures of model.
        /// </summary>
        [TypeConverter(typeof(StringToAreaMemberCollectionConverter))]
        public AreaItemsCollection Measures
        {
            get
            {
                return this._measures;
            }

            set
            {
                this._measures.InitialValue = value.InitialValue;
            }
        }

        #endregion // Measures

        #region Error

        /// <summary>
        /// Gets or sets the exception object if exception has been thrown while <see cref="ExecuteCommandDoWork"/> is executed.
        /// </summary>
        public Exception Error
        {
            get;
            protected set;
        }

        #endregion // Error

        #region MeasureListIndex

        /// <summary>
        /// Gets or sets the initial position of measures area item when more than one measure is applied.
        /// </summary>
        /// <value></value>
        public int MeasureListIndex
        {
            get { return this.GetMeasureListIndex(); }

            set
            {
                this.DesiredMeasureListIndex = value;
                if (value != this.MeasureListIndex)
                {
                    this.SetMeasureListIndex(value);

                    int insertIndex = -1;
                    if (this.MeasureListLocation == Olap.MeasureListLocation.Rows)
                    {
                        if (this.Rows.Where(item => item is IMeasureListViewModel).FirstOrDefault() != null)
                        {
                            MeasureListViewModel mlvm = this.Rows.Where(item => item is IMeasureListViewModel).Cast<MeasureListViewModel>().FirstOrDefault();

                            this.IsSwitchingAreaItemLocation = true;
                            this.SkipRefreshGrid = true;
                            this.Rows.Remove(mlvm);
                            this.SkipRefreshGrid = false;

                            insertIndex = value < this.Rows.Count ? value : this.Rows.Count;

                            this.Rows.Insert(insertIndex, mlvm);
                            this.IsSwitchingAreaItemLocation = false;
                            
                        }
                    }
                    else
                    {
                        if (this.Columns.Where(item => item is IMeasureListViewModel).FirstOrDefault() != null)
                        {
                            MeasureListViewModel mlvm = this.Columns.Where(item => item is IMeasureListViewModel).Cast<MeasureListViewModel>().FirstOrDefault();

                            this.IsSwitchingAreaItemLocation = true;
                            this.SkipRefreshGrid = true;
                            this.Columns.Remove(mlvm);
                            this.SkipRefreshGrid = false;

                            insertIndex = value < this.Columns.Count ? value : this.Columns.Count;

                            this.Columns.Insert(insertIndex, mlvm);
                            this.IsSwitchingAreaItemLocation = false;

                        }
                    }                   
                }

            }
        }

        #endregion // MeasureListIndex

        #region MeasureListLocation

        /// <summary>
        /// Gets or sets where measures are placed when more than one measure is applied.
        /// </summary>
        /// <value></value>
        public MeasureListLocation MeasureListLocation
        {
            get
            {
                return this.MeasureListViewModel.MeasureListLocation;
            }

            set
            {
                if (value != this.MeasureListLocation)
                {
                    this.IsSwitchingAreaItemLocation = true;

                    this.MeasureListViewModel.MeasureListLocation = value;

                    if (this.MeasureListLocation == Olap.MeasureListLocation.Rows)
                    {
                        if (this.Columns.Where(item => item is IMeasureListViewModel).FirstOrDefault() != null)
                        {
                            MeasureListViewModel mlvm = this.Columns.Where(item => item is IMeasureListViewModel).Cast<MeasureListViewModel>().FirstOrDefault();

                            int insertIndex = this.MeasureListIndex < this.Rows.Count ? this.MeasureListIndex : this.Rows.Count;

                            this.Columns.Remove(mlvm);
                            this.Rows.Insert(insertIndex, mlvm);
                        }
                    }
                    else
                    {
                        if (this.Rows.Where(item => item is IMeasureListViewModel).FirstOrDefault() != null)
                        {
                            IMeasureListViewModel mlvm = this.Rows.Where(item => item is IMeasureListViewModel).Cast<IMeasureListViewModel>().FirstOrDefault();

                            int insertIndex = this.MeasureListIndex < this.Columns.Count ? this.MeasureListIndex : this.Columns.Count;

                            this.Rows.Remove(mlvm);
                            this.Columns.Insert(insertIndex, mlvm);
                        }
                    }
                    this.IsSwitchingAreaItemLocation = false;
                }
            }
        }

        #endregion // MeasureListLocation

        #region IsSwitchingAreaItemLocation
        /// <summary>
        /// Gets or sets a value indicating whether this instance is switching the location of an item from one area to another.
        /// </summary>
        public bool IsSwitchingAreaItemLocation { get; set; }

        #endregion // IsSwitchingAreaItemLocation

        #region Result

        /// <summary>
        /// Gets the <see cref="IResult"/> object created by the data provider.
        /// </summary>
        /// <value>The <see cref="IResult"/> of operation.</value>
        public IResult Result { get; protected set; }

        #endregion // Result

        #region Processing
        /// <summary>
        /// Gets or sets a value indicating whether this <see cref="DataSourceBase"/> is processing.
        /// </summary>
        /// <value><c>true</c> if processing; otherwise, <c>false</c>.</value>
        public bool Processing
        {
            get
            {
                return this._processing;
            }

            protected set
            {
                if (this._processing != value)
                {
                    this._processing = value;
                    this.IsBusy = this._processing;

                    this.OnPropertyChanged("Processing");
                    this.OnPropertyChanged("IsBusy");
                }
            }
        }

        #endregion // Processing

        #region IsBusy

        /// <summary>
        /// Gets a value indicating whether this <see cref="IOlapViewModel"/> is busy with data gathering or result processing.
        /// </summary>
        /// <value><c>true</c> if is busy; otherwise, <c>false</c>.</value>
        public bool IsBusy { get; private set; }

        #endregion // IsBusy

        #region MeasureListViewModel

        /// <summary>
        /// Gets special type of <see cref="IAreaItemViewModel"/> that is responsible for displaying
        /// of multiple measure items.
        /// </summary>
        /// <value></value>
        public IMeasureListViewModel MeasureListViewModel
        {
            get;
            private set;
        }

        #endregion // MeasureListViewModel

        #region ConnectionSettings

        /// <summary>
        /// Gets or sets the connection settings.
        /// </summary>
        /// <value>The connection settings.</value>
        public IConnectionSettings ConnectionSettings
        {
            get
            {
                if (this.DataProvider == null)
                {
                    return null;
                }

                return this.DataProvider.ConnectionSettings;
            }

            set
            {
                this.DataProvider = OlapContainer<IDataProvider>.Instance.Resolve(value);
            }
        }

        #endregion // ConnectionSettings

        #region ParentInFrontForColumns

        /// <summary>
        /// Gets or sets a value indicating whether parent for columns is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If <see cref="ParentInFrontForColumns"/> is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If <see cref="ParentInFrontForColumns"/> is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// The default value is true.
        /// </remarks>      
        public virtual bool ParentInFrontForColumns
        {
            get
            {
                return this._parentInFrontForColumns;
            }

            set
            {
                if (this._parentInFrontForColumns != value)
                {
                    this._parentInFrontForColumns = value;

                    this.OnPropertyChanged("ParentInFrontForColumns");

                    if (this.RawResult != null)
                    {
                        this.HierarchizedResult = this.HierarchizeResult(this.RawResult, this.GetDataSourceState(null));
                        this.SortResult();

                        DataSourceState dss = this.GetDataSourceState(null);
                        ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
                        this.OnResultChanged(args);
                    }
                }
            }
        }

        #endregion // ParentInFrontForColumns

        #region ParentInFrontForRows

        /// <summary>
        /// Gets or sets a value indicating whether parent for rows is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If <see cref="ParentInFrontForRows"/> is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If <see cref="ParentInFrontForRows"/> is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// The default value is true.
        /// </remarks>
        public virtual bool ParentInFrontForRows
        {
            get
            {
                return this._parentInFrontForRows;
            }

            set
            {
                if (this._parentInFrontForRows != value)
                {
                    this._parentInFrontForRows = value;

                    this.OnPropertyChanged("ParentInFrontForRows");

                    if (this.RawResult != null)
                    {
                        this.HierarchizedResult = this.HierarchizeResult(this.RawResult, this.GetDataSourceState(null));
                        this.SortResult();

                        DataSourceState dss = this.GetDataSourceState(null);
                        ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
                        this.OnResultChanged(args);
                    }
                }
            }
        }

        #endregion // ParentInFrontForRows

        #region DeferredLayoutUpdate

        /// <summary>
        /// Gets or sets a value indicating whether data is loaded on demand.
        /// </summary>
        public bool DeferredLayoutUpdate
        {
            get
            {
                return this._deferredLayoutUpdate;
            }

            set
            {
                if (this._deferredLayoutUpdate != value)
                {
                    this._deferredLayoutUpdate = value;
                    this.OnPropertyChanged("DeferredLayoutUpdate");

                    if (this._deferredLayoutUpdate == false)
                    {
                        if (this.GetCurrentWork() == null)
                        {
                            this.RefreshGrid();
                        }
                        else
                        {
                            this.QueryContinueCurrentWork();
                        }
                    }
                }
            }
        }

        #endregion // DeferredLayoutUpdate

        #region SortDescriptors
        /// <summary>
        /// Gets the collection of <see cref="KeyValuePair{TKey,TValue}"/> where <see cref="ITuple"/> instance is used as key and <see cref="SortDirection"/>
        /// is used as value that indicates how the data related to the key is odered.
        /// </summary>
        public SortDescriptionCollection SortDescriptors
        {
            get
            {
                if (this._sortDescriptors == null)
                {
                    this._sortDescriptors = new SortDescriptionCollection();
                }

                return this._sortDescriptors;
            }
        }

        #endregion // SortDescriptors

        #region IsInitializing
        /// <summary>
        /// Gets or sets a value indicating whether this <see cref="DataSourceBase"/> is in process of initialization.
        /// </summary>
        public bool IsInitializing
        {
            get;
            protected set;
        }

        #endregion // IsInitializing

        #region IsFlatData
        /// <summary>
        /// Gets or sets a value indicating whether this <see cref="DataSourceBase"/> is connected to flat data or to analysis server.
        /// </summary>
        public bool IsFlatData
        {
            get;
            protected set;
        }

        #endregion // IsFlatData

        #endregion // Public Properties

        #region Proptected Properties

        /// <summary>
        /// Gets a value indicating whether the background worker used to build the <see cref="IResult"/> is busy.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if the background worker is busy; otherwise, <c>false</c>.
        /// </value>
        protected virtual bool IsWorkerBusy
        {
            get { return this._currentWorker != null && this._currentWorker.IsBusy; }
        }

        /// <summary>
        /// Gets or sets the desired index <see cref="MeasureListViewModel"/> appears at.
        /// </summary>
        protected int DesiredMeasureListIndex
        {
            get;
            set;
        }

        #region CubesList

        /// <summary>
        /// Gets the cubes list.
        /// </summary>
        /// <value>The cubes list.</value>
        protected IList<ICube> CubesList
        {
            get
            {
                return this._cubesList ?? (this._cubesList = new List<ICube>());
            }
        }

        #endregion // CubesList

        #region HasInitializationData
        /// <summary>
        /// Gets or sets a value indicating whether the initialization values are set for any of <see cref="Rows"/>, <see cref="Columns"/>,
        /// <see cref="Measures"/> or <see cref="Filters"/> collections.
        /// </summary>
        protected bool HasInitializationData
        {
            get;
            set;
        }

        #endregion // HasInitializationData

        #region DataProvider

        /// <summary>
        /// Gets or sets the data provider responsible for generating data for the ViewModel.
        /// </summary>
        /// <value>
        /// The data provider responsible for generating data for the ViewModel.
        /// </value>
        protected IDataProvider DataProvider
        {
            get
            {
                return this._dataProvider;
            }

            set
            {
                if (this._dataProvider != value)
                {
                    this.SkipRefreshGrid = value == null;

                    this.OnDataProviderChanging();
                    this._dataProvider = value;
                    this.IsSchemaDirty = true;
                    this.OnDataProviderChanged();
                }
            }
        }

        #endregion // DataProvider

        #region IsSchemaDirty

        /// <summary>
        /// Gets or sets a value indicating whether the current schema will be reloaded when <see cref="LoadSchemaAsync"/> is called.
        /// </summary>
        protected bool IsSchemaDirty
        {
            get;
            set;
        }

        #endregion

        #region RawResult

        /// <summary>
        /// Gets the raw visible result.
        /// </summary>
        protected IResult RawResult
        {
            get;
            set;
        }

        #endregion // RawResult

        #region HierarchizedResult
        /// <summary>
        /// Gets the visible result in its hierarchized form.
        /// </summary>
        protected IResult HierarchizedResult
        {
            get;
            set;
        }

        #endregion // HierarchizedResult

        #region FullResult
        /// <summary>
        /// Gets the full cached result.
        /// </summary>
        protected IResult FullResult
        {
            get;
            set;
        }

        #endregion // FullResult

        /// <summary>
        /// Gets or sets a value indicating whether refreshing the grid should be skipped.
        /// </summary>
        /// <value>
        ///   <c>true</c> if refreshing the grid is skipped; otherwise, <c>false</c>.
        /// </value>
        protected bool SkipRefreshGrid
        {
            get;
            set;
        }

        #endregion // Proptected Properties

        /// <summary>
        /// Gets or sets the area items editing settings.
        /// </summary>
        /// <value>
        /// The area items editing settings.
        /// </value>
        public AreaFieldSettings AreaFieldSettings
        {
            get
            {
                if (this._areaFieldSettings == null)
                {
                    this._areaFieldSettings = new AreaFieldSettings();
                    this._areaFieldSettings.OlapViewModel = this;
                }

                return this._areaFieldSettings;
            }

            set
            {
                if (this._areaFieldSettings != value)
                {
                    if (this._areaFieldSettings != null)
                    {
                        this._areaFieldSettings.OlapViewModel = null;
                    }

                    this._areaFieldSettings = value;
                    if (this._areaFieldSettings != null)
                    {
                        this._areaFieldSettings.OlapViewModel = this;
                    }

                    this.OnPropertyChanged("AreaFieldSettings");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether is preserved the data source order of members when there is no header sorting applied.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if the original members order is preserved; otherwise, <c>false</c>.
        /// </value>
        public bool PreserveMembersOrder
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the list of level default sort directions.
        /// </summary>
        public List<LevelSortDirection> LevelDefaultSortDirections
        {
            get { return this._levelDefaultSortDirections; }
        }

        /// <summary>
        /// Gets or sets the level default sort direction for levels not present in <see cref="LevelDefaultSortDirections"/> collection when <see cref="PreserveMembersOrder"/> is set to <c>false</c>.
        /// </summary>
        /// <value>
        /// The default sort direction for levels whose sort direction is not explicily specified.
        /// </value>
        public ListSortDirection LevelFirstSortDirection { get; set; }

        #endregion // Properties

        #region Methods

        #region Public Methods

        /// <summary>
        /// Generates <see cref="ICube"/> that can be passed to <see cref="Cube"/> property
        /// in order this cube to be loaded as default cube.
        /// </summary>
        /// <param name="cubeName">The name of the cube on server.</param>
        /// <returns><see cref="ICube"/> that is used for initial cube loading from server.</returns>        
        public static ICube GenerateInitialCube(string cubeName)
        {
            StringToCubeConverter converter = new StringToCubeConverter();
            if (converter.CanConvertFrom(null, typeof(string)))
            {
                return (ICube)converter.ConvertFrom(null, CultureInfo.CurrentCulture, cubeName);
            }

            return null;
        }

        /// <summary>
        /// Generates <see cref="IMeasureGroup"/> that can be passed to <see cref="MeasureGroup"/> property
        /// in order this measure group to be loaded as default measure group.
        /// </summary>
        /// <param name="measureName">The name of the measure group on server.</param>
        /// <returns><see cref="IMeasureGroup"/> that is used as default measure group.</returns>        
        public static IMeasureGroup GenerateInitialMeasureGroup(string measureName)
        {
            StringToMeasureGroupConverter converter = new StringToMeasureGroupConverter();
            if (converter.CanConvertFrom(null, typeof(string)))
            {
                return (IMeasureGroup)converter.ConvertFrom(null, CultureInfo.CurrentCulture, measureName);
            }

            return null;
        }

        /// <summary>
        /// Generates <see cref="AreaItemsCollection"/> that can be passed to <see cref="DataSourceBase.Rows"/>,  
        /// <see cref="DataSourceBase.Columns"/>, <see cref="DataSourceBase.Filters"/> or <see cref="DataSourceBase.Measures"/> 
        /// properties in order this collections to be loaded with items described in <paramref name="itemsString"/>.
        /// </summary>
        /// <param name="itemsString">String representation of loaded items.</param>
        /// <returns><see cref="AreaItemsCollection"/> that is used for initial collection loading.</returns>                
        public static AreaItemsCollection GenerateInitialItems(string itemsString)
        {
            StringToAreaMemberCollectionConverter converter = new StringToAreaMemberCollectionConverter();
            if (converter.CanConvertFrom(null, typeof(string)))
            {
                return (AreaItemsCollection)converter.ConvertFrom(null, CultureInfo.CurrentCulture, itemsString);
            }

            return null;
        }

        /// <summary>
        /// Recreates the metadata tree of the measures and dimensions based on the cuurent <see cref="Cube"/>. 
        /// The new metadata structure is available through <see cref="Metadata"/> property.
        /// </summary>
        public void ResetMetadataTree()
        {
            this.CreateMetadataTree();
        }

        /// <summary>
        /// Gets the current work the background worker is working on.
        /// </summary>
        /// <returns>The current work instance.</returns>
        protected Work GetCurrentWork()
        {
            return this._currentWork;
        }

        /// <summary>
        /// Queries the next work the background worker will start working on.
        /// </summary>
        /// <returns>The next work instance.</returns>
        protected virtual Work QueryNextWork()
        {
            if (this.HasPendingWork())
            {
                Work work = this._workQueue[0];
                this._workQueue.RemoveAt(0);
                return work;
            }

            return null;
        }

        /// <summary>
        /// Starts the work using a background worker.
        /// </summary>
        /// <param name="work">The work to start.</param>
        /// <returns><c>true</c> if the work is started successfuly; otherwise, <c>false</c>.</returns>
        protected virtual bool StartWork(Work work)
        {
            if (this.SkipRefreshGrid)
            {
                work.IsStartWaiting = true;
                return false;
            }

            string workIdentity = work.Identity;
            switch (workIdentity)
            {
                case AxisChangedWorkId:
                    return this.AxisChangedWorkStartAction(work);

                case SwitchMemberWorkId:
                    return this.SwitchMemberWorkStartAction(work);

                case RefreshGridWorkId:
                    return this.RefreshGridWorkStartAction(work);

                default:
                    return this.UnknownWorkStartAction(work);
            }
        }

        /// <summary>
        /// Determines whether <see cref="ResultChanged"/> can be raised, based on the list of the pending works.
        /// </summary>
        /// <returns>
        ///   <c>true</c> if <see cref="ResultChanged"/> can be raised; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool CanRaiseResultChanged()
        {
            if (this.Cube == null)
            {
                return false;
            }

            if (this.HasPendingWork())
            {
                Work axisChanged = this._workQueue.FirstOrDefault(w => w.Identity == AxisChangedWorkId);
                return axisChanged == null;
            }

            return true;
        }

        /// <summary>
        /// Finishes the work.
        /// </summary>
        /// <param name="workToFinish">The work to finish.</param>
        /// <returns><c>true</c> if the next pending work is started successfuly; otherwise, <c>false</c>.</returns>
        protected virtual bool FinishWork(Work workToFinish)
        {
            if (workToFinish == null)
            {
                return false;
            }

            lock (this._workLocker)
            {
                switch (workToFinish.Identity)
                {
                    case AxisChangedWorkId:
                        this.AxisChangedWorkFinishAction(workToFinish);
                        break;

                    case SwitchMemberWorkId:
                        this.SwitchMemberWorkFinishAction(workToFinish);
                        break;

                    case RefreshGridWorkId:
                        this.RefreshGridWorkFinishAction(workToFinish);
                        break;

                    default:
                        this.UnknownWorkFinishAction(workToFinish);
                        break;
                }

                System.Diagnostics.Debug.WriteLine(string.Format("Work finished: {0}", workToFinish.Identity));

                if (this._currentWork == workToFinish)
                {
                    // query the next work
                    this._currentWork = this.QueryNextWork();
                    if (this._currentWork != null)
                    {
                        System.Diagnostics.Debug.WriteLine(string.Format("Query next work: {0}", this._currentWork.Identity));
                        return this.StartWork(this._currentWork);
                    }

                    System.Diagnostics.Debug.WriteLine("Query next work: None");
                }

                return false;
            }
        }

        /// <summary>
        /// Determines whether the current <see cref="Work"/> type matches to the specified type identifier.
        /// </summary>
        /// <param name="identity">The work type identity.</param>
        /// <returns>
        ///   <c>true</c> if the current <see cref="Work"/> type matches to the specified identity; otherwise, <c>false</c>.
        /// </returns>
        protected bool IsCurrentWorkOf(string identity)
        {
            lock (this._workLocker)
            {
                return this._currentWork.Identity == identity;
            }
        }

        protected bool RemoveWork(Work work)
        {
            lock (this._workLocker)
            {
                return this._workQueue.Remove(work);
            }
        }

        /// <summary>
        /// Prepares a work about adding it to works queue.
        /// </summary>
        /// <param name="work">The work.</param>
        protected virtual void OnPrepareWork(Work work)
        {
            switch (work.Identity)
            {
                case RefreshGridWorkId:
                    lock (this._workLocker)
                    {
                        IList<Work> works = this._workQueue.
                            Where(w => w.Identity == AxisChangedWorkId || w.Identity == SwitchMemberWorkId).ToList();

                        this._workQueue.Clear();
                        foreach (Work retainedWork in works)
                        {
                            this._workQueue.Add(retainedWork);
                        }

                        if (this._currentWork != null && !this._currentWork.IsStarted)
                        {
                            if (this._currentWork.Identity == AxisChangedWorkId &&
                                this._currentWork.IsStartWaiting)
                            {
                                return;
                            }

                            this.FinishWork(this._currentWork);
                        }
                    }
                    break;
            }
        }

        /// <summary>
        /// Tries to continue with processing of the current work.
        /// </summary>
        /// <returns><c>true</c> if the current work execution is continued successfuly; otherwise, <c>false</c>.</returns>
        protected bool QueryContinueCurrentWork()
        {
            Work currentWork = this.GetCurrentWork();
            if (currentWork == null)
            {
                return false;
            }

            if ((currentWork.IsStartWaiting || currentWork.IsDeferred) && !currentWork.IsStarted)
            {
                // try to continue the current task
                return this.StartWork(currentWork);
            }

            return false;
        }

        private IList<Work> _workQueue = new List<Work>();


        /// <summary>
        /// Gets the pending works queue.
        /// </summary>
        /// <returns>The queue with the works pending.</returns>
        protected Queue<Work> GetWorksQueue()
        {
            return new Queue<Work>(this._workQueue);
        }

        /// <summary>
        /// Determines whether the specified work can be added to the pending works queue.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the specified work can be added; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool CanAddWorkToQueue(Work work)
        {
            Work currentWork = this.GetCurrentWork();
            Work axisChangedWork = null;

            switch (work.Identity)
            {
                case RefreshGridWorkId:
                    if (this._workQueue.Count > 0)
                    {
                        Work lastQueuedWork = this._workQueue.Last();
                        if (lastQueuedWork.Identity == RefreshGridWorkId ||
                            lastQueuedWork.Identity == AxisChangedWorkId ||
                            lastQueuedWork.Identity == SwitchMemberWorkId)
                        {
                            return false;
                        }
                    }

                    return true;

                case AxisChangedWorkId:
                    if (currentWork.Identity == AxisChangedWorkId &&
                        (currentWork.IsStartWaiting || currentWork.IsDeferred))
                    {
                        return false;
                    }

                    axisChangedWork = this._workQueue.FirstOrDefault(w => w.Identity == AxisChangedWorkId);
                    return axisChangedWork == null;

                case SwitchMemberWorkId:
                    if (this.DeferredLayoutUpdate)
                    {
                        // prevent switch axis member works until we have pending axis changed work
                        if (currentWork.Identity == AxisChangedWorkId)
                        {
                            return false;
                        }

                        axisChangedWork = this._workQueue.FirstOrDefault(w => w.Identity == AxisChangedWorkId);
                        return axisChangedWork == null;
                    }

                    return true;

                default:
                    return true;
            }
        }

        /// <summary>
        /// Determines whether the execution of the current work can be requeried based on the specified <paramref name="work"/>.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the execution of the current work can be requeried; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool CanContinueCurrentWork(Work work)
        {
            Work currentWork = this.GetCurrentWork();
            if (work.Identity == AxisChangedWorkId &&
                currentWork.Identity == AxisChangedWorkId)
            {
                return true;
            }

            return false;
        }

        /// <summary>
        /// Enqueues the work.
        /// </summary>
        /// <param name="work">The work.</param>
        protected void EnqueueWork(Work work)
        {
            if (this.Cube == null)
            {
                return;
            }

            lock (this._workLocker)
            {
                System.Diagnostics.Debug.WriteLine(string.Format("Enqueue next work: {0}", work.Identity));
                this.OnPrepareWork(work);

                if (this._currentWork == null)
                {
                    this._currentWork = work;

                    System.Diagnostics.Debug.WriteLine(string.Format("Start next work: {0}", this._currentWork.Identity));
                    this.StartWork(this._currentWork);
                    return;
                }

                if (this.CanAddWorkToQueue(work))
                {
                    this._workQueue.Add(work);
                    System.Diagnostics.Debug.WriteLine(string.Format("Work queued: {0}", work.Identity));
                }
                else
                {
                    if (this.CanContinueCurrentWork(work))
                    {
                        this.QueryContinueCurrentWork();
                    }

                    System.Diagnostics.Debug.WriteLine(string.Format("Work NOT queued: {0}", work.Identity));
                }
            }
        }

        /// <summary>
        /// Determines whether there are any works pending.
        /// </summary>
        /// <returns>
        ///   <c>true</c> if there are works still pending; otherwise, <c>false</c>.
        /// </returns>
        protected bool HasPendingWork()
        {
            lock (this._workLocker)
            {
                return this._workQueue.Count > 0;
            }
        }

        /// <summary>
        /// Starts the execution of a work of unknown type.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the work execution is successfuly started; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool UnknownWorkStartAction(Work work)
        {
            return false;
        }

        /// <summary>
        /// Finishes the execution of a work of unknown type.
        /// </summary>
        /// <param name="work">The work.</param>
        protected virtual void UnknownWorkFinishAction(Work work)
        {
        }

        /// <summary>
        /// Starts the execution of a work with <see cref="RefreshGridWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the work execution is successfuly started; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool RefreshGridWorkStartAction(Work work)
        {
            this.OnRefreshGrid();
            return true;
        }

        /// <summary>
        /// Finishes execution of a work with <see cref="RefreshGridWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        protected virtual void RefreshGridWorkFinishAction(Work work)
        {
        }

        /// <summary>
        /// Starts the execution of a work with <see cref="AxisChangedWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the work execution is successfuly started; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool AxisChangedWorkStartAction(Work work)
        {
            work.IsStartWaiting = false;
            if (this.DeferredLayoutUpdate)
            {
                work.IsDeferred = true;
                return false;
            }

            if ((string)work.UserData == "Filters" && this._notLoadedFilters > 0)
            {
                work.IsDeferred = true;
                return false;
            }

            work.IsDeferred = false;
            work.IsStarted = true;
            this.OnRefreshGrid();
            return true;
        }

        /// <summary>
        /// Finishes the execution of a work with <see cref="RefreshGridWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        protected virtual void AxisChangedWorkFinishAction(Work work)
        {
        }

        /// <summary>
        /// Starts the execution of a work with <see cref="SwitchMemberWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        /// <returns>
        ///   <c>true</c> if the work execution is successfuly started; otherwise, <c>false</c>.
        /// </returns>
        protected virtual bool SwitchMemberWorkStartAction(Work work)
        {
            if (work.IsStartWaiting)
            {
                // to nothing;
                // the inheritor should handle this
                return false;
            }

            object[] userData = (object[])work.UserData;

            SwitchAxisMemberResult switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];

            if (switchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.CacheAndExpand)
            {
                work.IsStartWaiting = true;
                return false;
            }

            IFilterMember filterMember = switchAxisMemberResult.SwitchAxisFilterMember;
            if (filterMember == null)
            {
                return false;
            }

            filterMember.IsExpanded = switchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.Expand;

            IMember tupleMember = switchAxisMemberResult.TupleMember;
            IList<ITuple> visibleTuplesList;
            IResultAxis switchedAxis;
            IResultAxis rawResultAxis;
            IList<IAreaItemViewModel> areaItems;

            // keep area items state
            IList<IAreaItemViewModel> rowsAreaItems = ((ResultAxis)this.RawResult.RowAxis).AxisAreaItems;
            IList<IAreaItemViewModel> columnsAreaItems = ((ResultAxis)this.RawResult.ColumnAxis).AxisAreaItems;

            if (switchAxisMemberResult.ExecutionContext == Olap.ExecutionContext.Rows)
            {
                switchedAxis = this.FullResult.RowAxis;
                visibleTuplesList = this._visibleRowsTuples;

                rawResultAxis = this.RawResult.RowAxis;
                areaItems = rowsAreaItems;
            }
            else
            {
                switchedAxis = this.FullResult.ColumnAxis;
                visibleTuplesList = this._visibleColumnsTuples;

                rawResultAxis = this.RawResult.ColumnAxis;
                areaItems = columnsAreaItems;
            }
            switch (switchAxisMemberResult.SwitchAction)
            {
                case SwitchAxisMemberAction.Expand:
                case SwitchAxisMemberAction.CacheAndExpand:
                    IEnumerable<int> tupleIndexesToExpand =
                        switchedAxis.TupleResolver.GetMemberChildTuplesIndexes(areaItems, tupleMember, ListSortDirection.Ascending);
                    IList<int> tupleIndexList = tupleIndexesToExpand.ToList();
                    for (int i = 0; i < tupleIndexList.Count; i++)
                    {
                        int tupleIndex = tupleIndexList[i];
                        ITuple tuple = switchedAxis.Tuples[tupleIndex];

                        if (visibleTuplesList.Count < tupleIndex)
                        {
                            visibleTuplesList.Add(tuple);
                        }
                        else
                        {
                            visibleTuplesList.Insert(tupleIndex, tuple);
                        }
                    }

                    break;

                case SwitchAxisMemberAction.Collapse:
                    IEnumerable<int> tupleIndexesToCollapse =
                        rawResultAxis.TupleResolver.GetMemberChildTuplesIndexes(areaItems, tupleMember, ListSortDirection.Descending);
                    foreach (int tupleIndex in tupleIndexesToCollapse)
                    {
                        visibleTuplesList.RemoveAt(tupleIndex);
                    }
                    break;
            }

            this.RawResult = this.CreateVisibleResult(this.FullResult);
            this.HierarchizedResult = this.HierarchizeResult(this.RawResult, this.GetDataSourceState(work));
            this.SortResult();
            
            ((ResultAxis)this.Result.RowAxis).SetMembersTuple();
            ((ResultAxis)this.Result.ColumnAxis).SetMembersTuple();

            if (rowsAreaItems != null)
            {
                ((ResultAxis)this.RawResult.RowAxis).SetAxisAreaItems(rowsAreaItems);
            }

            if (columnsAreaItems != null)
            {
                ((ResultAxis)this.RawResult.ColumnAxis).SetAxisAreaItems(columnsAreaItems);
            }

            DataSourceState dss = this.GetDataSourceState(work);
            ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
            this.OnResultChanged(args);

            // can finish this work now
            return this.FinishWork(work);
        }

        /// <summary>
        /// Finishes the execution of a work with <see cref="SwitchMemberWorkId"/> identifier.
        /// </summary>
        /// <param name="work">The work.</param>
        protected virtual void SwitchMemberWorkFinishAction(Work work)
        {
        }

        /// <summary>
        /// Refreshes the data for the ViewModel
        /// </summary>
        public void RefreshGrid()
        {
            Work refreshGridWork = new Work(RefreshGridWorkId);
            this.EnqueueWork(refreshGridWork);
        }

        /// <summary>
        /// Starts procedure of refreshing the data.
        /// </summary>
        protected virtual void OnRefreshGrid()
        {
            this.BuildDataAsync();
        }

        /// <summary>
        /// Switch the state from collapsed to expanded or back for passed axis member.
        /// </summary>
        /// <param name="axisMember">The axis member.</param>
        /// <returns>Information about the new result build or <b>null</b> if the new build of the result not necessary.</returns>
        public virtual SwitchAxisMemberResult SwitchAxisMember(IMember axisMember)
        {
            SwitchAxisMemberResult switchAxisMemberResult = SwitchAxisMemberImpl(axisMember);

            // cache work in the work queue
            Work switchMemberWork = new Work(SwitchMemberWorkId);
            switchMemberWork.UserData = new object[] { axisMember, switchAxisMemberResult };
            this.EnqueueWork(switchMemberWork);

            return switchAxisMemberResult;
        }

        private IMember GetCorrectTupleMember(IMember tupleMember, IResultAxis resultAxis)
        {
            int index = tupleMember.Tuple.Members.IndexOf(tupleMember);
            if (index + 1 < tupleMember.Tuple.Members.Count)
            {
                TupleIndexInfo tupleIndexInfo = resultAxis.TupleResolver.RootTupleIndexInfo;
                for (int i = 0; i < tupleMember.Tuple.Members.Count; i++)
                {
                    IMember member = tupleMember.Tuple.Members[i];
                    if (tupleIndexInfo.ContainsKey(member.UniqueName))
                    {
                        TupleIndexInfo memberTupleIndexInfo = (TupleIndexInfo)tupleIndexInfo[member.UniqueName];
                        if (i > index)
                        {
                            while (memberTupleIndexInfo.MemberLevelDepth > 0)
                            {
                                memberTupleIndexInfo = (TupleIndexInfo)tupleIndexInfo[memberTupleIndexInfo.ParentKey];
                            }
                        }

                        tupleIndexInfo = memberTupleIndexInfo;
                    }
                }

                ITuple correctTuple = resultAxis.Tuples[tupleIndexInfo.PositionIndex];
                return correctTuple.Members[index];
            }

            return tupleMember;
        }

        private SwitchAxisMemberResult SwitchAxisMemberImpl(IMember axisMember)
        {
            ExecutionContext executionContext = Olap.ExecutionContext.Rows;
            TupleResolver tupleResolver = this.FullResult.RowAxis.TupleResolver;
            bool? isExpandedInFullResult = tupleResolver.IsMemberExpanded(axisMember);

            if (!isExpandedInFullResult.HasValue)
            {
                executionContext = Olap.ExecutionContext.Columns;
                tupleResolver = this.FullResult.ColumnAxis.TupleResolver;
                isExpandedInFullResult = tupleResolver.IsMemberExpanded(axisMember);
            }

            if (isExpandedInFullResult == null)
            {
                return null;
            }

            bool isExpandedInResult;
            if (isExpandedInFullResult == false)
            {
                isExpandedInResult = false;
            }
            else
            {
                if (executionContext == Olap.ExecutionContext.Rows)
                {
                    isExpandedInResult = (bool)this.Result.RowAxis.TupleResolver.IsMemberExpanded(axisMember);
                }
                else
                {
                    isExpandedInResult = (bool)this.Result.ColumnAxis.TupleResolver.IsMemberExpanded(axisMember);
                }
            }

            if (executionContext == Olap.ExecutionContext.Rows)
            {
                axisMember = this.GetCorrectTupleMember(axisMember, this.FullResult.RowAxis);
            }
            else
            {
                axisMember = this.GetCorrectTupleMember(axisMember, this.FullResult.ColumnAxis);
            }


            SwitchAxisMemberAction switchAxisMemberAction;
            if (isExpandedInFullResult == false)
            {
                switchAxisMemberAction = SwitchAxisMemberAction.CacheAndExpand;
            }
            else
            {
                if (isExpandedInResult)
                {
                    switchAxisMemberAction = SwitchAxisMemberAction.Collapse;
                }
                else
                {
                    switchAxisMemberAction = SwitchAxisMemberAction.Expand;
                }
            }

            IFilterMember filterMember = this.FindFilterMember(executionContext, axisMember);

            int positionIndex = axisMember.Tuple.Members.IndexOf(axisMember);
            // caller is responsible to load members and 
            // build the result or the partial result
            // return to inheritor in order to load members
            SwitchAxisMemberResult switchAxisMemberResult = new SwitchAxisMemberResult
            {
                TupleMember = axisMember,
                ExecutionContext = executionContext,
                SwitchAxisFilterMember = filterMember,
                SwitchAction = switchAxisMemberAction,
                HierarchyPositionIndex = positionIndex
            };


            return switchAxisMemberResult;
        }

        /// <summary>
        /// Updates the state of the visual members in the specified <see cref="Olap.ExecutionContext"/>.
        /// </summary>
        /// <param name="executionContext">The execution context.</param>
        public void UpdateVisualMembers(Olap.ExecutionContext executionContext)
        {
            IList<IAreaItemViewModel> areaItems = this.GetContextAreaItems(executionContext);
            foreach (IAreaItemViewModel areaItemViewModel in areaItems)
            {
                FilterViewModelBase filterViewModelBase = areaItemViewModel as FilterViewModelBase;
                if (filterViewModelBase != null)
                {
                    filterViewModelBase.IsDirty = true;
                }
            }
        }

        /// <summary>
        /// Pivots the items of <see cref="Columns"/> and <see cref="Rows"/> collections.
        /// </summary>
        public virtual void PivotGrid()
        {
            try
            {
                this.SkipRefreshGrid = true;
                this.IsPivoting = true;
                this.IsSwitchingAreaItemLocation = true;

                List<IAreaItemViewModel> tempColumns = new List<IAreaItemViewModel>();
                tempColumns.AddRange(this.Columns);
                //this.Columns.RemoveRange(this.Columns.ToList());
                this.Columns.Clear();

                List<IAreaItemViewModel> tempRows = new List<IAreaItemViewModel>();
                tempRows.AddRange(this.Rows);
                //this.Rows.RemoveRange(this.Rows.ToList());
                this.Rows.Clear();

                foreach (IAreaItemViewModel o in tempRows)
                {
                    this.Columns.Add(o);
                }

                foreach (IAreaItemViewModel o in tempColumns)
                {
                    this.Rows.Add(o);
                }

                if (this.MeasureListViewModel.Measures.Count > 1)
                {
                    if (this.MeasureListViewModel.MeasureListLocation == MeasureListLocation.Rows)
                    {
                        this.MeasureListViewModel.MeasureListLocation = MeasureListLocation.Columns;
                    }
                    else
                    {
                        this.MeasureListViewModel.MeasureListLocation = MeasureListLocation.Rows;
                    }
                }

                this.FullResult = PivotResult(this.FullResult);
                this.RawResult = PivotResult(this.RawResult);
                this.HierarchizedResult = PivotResult(this.HierarchizedResult);
                this.Result = PivotResult(this.Result);

                // switch cache collections
                IList<ITuple> collectionStorage = this._columnsTuplesCache;
                this._columnsTuplesCache = this._rowsTuplesCache;
                this._rowsTuplesCache = collectionStorage;

                collectionStorage = this._visibleColumnsTuples;
                this._visibleColumnsTuples = this._visibleRowsTuples;
                this._visibleRowsTuples = collectionStorage;

                //this.VisualResult.SwitchExecutionContext();

                this.OnPropertyChanged(ResultPropertyName);

                DataSourceState dss = this.GetDataSourceState(null);
                ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
                this.OnResultChanged(args);
            }
            finally
            {
                this.IsPivoting = false;
                this.IsSwitchingAreaItemLocation = false;
                this.SkipRefreshGrid = false;
            }
        }

        /// <summary>
        /// Fills the members into level.
        /// </summary>
        /// <param name="level">The level.</param>
        public virtual void FillMembers(ILevel level)
        {
            this.DataProvider.LoadMembersCompleted -= this.DataProviderLoadMembersCompleted;
            this.DataProvider.LoadMembersCompleted += this.DataProviderLoadMembersCompleted;
            this.DataProvider.LoadMembersAsync(this.Cube, level);
        }

        /// <summary>
        /// Load the members as children of member parameter.
        /// </summary>
        /// <param name="member">The parent member.</param>
        public virtual void FillMembers(IMember member)
        {
            this.DataProvider.LoadMembersCompleted -= this.DataProviderLoadMembersCompleted;
            this.DataProvider.LoadMembersCompleted += this.DataProviderLoadMembersCompleted;
            this.DataProvider.LoadMembersAsync(this.Cube, member);
        }

        /// <summary>
        /// Loads the schema asynchronous.
        /// </summary>
        public virtual void LoadSchemaAsync()
        {
#if SILVERLIGHT
            if (DesignerProperties.IsInDesignTool)
            {
                return;
            }
#endif
            if (this.IsInitializing)
            {
                this._loadSchemaPending = true;
                return;
            }

            if (this.IsSchemaDirty)
            {
                // do nothing until the previous finish
                if (this.Processing)
                {
                    // set that LoadSchemaAsync needs to be called when previously started operation finish
                    this._loadSchemaPending = true;
                    return;
                }

                this._loadSchemaPending = false;

                this.DataProvider.LoadSchemaCompleted -= this.DataProviderLoadSchemaCompleted;
                this.DataProvider.LoadSchemaCompleted += this.DataProviderLoadSchemaCompleted;
                this.DataProvider.LoadSchemaAsync();

                this.IsSchemaDirty = false;
            }
        }

        /// <summary>
        /// Loads asynchronous the cubes for given catalog.
        /// </summary>
        /// <param name="catalogName">The name of the catalog.</param>
        public virtual void LoadCubesAsync(string catalogName)
        {
            this.DataProvider.LoadCubesCompleted -= this.DataProviderLoadCubesCompleted;
            this.DataProvider.LoadCubesCompleted += this.DataProviderLoadCubesCompleted;

            this._cubesLoaded = false;
            this.DataProvider.LoadCubesAsync(catalogName);
        }

        /// <summary>
        /// Creates view model for the specified hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns>
        /// Instance of <see cref="IFilterViewModel"/> which wraps the hierarchy.
        /// </returns>
        public virtual IFilterViewModel CreateFilterViewModel(IHierarchy hierarchy)
        {
            if (hierarchy == null ||
                this.Cube == null ||
                hierarchy.ParentDimension == null ||
                this.Cube.Dimensions[hierarchy.ParentDimension.UniqueName] == null)
            {
                return null; // TODO : Consider throw exception here
            }

            IFilterViewModel filterViewModel =
                    OlapContainer<IFilterViewModel>.Instance.Resolve(
                        this.DataProvider.ConnectionSettings,
                        this,
                        this.Cube,
                        hierarchy);

            filterViewModel.LoadFilterMembersAsync();
            return filterViewModel;
        }

        /// <summary>
        /// Creates view model for the specified measure.
        /// </summary>
        /// <param name="measure">The measure.</param>
        /// <returns>
        /// Instance of <see cref="IMeasureViewModel"/> which wraps the measure.
        /// </returns>
        public virtual IMeasureViewModel CreateMeasureViewModel(IMeasure measure)
        {
            if (measure == null ||
                this.Cube == null)
            {
                return null; // TODO : Consider throw exception here
            }

            if (!(measure is KpiMeasure) && this.Cube.Measures[measure.UniqueName] == null)
            {
                return null; // TODO : Consider throw exception here
            }

            IMeasureViewModel measureViewModel =
                OlapContainer<IMeasureViewModel>.Instance.Resolve(
                    this.DataProvider.ConnectionSettings,
                    this,
                    this.Cube,
                    measure);

            return measureViewModel;
        }

        /// <summary>
        /// Request the cancelation of the current background task.
        /// </summary>
        public void CancelExecutionAsync()
        {
            if (this._currentWorker != null && this._currentWorker.IsBusy)
            {
                this._currentWorker.CancelAsync();
            }
        }

        /// <summary>
        /// Changes the <see cref="IAggregator"/> for given <see cref="IMeasureViewModel.Measure"/>.
        /// </summary>
        /// <param name="measureViewModel">The measure view model instance.</param>
        /// <param name="aggregator">New aggregator type.</param>
        /// <returns><b>true</b> when <see cref="IMeasureViewModel.Measure"/> supports different aggregators for the <see cref="IMeasureViewModel"/>, otherwaise <b>false</b>.</returns>
        public virtual bool SetMeasureAggregator(IMeasureViewModel measureViewModel, IAggregator aggregator)
        {
            IAggregateable aggregateableMeasure = measureViewModel.Measure as IAggregateable;

            if (aggregateableMeasure != null && null != aggregator)
            {
                aggregateableMeasure.Aggregator = aggregator;
                return true;
            }

            return false;
        }

        /// <summary>
        /// Swich the direction the children of this <paramref name="member"/> are ordered.
        /// </summary>
        /// <param name="member">The member which children order direction is switched.</param>
        public void SwitchMemberSortDirection(IMember member)
        {
            ILevel level = member.ParentLevel.ParentHierarchy.Levels[member.LevelDepth + 1];
            this.SwitchMemberSortDirection(level);
        }

        /// <summary>
        /// Swich the direction the children of this <paramref name="level"/> are ordered.
        /// </summary>
        /// <param name="level">The level which children order direction is switched.</param>
        public void SwitchMemberSortDirection(ILevel level)
        {
            string levelName = level.UniqueName;
            if (this._membersSortDirections.ContainsKey(levelName))
            {
                if (this._membersSortDirections[levelName] == ListSortDirection.Ascending)
                {
                    this._membersSortDirections[levelName] = ListSortDirection.Descending;
                }
                else
                {
                    this._membersSortDirections[levelName] = ListSortDirection.Ascending;
                }
            }
            else
            {
                this.ResolveLevelSortDirection(level);
            }

            this.HierarchizedResult = this.HierarchizeResult(this.Result, this.GetDataSourceState(null));
            this.SortResult();

            DataSourceState dss = this.GetDataSourceState(null);
            ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
            this.OnResultChanged(args);
        }

        public void SetMemberSortDirection(ILevel level, ListSortDirection sortDirection)
        {
            this._membersSortDirections[level.UniqueName] = sortDirection;
        }

        protected void ResolveLevelSortDirection(ILevel level)
        {
            string levelName = level.UniqueName;
            bool hasDefaultValue;
            ListSortDirection memberDefaultSordDirection = this.GetLevelDefaultSortDirection(levelName, out hasDefaultValue);
            if (hasDefaultValue || !this.PreserveMembersOrder)
            {
                if (memberDefaultSordDirection == ListSortDirection.Ascending)
                {
                    this.SetMemberSortDirection(level, ListSortDirection.Descending);
                }
                else
                {
                    this.SetMemberSortDirection(level, ListSortDirection.Ascending);
                }
            }
            else
            {
                this.SetMemberSortDirection(level, memberDefaultSordDirection);
            }
        }

        /// <summary>
        /// Sorts the underlaying data.
        /// </summary>
        /// <param name="sortedTuple">The <see cref="ITuple"/> that have to be considered 
        /// when sort operation is processed.</param>
        /// <param name="sortDirection">The sort direction applied to <paramref name="sortedTuple"/> item.</param>
        /// <param name="removeExistingSortings">Indicates wether all previously applied sortings will be removed.</param>
        public void Sort(ITuple sortedTuple, SortDirection sortDirection, bool removeExistingSortings)
        {
            KeyValuePair<ITuple, SortDirection> newDescriptor = new KeyValuePair<ITuple, SortDirection>(sortedTuple, sortDirection);

            if (removeExistingSortings)
            {
                this.SortDescriptors.Clear();
                this.SortDescriptors.Add(newDescriptor);
            }

            if (sortDirection == SortDirection.None)
            {
                this.SortDescriptors.Remove(sortedTuple);
            }
            else
            {
                if (this.SortDescriptors.Contains(sortedTuple))
                {
                    KeyValuePair<ITuple, SortDirection>? descriptor = this.SortDescriptors[sortedTuple];
                    if (descriptor.Value.Value != sortDirection)
                    {
                        this.SortDescriptors[sortedTuple] = newDescriptor;
                    }
                }
                else
                {
                    this.SortDescriptors.Add(newDescriptor);
                }
            }

            this.ApplySorting();
            DataSourceState dss = this.GetDataSourceState(null);
            ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
            this.OnResultChanged(args);
        }

        //  TFS203258
        #region Refactored
        ///// <summary>
        ///// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to the specified level.
        ///// </summary>
        ///// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        ///// <param name="level">The level which specifies the depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        ///// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depth.</returns>
        //public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, ILevel level)
        //{
        //    if (level == null || filterViewModel.ViewModel != this)
        //    {
        //        return null;
        //    }

        //    Action action = () =>
        //    {
        //        this.ExpandToLevel(filterViewModel.FilterMembers, level.Depth);
        //        FilterViewModelBase filterViewModelBase = filterViewModel as FilterViewModelBase;
        //        if (filterViewModelBase != null)
        //        {
        //            filterViewModelBase.IsDirty = true;
        //        }
        //    };

        //    Task expandTask = new Task(action);

        //    if (((Level)level).IsLoaded && level.Members.Count > 0)
        //    {
        //        expandTask.RunSynchronously();
        //    }
        //    else
        //    {
        //        EventHandler<AsyncCompletedEventArgs> callback = null;
        //        callback = (s, args) =>
        //                {
        //                    IHierarchy hierarchy = args.UserState as IHierarchy;
        //                    if (hierarchy == null)
        //                    {
        //                        return;
        //                    }

        //                    filterViewModel.LoadFilterMembersCompleted -= callback;
        //                    if (expandTask.Status == TaskStatus.Created)
        //                    {
        //                        expandTask.RunSynchronously();
        //                    }
        //                };

        //        filterViewModel.AttachToProvider();
        //        filterViewModel.LoadFilterMembersCompleted += callback;
        //        filterViewModel.DataProvider.LoadMembersAsync(this.Cube, level.ParentHierarchy);
        //        return expandTask;
        //    }

        //    return expandTask;
        //}

        ///// <summary>
        ///// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to depth of the level specified by its name.
        ///// </summary>
        ///// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        ///// <param name="levelUniqueName">The unique name of the level which specifies the depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        ///// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depth.</returns>
        //public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, string levelUniqueName)
        //{
        //    ILevel level = filterViewModel.Hierarchy.Levels.FirstOrDefault(l => l.UniqueName == levelUniqueName);
        //    return this.ExpandToLevelAsync(filterViewModel, level);
        //}

        ///// <summary>
        ///// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to the specified level depth.
        ///// </summary>
        ///// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        ///// <param name="levelDepth">The level depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        ///// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depeth.</returns>
        //public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, int levelDepth)
        //{
        //    if (levelDepth < filterViewModel.Hierarchy.Levels.Count)
        //    {
        //        ILevel level = filterViewModel.Hierarchy.Levels[levelDepth];
        //        return this.ExpandToLevelAsync(filterViewModel, level);
        //    }

        //    return null;
        //}
        #endregion Refactored

        //  TFS203258
        #region ExpandToLevelAsync
        //
        //  I refactored this so that the caller can just tell us to refresh the grid.
        //  Unfortunately we still have to return a Task for legacy reasons, but doing
        //  so creates opportunities for the caller to shoot themselves in the foot, so
        //  hopefully this will discourage that.
        //
        //  I also added an internal overload so that the caller can pass in a func that
        //  asks whether to expand a particular level. This is exposed publicly ONLY by
        //  FlatDataSource; it provides a way to recreate the expanded state of all levels.
        //
        /// <summary>
        /// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to the specified level.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        /// <param name="level">The level which specifies the depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        /// <param name="refreshGrid">
        /// Boolean value indicating whether to execute an additional task which calls the
        /// <see cref="Infragistics.Olap.DataSourceBase.RefreshGrid">RefreshGrid</see>
        /// method.
        /// </param>
        /// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depth.</returns>
        /// <remarks>
        /// <p class="body">
        /// To preserve legacy behavior, the value of the <paramref name="refreshGrid">refreshGrid</paramref> parameter resolves to false when no value has been specified.
        /// </p>
        /// <p class="body">
        /// When true is specified as the value of the <paramref name="refreshGrid">refreshGrid</paramref>, a reference to this additional task is returned.
        /// This additional task is executed as a continuation, on the same thread as the antecedent Task.
        /// </p>
        /// </remarks>
        public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, ILevel level, bool refreshGrid = false)
        {
            return this.ExpandToLevelAsync(filterViewModel, level, refreshGrid, null);
        }

        internal Task ExpandToLevelAsync(
            IFilterViewModel filterViewModel,
            ILevel level,
            bool refreshGrid,
            Func<IFilterMember, bool> shouldExpandCallback)
        {
            if (level == null || filterViewModel.ViewModel != this)
            {
                return null;
            }

            Action action = () =>
            {
                //  TFS203258
                //  Pass in a callback so the caller is asked whether to continue
                //  expanding for each level.
                //this.ExpandToLevel(filterViewModel.FilterMembers, level.Depth);
                this.ExpandToLevel(filterViewModel.FilterMembers, level.Depth, shouldExpandCallback);

                FilterViewModelBase filterViewModelBase = filterViewModel as FilterViewModelBase;
                if (filterViewModelBase != null)
                {
                    filterViewModelBase.IsDirty = true;
                }
            };

            Task expandTask = new Task(action);

            if (((Level)level).IsLoaded && level.Members.Count > 0)
            {
                expandTask.RunSynchronously();
            }
            else
            {
                EventHandler<AsyncCompletedEventArgs> callback = null;
                callback = (s, args) =>
                {
                    IHierarchy hierarchy = args.UserState as IHierarchy;
                    if (hierarchy == null)
                    {
                        return;
                    }

                    filterViewModel.LoadFilterMembersCompleted -= callback;
                    if (expandTask.Status == TaskStatus.Created)
                    {
                        expandTask.RunSynchronously();
                    }
                };

                filterViewModel.AttachToProvider();
                filterViewModel.LoadFilterMembersCompleted += callback;
                filterViewModel.DataProvider.LoadMembersAsync(this.Cube, level.ParentHierarchy);
            }

            if (refreshGrid == false)
                return expandTask;
            else
                return this.ContinueWithRefreshGridTask(expandTask);
        }

        /// <summary>
        /// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to depth of the level specified by its name.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        /// <param name="levelUniqueName">The unique name of the level which specifies the depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        /// <param name="refreshGrid">
        /// Boolean value indicating whether to execute an additional task which calls the
        /// <see cref="Infragistics.Olap.DataSourceBase.RefreshGrid">RefreshGrid</see>
        /// method.
        /// </param>
        /// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depth.</returns>
        /// <remarks>
        /// <p class="body">
        /// To preserve legacy behavior, the value of the <paramref name="refreshGrid">refreshGrid</paramref> parameter resolves to false when no value has been specified.
        /// </p>
        /// <p class="body">
        /// When true is specified as the value of the <paramref name="refreshGrid">refreshGrid</paramref>, a reference to this additional task is returned.
        /// This additional task is executed as a continuation, on the same thread as the antecedent Task.
        /// </p>
        /// </remarks>
        public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, string levelUniqueName, bool refreshGrid = false)
        {
            ILevel level = filterViewModel.Hierarchy.Levels.FirstOrDefault(l => l.UniqueName == levelUniqueName);
            Task expandTask = this.ExpandToLevelAsync(filterViewModel, level);
            
            return
                refreshGrid ?
                this.ContinueWithRefreshGridTask(expandTask) :
                expandTask;
        }

        /// <summary>
        /// Asynchronously loads and expands <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to the specified level depth.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded.</param>
        /// <param name="levelDepth">The level depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be expanded up to.</param>
        /// <param name="refreshGrid">
        /// Boolean value indicating whether to execute an additional task which calls the
        /// <see cref="Infragistics.Olap.DataSourceBase.RefreshGrid">RefreshGrid</see>
        /// method.
        /// </param>
        /// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are loaded and set to expanded up to the specified level depeth.</returns>
        /// <remarks>
        /// <p class="body">
        /// To preserve legacy behavior, the value of the <paramref name="refreshGrid">refreshGrid</paramref> parameter resolves to false when no value has been specified.
        /// </p>
        /// <p class="body">
        /// When true is specified as the value of the <paramref name="refreshGrid">refreshGrid</paramref>, a reference to this additional task is returned.
        /// This additional task is executed as a continuation, on the same thread as the antecedent Task.
        /// </p>
        /// </remarks>
        public Task ExpandToLevelAsync(IFilterViewModel filterViewModel, int levelDepth, bool refreshGrid = false)
        {
            Task expandTask = null;
            if (levelDepth < filterViewModel.Hierarchy.Levels.Count)
            {
                ILevel level = filterViewModel.Hierarchy.Levels[levelDepth];
                expandTask = this.ExpandToLevelAsync(filterViewModel, level);
            }

            return
                refreshGrid ?
                this.ContinueWithRefreshGridTask(expandTask) :
                expandTask;
        }
        #endregion ExpandToLevelAsync

        //  TFS203258
        #region ContinueWithRefreshGridTask
        private Task ContinueWithRefreshGridTask(Task antecedent)
        {
            if (antecedent == null)
                return null;
            else
                return antecedent.ContinueWith(t => { this.RefreshGrid(); }, TaskContinuationOptions.ExecuteSynchronously);
        }
        #endregion ContinueWithRefreshGridTask

        /// <summary>
        /// Asynchronously collapses <see cref="IFilterViewModel.FilterMembers"/> hierarchy up to the specified level.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> whose <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be collapsed.</param>
        /// <param name="level">The level which specifies the depth of <see cref="IFilterViewModel.FilterMembers"/> hierarchy will be collapsed up to.</param>
        /// <returns>The <see cref="Task"/> which completes when all members of <see cref="IFilterViewModel.FilterMembers"/> hierarchy are collapsed to the specified level depth.</returns>
        public Task CollapseToLevelAsync(IFilterViewModel filterViewModel, ILevel level)
        {
            if (level == null || filterViewModel.ViewModel != this)
            {
                return null;
            }

            Action action = () =>
            {
                this.CollapseToLevel(filterViewModel.FilterMembers, level.Depth);
                FilterViewModelBase filterViewModelBase = filterViewModel as FilterViewModelBase;
                if (filterViewModelBase != null)
                {
                    filterViewModelBase.IsDirty = true;
                }
            };

            Task expandTask = new Task(action);
            expandTask.RunSynchronously();

            return expandTask;
        }

        /// <summary>
        /// Gets a collection of the sorted levels unique names and their sort directions.
        /// </summary>
        public LevelSortDirectionCollection LevelSortDirections
        {
            get
            {
                return this._membersSortDirections;
            }
        }

        void ISupportInitialize.BeginInit()
        {
            this.BeginInitialization();
        }

        void ISupportInitialize.EndInit()
        {
            this.IsInitializing = false;
            this.EndInitialization();
        }

        #endregion // Public Methods

        #region Protected

        /// <summary>
        /// Creates the filter member used by <see cref="IFilterViewModel"/>.
        /// </summary>
        /// <param name="filterViewModel">The filter view model.</param>
        /// <param name="parent">The parent filter member.</param>
        /// <param name="member">The member which created filter member represents.</param>
        /// <param name="filterSource">The filter source.</param>
        /// <returns></returns>
        protected internal virtual IFilterMember CreateFilterMember(IFilterViewModel filterViewModel, IFilterMember parent, IMember member, IFilterSource filterSource)
        {
            return new FilterMember(filterViewModel, parent, member, filterSource);
        }

        /// <summary>
        /// Creates the filter source instance related to <paramref name="member"/>.
        /// </summary>
        /// <param name="member">The member.</param>
        /// <param name="parentFilterSource">The parent filter source.</param>
        /// <returns></returns>
        protected virtual IFilterSource CreateFilterSource(IMember member, IFilterSource parentFilterSource)
        {
            IFilterMember parentFilter = (IFilterMember)parentFilterSource;
            IFilterViewModel filterViewModel;
            if (parentFilter != null)
            {
                filterViewModel = parentFilter.FilterViewModel;
            }
            else
            {
                filterViewModel = this.GetFilterViewModelFromHierarchy(member.ParentLevel.ParentHierarchy);
            }

            IFilterSource filterSource = (IFilterSource)this.CreateFilterMember(filterViewModel, parentFilter, member, null);
            return filterSource;
        }

        /// <summary>
        /// Gets the index of the measure list.
        /// </summary>
        /// <returns>Index of <see cref="MeasureListViewModel"/> in the context of its <see cref="MeasureListLocation"/>.</returns>
        protected virtual int GetMeasureListIndex()
        {
            return this.MeasureListViewModel.Index;
        }

        /// <summary>
        /// Sets the index of the measure list.
        /// </summary>
        /// <param name="index">The index.</param>
        protected virtual void SetMeasureListIndex(int index)
        {
            this.MeasureListViewModel.Index = index;
        }

        /// <summary>
        /// Pivots the array, to swap columns and rows.
        /// </summary>
        /// <param name="cells">The initial cells.</param>
        /// <returns>The result array</returns>
        protected static ICell[,] PivotArray(ICell[,] cells)
        {
            ICell[,] pivotCells = new ICell[cells.GetLength(1), cells.GetLength(0)];

            int rowCount = cells.GetLength(0);
            int columnCount = cells.GetLength(1);

            for (int i = 0; i < rowCount; i++)
            {
                for (int j = 0; j < columnCount; j++)
                {
                    pivotCells[j, i] = cells[i, j];
                }
            }

            return pivotCells;
        }

        /// <summary>
        /// Pivots the result.
        /// </summary>
        /// <param name="result">The original result.</param>
        /// <returns>The result after it is pivoted.</returns>
        protected static IResult PivotResult(IResult result)
        {
            return new Result(
                        result.ColumnAxis,
                        result.RowAxis,
                        PivotArray(result.Cells));
        }

        /// <summary>
        /// Called when loading of <see cref="ICube.Dimensions"/>, <see cref="ICube.Measures"/>, <see cref="ICube.MeasureGroups"/> and
        /// <see cref="ICube.MeasureGroupDimensions"/> of <see cref="Cube"/> is finished and <see cref="Metadata"/> hierarchy is created,
        /// just before <see cref="Initialized"/> event is fired.
        /// </summary>
        protected virtual void OnInitialized()
        {
            if (this.Initialized != null)
            {
                this.Initialized(this, EventArgs.Empty);
            }
        }

        /// <summary>
        /// Called when the intialization within XAML begins.
        /// </summary>
        protected virtual void BeginInitialization()
        {
            this.IsInitializing = true;
        }

        /// <summary>
        /// Called when the intialization within XAML ends.
        /// </summary>
        protected virtual void EndInitialization()
        {
            this.IsInitializing = false;
            this.Cube = this._initialCubeValue;
            this.MeasureGroup = this._initialMeasureGroupValue;

            if (this._loadSchemaPending)
            {
                this.LoadSchemaAsync();
            }
        }

        /// <summary>
        /// Called when <see cref="DataProvider"/> property is changing.
        /// </summary>
        protected virtual void OnDataProviderChanging()
        {
            if (this.DataProvider != null)
            {
                IChangeableDataProvider changeableDataProvider = this.DataProvider as IChangeableDataProvider;
                if (changeableDataProvider != null)
                {
                    changeableDataProvider.DataProviderSourceChanged -= this.OnChangeableDataProviderSourceChanged;
                }
            }
        }

        /// <summary>
        /// Called when <see cref="DataProvider"/> property is changed.
        /// </summary>
        protected virtual void OnDataProviderChanged()
        {
            if (this.DataProvider != null)
            {
                IChangeableDataProvider changeableDataProvider = this.DataProvider as IChangeableDataProvider;
                if (changeableDataProvider != null)
                {
                    changeableDataProvider.DataProviderSourceChanged += this.OnChangeableDataProviderSourceChanged;
                }
            }
        }

        /// <summary>
        /// Called when original data source of <see cref="DataProvider"/> changes.
        /// </summary>
        /// <param name="e">Event arguments with specific to the change information.</param>
        protected virtual void OnChangeableDataProviderSourceChanged(DataProviderSourceChangedEventArgs e)
        {
        }

        /// <summary>
        /// This method is called when members are loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnMembersLoaded(AsyncCompletedEventArgs e)
        {
            if (this.LoadMembersCompleted != null)
            {
                this.LoadMembersCompleted(this, e);
            }
        }

        /// <summary>
        /// This method is called when <see cref="Measures"/> collection changes.
        /// </summary>
        /// <param name="args">The event arguments with specific to this action information.</param>
        protected virtual void OnMeasuresChanged(NotifyCollectionChangedEventArgs args)
        {
            if (args.OldItems != null)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                this.DetachAreaItemViewModel(oldItems);
            }

            if (args.NewItems != null)
            {
                IEnumerable<IAreaItemViewModel> newItems = args.NewItems.Cast<IAreaItemViewModel>();
                this.AttachAreaItemViewModel(newItems);
            }
        }

        /// <summary>
        /// This method is called when <see cref="Columns"/> collection changes.
        /// </summary>
        /// <param name="args">The event arguments with specific to this action information.</param>
        protected virtual void OnColumnsChanged(NotifyCollectionChangedEventArgs args)
        {
            if (args.OldItems != null)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                if (!this.IsSwitchingAreaItemLocation)
                {
                    this.CheckHeaderSortingMembers(oldItems);
                }

                this.DetachAreaItemViewModel(oldItems);
            }

            if (args.NewItems != null)
            {
                IEnumerable<IAreaItemViewModel> newItems = args.NewItems.Cast<IAreaItemViewModel>();
                foreach (IAreaItemViewModel areaItemViewModel in newItems)
                {
                    IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                    if (filterViewModel == null)
                    {
                        continue;
                    }

                    if (this.RegisterFilterViewModel(filterViewModel, filterViewModel.Hierarchy))
                    {
                        //filterViewModel.LoadFilterMembersAsync();                        
                    }

                    HierarchyInfo hierarchyInfo = this._registeredHierarchies[filterViewModel.Hierarchy];
                    hierarchyInfo.FilterViewModel = filterViewModel;
                    hierarchyInfo.AreaItemsCollection = this.Columns;
                    hierarchyInfo.Location = "Columns";
                }

                this.AttachAreaItemViewModel(newItems);
            }
        }

        /// <summary>
        /// This method is called when <see cref="Rows"/> collection changes.
        /// </summary>
        /// <param name="args">The event arguments with specific to this action information.</param>
        protected virtual void OnRowsChanged(NotifyCollectionChangedEventArgs args)
        {
            if (args.OldItems != null)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                if (!this.IsSwitchingAreaItemLocation)
                {
                    this.CheckHeaderSortingMembers(oldItems);
                }

                this.DetachAreaItemViewModel(oldItems);
            }

            if (args.NewItems != null)
            {
                IEnumerable<IAreaItemViewModel> newItems = args.NewItems.Cast<IAreaItemViewModel>();
                foreach (IAreaItemViewModel areaItemViewModel in newItems)
                {
                    IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                    if (filterViewModel == null)
                    {
                        continue;
                    }

                    if (this.RegisterFilterViewModel(filterViewModel, filterViewModel.Hierarchy))
                    {
                        //filterViewModel.LoadFilterMembersAsync();
                    }

                    HierarchyInfo hierarchyInfo = this._registeredHierarchies[filterViewModel.Hierarchy];
                    hierarchyInfo.FilterViewModel = filterViewModel;
                    hierarchyInfo.AreaItemsCollection = this.Rows;
                    hierarchyInfo.Location = "Rows";
                }

                this.AttachAreaItemViewModel(newItems);
            }
        }

        /// <summary>
        /// This method is called when <see cref="Filters"/> collection changes.
        /// </summary>
        /// <param name="args">The event arguments with specific to this action information.</param>
        protected virtual void OnFiltersChanged(NotifyCollectionChangedEventArgs args)
        {
            if (args.OldItems != null)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                if (!this.IsSwitchingAreaItemLocation)
                {
                    this.CheckHeaderSortingMembers(oldItems);
                }

                this.DetachAreaItemViewModel(oldItems);
            }

            if (args.NewItems != null)
            {
                IEnumerable<IAreaItemViewModel> newItems = args.NewItems.Cast<IAreaItemViewModel>();
                foreach (IAreaItemViewModel areaItemViewModel in newItems)
                {
                    IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                    if (filterViewModel == null)
                    {
                        continue;
                    }

                    if (this.RegisterFilterViewModel(filterViewModel, filterViewModel.Hierarchy))
                    {
                        //filterViewModel.LoadFilterMembersAsync();
                    }

                    HierarchyInfo hierarchyInfo = this._registeredHierarchies[filterViewModel.Hierarchy];
                    hierarchyInfo.FilterViewModel = filterViewModel;
                    hierarchyInfo.AreaItemsCollection = this.Filters;
                    hierarchyInfo.Location = "Filters";
                }

                this.AttachAreaItemViewModel(newItems);
            }
        }

        /// <summary>
        /// Raises <see cref="PropertyChanged"/> event. 
        /// Called when one or more of the properties that exist on the element have had their effective values changed.
        /// </summary>
        /// <param name="propertyName">The name of property that have changed.</param>
        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }

        /// <summary>
        /// Called when the Result changes.
        /// </summary>
        /// <param name="args">
        /// The arguments related to the completed async operation.
        /// </param>
        protected virtual void OnResultChanged(ResultChangedEventArgs args)
        {
            if (this.ResultChanged != null)
            {
                this.ResultChanged(this, args);
            }
        }

        /// <summary>
        /// Called when the Cube property is changed.
        /// </summary>
        protected virtual void OnCubeChanged()
        {
            this._cubeChanged = true;
            if (this.Cube != null)
            {
                if (!((Cube)this.Cube).MeasuresLoaded)
                {
                    // load this cube for first time
                    this.DataProvider.LoadMeasuresCompleted -= this.DataProviderLoadMeasuresCompleted;
                    this.DataProvider.LoadMeasuresCompleted += this.DataProviderLoadMeasuresCompleted;
                    this.DataProvider.LoadMeasuresAsync(this.Cube);
                }
                else
                {
                    if (((Cube)this.Cube).MeasureGroupsLoaded)
                    {
                        this.MeasureGroups = this.Cube.MeasureGroups;
                        this.MeasureGroup = Data.Base.MeasureGroup.AllMeasureGroup;
                    }
                    else
                    {
                        this.MeasureGroup = null;
                    }

                    this.CreateMetadataTree();
                }
            }
            else
            {
                this.MeasureGroups = null;
                this.MeasureGroup = null;
                this._metadata.Clear();

                this.FullResult = Data.Base.Result.Empty;
                this.Result = Data.Base.Result.Empty;
                this.HierarchizedResult = Data.Base.Result.Empty;
                this.Result = Data.Base.Result.Empty;

                this.Processing = false;
                this.OnPropertyChanged(ResultPropertyName);
                DataSourceState dss = this.GetDataSourceState(null);
                ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, dss, null, false, this.Result);
                this.OnResultChanged(args);
            }
        }

        /// <summary>
        /// Initializes the query.
        /// </summary>
        protected virtual void InitializeQuery()
        {
        }

        /// <summary>
        /// Generates the data internally.
        /// </summary>
        /// <param name="backgroundWorker">The background worker.</param>
        /// <param name="e">The <see cref="System.ComponentModel.DoWorkEventArgs"/> instance containing the event data.</param>
        protected abstract void BuildDataInternal(BackgroundWorker backgroundWorker, DoWorkEventArgs e);

        /// <summary>
        /// Generate the data asynchronous.
        /// </summary>
        protected virtual void BuildDataAsync()
        {
            if (this._currentWorker == null)
            {
                this._currentWorker = new BackgroundWorker();
                this._currentWorker.DoWork += this.ExecuteCommandDoWork;
                this._currentWorker.RunWorkerCompleted += this.RunWorkerCompleted;
            }

            this.Processing = true;
            this._currentWork.IsStarted = true;
            this._currentWork.IsStartWaiting = false;

            Work currentWork = this.GetCurrentWork();
            DataSourceState dataSourceState = this.GetDataSourceState(currentWork);
            this._currentWorker.RunWorkerAsync(this._currentWork, dataSourceState);
        }

        /// <summary>
        /// Gets the state of the data source.
        /// </summary>
        /// <param name="work">The work this source state is related to.</param>
        /// <returns>
        /// The instance that captures the current state of data source.
        /// </returns>
        protected virtual DataSourceState GetDataSourceState(Work work)
        {
            SwitchAxisMemberResult switchAxisMemberResult = null;
            if (work != null && work.Identity == SwitchMemberWorkId)
            {
                object[] userData = (object[])work.UserData;
                switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];
            }

            DataSourceState dataSourceState =
                new DataSourceState(this.Rows, this.Columns, this.Filters, this.Measures,
                    this.MeasureListIndex, this.MeasureListLocation,
                    this.RawResult,
                    switchAxisMemberResult);

            return dataSourceState;
        }

        /// <summary>
        /// Called when new items are added to <see cref="Rows"/>, <see cref="Columns"/> or <see cref="Filters"/> collections.
        /// </summary>
        /// <param name="items">The new added items.</param>
        protected virtual void AttachAreaItemViewModel(IEnumerable<IAreaItemViewModel> items)
        {
            foreach (IAreaItemViewModel areaItemViewModel in items)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                filterViewModel.PropertyChanged += this.FilterViewModel_PropertyChanged;
                this.Processing = filterViewModel.IsLoadingMembers;
            }
        }

        /// <summary>
        /// Called when items are removed from <see cref="Rows"/>, <see cref="Columns"/> or <see cref="Filters"/> collections.
        /// </summary>
        /// <param name="items">The removed items.</param>
        protected virtual void DetachAreaItemViewModel(IEnumerable<IAreaItemViewModel> items)
        {
            foreach (IAreaItemViewModel areaItemViewModel in items)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                filterViewModel.PropertyChanged -= this.FilterViewModel_PropertyChanged;

                if (!this.IsSwitchingAreaItemLocation)
                {
                    this.UnregisterFilterSource(filterViewModel);
                }
            }
        }

        /// <summary>
        /// This method is called when measure groups are loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnMeasureGroupsLoaded(AsyncCompletedEventArgs e)
        {
            if (this.LoadMeasureGroupsCompleted != null)
            {
                this.LoadMeasureGroupsCompleted(this, e);
            }
        }

        /// <summary>
        /// This method is called when measures are loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnMeasuresLoaded(AsyncCompletedEventArgs e)
        {
            if (this.LoadMeasuresCompleted != null)
            {
                this.LoadMeasuresCompleted(this, e);
            }
        }

        /// <summary>
        /// This method is called when dimensions are loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnDimensionsLoaded(AsyncCompletedEventArgs e)
        {
            if (this.LoadDimensionsCompleted != null)
            {
                this.LoadDimensionsCompleted(this, e);
            }
        }

        /// <summary>
        /// This method is called when connection to the data source is established and the initialization information
        /// for data source is loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnSchemaLoaded(LoadSchemaCompletedEventArgs e)
        {
            if (this.LoadSchemaCompleted != null)
            {
                this.LoadSchemaCompleted(this, e);
            }
        }

        /// <summary>
        /// This method is called when cubes of given data source are loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected virtual void OnCubesLoaded(LoadCubesCompletedEventArgs e)
        {
            // listeners are responsible to check the AsyncCompletedEventArgs.Error property
            // if there are any exceptions during the call
            if (this.LoadCubesCompleted != null)
            {
                this.LoadCubesCompleted(this, e);
            }
        }

        /// <summary>
        /// Defines the way of initial loading of hierarchies and filtering of their members.
        /// </summary>
        /// <param name="hierarchiesCollection">The <see cref="AreaItemsCollection"/> where initialized hierarchies is added.
        /// That should be one of collection exposed by <see cref="Rows"/>, <see cref="Columns"/> or <see cref="Filters"/> properties.</param>
        protected virtual void UpdateHierarchiesCollection(AreaItemsCollection hierarchiesCollection)
        {
        }

        /// <summary>
        /// Raises the <see cref="MetadataTreeItemAdding"/> event.
        /// </summary>
        /// <param name="args">The <see cref="Infragistics.Olap.MetadataTreeEventArgs"/> instance containing the event data.</param>
        protected virtual void OnMetadataTreeItemAdding(MetadataTreeEventArgs args)
        {
            if (this.MetadataTreeItemAdding != null)
            {
                this.MetadataTreeItemAdding(this, args);
            }
        }

        /// <summary>
        /// Finds the <see cref="IFilterMember"/> connected with the specified <see cref="IMember"/>.
        /// </summary>
        /// <param name="queryAxis">The <see cref="IEnumerable{T}"/> of <see cref="IAreaItemViewModel"/> items where is searched the <see cref="IFilterMember"/>.</param>
        /// <param name="requestedMember">Instance of the <see cref="IMember"/> connected with the searched <see cref="IFilterMember"/>.</param>
        /// <returns>Serached <see cref="IFilterMember"/> or <c>null</c> if no such filter member is found.</returns>
        protected IFilterMember FindParentMember(IEnumerable<IAreaItemViewModel> queryAxis, IMember requestedMember)
        {
            foreach (IAreaItemViewModel set in queryAxis)
            {
                IFilterViewModel filterViewModel = set as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                IFilterMember lookupMember = filterViewModel.GetFilterMember(requestedMember);
                if (lookupMember != null)
                {
                    return lookupMember;
                }
            }

            return null;
        }

        private bool CanAddMetadataItem(HierarchicalItem item)
        {
            MetadataTreeEventArgs args = new MetadataTreeEventArgs(item);
            this.OnMetadataTreeItemAdding(args);
            return !args.Cancel;
        }

        /// <summary>
        /// Finds the <see cref="IFilterMember"/> connected with the specified <see cref="IMember"/>.
        /// </summary>
        /// <param name="executionContext">The containing context.</param>
        /// <param name="tupleMember">Instance of the <see cref="IMember"/> connected with the searched <see cref="IFilterMember"/>.</param>
        /// <returns>Serached <see cref="IFilterMember"/> or <c>null</c> if no such filter member is found.</returns>
        protected virtual IFilterMember FindFilterMember(Olap.ExecutionContext executionContext, IMember tupleMember)
        {
            IList<IAreaItemViewModel> areaItems = this.GetContextAreaItems(executionContext);
            return this.FindFilterMember(tupleMember, areaItems);
        }

        /// <summary>
        /// Finds the filter member related to <paramref name="tupleMember"/> within specified <paramref name="areaItems"/>.
        /// </summary>
        /// <param name="tupleMember">The tuple member.</param>
        /// <param name="areaItems">The area items.</param>
        /// <returns></returns>
        protected IFilterMember FindFilterMember(IMember tupleMember, IList<IAreaItemViewModel> areaItems)
        {
            int memberIndex = tupleMember.Tuple.Members.IndexOf(tupleMember);
            if (memberIndex >= areaItems.Count)
            {
                return null;
            }

            IFilterViewModel filterViewModel = areaItems[memberIndex] as IFilterViewModel;

            if (filterViewModel == null)
            {
                return null;
            }

            if (tupleMember.LevelDepth < filterViewModel.Hierarchy.Levels.Count)
            {
                IMember hierarchyMember;
                if (filterViewModel.Hierarchy.Levels[tupleMember.LevelDepth].TryGetMember(tupleMember.UniqueName, out hierarchyMember))
                {
                    IFilterMember lookupMember = filterViewModel.GetFilterMember(hierarchyMember);
                    if (lookupMember != null)
                    {
                        return lookupMember;
                    }
                }
            }

            return null;
        }

        internal virtual DataSourceSnapshot GetEmptySnapshot()
        {
            return new DataSourceSnapshot();
        }

        //  TFS203258
        internal virtual void ExpandFilterMember(IFilterMember filterMember, Func<IFilterMember, bool> shouldExpandCallback)
        {
            filterMember.IsExpanded = true;
        }

        #endregion // Protected

        #region Private

        //  TFS203258
        //private void ExpandToLevel(IEnumerable<IFilterMember> filterMembers, int levelDepth)
        private void ExpandToLevel(IEnumerable<IFilterMember> filterMembers, int levelDepth, Func<IFilterMember, bool> shouldExpandCallback = null)
        {
            foreach (IFilterMember filterMember in filterMembers)
            {
                if (filterMember.Member.LevelDepth < levelDepth)
                {
                    //  TFS203258
                    //  Changed this so the caller can conditionally "cancel" expansion
                    //  of a particular level.
                    //filterMember.IsExpanded = true;
                    this.ExpandFilterMember(filterMember, shouldExpandCallback);

                    if (filterMember.Member.LevelDepth < levelDepth - 1)
                    {
                        //  TFS203258
                        //this.ExpandToLevel(filterMember.FilterMembers, levelDepth);
                        this.ExpandToLevel(filterMember.FilterMembers, levelDepth, shouldExpandCallback);
                    }
                }
            }
        }

        private void CollapseToLevel(IEnumerable<IFilterMember> filterMembers, int levelDepth)
        {
            foreach (IFilterMember filterMember in filterMembers)
            {
                if (filterMember.IsExpanded)
                {
                    if (levelDepth > filterMember.Member.LevelDepth)
                    {
                        this.CollapseToLevel(filterMember.FilterMembers, levelDepth);
                    }
                    else if (levelDepth == filterMember.Member.LevelDepth)
                    {
                        filterMember.IsExpanded = false;
                    }
                }
            }
        }

        protected virtual LevelSortBehavior GetLevelSortBehavior(string levelUniqueName)
        {
            LevelSortDirection memberSortDirection =
                this._levelDefaultSortDirections.FirstOrDefault(msd => msd.LevelUniqueName == levelUniqueName);

            if (memberSortDirection == null)
            {
                if (this.PreserveMembersOrder)
                {
                    return LevelSortBehavior.System;
                }

                return LevelSortBehavior.Alphabetical;
            }

            return memberSortDirection.SortBehavior;
        }

        protected ListSortDirection GetLevelDefaultSortDirection(string levelUniqueName, out bool hasDefaultValue)
        {
            hasDefaultValue = false;
            LevelSortDirection memberSortDirection =
                this._levelDefaultSortDirections.FirstOrDefault(msd => msd.LevelUniqueName == levelUniqueName);

            if (memberSortDirection != null)
            {
                hasDefaultValue = true;
                return memberSortDirection.SortDirection;
            }

            return this.LevelFirstSortDirection;
        }

        /// <summary>
        /// Regenerate the <see cref="Result"/> as the new one depends on <see cref="SortDescriptors"/>.
        /// </summary>
        private void ApplySorting()
        {
            if (this.Measures.Count == 0)
            {
                this.Result = this.HierarchizedResult;
                return;
            }

            IResult result = this.SortTuples();
            this.Result = result;
            //this.Result = this.HierarchizedResult;
            //this.Result = this.SortResultTuples();
        }

        private void CheckHeaderSortingMembers(IEnumerable<IAreaItemViewModel> items)
        {
            IList<string> levels = this._membersSortDirections.Keys.ToList();
            foreach (string lookupLevel in levels)
            {
                // bool memberFound = false;
                foreach (IAreaItemViewModel areaItemViewModel in items)
                {
                    IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                    if (filterViewModel != null)
                    {
                        foreach (ILevel level in filterViewModel.Hierarchy.Levels)
                        {
                            //foreach (IMember member in level.Members)
                            //{
                            if (level.UniqueName == lookupLevel)
                            {
                                this._membersSortDirections.Remove(lookupLevel);
                            }
                            //}
                        }
                    }
                }
            }
        }

        /// <summary>
        /// Registers the filter view model for the specified hierarchy.
        /// </summary>
        /// <param name="filterViewModel">The filter view model.</param>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns></returns>
        protected bool RegisterFilterViewModel(IFilterViewModel filterViewModel, IHierarchy hierarchy)
        {
            HierarchyInfo hierarchyInfo;
            if (this._registeredHierarchies.TryGetValue(hierarchy, out hierarchyInfo))
            {
                filterViewModel = hierarchyInfo.FilterViewModel;
                return false;
            }

            hierarchyInfo = new HierarchyInfo();
            hierarchyInfo.FilterViewModel = filterViewModel;
            hierarchyInfo.Hierarchy = hierarchy;
            this._registeredHierarchies.Add(hierarchy, hierarchyInfo);
            return true;
        }

        /// <summary>
        /// Unregisters the filter view model related to the specified hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        protected void UnregisterFilterViewModel(IHierarchy hierarchy)
        {
            if (this._registeredHierarchies.ContainsKey(hierarchy))
            {
                this._registeredHierarchies.Remove(hierarchy);
            }
        }

        /// <summary>
        /// Gets the <see cref="IFilterViewModel"/> instance related to the <paramref name="hierarchy"/> if there is such <see cref="IFilterViewModel"/> registered for that hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns>The filter view model.</returns>
        /// <remarks>
        /// This method is used when the <see cref="IFilterViewModel"/> should work in conjunction with <see cref="IPivotDataSlicer"/>
        /// and <see cref="IPivotDataSlicer.TargetHierarchy"/> points to same <paramref name="hierarchy"/> instance. In this case
        /// the result is the instance of <see cref="IFilterViewModel"/> which the <see cref="IPivotDataSlicer"/> works with, so both
        /// the <see cref="IFilterViewModel"/> and the <see cref="IPivotDataSlicer"/> are working synchronized with each other.
        /// This method also can be used when is required the instance of <see cref="IFilterViewModel"/> already added
        /// </remarks>
        public IFilterViewModel GetFilterViewModelFromHierarchy(IHierarchy hierarchy)
        {
            HierarchyInfo hierarchyInfo;
            if (this._registeredHierarchies.TryGetValue(hierarchy, out hierarchyInfo))
            {
                return hierarchyInfo.FilterViewModel;
            }

            return null;
        }

        /// <summary>
        /// Gets the filter view model related to the specified hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <param name="index">The index.</param>
        /// <param name="executionContext">The execution context if the <see cref="IFilterViewModel"/> is present in <see cref="Rows"/> or <see cref="Columns"/> collection.</param>
        /// <returns>
        /// The filter view model.
        /// </returns>
        // DD - 2/13/2017 - TFS223719
        //protected IFilterViewModel GetFilterViewModelFromHierarchy(IHierarchy hierarchy, out int index, out Olap.ExecutionContext? executionContext)
        protected virtual IFilterViewModel GetFilterViewModelFromHierarchy(IHierarchy hierarchy, out int index, out Olap.ExecutionContext? executionContext)
        {
            IFilterViewModel filterViewModel = null;
            index = -1;
            executionContext = null;
            int counter = 0;

            foreach (IAreaItemViewModel areaItemViewModel in this.Columns)
            {
                filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel != null && filterViewModel.Hierarchy == hierarchy)
                {
                    executionContext = Olap.ExecutionContext.Columns;
                    index = counter;
                    return filterViewModel;
                }

                counter++;
            }

            counter = 0;
            foreach (IAreaItemViewModel areaItemViewModel in this.Rows)
            {
                filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel != null && filterViewModel.Hierarchy == hierarchy)
                {
                    executionContext = Olap.ExecutionContext.Rows;
                    index = counter;
                    return filterViewModel;
                }

                counter++;
            }

            counter = 0;
            foreach (IAreaItemViewModel areaItemViewModel in this.Filters)
            {
                filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel != null && filterViewModel.Hierarchy == hierarchy)
                {
                    index = counter;
                    return filterViewModel;
                }

                counter++;
            }

            return null;
        }

        private void CreateResultCache(IResult result)
        {
            this._columnsTuplesCache.Clear();
            this._rowsTuplesCache.Clear();

            this._visibleColumnsTuples.Clear();
            this._visibleRowsTuples.Clear();

            if (result.ColumnAxis.Tuples.Count > 0 && result.ColumnAxis.Tuples[0] != Infragistics.Olap.Data.Base.Tuple.Empty)
            {
                foreach (ITuple tuple in result.ColumnAxis.Tuples)
                {
                    this._columnsTuplesCache.Add(tuple);
                    this._visibleColumnsTuples.Add(tuple);
                }
            }

            if (result.RowAxis.Tuples.Count > 0 && result.RowAxis.Tuples[0] != Infragistics.Olap.Data.Base.Tuple.Empty)
            {
                foreach (ITuple tuple in result.RowAxis.Tuples)
                {
                    this._rowsTuplesCache.Add(tuple);
                    this._visibleRowsTuples.Add(tuple);
                }
            }
        }

        private IResult CreateFullResult(ICell[,] cells)
        {
            IList<ITuple> rowsTuples = this._rowsTuplesCache.ToList();
            IList<ITuple> columnsTuples = this._columnsTuplesCache.ToList();

            if (rowsTuples.Count == 0)
            {
                rowsTuples.Add(Infragistics.Olap.Data.Base.Tuple.Empty);
            }

            if (columnsTuples.Count == 0)
            {
                columnsTuples.Add(Infragistics.Olap.Data.Base.Tuple.Empty);
            }

            return new Result(
                new ResultAxis(rowsTuples),
                new ResultAxis(columnsTuples),
                cells);
        }

        private IResult CreateVisibleResult(IResult sourceResult)
        {
            IList<ITuple> columnsTuples = this._visibleColumnsTuples.ToList();
            IList<ITuple> rowsTuples = this._visibleRowsTuples.ToList();

            IResultAxis rowsAxis = null;
            if (rowsTuples.Count == 0)
            {
                rowsAxis = ResultAxis.Empty;
                rowsTuples.Add(Data.Base.Tuple.Empty);
            }

            IResultAxis columnsAxis = null;
            if (columnsTuples.Count == 0)
            {
                columnsAxis = ResultAxis.Empty;
                columnsTuples.Add(Data.Base.Tuple.Empty);
            }

            int rowsTuplesCount = rowsTuples.Count;
            int columnsTuplesCount = columnsTuples.Count;

            ICell[,] cells = new ICell[rowsTuplesCount, columnsTuplesCount];

            if (rowsAxis == ResultAxis.Empty && columnsAxis == ResultAxis.Empty)
            {
                if (sourceResult.Cells[0, 0] == null)
                {
                    return Data.Base.Result.Empty;
                }

                cells[0, 0] = sourceResult.Cells[0, 0];
                return new Result(ResultAxis.Empty, ResultAxis.Empty, cells);
            }

            for (int i = 0; i < rowsTuplesCount; i++)
            {
                ITuple rowTuple = rowsTuples[i];

                int rowCellsIndex = rowTuple == Infragistics.Olap.Data.Base.Tuple.Empty
                                        ? 0
                                        : sourceResult.RowAxis.GetTupleIndex(rowTuple);
                if (rowCellsIndex == -1)
                {
                    // it's possible visible tuples to contain a tuple that is not valid
                    // and is not in cached tuples collection
                    continue;
                }

                for (int j = 0; j < columnsTuplesCount; j++)
                {
                    ITuple columnTuple = columnsTuples[j];

                    int columnsCellsIndex = columnTuple == Infragistics.Olap.Data.Base.Tuple.Empty
                                                ? 0
                                                : sourceResult.ColumnAxis.GetTupleIndex(columnTuple);
                    if (columnsCellsIndex == -1)
                    {
                        // it's possible visible tuples to contain a tuple that is not valid
                        // and is not in cached tuples collection
                        continue;
                    }

                    cells[i, j] = sourceResult.Cells[rowCellsIndex, columnsCellsIndex];
                }
            }

            if (rowsAxis == null)
            {
                rowsAxis = new ResultAxis(rowsTuples);
            }

            if (columnsAxis == null)
            {
                columnsAxis = new ResultAxis(columnsTuples);
            }

            return new Result(rowsAxis, columnsAxis, cells);
        }

        private void RemoveInvalidFullResultRecords(Olap.ExecutionContext executionContext)
        {
            IList<ITuple> rowsTuples = this._rowsTuplesCache;
            IList<ITuple> columnsTuples = this._columnsTuplesCache;

            if (executionContext == Olap.ExecutionContext.Rows)
            {
                if (this._visibleColumnsTuples.Count == this._columnsTuplesCache.Count)
                {
                    return;
                }

                for (int index = this._columnsTuplesCache.Count - 1; index >= 0; index--)
                {
                    ITuple columnTuple = this._columnsTuplesCache[index];
                    if (!this._visibleColumnsTuples.Contains(columnTuple))
                    {
                        this._columnsTuplesCache.RemoveAt(index);
                    }
                }

                columnsTuples = this._visibleColumnsTuples;
            }
            else
            {
                if (this._visibleRowsTuples.Count == this._rowsTuplesCache.Count)
                {
                    return;
                }

                for (int index = this._rowsTuplesCache.Count - 1; index >= 0; index--)
                {
                    ITuple rowTuple = this._rowsTuplesCache[index];
                    if (!this._visibleRowsTuples.Contains(rowTuple))
                    {
                        this._rowsTuplesCache.RemoveAt(index);
                    }
                }

                rowsTuples = this._visibleRowsTuples;
            }

            ICell[,] cells = new ICell[rowsTuples.Count, columnsTuples.Count];

            int i = 0;
            int j = 0;
            foreach (ITuple rowTuple in rowsTuples)
            {
                //int rowIndex = this.FindIndexOfTuple(this.FullResult.RowAxis.Tuples, rowTuple.Members);
                int rowIndex = this.FullResult.RowAxis.GetTupleIndex(rowTuple);
                foreach (ITuple columnTuple in columnsTuples)
                {
                    //int columnIndex = this.FindIndexOfTuple(this.FullResult.ColumnAxis.Tuples, columnTuple.Members);
                    int columnIndex = this.FullResult.ColumnAxis.GetTupleIndex(columnTuple);

                    cells[i, j] = this.FullResult.Cells[rowIndex, columnIndex];
                    j++;
                }

                j = 0;
                i++;
            }

            this.FullResult = this.CreateFullResult(cells);
        }

        private IResult ExtendResultCache(IResult result, SwitchAxisMemberResult switchAxisMemberResult)
        {
            // removes cached tuples and cells of collapsed visual members that 
            // are located in the oposite execution context
            this.RemoveInvalidFullResultRecords(switchAxisMemberResult.ExecutionContext);

            int addedRowsTuplesCount = result.RowAxis.Tuples.Count;
            int addedColumnsTuplesCount = result.ColumnAxis.Tuples.Count;

            int uniqueAddedRowsCount = addedRowsTuplesCount;
            int uniqueAddedColumnsCount = addedColumnsTuplesCount;

            int cacheRowsCount = this.FullResult.RowAxis.Tuples.Count;
            int cacheColumnsCount = this.FullResult.ColumnAxis.Tuples.Count;

            // initialize new cache sizes with current sizes
            int newCacheRowsCount = cacheRowsCount;
            int newCacheColumnsCount = cacheColumnsCount;

            bool extendsRows = switchAxisMemberResult.ExecutionContext == Olap.ExecutionContext.Rows;
            int memberIndexInRows = -1;
            if (extendsRows)
            {
                memberIndexInRows = this.FullResult.RowAxis.GetTupleIndex(switchAxisMemberResult.TupleMember.Tuple);
            }

            bool extendsColumns = switchAxisMemberResult.ExecutionContext == Olap.ExecutionContext.Columns;
            int memberIndexInColumns = -1;
            if (extendsColumns)
            {
                memberIndexInColumns = this.FullResult.ColumnAxis.GetTupleIndex(switchAxisMemberResult.TupleMember.Tuple);
            }

            int insertColumnIndex = 0;
            int insertRowIndex = 0;
            if (switchAxisMemberResult.ExecutionContext == ExecutionContext.Columns)
            {
                if (result.ColumnAxis.Tuples.Count > 0 &&
                    result.ColumnAxis.Tuples[0] != Infragistics.Olap.Data.Base.Tuple.Empty)
                {
                    insertColumnIndex = memberIndexInColumns;
                    int visbleColumnIndex = this.RawResult.ColumnAxis.GetTupleIndex(switchAxisMemberResult.TupleMember.Tuple);
                    IList<ITuple> resultTuples = result.ColumnAxis.Tuples;
                    foreach (ITuple tuple in resultTuples)
                    {
                        insertColumnIndex++;
                        visbleColumnIndex++;
                        this._columnsTuplesCache.Insert(insertColumnIndex, tuple);
                        this._visibleColumnsTuples.Insert(visbleColumnIndex, tuple);
                    }
                }

                newCacheColumnsCount = cacheColumnsCount + uniqueAddedColumnsCount;
            }
            else
            {
                if (result.RowAxis.Tuples.Count > 0 &&
                    result.RowAxis.Tuples[0] != Infragistics.Olap.Data.Base.Tuple.Empty)
                {
                    insertRowIndex = memberIndexInRows;
                    int visbleRowIndex = this.RawResult.RowAxis.GetTupleIndex(switchAxisMemberResult.TupleMember.Tuple);

                    IList<ITuple> resultTuples = result.RowAxis.Tuples;
                    foreach (ITuple tuple in resultTuples)
                    {
                        insertRowIndex++;
                        visbleRowIndex++;
                        this._rowsTuplesCache.Insert(insertRowIndex, tuple);
                        this._visibleRowsTuples.Insert(visbleRowIndex, tuple);
                    }
                }

                newCacheRowsCount = cacheRowsCount + uniqueAddedRowsCount;
            }

            ICell[,] newCellsCache = new ICell[newCacheRowsCount, newCacheColumnsCount];

            // fill the existing data
            int extendedRowsCount = 0;
            for (int i = 0; i < newCacheRowsCount; i++)
            {
                if (extendsRows && i > memberIndexInRows && i <= insertRowIndex)
                {
                    for (int j = 0; j < newCacheColumnsCount; j++)
                    {
                        ITuple columnTuple = this.FullResult.ColumnAxis.Tuples[j];
                        int columnTupleIndex = result.ColumnAxis.GetTupleIndex(columnTuple);
                        if (columnTupleIndex == -1)
                        {
                            // extend only for those tuples which particiapte in the partial result
                            continue;
                        }

                        int index = i - memberIndexInRows - 1;
                        newCellsCache[i, j] = result.Cells[index, columnTupleIndex];
                    }

                    extendedRowsCount++;
                }
                else
                {
                    int rowIndex = i - extendedRowsCount;
                    int extendedColumnsCount = 0;
                    for (int j = 0; j < newCacheColumnsCount; j++)
                    {
                        if (extendsColumns && j > memberIndexInColumns && j <= insertColumnIndex)
                        {
                            ITuple rowTuple = this.FullResult.RowAxis.Tuples[i];
                            int rowTupleIndex = result.RowAxis.GetTupleIndex(rowTuple);
                            if (rowTupleIndex != -1)
                            {
                                // extend only for those tuples which particiapte in the partial result
                                int columnIndex = j - memberIndexInColumns - 1;
                                newCellsCache[i, j] = result.Cells[rowTupleIndex, columnIndex];
                            }

                            extendedColumnsCount++;
                        }
                        else
                        {
                            int columnIndex = j - extendedColumnsCount;
                            newCellsCache[i, j] = this.FullResult.Cells[rowIndex, columnIndex];
                        }
                    }
                }
            }

            return this.CreateFullResult(newCellsCache);
        }

        private IList<KeyValuePair<int, SortDirection>> GetTupleSortDirections()
        {
            IList<KeyValuePair<int, SortDirection>> sortedColumnsIndexes = new List<KeyValuePair<int, SortDirection>>();

            foreach (KeyValuePair<ITuple, SortDirection> sortDescriptor in this._sortDescriptors)
            {
                int tupleIndex = this.HierarchizedResult.ColumnAxis.GetTupleIndex(sortDescriptor.Key);

                if (tupleIndex < 0)
                {
                    continue;
                }

                sortedColumnsIndexes.Add(new KeyValuePair<int, SortDirection>(tupleIndex, sortDescriptor.Value));
            }

            return sortedColumnsIndexes;
        }

        private IList<KeyValuePair<int, ICell[]>> GetResultRows()
        {
            IList<KeyValuePair<int, ICell[]>> resultTupleRows = new List<KeyValuePair<int, ICell[]>>();

            IList<ICell[]> resultRows = this.HierarchizedResult.Cells.ToList();
            for (int i = 0; i < resultRows.Count; i++)
            {
                ICell[] resultRow = resultRows[i];

                resultTupleRows.Add(new KeyValuePair<int, ICell[]>(i, resultRow));
            }

            return resultTupleRows;
        }

        private IResult SortTuples()
        {
            if (this.HierarchizedResult == null ||
                this.HierarchizedResult.Cells.GetLength(0) == 1 ||
                this.SortDescriptors.Count == 0)
            {
                return this.HierarchizedResult;
            }

            IList<KeyValuePair<int, SortDirection>> sortDirections = this.GetTupleSortDirections();
            IList<KeyValuePair<int, ICell[]>> resultRows = this.GetResultRows();
            IList<KeyValuePair<int, ICell[]>> orderedResultRows = new List<KeyValuePair<int, ICell[]>>();

            // get sorted tuples list
            if (this.HierarchizedResult.RowAxis.TupleResolver.HasUnregisterdPositions)
            {
                this.HierarchizedResult.RowAxis.TupleResolver.CompleteRegisterPositions();
            }

            this.GetTuplesListSortedByValues(0, string.Empty, this.HierarchizedResult.RowAxis.TupleResolver.RootTupleIndexInfo,
                                             this.ParentInFrontForRows, orderedResultRows, resultRows, sortDirections);

            // copy the cells
            int newTupleIndex = 0;
            ICell[,] cellsCopy = (ICell[,])this.HierarchizedResult.Cells.Clone();
            IList<ITuple> orderedTuples = new List<ITuple>();
            foreach (KeyValuePair<int, ICell[]> resultRow in orderedResultRows)
            {
                orderedTuples.Add(this.HierarchizedResult.RowAxis.Tuples[resultRow.Key]);
                for (int i = 0; i < this.HierarchizedResult.ColumnAxis.Tuples.Count; i++)
                {
                    cellsCopy[newTupleIndex, i] = this.HierarchizedResult.Cells[resultRow.Key, i];
                }

                newTupleIndex++;
            }

            // set IMember.ParentSameAsPrevious and IMember.IsTotal values
            this.SetResultMembersMetaProperties(orderedTuples, this.HierarchizedResult.RowAxis.MaxDepthAxis.Length, this.ParentInFrontForRows);

            // create the sorted result
            IResultAxis rowsResultAxis = new ResultAxis(orderedTuples);
            IResult result = new Result(rowsResultAxis, this.HierarchizedResult.ColumnAxis, cellsCopy);
            return result;
        }

        private void GetTuplesListSortedByValues(int levelIndex, string parentUniqueName,
            TupleIndexInfo tupleIndexInfo, bool parentInFront, IList<KeyValuePair<int, ICell[]>> orderedResultRows,
            IList<KeyValuePair<int, ICell[]>> resultRows, IList<KeyValuePair<int, SortDirection>> sortDirections)
        {
            IEnumerable<TupleIndexInfo> levelItems =
                tupleIndexInfo.Values.Where(
                    tii => tii.PositionItemDepth == levelIndex && tii.ParentKey == parentUniqueName).OfType<TupleIndexInfo>();

            // the children of this item are most bottom items in the hierarchy
            if (tupleIndexInfo.HierarchyDepth + 1 == tupleIndexInfo.MembersCount - 1)
            {
                IList<KeyValuePair<TupleIndexInfo, ICell[]>> rowsSet = new List<KeyValuePair<TupleIndexInfo, ICell[]>>();

                // set level items order
                IList<KeyValuePair<TupleIndexInfo, ICell[]>> levelResultRows = new List<KeyValuePair<TupleIndexInfo, ICell[]>>();
                foreach (TupleIndexInfo levelItem in levelItems)
                {
                    System.Diagnostics.Debug.Assert(levelItem.Count == 0, "Sorting error: Most bottom hierarchy item has sub items added.");

                    rowsSet.Add(new KeyValuePair<TupleIndexInfo, ICell[]>(levelItem, resultRows[levelItem.PositionIndex].Value));
                }

                this.SetOrderedRows(rowsSet, sortDirections, levelResultRows);

                foreach (KeyValuePair<TupleIndexInfo, ICell[]> levelResultRow in levelResultRows)
                {
                    TupleIndexInfo levelItem = levelResultRow.Key;
                    // place the children of current item in front
                    if (!parentInFront)
                    {
                        this.GetTuplesListSortedByValues(levelIndex + 1, levelItem.Key, tupleIndexInfo,
                            this.ParentInFrontForRows, orderedResultRows, resultRows, sortDirections);
                    }

                    // add current item
                    orderedResultRows.Add(new KeyValuePair<int, ICell[]>(levelItem.PositionIndex, levelResultRow.Value));

                    // place the children of current item at end
                    if (parentInFront)
                    {
                        this.GetTuplesListSortedByValues(levelIndex + 1, levelItem.Key, tupleIndexInfo,
                            this.ParentInFrontForRows, orderedResultRows, resultRows, sortDirections);
                    }
                }
            }
            else
            {
                IDictionary<TupleIndexInfo, IList<KeyValuePair<int, ICell[]>>> levelItemsResultRows =
                    new Dictionary<TupleIndexInfo, IList<KeyValuePair<int, ICell[]>>>();
                IList<KeyValuePair<TupleIndexInfo, ICell[]>> levelResultRows = new List<KeyValuePair<TupleIndexInfo, ICell[]>>();

                foreach (TupleIndexInfo levelItem in levelItems)
                {
                    IList<KeyValuePair<int, ICell[]>> levelItemResultRows = new List<KeyValuePair<int, ICell[]>>();
                    levelItemsResultRows.Add(levelItem, levelItemResultRows);

                    this.GetTuplesListSortedByValues(0, string.Empty, levelItem, parentInFront, levelItemResultRows, resultRows, sortDirections);
                    foreach (KeyValuePair<int, ICell[]> levelItemResultRow in levelItemResultRows)
                    {
                        levelResultRows.Add(new KeyValuePair<TupleIndexInfo, ICell[]>(levelItem, levelItemResultRow.Value));
                    }
                }

                IList<KeyValuePair<TupleIndexInfo, ICell[]>> orderedLevelResultRows = new List<KeyValuePair<TupleIndexInfo, ICell[]>>();
                this.SetOrderedRows(levelResultRows, sortDirections, orderedLevelResultRows);

                IEnumerable<IGrouping<TupleIndexInfo, KeyValuePair<TupleIndexInfo, ICell[]>>> itemsGroups = orderedLevelResultRows.GroupBy(kvp => kvp.Key);
                foreach (var itemsGroup in itemsGroups)
                {
                    TupleIndexInfo levelItem = itemsGroup.Key;
                    IList<KeyValuePair<int, ICell[]>> levelItemResultRows = levelItemsResultRows[levelItem];

                    if (!parentInFront)
                    {
                        // process the member children
                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByValues(levelIndex + 1, levelItem.Key, tupleIndexInfo,
                                this.ParentInFrontForRows, orderedResultRows, resultRows, sortDirections);
                        }
                    }

                    foreach (KeyValuePair<int, ICell[]> levelItemResultRow in levelItemResultRows)
                    {
                        orderedResultRows.Add(levelItemResultRow);
                    }

                    if (parentInFront)
                    {
                        // process the member children
                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByValues(levelIndex + 1, levelItem.Key, tupleIndexInfo,
                                this.ParentInFrontForRows, orderedResultRows, resultRows, sortDirections);
                        }
                    }
                }

            }
        }

        private void SetOrderedRows(IList<KeyValuePair<TupleIndexInfo, ICell[]>> rowsSet, IList<KeyValuePair<int, SortDirection>> sortDirections, IList<KeyValuePair<TupleIndexInfo, ICell[]>> orderedResultRows)
        {
            IOrderedEnumerable<KeyValuePair<TupleIndexInfo, ICell[]>> orderedRowsQuery = null;
            foreach (KeyValuePair<int, SortDirection> kvp in sortDirections)
            {
                int index = kvp.Key;
                SortDirection direction = kvp.Value;

                if (orderedRowsQuery == null)
                {
                    if (direction == SortDirection.ASC)
                    {
                        orderedRowsQuery = rowsSet.OrderBy(row => row.Value[index] == null ? null : row.Value[index].Value);
                    }
                    else
                    {
                        orderedRowsQuery = rowsSet.OrderByDescending(row => row.Value[index] == null ? null : row.Value[index].Value);
                    }
                }
                else
                {
                    if (direction == SortDirection.ASC)
                    {
                        orderedRowsQuery = orderedRowsQuery.ThenBy(row => row.Value[index] == null ? null : row.Value[index].Value);
                    }
                    else
                    {
                        orderedRowsQuery = orderedRowsQuery.ThenByDescending(row => row.Value[index] == null ? null : row.Value[index].Value);
                    }
                }
            }

            if (orderedRowsQuery != null)
            {
                foreach (KeyValuePair<TupleIndexInfo, ICell[]> keyValuePair in orderedRowsQuery)
                {
                    orderedResultRows.Add(keyValuePair);
                }
            }
        }

        private void SetOrderByKeyOnMeasureMembers(IEnumerable<ITuple> tuples, int measureListIndex)
        {
            IDictionary<string, int> measureNamesIndexes = new Dictionary<string, int>();
            for (int i = 0; i < this.Measures.Count; i++)
            {
                IMeasureViewModel measureViewModel = (IMeasureViewModel)this.Measures[i];
                measureNamesIndexes.Add(measureViewModel.Measure.UniqueName, i);
            }

            IEnumerable<IMember> measureMembers = from tuple in tuples select tuple.Members[measureListIndex];
            foreach (IMember measureMember in measureMembers)
            {
                int index = measureNamesIndexes[measureMember.UniqueName];
                ((Member)measureMember).OrderByKey = index;
            }
        }

        private IList<ITuple> GetTuplesListSortedByKey(IResultAxis sordedAxis, IList<IAreaItemViewModel> areaItems, Olap.ExecutionContext executionContext, bool parentInFront)
        {
            TupleIndexInfo rootTupleIndexInfo = sordedAxis.TupleResolver.RootTupleIndexInfo;
            if (this.Measures.Count > 1)
            {
                if ((executionContext == ExecutionContext.Rows && this.MeasureListLocation == MeasureListLocation.Rows) ||
                    (executionContext == ExecutionContext.Columns && this.MeasureListLocation == MeasureListLocation.Columns))
                {
                    int measureListIndex = this.MeasureListIndex;
                    this.SetOrderByKeyOnMeasureMembers(sordedAxis.Tuples, measureListIndex);
                }
            }

            TupleIndexInfo tupleIndexInfo = rootTupleIndexInfo;
            IList<ITuple> orderedTuples = new List<ITuple>();

            this.GetTuplesListSortedByKey(sordedAxis, tupleIndexInfo.PositionItemDepthMin, string.Empty, areaItems, tupleIndexInfo, parentInFront, orderedTuples);
            return orderedTuples;
        }

        private void GetTuplesListSortedByKey(IResultAxis sordedAxis, int levelIndex, string parentUniqueName, IList<IAreaItemViewModel> areaItems, TupleIndexInfo tupleIndexInfo, bool parentInFront, IList<ITuple> orderedTuples)
        {
            string sortedLevelName = null;
            IFilterViewModel filterViewModel = areaItems[tupleIndexInfo.HierarchyDepth + 1] as IFilterViewModel;
            if (filterViewModel != null)
            {
                sortedLevelName = filterViewModel.Hierarchy.Levels[levelIndex].UniqueName;
            }

            Func<PositionItemInfo<string, object>, bool> filterExpression;
            if (string.IsNullOrEmpty(parentUniqueName))
            {
                filterExpression = tii => tii.PositionItemDepth == levelIndex;
            }
            else
            {
                filterExpression = tii => tii.PositionItemDepth == levelIndex && tii.ParentKey == parentUniqueName;
            }

            IEnumerable<TupleIndexInfo> membersInfo = tupleIndexInfo.Values.Where(filterExpression).OfType<TupleIndexInfo>();
            Func<TupleIndexInfo, object> expression;
            ListSortDirection sortDirection = this.SetSortKey(sortedLevelName, out expression);
            if (sortDirection == ListSortDirection.Ascending)
            {
                membersInfo = membersInfo.OrderBy(expression);
            }
            else
            {
                membersInfo = membersInfo.OrderByDescending(expression);
            }

            // operates just over specific subset of all possible members
            foreach (TupleIndexInfo childIndexInfo in membersInfo)
            {
                // add info related to this level members before go to the next level index
                //TupleIndexInfo childIndexInfo = (TupleIndexInfo)tupleIndexInfo[levelMember.UniqueName];
                if (childIndexInfo.Count == 0)
                {
                    // there is no other hierarchies down this one
                    if (parentInFront)
                    {
                        // add this index tuples (the parent) first
                        orderedTuples.Add(sordedAxis.Tuples[childIndexInfo.PositionIndex]);

                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByKey(sordedAxis, levelIndex + 1, childIndexInfo.Key, areaItems, tupleIndexInfo, true, orderedTuples);
                        }
                    }
                    else
                    {
                        // add the next level index tuples (the children) first                            
                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByKey(sordedAxis, levelIndex + 1, childIndexInfo.Key, areaItems, tupleIndexInfo, false, orderedTuples);
                        }

                        orderedTuples.Add(sordedAxis.Tuples[childIndexInfo.PositionIndex]);
                    }
                }
                else
                {
                    if (parentInFront)
                    {
                        // get the tuples from next level down
                        this.GetTuplesListSortedByKey(sordedAxis, 0, string.Empty, areaItems, childIndexInfo, true, orderedTuples);

                        // process the member children
                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByKey(sordedAxis, levelIndex + 1, childIndexInfo.Key, areaItems, tupleIndexInfo, true, orderedTuples);
                        }
                    }
                    else
                    {
                        if (levelIndex < tupleIndexInfo.PositionItemDepthMax)
                        {
                            this.GetTuplesListSortedByKey(sordedAxis, levelIndex + 1, childIndexInfo.Key, areaItems, tupleIndexInfo, false, orderedTuples);
                        }

                        this.GetTuplesListSortedByKey(sordedAxis, 0, string.Empty, areaItems, childIndexInfo, false, orderedTuples);
                    }
                }
            }
        }

        private ListSortDirection SetSortKey(string levelName, out Func<TupleIndexInfo, object> expression)
        {
            ListSortDirection sortDirection;
            if (levelName == null)
            {
                // it's about measure related tuple members
                expression = m => m.PositionItem.SortKey;
                sortDirection = this.LevelFirstSortDirection;
            }
            else
            {
                // get members order information
                bool hasSortOnThisMember = false;
                bool hasDefaultvalue = false;
                if (this._membersSortDirections.ContainsKey(levelName))
                {
                    sortDirection = this._membersSortDirections[levelName];
                    hasSortOnThisMember = true;
                }
                else
                {
                    sortDirection = this.GetLevelDefaultSortDirection(levelName, out hasDefaultvalue);
                }

                // we preserve members in order of appearence only if there is no sort applied for this member
                if (this.PreserveMembersOrder && !(hasSortOnThisMember || hasDefaultvalue))
                {
                    expression = m => m.PositionItem.Ordinal;
                }
                else
                {
                    LevelSortBehavior sortBehavior = this.GetLevelSortBehavior(levelName);
                    if (sortBehavior == LevelSortBehavior.Alphabetical)
                    {
                        expression = m => m.PositionItem.Caption;
                    }
                    else
                    {
                        // if not set returns the UniqueId (XMLA)
                        // returns either the OrderByKey or the Caption (FlatData)
                        expression = m => m.SortKey;
                    }
                }
            }

            return sortDirection;
        }

        private IResult HierarchizeResult(IResult result, DataSourceState sourceState)
        {
            // TFS 83478
            // extract the hierarchies count from the result
            // we cannot relay on this.Colums.Count ot this.Rows.Count because rows/columns might be already changed
            int resultRowsCount = result.RowAxis.Tuples[0].Members.Count;
            int resultColumnsCount = result.ColumnAxis.Tuples[0].Members.Count;

            IList<ITuple> newRowsTuples = new List<ITuple>();
            IList<ITuple> newColumnsTuples = new List<ITuple>();

            ICell[,] cells = new ICell[result.RowAxis.Tuples.Count, result.ColumnAxis.Tuples.Count];
            // tfs 186422: use jagged array instead of 2D array to save a copy of the cells so we use less memory
            Dictionary<int, ICell[]> cellsCopy = new Dictionary<int, ICell[]>(cells.GetLength(0));

            int newTupleIndex = 0;

            IResultAxis columnsResultAxis;
            if (result.ColumnAxis != ResultAxis.Empty)
            {
                if (result.ColumnAxis.TupleResolver.HasUnregisterdPositions)
                {
                    result.ColumnAxis.TupleResolver.CompleteRegisterPositions();
                }

                IList<ITuple> columnsTuples = this.GetTuplesListSortedByKey(result.ColumnAxis, sourceState.Columns, ExecutionContext.Columns, this.ParentInFrontForColumns);

                // tuples are in respect with parent in front
                foreach (ITuple tuple in columnsTuples)
                {
                    int oldTupleIndex = result.ColumnAxis.GetTupleIndex(tuple);

                    newColumnsTuples.Add(tuple);

                    for (int i = 0; i < result.RowAxis.Tuples.Count; i++)
                    {
                        cells[i, newTupleIndex] = result.Cells[i, oldTupleIndex];

                        if (newTupleIndex == 0)
                        {
                            cellsCopy[i] = new ICell[cells.GetLength(1)];
                        }

                        cellsCopy[i][newTupleIndex] = result.Cells[i, oldTupleIndex];
                    }

                    newTupleIndex++;
                }

                this.SetResultMembersMetaProperties(newColumnsTuples, resultColumnsCount, this.ParentInFrontForColumns);
                columnsResultAxis = new ResultAxis(newColumnsTuples);
            }
            else
            {
                for (int i = 0; i < result.RowAxis.Tuples.Count; i++)
                {
                    cells[i, 0] = result.Cells[i, 0];

                    cellsCopy[i] = new ICell[cells.GetLength(1)];
                    cellsCopy[i][0] = result.Cells[i, 0];
                }

                columnsResultAxis = result.ColumnAxis;
            }

            IResultAxis rowsResultAxis;
            if (result.RowAxis != ResultAxis.Empty)
            {
                newTupleIndex = 0;

                if (result.RowAxis.TupleResolver.HasUnregisterdPositions)
                {
                    result.RowAxis.TupleResolver.CompleteRegisterPositions();
                }

                IList<ITuple> rowsTuples = this.GetTuplesListSortedByKey(result.RowAxis, sourceState.Rows, ExecutionContext.Rows, this.ParentInFrontForRows);

                foreach (ITuple tuple in rowsTuples)
                {
                    int oldTupleIndex = result.RowAxis.GetTupleIndex(tuple);
                    newRowsTuples.Add(tuple);

                    for (int i = 0; i < result.ColumnAxis.Tuples.Count; i++)
                    {
                        cells[newTupleIndex, i] = cellsCopy[oldTupleIndex][i];
                    }

                    newTupleIndex++;
                }

                this.SetResultMembersMetaProperties(newRowsTuples, resultRowsCount, this.ParentInFrontForRows);
                rowsResultAxis = new ResultAxis(newRowsTuples);
            }
            else
            {
                rowsResultAxis = result.RowAxis;
            }

            if (columnsResultAxis == ResultAxis.Empty && rowsResultAxis == ResultAxis.Empty)
            {
                return result;
            }

            IResult hierarchizedResult = new Result(rowsResultAxis, columnsResultAxis, cells);
            return hierarchizedResult;
        }

        private void SetResultMembersMetaProperties(IList<ITuple> tuples, int hierarchiesCount, bool parentInFront)
        {
            if (parentInFront)
            {
                tuples = tuples.Reverse().ToList();
            }

            for (int i = 0; i < hierarchiesCount; i++)
            {
                int hierarhchyIndex = i;
                IList<IMember> members = (from tuple in tuples select tuple.Members[hierarhchyIndex]).ToList();
                IMember prevMember = null;
                for (int j = 0; j < members.Count; j++)
                {
                    IMember nextMember = null;
                    IMember currentMember = members[j];

                    if (j + 1 < members.Count)
                    {
                        nextMember = members[j + 1];
                    }

                    this.SetMemberMetaProperties(prevMember, (Member)currentMember, nextMember, parentInFront, tuples, j, i);

                    prevMember = currentMember;
                }
            }
        }

        private void SetMemberMetaProperties(IMember prevMember, Member currentMember, IMember nextMember, bool parentInFront, IList<ITuple> tuples, int currentIndex, int hierarchyIndex)
        {
            // members always come in this order that children precedes the parent
            if (parentInFront)
            {
                currentMember.ParentSameAsPrevious = nextMember != null && nextMember.ParentUniqueName == currentMember.ParentUniqueName;
            }
            else
            {
                currentMember.ParentSameAsPrevious = prevMember != null && prevMember.ParentUniqueName == currentMember.ParentUniqueName;
            }

            if (prevMember != null)
            {
                ITuple prevTuple = tuples[currentIndex - 1];
                ITuple currentTuple = tuples[currentIndex];

                bool isSameParentHierarchy = this.IsSameParentHierarchy(currentTuple, prevTuple, hierarchyIndex);

                if (prevMember.UniqueName == currentMember.UniqueName &&
                    isSameParentHierarchy)
                {
                    currentMember.IsTotal = prevMember.IsTotal;
                }
                else
                {
                    currentMember.IsTotal = prevMember.ParentUniqueName == currentMember.UniqueName &&
                                             prevMember.LevelDepth == currentMember.LevelDepth + 1;
                }
            }
            else
            {
                currentMember.IsTotal = false;
            }
        }

        private bool IsSameParentHierarchy(ITuple currentTuple, ITuple prevTuple, int hierarchyIndex)
        {
            if (hierarchyIndex > 0)
            {
                while (hierarchyIndex > 0)
                {
                    string prevTupleUpperMemberUniqueName = prevTuple.Members[hierarchyIndex - 1].UniqueName;
                    string currentTupleUpperMemberUniqueName = currentTuple.Members[hierarchyIndex - 1].UniqueName;

                    if (prevTupleUpperMemberUniqueName != currentTupleUpperMemberUniqueName)
                    {
                        return false;
                    }

                    hierarchyIndex--;
                }
            }

            return true;
        }

        private void FilterViewModel_PropertyChanged(object sender, PropertyChangedEventArgs e)
        {
            IFilterViewModel filterViewModel = (IFilterViewModel)sender;
            if (e.PropertyName == "IsLoadingMembers")
            {
                this.Processing = filterViewModel.IsLoadingMembers;
            }
        }

        private void OnChangeableDataProviderSourceChanged(object sender, DataProviderSourceChangedEventArgs e)
        {
            this.OnChangeableDataProviderSourceChanged(e);
        }

        private void ClearAreaItemsCollections()
        {
            // cancel all queued works
            this._workQueue.Clear();
            if (this.IsWorkerBusy)
            {
                this.CancelExecutionAsync();
            }

            this.SkipRefreshGrid = true;

            this.Columns.Clear();
            this.Rows.Clear();
            this.Measures.Clear();
            this.Filters.Clear();

            this.SkipRefreshGrid = false;
        }

        private void CreateMetadataTree()
        {
            if (this.Cube == null)
            {
                return;
            }

            // clear metadata
            this._metadata.Clear();

            HierarchicalItem rootItem = new HierarchicalItem
            {
                Caption = this.Cube.Caption,
                ItemType = ItemTypes.Cube,
                ExpandWhenInitialized = true
            };

            HierarchicalItem measuresRootItem = this.CreateMeasuresRootItem(rootItem);
            if (measuresRootItem != null)
            {
                this.CreateMeasuresHierarchyEx(measuresRootItem);
            }

            IList<IKpi> kpis = this.Cube.Kpis;
            if (this.MeasureGroup != null &&
                this.MeasureGroup != Data.Base.MeasureGroup.AllMeasureGroup &&
                this.MeasureGroups != null)
            {
                // get KPIs to given measure group only
                kpis = this.Cube.Kpis.Where(m => m.MeasureGroupName == this.MeasureGroup.UniqueName).ToList();
            }

            if (kpis.Count > 0)
            {
                HierarchicalItem kpisRootItem = this.CreateKpisRootItem(rootItem);
                if (kpisRootItem != null)
                {
                    this.CreateKpisHierarchy(kpisRootItem, kpis);
                }
            }

            this.CreateDimensionsHierarchy(rootItem);

            this._metadata.Add(rootItem);

            this.OnPropertyChanged("Metadata");
            this.OnInitialized();

            // Check for UI(Application.Current). Thre is no UI for ConsoleApplications/UnitTest.
            if (System.Windows.Application.Current != null)
            {
                CompositionTarget.Rendering += new EventHandler(CompositionTarget_Rendering);
            }
            else
            {
                this.LoadInitialAreaItems();
                if (this._cubeChanged)
                {
                    this._cubeChanged = false;
                    this.QueryContinueCurrentWork();
                }
            } 
        }

        private int _renderingEventCounter = 0;
        void CompositionTarget_Rendering(object sender, EventArgs e)
        {
            if (++this._renderingEventCounter == 2)
            {
                this._renderingEventCounter = 0;
                CompositionTarget.Rendering -= this.CompositionTarget_Rendering;
                this.LoadInitialAreaItems();
                if (this._cubeChanged)
                {
                    this._cubeChanged = false;
                    this.QueryContinueCurrentWork();
                }
            }
        }

        private void MapSortDescriptors()
        {
            if (this.HierarchizedResult == null)
            {
                return;
            }

            IDictionary<ITuple, SortDirection> descriptorTuples = new Dictionary<ITuple, SortDirection>();

            foreach (KeyValuePair<ITuple, SortDirection> keyValuePair in this.SortDescriptors)
            {
                int tupleIndex = this.HierarchizedResult.ColumnAxis.GetTupleIndex(keyValuePair.Key);
                if (tupleIndex > -1)
                {
                    ITuple tuple = this.HierarchizedResult.ColumnAxis.Tuples[tupleIndex];

                    //  BF 6/1/17   TFS227757
                    //
                    //  Make sure we don't already have this tuple in there.
                    //  Note that this should not affect performance noticably
                    //  because besides being a dictionary, we're working with
                    //  the sorted columns here, and I would expect there to be
                    //  at the very most say 10 of these, and usually nowhere near
                    //  that many.
                    //
                    if (descriptorTuples.ContainsKey(tuple))
                        continue;

                    descriptorTuples.Add(tuple, keyValuePair.Value);
                }
            }

            this.SortDescriptors.Clear();
            foreach (KeyValuePair<ITuple, SortDirection> tupleDescriptorPair in descriptorTuples)
            {
                this.SortDescriptors.Add(tupleDescriptorPair);
            }
        }

        private void RunWorkerCompleted(object sender, DataSourceBase.DoWorkCompletedEventArgs e)
        {
            bool canRaiseResultChanged = this.CanRaiseResultChanged();
            Work workToFinish = (Work)e.UserState;

            if (!canRaiseResultChanged)
            {
                this.Processing = false;
            }
            else
            {
                if (e.Cancelled || e.Error != null)
                {
                    this.Processing = false;
                    ResultChangedEventArgs args = new ResultChangedEventArgs(null, e.SourceState, e.Error, e.Cancelled, null);
                    this.OnResultChanged(args);
                }
                else
                {
                    IResult result = e.Result;
                    if (result == null)
                    {
                        System.Diagnostics.Debug.WriteLine("Work details: result is null.");
                        result = Data.Base.Result.Empty;
                    }

                    System.Diagnostics.Debug.WriteLine(string.Format("Work details: result is empty - {0}", result == Data.Base.Result.Empty));

                    SwitchAxisMemberResult switchAxisMemberResult = e.SourceState.SwitchAxisMemberResult;
                    if (result != Data.Base.Result.Empty)
                    {
                        if (switchAxisMemberResult != null && switchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.CacheAndExpand)
                        {
                            //var userData = (object[])workToFinish.UserData;
                            //var switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];
                            FillFilterMemberFromResult(switchAxisMemberResult, result);

                            // extends the result cache and creates a new full result
                            this.FullResult = this.ExtendResultCache(result, switchAxisMemberResult);

                            this.RawResult = this.CreateVisibleResult(this.FullResult);
                            this.HierarchizedResult = this.HierarchizeResult(this.RawResult, e.SourceState);
                        }
                        else
                        {
                            this.CreateResultCache(result);
                            this.FullResult = this.CreateVisibleResult(result);                            

                            this.RawResult = this.FullResult;                            
                            this.HierarchizedResult = this.HierarchizeResult(this.RawResult, e.SourceState);                                                            
                        }

                        this.SortResult();
                    }
                    else
                    {
                        // DD - 12/13/2016 - TFS229535
                        // Previously if we had a filters we would directly null switchAxisMemberResult before executing the MDX the query.
                        // However in TFS193480/TFS193481 we changed this and as a result we reintroduced TFS117382.
                        // In order to try to fix the three issues we will still send the query with the valid SwitchAxisMemberResult,
                        // however if we receive an empty result we will use it, if we have a filter applied.
                        //// we don't want to change the result if switch axis has returned empty result
                        //if (switchAxisMemberResult)

                        var supportsFilters = this as ISupportFilters;
                        var filters = supportsFilters != null ? supportsFilters.FilterExpressions : null;
                        var hasAdvFilterApplied = filters != null && filters.Any();
                        if (switchAxisMemberResult == null || hasAdvFilterApplied)
                        {
                            this.FullResult = result;
                            this.RawResult = result;
                            this.HierarchizedResult = result;
                            this.Result = result;
                        }
                    }

                    ((ResultAxis)this.Result.RowAxis).SetMembersTuple();
                    ((ResultAxis)this.Result.ColumnAxis).SetMembersTuple();

                    ((ResultAxis)this.RawResult.RowAxis).SetAxisAreaItems(e.SourceState.Rows);
                    ((ResultAxis)this.RawResult.ColumnAxis).SetAxisAreaItems(e.SourceState.Columns);

                    this.Processing = false;
                    this.OnPropertyChanged(ResultPropertyName);

                    //DataSourceState dss = this.GetDataSourceState(switchAxisMemberResult);
                    ResultChangedEventArgs args = new ResultChangedEventArgs(this.Result, e.SourceState, e.Error, e.Cancelled, this.Result);
                    this.OnResultChanged(args);
                }
            }

            this.FinishWork(workToFinish);

            if (this._currentWork == null)
            {
                this._currentWorker.DoWork -= this.ExecuteCommandDoWork;
                this._currentWorker.RunWorkerCompleted -= this.RunWorkerCompleted;
                this._currentWorker = null;
            }

            if (this._loadSchemaPending)
            {
                this.LoadSchemaAsync();
            }
        }

        protected virtual void FillFilterMemberFromResult(SwitchAxisMemberResult switchAxisMemberResult, IResult result)
        {
            // Because of performance optimization xmla must fill filter member here. We skip Discovery phase for filter members.
            return;
        }

        private void SortResult()
        {
            if (this.SortDescriptors.Count > 0)
            {
                this.MapSortDescriptors();
            }

            // apply sort descriptors to the hierarchized result
            this.ApplySorting();
        }

        private void DataProviderLoadMeasureGroupDimensionsCompleted(object sender, AsyncCompletedEventArgs e)
        {
            this.CreateMetadataTree();
            ////this.Dispatcher.Invoke(this.CreateMetadataTree);
        }

        private void DataProviderLoadMeasureGroupsCompleted(object sender, AsyncCompletedEventArgs e)
        {
            if (e.Error == null && !e.Cancelled)
            {
                this.MeasureGroups = this.Cube.MeasureGroups;
                if (this._initialMeasureGroupValue != null && !this._isMetadaLoaded)
                {
                    this.MeasureGroup = this.MeasureGroups[this._initialMeasureGroupValue.Name];
                }
                else
                {
                    this.MeasureGroup = Data.Base.MeasureGroup.AllMeasureGroup;
                }
            }
            else
            {
                this.MeasureGroup = null;
            }

            this.OnMeasureGroupsLoaded(e);

            this.DataProvider.LoadMeasureGroupDimensionsCompleted -= this.DataProviderLoadMeasureGroupDimensionsCompleted;
            this.DataProvider.LoadMeasureGroupDimensionsCompleted += this.DataProviderLoadMeasureGroupDimensionsCompleted;
            this.DataProvider.LoadMeasureGroupDimensionsAsync(this.Cube);
        }

        private HierarchicalItem CreateMeasuresRootItem(HierarchicalItem parentItem)
        {
#pragma warning disable 436
            HierarchicalItem measureRoot = new HierarchicalItem { Caption = SR.GetString("Measures"), ItemType = ItemTypes.Measure };
#pragma warning restore 436

            if (!this.CanAddMetadataItem(measureRoot))
            {
                return null;
            }

            parentItem.Items.Add(measureRoot);
            return measureRoot;
        }

        private HierarchicalItem CreateKpisRootItem(HierarchicalItem parentItem)
        {
#pragma warning disable 436
            HierarchicalItem kpisRoot = new HierarchicalItem { Caption = SR.GetString("Kpis"), ItemType = ItemTypes.KpiRoot };

#pragma warning restore 436

            if (!this.CanAddMetadataItem(kpisRoot))
            {
                return null;
            }

            parentItem.Items.Add(kpisRoot);
            return kpisRoot;
        }

        private void CreateMeasuresHierarchyEx(HierarchicalItem measuresRoot)
        {
            IEnumerable<IMeasure> measures = this.Cube.Measures.Where(m => !(m is Data.Base.KpiMeasure));
            bool createMeasureGroupFolders = true;
            IList<HierarchicalItem> metaItems = new List<HierarchicalItem>();
            Tuple<HierarchicalItem, IList<HierarchicalItem>> rootTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(measuresRoot, metaItems);
            IDictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>> subFolders = new Dictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>>();
            IDictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>> rootFolders = new Dictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>>();

            if (this.MeasureGroup != null &&
                this.MeasureGroup != Data.Base.MeasureGroup.AllMeasureGroup &&
                this.MeasureGroups != null)
            {
                // do not create folder for the measure group
                createMeasureGroupFolders = false;
                measures = measures.Where(m => m.GroupName == this.MeasureGroup.UniqueName);
            }
            else
            {
                foreach (IMeasureGroup measureGroup in this.Cube.MeasureGroups)
                {
                    if (measureGroup == Data.Base.MeasureGroup.AllMeasureGroup)
                    {
                        continue;
                    }

                    if (!rootFolders.ContainsKey(measureGroup.Name))
                    {
                        HierarchicalItem groupMetaItem = new HierarchicalItem
                        {
                            ItemType = ItemTypes.Group,
                            Caption = measureGroup.Caption
                        };

                        System.Tuple<HierarchicalItem, IList<HierarchicalItem>> groupTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(groupMetaItem, new List<HierarchicalItem>());
                        rootFolders.Add(measureGroup.Name, groupTuple);
                        rootTuple.Item2.Add(groupMetaItem);
                    }
                }
            }

            foreach (Measure measure in measures.OrderBy(m => m.Caption))
            {
                System.Tuple<HierarchicalItem, IList<HierarchicalItem>> groupTuple = null;
                if (createMeasureGroupFolders && !string.IsNullOrEmpty(measure.GroupName))
                {
                    if (!rootFolders.TryGetValue(measure.GroupName, out groupTuple))
                    {
                        string groupCaption = measure.GroupName;
                        IMeasureGroup measureGroup =
                            this.MeasureGroups.Where(mg => mg.Name == measure.GroupName).FirstOrDefault();

                        if (measureGroup != null)
                        {
                            groupCaption = measureGroup.Caption;
                        }

                        HierarchicalItem groupMetaItem = new HierarchicalItem
                        {
                            ItemType = ItemTypes.Group,
                            Caption = groupCaption
                        };

                        groupTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(groupMetaItem, new List<HierarchicalItem>());
                        rootFolders.Add(measure.GroupName, groupTuple);
                        rootTuple.Item2.Add(groupMetaItem);
                    }
                }
                else
                {
                    groupTuple = rootTuple;
                }

                System.Tuple<HierarchicalItem, IList<HierarchicalItem>> upperTuple = groupTuple;
                if (!string.IsNullOrEmpty(measure.MeasureDisplayFolder))
                {
                    string folderNamePart = measure.GroupName == null ? string.Empty : measure.GroupName + "\\";

                    string[] folderNames = measure.MeasureDisplayFolder.Split('\\');
                    for (int i = 0; i < folderNames.Length; i++)
                    {
                        string folderName = folderNames[i];
                        folderNamePart += folderName + "\\";
                        System.Tuple<HierarchicalItem, IList<HierarchicalItem>> folderTuple;
                        if (!subFolders.TryGetValue(folderNamePart, out folderTuple))
                        {
                            string groupCaption = folderName;
                            IMeasureGroup measureGroup =
                                this.MeasureGroups.Where(mg => mg.Name == folderName).FirstOrDefault();

                            if (measureGroup != null)
                            {
                                groupCaption = measureGroup.Caption;
                            }

                            HierarchicalItem folderMetaItem = new HierarchicalItem
                            {
                                ItemType = ItemTypes.Group,
                                Caption = groupCaption
                            };

                            folderTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(folderMetaItem, new List<HierarchicalItem>());

                            subFolders.Add(folderNamePart, folderTuple);

                            if (this.CanAddMetadataItem(folderMetaItem))
                            {
                                upperTuple.Item2.Add(folderMetaItem);
                            }
                        }

                        upperTuple = folderTuple;
                    }
                }

                HierarchicalItem measureMetaItem = new HierarchicalItem
                {
                    ItemType = ItemTypes.Measure,
                    Caption = measure.Caption,
                    DataObject = measure
                };

                if (this.CanAddMetadataItem(measureMetaItem))
                {
                    upperTuple.Item2.Add(measureMetaItem);
                }
            }

            // populate each sub folder with their sub items(folders)
            foreach (var metaItemTuple in subFolders.Values.Reverse())
            {
                HierarchicalItem metaItem = metaItemTuple.Item1;
                IEnumerable<HierarchicalItem> orderedItems = metaItemTuple.Item2.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
                    Union(metaItemTuple.Item2.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));

                foreach (HierarchicalItem hierarchicalItem in orderedItems)
                {
                    if (hierarchicalItem.ItemType == ItemTypes.Group &&
                    (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
                    {
                        // do not add an empty root folders
                        continue;
                    }

                    if (!this.CanAddMetadataItem(hierarchicalItem))
                    {
                        continue;
                    }

                    metaItem.Items.Add(hierarchicalItem);
                }
            }

            // populate the root folders with their sub items(folders)
            foreach (var metaItemTuple in rootFolders.Values)
            {
                HierarchicalItem metaItem = metaItemTuple.Item1;
                IEnumerable<HierarchicalItem> orderedItems = metaItemTuple.Item2.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
                    Union(metaItemTuple.Item2.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));

                foreach (HierarchicalItem hierarchicalItem in orderedItems)
                {
                    if (hierarchicalItem.ItemType == ItemTypes.Group &&
                    (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
                    {
                        // do not add an empty root folders
                        continue;
                    }

                    if (!this.CanAddMetadataItem(hierarchicalItem))
                    {
                        continue;
                    }

                    metaItem.Items.Add(hierarchicalItem);
                }
            }

            // attach root items(folders) to measure root item
            IEnumerable<HierarchicalItem> orderedRootItems = metaItems.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
                    Union(metaItems.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));
            foreach (HierarchicalItem hierarchicalItem in orderedRootItems)
            {
                if (hierarchicalItem.ItemType == ItemTypes.Group &&
                    (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
                {
                    // do not add an empty root folders
                    continue;
                }

                if (!this.CanAddMetadataItem(hierarchicalItem))
                {
                    continue;
                }

                measuresRoot.Items.Add(hierarchicalItem);
            }
        }

        private void CreateKpisHierarchy(HierarchicalItem measuresRoot, IList<IKpi> kpis)
        {
            IList<HierarchicalItem> metaItems = new List<HierarchicalItem>();
            Tuple<HierarchicalItem, IList<HierarchicalItem>> rootTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(measuresRoot, metaItems);
            IDictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>> subFolders = new Dictionary<string, System.Tuple<HierarchicalItem, IList<HierarchicalItem>>>();
            
            foreach (Kpi kpi in kpis.OrderBy(m => m.Caption))
            {
                System.Tuple<HierarchicalItem, IList<HierarchicalItem>> upperTuple = rootTuple;
                if (!string.IsNullOrEmpty(kpi.KpiDisplayFolder))
                {
                    string folderNamePart = string.Empty;

                    string[] folderNames = kpi.KpiDisplayFolder.Split('\\');
                    for (int i = 0; i < folderNames.Length; i++)
                    {
                        string folderName = folderNames[i];
                        folderNamePart += folderName + "\\";
                        System.Tuple<HierarchicalItem, IList<HierarchicalItem>> folderTuple;
                        if (!subFolders.TryGetValue(folderNamePart, out folderTuple))
                        {
                            string groupCaption = folderName;
                            IMeasureGroup measureGroup =
                                this.MeasureGroups.Where(mg => mg.Name == folderName).FirstOrDefault();

                            if (measureGroup != null)
                            {
                                groupCaption = measureGroup.Caption;
                            }

                            HierarchicalItem folderMetaItem = new HierarchicalItem
                            {
                                ItemType = ItemTypes.Group,
                                Caption = groupCaption
                            };

                            folderTuple = new Tuple<HierarchicalItem, IList<HierarchicalItem>>(folderMetaItem, new List<HierarchicalItem>());

                            subFolders.Add(folderNamePart, folderTuple);

                            if (this.CanAddMetadataItem(folderMetaItem))
                            {
                                upperTuple.Item2.Add(folderMetaItem);
                            }
                        }

                        upperTuple = folderTuple;
                    }
                }

                HierarchicalItem kpiMetaItem = new HierarchicalItem
                {
                    ItemType = ItemTypes.Kpi,
                    Caption = kpi.Caption,
                    DataObject = kpi
                };

                if (!string.IsNullOrEmpty(kpi.KpiValue))
                {
                    ItemTypes itemType = ItemTypes.KpiValue;
                    var measure = this.Cube.Measures[kpi.KpiValue];
                    string caption = "Value";
                    if (measure.GetType() != typeof(KpiMeasure))
                    {
                        itemType = ItemTypes.Measure;
                        caption = string.Format("Value ({0})", measure.Caption);
                    }

                    kpiMetaItem.Items.Add(new HierarchicalItem()
                    {
                        ItemType = itemType,
                        Caption = caption,
                        DataObject = measure
                    });
                }

                if (!string.IsNullOrEmpty(kpi.KpiGoal))
                {
                    ItemTypes itemType = ItemTypes.KpiGoal;
                    string caption = "Goal";
                    var measure = this.Cube.Measures[kpi.KpiGoal];
                    if (measure.GetType() != typeof(KpiMeasure))
                    {
                        itemType = ItemTypes.Measure;
                        caption = string.Format("Goal ({0})", measure.Caption);
                    }

                    kpiMetaItem.Items.Add(new HierarchicalItem()
                    {
                        ItemType = itemType,
                        Caption = caption,
                        DataObject = measure
                    });
                }

                if (!string.IsNullOrEmpty(kpi.KpiStatus))
                {
                    var measure = this.Cube.Measures[kpi.KpiStatus];
                    kpiMetaItem.Items.Add(new HierarchicalItem() { Caption = "Status", DataObject = measure, ItemType = ItemTypes.KpiStatus });
                }

                if (!string.IsNullOrEmpty(kpi.KpiTrend))
                {
                    var measure = this.Cube.Measures[kpi.KpiTrend];
                    kpiMetaItem.Items.Add(new HierarchicalItem() { Caption = "Trend", DataObject = measure, ItemType = ItemTypes.KpiTrend });
                }

                if (!string.IsNullOrEmpty(kpi.KpiWeight))
                {
                    var measure = this.Cube.Measures[kpi.KpiWeight];
                    kpiMetaItem.Items.Add(new HierarchicalItem() { Caption = "Weight", DataObject = measure, ItemType = ItemTypes.KpiWeight });
                }

                if (this.CanAddMetadataItem(kpiMetaItem))
                {
                    upperTuple.Item2.Add(kpiMetaItem);
                }
            }

            // populate each sub folder with their sub items(folders)
            foreach (var metaItemTuple in subFolders.Values.Reverse())
            {
                HierarchicalItem metaItem = metaItemTuple.Item1;
                IEnumerable<HierarchicalItem> orderedItems = metaItemTuple.Item2.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
                    Union(metaItemTuple.Item2.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));

                foreach (HierarchicalItem hierarchicalItem in orderedItems)
                {
                    if (hierarchicalItem.ItemType == ItemTypes.Group &&
                    (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
                    {
                        // do not add an empty root folders
                        continue;
                    }

                    if (!this.CanAddMetadataItem(hierarchicalItem))
                    {
                        continue;
                    }

                    metaItem.Items.Add(hierarchicalItem);
                }
            }

            // populate the root folders with their sub items(folders)
            //foreach (var metaItemTuple in rootFolders.Values)
            //{
            //    HierarchicalItem metaItem = metaItemTuple.Item1;
            //    IEnumerable<HierarchicalItem> orderedItems = metaItemTuple.Item2.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
            //        Union(metaItemTuple.Item2.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));

            //    foreach (HierarchicalItem hierarchicalItem in orderedItems)
            //    {
            //        if (hierarchicalItem.ItemType == ItemTypes.Group &&
            //        (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
            //        {
            //            // do not add an empty root folders
            //            continue;
            //        }

            //        if (!this.CanAddMetadataItem(hierarchicalItem))
            //        {
            //            continue;
            //        }

            //        metaItem.Items.Add(hierarchicalItem);
            //    }
            //}

            // attach root items(folders) to measure root item
            IEnumerable<HierarchicalItem> orderedRootItems = metaItems.Where(hi => hi.ItemType == ItemTypes.Group).OrderBy(hi => hi.Caption).
                    Union(metaItems.Where(hi => hi.ItemType != ItemTypes.Group).OrderBy(hi => hi.Caption));
            foreach (HierarchicalItem hierarchicalItem in orderedRootItems)
            {
                if (hierarchicalItem.ItemType == ItemTypes.Group &&
                    (hierarchicalItem.Items == null || hierarchicalItem.Items.Count == 0))
                {
                    // do not add an empty root folders
                    continue;
                }

                if (!this.CanAddMetadataItem(hierarchicalItem))
                {
                    continue;
                }

                measuresRoot.Items.Add(hierarchicalItem);
            }
        }
        private void DataProviderLoadMeasuresCompleted(object sender, AsyncCompletedEventArgs e)
        {
            this.OnMeasuresLoaded(e);

            if (this._cubeChanged && !((Cube)this.Cube).KpisLoaded)
            {
                this.DataProvider.LoadKpisCompleted -= this.DataProviderLoadKpisCompleted;
                this.DataProvider.LoadKpisCompleted += this.DataProviderLoadKpisCompleted;
                this.DataProvider.LoadKpisAsync(this.Cube);
            }
            else if (this._cubeChanged && !((Cube)this.Cube).DimensionsLoaded)
            {
                this.DataProvider.LoadDimensionsCompleted -= this.DataProviderLoadDimensionsCompleted;
                this.DataProvider.LoadDimensionsCompleted += this.DataProviderLoadDimensionsCompleted;
                this.DataProvider.LoadDimensionsAsync(this.Cube);
            }
        }

        private void DataProviderLoadKpisCompleted(object sender, AsyncCompletedEventArgs e)
        {
            //this.OnMeasuresLoaded(e);

            if (this._cubeChanged && !((Cube)this.Cube).DimensionsLoaded)
            {
                this.DataProvider.LoadDimensionsCompleted -= this.DataProviderLoadDimensionsCompleted;
                this.DataProvider.LoadDimensionsCompleted += this.DataProviderLoadDimensionsCompleted;
                this.DataProvider.LoadDimensionsAsync(this.Cube);
            }
        }

        private void CreateDimensionsHierarchy(HierarchicalItem parentItem)
        {
            foreach (IDimension dimension in this.Cube.Dimensions)
            {
                if (this.MeasureGroup != null && this.MeasureGroup != Data.Base.MeasureGroup.AllMeasureGroup)
                {
                    if (!this.Cube.MeasureGroupDimensions.Keys.Contains(this.MeasureGroup) ||
                        !this.Cube.MeasureGroupDimensions[this.MeasureGroup].Contains(dimension))
                    {
                        continue;
                    }
                }

                HierarchicalItem dimensionItem = new HierarchicalItem
                {
                    Caption = dimension.Caption,
                    DataObject = dimension,
                    ItemType = ItemTypes.Dimension
                };

                if (!this.CanAddMetadataItem(dimensionItem))
                {
                    continue;
                }

                parentItem.Items.Add(dimensionItem);

                IEnumerable<IGrouping<string, IHierarchy>> hierarchyGroups = dimension.Hierarchies.
                    Where(h => !string.IsNullOrEmpty(h.GroupName)).GroupBy(h => h.GroupName);
                foreach (IGrouping<string, IHierarchy> hierarchyGroup in hierarchyGroups.OrderBy(g => g.Key))
                {
                    HierarchicalItem hierarchyParentItem = new HierarchicalItem { Caption = hierarchyGroup.Key, ItemType = ItemTypes.Group };
                    if (!this.CanAddMetadataItem(hierarchyParentItem))
                    {
                        continue;
                    }

                    dimensionItem.Items.Add(hierarchyParentItem);
                    foreach (IHierarchy hierarchy in hierarchyGroup)
                    {
                        // create hierarchies in folder (group)
                        this.CreateHierarchyHierarchy(hierarchyParentItem, hierarchy);
                    }
                }

                IEnumerable<IHierarchy> noGroupHierarchies = dimension.Hierarchies.Where(h => string.IsNullOrEmpty(h.GroupName)); //.OrderBy(h => h.Caption);
                foreach (IHierarchy hierarchy in noGroupHierarchies)
                {
                    this.CreateHierarchyHierarchy(dimensionItem, hierarchy);
                }
            }
        }

        private void CreateHierarchyHierarchy(HierarchicalItem parentItem, IHierarchy hierarchy)
        {
            HierarchicalItem hierarchyItem = new HierarchicalItem
                                                 {
                                                     Caption = hierarchy.Caption,
                                                     DataObject = hierarchy
                                                 };

            switch (hierarchy.HierarchyOrigin)
            {
                case HierarchyOrigin.UserDefined:
                    hierarchyItem.ItemType = ItemTypes.UserDefinedHierarchy;
                    break;
                case HierarchyOrigin.SystemEnabled:
                    hierarchyItem.ItemType = ItemTypes.SystemEnabledHierarchy;
                    break;
                case HierarchyOrigin.UserDefined | HierarchyOrigin.SystemEnabled:
                    hierarchyItem.ItemType = ItemTypes.ParentChildHierarchy;
                    break;

                default:
                    hierarchyItem.ItemType = ItemTypes.SystemEnabledHierarchy;
                    break;
            }

            if (!this.CanAddMetadataItem(hierarchyItem))
            {
                return;
            }

            parentItem.Items.Add(hierarchyItem);

            // create the hierarchy's levels
            if (hierarchy.Levels.Where(l => l.Name != "(All)").Count() > 1)
            {
                foreach (Level level in hierarchy.Levels)
                {
                    ItemTypes itemType;
                    switch (level.Depth)
                    {
                        case 0:
                        case 1:
                            itemType = ItemTypes.Level1;
                            break;
                        case 2:
                            itemType = ItemTypes.Level2;
                            break;
                        case 3:
                            itemType = ItemTypes.Level3;
                            break;
                        case 4:
                            itemType = ItemTypes.Level4;
                            break;
                        default:
                            itemType = ItemTypes.Level5;
                            break;
                    }

                    if (level.Name != "(All)")
                    {
                        HierarchicalItem levelItem = new HierarchicalItem
                                                         {
                                                             Caption = level.Caption,
                                                             DataObject = hierarchy,
                                                             ItemType = itemType
                                                         };

                        if (this.CanAddMetadataItem(levelItem))
                        {
                            hierarchyItem.Items.Add(levelItem);
                        }
                    }
                }
            }
        }

        private void DataProviderLoadDimensionsCompleted(object sender, AsyncCompletedEventArgs e)
        {
            this.OnDimensionsLoaded(e);

            if (this._cubeChanged)
            {
                if (!((Cube)this.Cube).MeasureGroupsLoaded)
                {
                    this.DataProvider.LoadMeasureGroupsCompleted -= this.DataProviderLoadMeasureGroupsCompleted;
                    this.DataProvider.LoadMeasureGroupsCompleted += this.DataProviderLoadMeasureGroupsCompleted;
                    this.DataProvider.LoadMeasureGroupsAsync(this.Cube);
                }
            }
        }

        private void DataProviderLoadMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            this.OnMembersLoaded(e);
        }

        private void LoadInitialAreaItems()
        {
            if (this._isMetadaLoaded)
            {
                return;
            }

            // this.SkipRefreshGrid = true;

            this.UpdateHierarchiesCollection(this.Filters);
            this.UpdateHierarchiesCollection(this.Columns);
            //this.UpdateHierarchiesCollection(this.RowsGroups);
            this.UpdateHierarchiesCollection(this.Rows);
            this.UpdateMeasuresCollection(this.Measures);

            this._isMetadaLoaded = true;
            //this.SkipRefreshGrid = this.HasInitializationData;
        }

        private void UpdateMeasuresCollection(AreaItemsCollection measuresCollection)
        {
            string measuresNames = measuresCollection.InitialValue;
            if (measuresNames != null)
            {
                string[] measuresUniqueNames = measuresNames.Split(',').Select(name => name.Trim()).ToArray();

                bool skipRefreshGrid = this.SkipRefreshGrid;
                this.SkipRefreshGrid = true;                

                foreach (string measureUniqueName in measuresUniqueNames)
                {
                    string measureUniqueNameValue = measureUniqueName;
                    IMeasure measure = (from m in this.Cube.Measures
                                        where m.UniqueName == measureUniqueNameValue.Trim()
                                        select m).FirstOrDefault();
                    if (measure == null)
                    {
                        measure = (from m in this.Cube.Measures
                                   where m.Name == measureUniqueNameValue.Trim()
                                   select m).FirstOrDefault();
                    }

                    if (measure != null)
                    {
                        this.HasInitializationData = true;
                        measuresCollection.Add(this.CreateMeasureViewModel(measure));
                    }
                }

                this.SkipRefreshGrid = skipRefreshGrid;
            }
        }

        private void ExecuteCommandDoWork(object sender, DataSourceBase.DoWorkEventArgs e)
        {
            // background thread
            BackgroundWorker worker = (BackgroundWorker)sender;
            //worker.DoWork -= this.ExecuteCommandDoWork;

            this.BuildDataInternal(worker, e);
        }

        private void DataProviderLoadSchemaCompleted(object sender, LoadSchemaCompletedEventArgs e)
        {
            this._cubesLoaded = false;
            this._isMetadaLoaded = false;

            this.OnSchemaLoaded(e);
        }

        private void DataProviderLoadCubesCompleted(object sender, LoadCubesCompletedEventArgs e)
        {
            if (e.Error == null && !e.Cancelled && e.Result != null)
            {
                this.CubesList.Clear();
                foreach (ICube cube in e.Result.Cubes)
                {
                    this.CubesList.Add(cube);
                }

                this._cubesLoaded = true;
                this.Cubes = new OlapElementCollection<ICube>(this.CubesList);

                if (this._initialCubeValue != null && !this._isMetadaLoaded)
                {
                    this.Cube = this.Cubes[this._initialCubeValue.Name];
                }
                else
                {
                    this.Cube = null;
                }
            }

            this.OnCubesLoaded(e);
        }

        protected bool IsContextParentInFront(Olap.ExecutionContext? executionContext)
        {
            if (!executionContext.HasValue)
            {
                return true;
            }

            if (executionContext == Olap.ExecutionContext.Rows)
            {
                return this.ParentInFrontForRows;
            }

            return this.ParentInFrontForColumns;
        }

        /// <summary>
        /// Gets the area items for the specified <paramref name="executionContext"/>.
        /// </summary>
        /// <param name="executionContext">The execution context.</param>
        /// <returns>Collection of area items found in the area of the context.</returns>
        protected virtual IList<IAreaItemViewModel> GetContextAreaItems(Olap.ExecutionContext executionContext)
        {
            if (executionContext == Olap.ExecutionContext.Rows)
            {
                return this.Rows.ToList();
            }

            return this.Columns.ToList();
        }

        private void OnColumnsChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.OnColumnsChanged(e);
            if (!this.IsPivoting && e.Action != NotifyCollectionChangedAction.Reset)
            {
                this.UpdateMeasureListViewModel(false);

                Work measuresAxisChanged = new Work(AxisChangedWorkId);
                measuresAxisChanged.UserData = "Columns";
                this.EnqueueWork(measuresAxisChanged);
            }
        }

        private void OnRowsChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.OnRowsChanged(e);
            if (!this.IsPivoting && e.Action != NotifyCollectionChangedAction.Reset)
            {
                this.UpdateMeasureListViewModel(false);

                Work measuresAxisChanged = new Work(AxisChangedWorkId);
                measuresAxisChanged.UserData = "Rows";
                this.EnqueueWork(measuresAxisChanged);
            }
        }

        private int _notLoadedFilters;
        private void OnFiltersChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.OnFiltersChanged(e);

            switch (e.Action)
            {
                case NotifyCollectionChangedAction.Add:
                    if (e.NewItems != null)
                    {
                        IList<IAreaItemViewModel> newItems = e.NewItems.Cast<IAreaItemViewModel>().ToList();
                        System.ComponentModel.BackgroundWorker worker = new System.ComponentModel.BackgroundWorker();

                        worker.DoWork += (s, args) =>
                        {
                            IList<IAreaItemViewModel> newItemsState =
                                (IList<IAreaItemViewModel>)args.Argument;
                            IFilterViewModel filterViewModel = (IFilterViewModel)newItemsState[0];

                            if (filterViewModel.IsLoadingMembers)
                            {
                                ((FilterViewModelBase)filterViewModel).WaitToLoad();
                            }
                        };

                        worker.RunWorkerCompleted += (s, args) =>
                        {
                            this._notLoadedFilters--;
                            if (this._notLoadedFilters == 0)
                            {
                                this.QueryContinueCurrentWork();
                            }
                        };

                        this._notLoadedFilters++;
                        Work measuresAxisChanged = new Work(AxisChangedWorkId);
                        measuresAxisChanged.UserData = "Filters";
                        this.EnqueueWork(measuresAxisChanged);

                        worker.RunWorkerAsync(newItems);
                    }
                    break;

                case NotifyCollectionChangedAction.Remove:
                    if (!this.IsSwitchingAreaItemLocation)
                    {
                        this.EnqueueWork(new Work(RefreshGridWorkId));
                    }
                    break;
            }
        }

        private void OnMeasuresChanged(object sender, NotifyCollectionChangedEventArgs e)
        {
            this.OnMeasuresChanged(e);

            // update measure list view model to reflect the current measures state
            this.UpdateMeasureListViewModel();

            Work measuresAxisChanged = new Work(AxisChangedWorkId);
            measuresAxisChanged.UserData = "Measures";
            this.EnqueueWork(measuresAxisChanged);
        }

        #region UpdateMeasureListMember

        /// <summary>
        /// Updates the <see cref="MeasureListViewModel"/> to reflects the current state of the data source.
        /// </summary>
        /// <param name="measuresChanged">A value indicating whether <see cref="MeasureListViewModel"/> is updated
        /// because of change of <see cref="Measures"/> collection.</param>
        protected void UpdateMeasureListViewModel(bool measuresChanged = true)
        {
            bool originalSkipRefreshGrid = this.SkipRefreshGrid;
            this.SkipRefreshGrid = true;

            // called when rows/columns collection changes
            if (!measuresChanged)
            {
                if (this.Columns.OfType<IMeasureListViewModel>().Count() == 0 &&
                    this.Rows.OfType<IMeasureListViewModel>().Count() == 0)
                {
                    if (!this.IsSwitchingAreaItemLocation && this.Measures.Count > 1)
                    {
                        // we have removed the whole measure list
                        this.Measures.Clear();
                    }
                }
                else
                {
                    // switch measures list position between rows/columns
                    if (this.Columns.OfType<IMeasureListViewModel>().Count() > 0)
                    {
                        this.MeasureListViewModel.MeasureListLocation = MeasureListLocation.Columns;
                    }
                    else
                    {
                        this.MeasureListViewModel.MeasureListLocation = MeasureListLocation.Rows;
                    }
                }

                // update the index we change the position of the measure list
                // or switching it between rows/columns
                if (this.Measures.Count > 1)
                {
                    if (this.MeasureListViewModel.MeasureListLocation == MeasureListLocation.Columns)
                    {
                        // set the actual index of the measure list
                        int index = this.Columns.IndexOf(this.MeasureListViewModel);
                        this.SetMeasureListIndex(index);
                    }
                    else
                    {
                        // set the actual index of the measure list
                        int index = this.Rows.IndexOf(this.MeasureListViewModel);
                        this.SetMeasureListIndex(index);
                    }
                }

                this.SkipRefreshGrid = originalSkipRefreshGrid;
                return;
            }

            // show it at desired location for the first two measures
            if (this.MeasureListViewModel.Measures.Count < 3)
            {
                int index = this.MeasureListIndex;
                switch (this.MeasureListViewModel.MeasureListLocation)
                {
                    case MeasureListLocation.Rows:
                        if (this.Measures.Count > 1)
                        {
                            if (index == -1 || index > this.Rows.Count)
                            {
                                // set the actual index of the measure list
                                this.SetMeasureListIndex(this.Rows.Count);

                            }

                            if (!this._isMeasureListVisible)
                            {
                                this.Rows.Insert(this.MeasureListIndex, this.MeasureListViewModel);
                                this._isMeasureListVisible = true;
                            }
                        }
                        else
                        {
                            // do not reset the index
                            // this.MeasureListViewModel.Index = -1;
                            this.Rows.Remove(this.MeasureListViewModel);
                            this._isMeasureListVisible = false;
                        }

                        break;

                    case MeasureListLocation.Columns:
                        if (this.Measures.Count > 1)
                        {
                            if (index == -1 || index > this.Columns.Count)
                            {
                                // set the actual index of the measure list
                                this.SetMeasureListIndex(this.Columns.Count);
                            }

                            if (!this._isMeasureListVisible)
                            {
                                this.Columns.Insert(this.MeasureListIndex, this.MeasureListViewModel);
                                this._isMeasureListVisible = true;
                            }
                        }
                        else
                        {
                            // do not reset the index
                            // this.MeasureListViewModel.Index = -1;
                            this.Columns.Remove(this.MeasureListViewModel);
                            this._isMeasureListVisible = false;
                        }

                        break;
                }
            }

            this.SkipRefreshGrid = originalSkipRefreshGrid;
        }

        #endregion // UpdateMeasureListMember

        /// <summary>
        /// Unregisters the filter source related to the member specified.
        /// </summary>
        /// <param name="filterMember">The member.</param>
        /// <returns></returns>
        protected virtual bool UnregisterFilterSource(IFilterMember filterMember)
        {
            // DD - 1/26/2017 - TFS231528
            if (filterMember == null)
                return false;

            bool isFilterSourceReleased = false;
            if (!this.HasItsOwnFilterSourceListener(filterMember) &&
                    !this.HasParentFilterSourceListeners(filterMember) &&
                    !this.HasChildrenFilterSourceListeners(filterMember))
            {
                // verify that this hierarchy is not present in area item collections
                HierarchyInfo hierarchyInfo;
                bool isSafeToReleaseFilterSources = true;

                if (this._registeredHierarchies.TryGetValue(filterMember.Member.ParentLevel.ParentHierarchy, out hierarchyInfo))
                {
                    if (hierarchyInfo.AreaItemsCollection != null &&
                        hierarchyInfo.AreaItemsCollection.Contains(hierarchyInfo.FilterViewModel))
                    {
                        isSafeToReleaseFilterSources = false;
                    }
                }

                if (isSafeToReleaseFilterSources)
                {
                    isFilterSourceReleased = true;
                }
            }

            return isFilterSourceReleased;
        }

        private void UnregisterFilterSource(IFilterViewModel filterViewModel)
        {
            if (filterViewModel.FilterMembers != null && filterViewModel.FilterMembers.Count > 0)
            {
                foreach (IFilterMember member in filterViewModel.FilterMembers)
                {
                    this.ReleaseFilterSourceListeners(member);
                }

                IFilterMember filterMember = filterViewModel.FilterMembers[0];
                this.ReleaseFilterSourceItemsImpl(filterViewModel, filterMember.Member.ParentLevel);
            }
        }

        private void ReleaseFilterSourceItemsImpl(IFilterViewModel filterViewModel, ILevel level, bool refreshGrid = false)
        {
            if (level == null)
            {
                return;
            }

            bool filterSourceReleased = false;

            foreach (IMember member in level.Members)
            {
                IFilterMember filterMember = filterViewModel.GetFilterMember(member);
                bool memberSourceReleased = this.UnregisterFilterSource(filterMember);
                if (memberSourceReleased)
                {
                    filterSourceReleased = true;
                }
            }

            if (filterSourceReleased)
            {
                foreach (IFilterMember filterMember in filterViewModel.FilterMembers)
                {
                    // if we have applied filters to this filter instance we should invalidate the
                    // state cached by result axes because removing this filter could change the state of the other
                    if (filterMember.FilterSource.IsSelected != true)
                    {
                        this.UpdateVisualMembers(ExecutionContext.Rows);
                        this.UpdateVisualMembers(ExecutionContext.Columns);
                        break;
                    }
                }

                this.UnregisterFilterViewModel(level.ParentHierarchy);
            }

            if (refreshGrid &&
                filterSourceReleased &&
                !this.DeferredLayoutUpdate)
            {
                this.RefreshGrid();
            }
        }

        /// <summary>
        /// Releases the filter source items for the members at the specified level.         
        /// </summary>
        /// <param name="level">The level.</param>
        /// <param name="refreshGrid">A value indicating whether <see cref="RefreshGrid"/> is called after the filter source items are released.</param>
        /// <remarks>
        /// Basicaly if it is possible those filter source items to be released then <see cref="UnregisterFilterSource(IFilterMember)"/> method
        /// will be called for each filter member connected to each level's member.
        /// </remarks>
        protected void ReleaseFilterSourceItems(ILevel level, bool refreshGrid = false)
        {
            IFilterViewModel filterViewModel = null;
            if (level != null)
            {
                filterViewModel = this.GetFilterViewModelFromHierarchy(level.ParentHierarchy);
            }

            this.ReleaseFilterSourceItemsImpl(filterViewModel, level, refreshGrid);
        }

        private void ReleaseFilterSourceListeners(IFilterMember filterMember)
        {
            filterMember.FilterSource.RemoveFilterSourceListener(filterMember);
            if (filterMember.FilterMembers != null)
            {
                foreach (IFilterMember member in filterMember.FilterMembers)
                {
                    this.ReleaseFilterSourceListeners(member);
                }
            }
        }

        private bool HasItsOwnFilterSourceListener(IFilterMember filterMember)
        {
            // DD - 1/26/2017 - TFS231528
            if (filterMember == null)
                return false;

            if (filterMember.FilterSource.FilterSourceListeners.Count > 0)
            {
                return true;
            }

            return false;
        }

        private bool HasChildrenFilterSourceListeners(IFilterMember filterMember)
        {
            // DD - 1/26/2017 - TFS231528
            if (filterMember == null)
                return false;

            if (filterMember.FilterMembers != null &&
                filterMember.FilterMembers.Count > 0)
            {
                // it is enough to check one member
                IFilterMember childMember = filterMember.FilterMembers[0];
                IFilterSource filterSource = childMember.FilterSource;
                if (filterSource.FilterSourceListeners.Count > 0)
                {
                    return true;
                }

                return this.HasChildrenFilterSourceListeners(childMember);
            }

            return false;
        }

        private bool HasParentFilterSourceListeners(IFilterMember filterMember)
        {
            // DD - 1/26/2017 - TFS231528
            if (filterMember == null)
                return false;

            if (filterMember.ParentMember != null)
            {
                IFilterSource filterSource = filterMember.ParentMember.FilterSource;
                if (filterSource.FilterSourceListeners.Count > 0)
                {
                    return true;
                }

                return this.HasParentFilterSourceListeners(filterMember.ParentMember);
            }

            return false;
        }

        #endregion // Private

        #endregion // Methods

        #region RegisterResources

        /// <summary>
        /// Adds an additonal Resx file in which the control will pull its resources from.
        /// </summary>
        /// <param name="name">The name of the embedded resx file that contains the resources to be used.</param>
        /// <param name="assembly">The assembly in which the resx file is embedded.</param>
        /// <remarks>Don't include the extension of the file, but prefix it with the default Namespace of the assembly.</remarks>
        public static void RegisterResources(string name, System.Reflection.Assembly assembly)
        {
#pragma warning disable 436
            SR.AddResource(name, assembly);
#pragma warning restore 436
        }

        #endregion // RegisterResources

        #region UnregisterResources

        /// <summary>
        /// Removes a previously registered resx file.
        /// </summary>
        /// <param name="name">The name of the embedded resx file that was used for registration.</param>
        /// <remarks>
        /// Note: this won't have any effect on controls that are already in view and are already displaying strings.
        /// It will only affect any new controls created.
        /// </remarks>
        public static void UnregisterResources(string name)
        {
#pragma warning disable 436
            SR.RemoveResource(name);
#pragma warning restore 436
        }

        #endregion // UnregisterResources

        private IDictionary<IHierarchy, HierarchyInfo> _registeredHierarchies = new Dictionary<IHierarchy, HierarchyInfo>();
        private class HierarchyInfo
        {
            public IHierarchy Hierarchy { get; set; }
            public IFilterViewModel FilterViewModel { get; set; }
            public AreaItemsCollection AreaItemsCollection { get; set; }
            public string Location { get; set; }
        }

        /// <summary>
        /// The state of <see cref="DataSourceBase"/> instance related to execution of particular <see cref="Work"/>.
        /// </summary>
        public class DataSourceState
        {
            /// <summary>
            /// Initializes a new instance of the <see cref="DataSourceState"/> class.
            /// </summary>
            /// <param name="rows">The rows.</param>            
            /// <param name="columns">The columns.</param>
            /// <param name="filters">The filters.</param>
            /// <param name="measures">The measures.</param>
            /// <param name="measureListIndex">Index of the measure list.</param>
            /// <param name="measureListLocation">The measure list location.</param>
            /// <param name="rawResult">The raw result.</param>
            /// <param name="switchAxisMemberResult">The switch axis member result.</param>
            public DataSourceState(
                IList<IAreaItemViewModel> rows,
                IList<IAreaItemViewModel> columns,
                IList<IAreaItemViewModel> filters,
                IList<IAreaItemViewModel> measures,
                int measureListIndex,
                MeasureListLocation measureListLocation,
                IResult rawResult,
                SwitchAxisMemberResult switchAxisMemberResult)
            {
                this.Rows = rows.ToList();
                this.Columns = columns.ToList();
                this.Filters = filters.ToList();
                this.Measures = measures.ToList();

                this.MeasureListIndex = measureListIndex;
                this.MeasureListLocation = measureListLocation;

                this.RawResult = rawResult;
                this.SwitchAxisMemberResult = switchAxisMemberResult;
            }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.Rows"/> collection.
            /// </summary>
            public IList<IAreaItemViewModel> Rows
            {
                get;
                protected internal set;
            }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.Columns"/> collection.
            /// </summary>
            public IList<IAreaItemViewModel> Columns
            {
                get;
                protected internal set;
            }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.Filters"/> collection.
            /// </summary>
            public IList<IAreaItemViewModel> Filters
            {
                get;
                protected internal set;
            }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.Measures"/> collection.
            /// </summary>
            public IList<IAreaItemViewModel> Measures
            {
                get;
                protected internal set;
            }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.MeasureListIndex"/> property.
            /// </summary>
            public int MeasureListIndex { get; protected internal set; }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.MeasureListLocation"/> property.
            /// </summary>
            public MeasureListLocation MeasureListLocation { get; protected internal set; }

            /// <summary>
            /// Gets the state of <see cref="DataSourceBase.RawResult"/> property.
            /// </summary>
            public IResult RawResult { get; protected internal set; }

            /// <summary>
            /// Gets the <see cref="SwitchAxisMemberResult"/> instance related to current operation.
            /// </summary>
            public SwitchAxisMemberResult SwitchAxisMemberResult { get; protected internal set; }
        }

        #region Protected Classes

        /// <summary>
        /// Provides information about the task that <see cref="DataSourceBase"/> should complete.
        /// </summary>
        protected class Work
        {
            /// <summary>
            /// Initializes a new instance of the <see cref="Work"/> class.
            /// </summary>
            /// <param name="identity">The identifier of the work.</param>
            public Work(string identity)
            {
                this.Identity = identity;
            }

            /// <summary>
            /// Gets or sets a value indicating whether the work execution is started.
            /// </summary>
            /// <value>
            /// 	<c>true</c> if the work execution is started; otherwise, <c>false</c>.
            /// </value>
            public bool IsStarted { get; set; }

            /// <summary>
            /// Gets or sets a value indicating whether the work execution is deferred. 
            /// </summary>
            /// <value>
            /// 	<c>true</c> if the work execution is deferred; otherwise, <c>false</c>.
            /// </value>
            public bool IsDeferred { get; set; }

            /// <summary>
            /// Gets or sets a value indicating whether the work execution is waiting for completion of additional conditions.
            /// </summary>
            /// <value>
            /// 	<c>true</c> if the work execution is still waiting; otherwise, <c>false</c>.
            /// </value>
            public bool IsStartWaiting { get; set; }

            /// <summary>
            /// Gets the identifier of this work.
            /// </summary>
            public string Identity { get; private set; }

            /// <summary>
            /// Gets or sets the user supplied state object.
            /// </summary>
            public object UserData { get; set; }
        }

        /// <summary>
        /// A worker class executing a task in background thread.
        /// </summary>
        protected class BackgroundWorker
        {
            private bool _cancellationPending;
            private bool _isRunning;
            /// <summary>
            /// Initializes a new instance of the <see cref="BackgroundWorker"/> class.
            /// </summary>
            public BackgroundWorker()
            {
                this.AsyncOperation = AsyncOperationManager.CreateOperation(null);
            }

            /// <summary>
            /// Occurs when the task is started in the background thread.
            /// </summary>
            public event EventHandler<DataSourceBase.DoWorkEventArgs> DoWork;

            /// <summary>
            /// Occurs when task execution ends.
            /// </summary>
            public event EventHandler<DataSourceBase.DoWorkCompletedEventArgs> RunWorkerCompleted;

            /// <summary>
            /// Gets the instance of async operation object used to communicate to main thread.
            /// </summary>
            public AsyncOperation AsyncOperation { get; private set; }

            /// <summary>
            /// Gets a value indicating whether this instance is currently busy.
            /// </summary>
            /// <value>
            ///   <c>true</c> if this instance is busy; otherwise, <c>false</c>.
            /// </value>
            public bool IsBusy
            {
                get
                {
                    return this._isRunning;
                }
            }

            /// <summary>
            /// Gets a value indicating whether the task execution is cancelled.
            /// </summary>
            /// <value>
            ///   <c>true</c> if the task execution is cancelled; otherwise, <c>false</c>.
            /// </value>
            public bool CancellationPending
            {
                get
                {
                    return this._cancellationPending;
                }
            }

            /// <summary>
            /// Cancels the task execution.
            /// </summary>
            public void CancelAsync()
            {
                this._cancellationPending = true;
            }

            /// <summary>
            /// Runs the execution of the task in background thread.
            /// </summary>
            /// <param name="work">The work.</param>
            /// <param name="argument">The argument.</param>
            public void RunWorkerAsync(Work work, DataSourceState argument = null)
            {
                if (this._isRunning)
                {
#pragma warning disable 436
                    throw new InvalidOperationException(SR.GetString("BackgroundWorker_WorkerAlreadyRunning"));
#pragma warning restore 436
                }

                this._isRunning = true;
                this._cancellationPending = false;
                var syncContext = SynchronizationContext.Current;
                if (syncContext == null)
                {
                    syncContext = new SynchronizationContext();
                }
                object[] asyncArgument = new object[] { work, argument, syncContext };
                               
                Task.Factory.StartNew(() => 
                    this.DoWorkImpl(asyncArgument), 
                    CancellationToken.None, 
                    TaskCreationOptions.None, 
                    TaskScheduler.Default);
            }

            private DoWorkCompletedEventArgs workCompletedEventArgs;
            protected virtual void DoWorkImpl(object argument)
            {
                object[] asyncArguments = (object[])argument;
                Work work = (Work)asyncArguments[0];
                DataSourceState userArgument = (DataSourceState)asyncArguments[1];
                SynchronizationContext syncContext = (SynchronizationContext)asyncArguments[2];
                IResult result = null;

                Exception error = null;
                bool cancelled = false;
                try
                {
                    DoWorkEventArgs doWorkEventArgs = new DoWorkEventArgs(work, userArgument);
                    this.OnDoWork(doWorkEventArgs);

                    if (doWorkEventArgs.Cancel)
                    {
                        cancelled = true;
                    }
                    else
                    {
                        result = doWorkEventArgs.Result;
                    }
                }
                catch (Exception exception)
                {
                    error = exception;
                }

                DoWorkCompletedEventArgs workCompletedEventArgs = new DoWorkCompletedEventArgs(result, work, userArgument, error, cancelled);
                //this.AsyncOperation.Post(this.AsyncOperationCompleted, workCompletedEventArgs);
                //TaskFactory tf = new TaskFactory(UITaskScheduler.Instance);
                syncContext.Post(this.AsyncOperationCompleted, workCompletedEventArgs);
            }

            protected virtual void OnDoWork(DoWorkEventArgs e)
            {
                if (this.DoWork != null)
                {
                    this.DoWork(this, e);
                }
            }

            protected virtual void OnDoWorkCompleted(DoWorkCompletedEventArgs e)
            {
                if (this.RunWorkerCompleted != null)
                {
                    this.RunWorkerCompleted(this, e);
                }
            }

            private void AsyncOperationCompleted(object arg)
            {
                this._isRunning = false;
                this._cancellationPending = false;
                this.OnDoWorkCompleted((DoWorkCompletedEventArgs)arg);
            }
        }


        /// <summary>
        /// Event arguments <see cref="BackgroundWorker.DoWork"/> event.
        /// </summary>
        protected class DoWorkEventArgs : CancelEventArgs
        {
            /// <summary>
            /// Initializes a new instance of the <see cref="DoWorkEventArgs"/> class.
            /// </summary>
            /// <param name="work">The work.</param>
            /// <param name="argument">The argument.</param>
            public DoWorkEventArgs(Work work, object argument)
            {
                this.ProcessedWork = work;
                this.Argument = argument;
            }

            /// <summary>
            /// Gets the instance passed as argument to the operation executed in the backgroud.
            /// </summary>
            public object Argument
            {
                get;
                private set;
            }

            /// <summary>
            /// Gets the instance of work object related to this operation.
            /// </summary>
            public Work ProcessedWork
            {
                get;
                private set;
            }

            /// <summary>
            /// Gets or sets the result this operation ends with.
            /// </summary>
            public IResult Result
            {
                get;
                set;
            }
        }

        /// <summary>
        /// Event arguments <see cref="BackgroundWorker.RunWorkerCompleted"/> event.
        /// </summary>
        protected class DoWorkCompletedEventArgs : AsyncCompletedEventArgs
        {
            /// <summary>
            /// Initializes a new instance of the <see cref="DoWorkCompletedEventArgs"/> class.
            /// </summary>
            /// <param name="result">The result.</param>
            /// <param name="processedWork">The processed work.</param>
            /// <param name="dataSourceState">State of the data source.</param>
            /// <param name="error">Any error that occured during the asynchronous operation.</param>
            /// <param name="cancelled">A value that indicates wheter the asynchronous operation was canceled.</param>
            public DoWorkCompletedEventArgs(IResult result, Work processedWork, DataSourceState dataSourceState, Exception error, bool cancelled) :
                base(error, cancelled, processedWork)
            {
                this.Result = result;
                this.ProcessedWork = processedWork;
                this.SourceState = dataSourceState;
            }

            /// <summary>
            /// Gets the instance of work object related to this operation.
            /// </summary>
            public Work ProcessedWork
            {
                get;
                private set;
            }

            /// <summary>
            /// Gets or sets the result this operation ends with.
            /// </summary>
            public IResult Result
            {
                get;
                private set;
            }

            /// <summary>
            /// Gets the data source state object.
            /// </summary>
            public DataSourceState SourceState
            {
                get;
                private set;
            }
        }

        #endregion
    }

//    internal class UITaskScheduler
//    {
//        private static TaskScheduler _instance;

//        public static TaskScheduler Instance
//        {
//            get
//            {
//                lock (typeof(UITaskScheduler))
//                {
//                    if (_instance == null)
//                    {
//                        InitializeInstance();
//                    }
//                }

//                return _instance;
//            }
//        }
//#if WPF
//        [System.Security.SecuritySafeCritical]
//#endif
//        private static void InitializeInstance()
//        {
//            _instance = TaskScheduler.FromCurrentSynchronizationContext();
//        }
//    }
    /// <summary>
    /// Field settings applied to <see cref="IOlapViewModel.Rows"/>, <see cref="IOlapViewModel.Columns"/>, 
    /// <see cref="IOlapViewModel.Filters"/> and <see cref="IOlapViewModel.Measures"/> collections.
    /// </summary>
    public class AreaFieldSettings : INotifyPropertyChanged
    {
        private bool _allowRowsEditing;
        private bool _allowColumnsEditing;
        private bool _allowFiltersEditing;
        private bool _allowMeasuresEditing;

        /// <summary>
        /// Initializes a new instance of the <see cref="AreaFieldSettings"/> class.
        /// </summary>
        public AreaFieldSettings()
        {
            this.AllowRowsEditing = true;
            this.AllowColumnsEditing = true;
            this.AllowFiltersEditing = true;
            this.AllowMeasuresEditing = true;
        }

        /// <summary>
        /// Gets or sets a value indicating whether editing <see cref="IOlapViewModel.Rows"/> is enabled.
        /// </summary>
        /// <value>
        ///   <c>true</c> if rows editing is enabled; otherwise, <c>false</c>.
        /// </value>
        public bool AllowRowsEditing
        {
            get { return this._allowRowsEditing; }

            set
            {
                if (this._allowRowsEditing != value)
                {
                    this._allowRowsEditing = value;
                    if (this.OlapViewModel != null)
                    {
                        this.OlapViewModel.Rows.IsEditable = this._allowRowsEditing;
                    }

                    this.OnPropertyChanged("AllowRowsEditing");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether editing <see cref="IOlapViewModel.Columns"/> is enabled.
        /// </summary>
        /// <value>
        ///   <c>true</c> if columns editing is enabled; otherwise, <c>false</c>.
        /// </value>
        public bool AllowColumnsEditing
        {
            get { return this._allowColumnsEditing; }

            set
            {
                if (this._allowColumnsEditing != value)
                {
                    this._allowColumnsEditing = value;
                    if (this.OlapViewModel != null)
                    {
                        this.OlapViewModel.Columns.IsEditable = this._allowColumnsEditing;
                    }

                    this.OnPropertyChanged("AllowColumnsEditing");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether editing <see cref="IOlapViewModel.Filters"/> is enabled.
        /// </summary>
        /// <value>
        ///   <c>true</c> if filters editing is enabled; otherwise, <c>false</c>.
        /// </value>
        public bool AllowFiltersEditing
        {
            get { return this._allowFiltersEditing; }

            set
            {
                if (this._allowFiltersEditing != value)
                {
                    this._allowFiltersEditing = value;
                    if (this.OlapViewModel != null)
                    {
                        this.OlapViewModel.Filters.IsEditable = this._allowFiltersEditing;
                    }

                    this.OnPropertyChanged("AllowFiltersEditing");
                }
            }
        }

        /// <summary>
        /// Gets or sets a value indicating whether editing <see cref="IOlapViewModel.Measures"/> is enabled.
        /// </summary>
        /// <value>
        ///   <c>true</c> if measures editing is enabled; otherwise, <c>false</c>.
        /// </value>
        public bool AllowMeasuresEditing
        {
            get { return this._allowMeasuresEditing; }

            set
            {
                if (this._allowMeasuresEditing != value)
                {
                    this._allowMeasuresEditing = value;
                    if (this.OlapViewModel != null)
                    {
                        this.OlapViewModel.Measures.IsEditable = this._allowMeasuresEditing;
                    }

                    this.OnPropertyChanged("AllowMeasuresEditing");
                }
            }
        }

        private IOlapViewModel _olapViewModel;
        protected internal IOlapViewModel OlapViewModel
        {
            get { return this._olapViewModel; }

            set
            {
                if (this._olapViewModel != value)
                {
                    this._olapViewModel = value;
                    if (this._olapViewModel != null)
                    {
                        this.OlapViewModel.Rows.IsEditable = this.AllowRowsEditing;
                        this.OlapViewModel.Columns.IsEditable = this.AllowColumnsEditing;
                        this.OlapViewModel.Filters.IsEditable = this.AllowFiltersEditing;
                        this.OlapViewModel.Measures.IsEditable = this.AllowMeasuresEditing;
                    }
                }
            }
        }

        public event PropertyChangedEventHandler PropertyChanged;

        protected virtual void OnPropertyChanged(string propertyName)
        {
            if (this.PropertyChanged != null)
            {
                this.PropertyChanged(this, new PropertyChangedEventArgs(propertyName));
            }
        }
    }
}
