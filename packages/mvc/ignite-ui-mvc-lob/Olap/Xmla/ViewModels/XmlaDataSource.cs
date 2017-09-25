using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Text.RegularExpressions;
using System.Threading;
using System.Threading.Tasks;
using System.Xml.Linq;
using Infragistics.Olap.Core;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;
using Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008;
using Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008;
using Cell = Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008.Cell;
using Hierarchy = Infragistics.Olap.Data.Base.Hierarchy;
using Level = Infragistics.Olap.Data.Base.Level;
using OlapSchema = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.OlapSchema;
using ResultAxis = Infragistics.Olap.Data.Base.ResultAxis;
using Tuple = Infragistics.Olap.Data.Base.Tuple;
using Infragistics.Olap.Data.Xmla;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Represents a controller that contains the data provided from Xmla model provider.
    /// </summary>
    public class XmlaDataSource : DataSourceBase, IPivotDataSlicerProvider, ISupportFilters
    {
        #region Constants

        private const string PreFilteredMemberGroupsPattern = @"(\{.+?\})?";
        private const string PreFilteredMemberGroupPattern = @"(\{.+?\})";
        private const string PreLoadedMembersPattern = @"(\[.+?\][\.]?)+";

        #endregion // Constants

        #region Members

        private IDictionary<IFilterMember, object[]> _waitFilterLoadings = new Dictionary<IFilterMember, object[]>();
        private IDictionary<IFilterViewModel, PrefilterInfo> _filterViewModelPrefilters = new Dictionary<IFilterViewModel, PrefilterInfo>();

        private bool _buildDataWorking;
        private DoWorkEventArgs _buildDataEventArgs;
        private Exception _buildDataException;

        private IDatabase _database;
        private OlapElementCollection<IDatabase> _databases;
        private IDatabase _initialDatabaseValue;
        private bool _databasesLoaded;
        private XmlaNetworkCredential _credentials;

        private IMdxAxis _columnsMdxAxis;
        private IMdxAxis _rowsMdxAxis;
        private MdxSettings _mdxSettings;

        #endregion // Members

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaDataSource"/> class.
        /// </summary>
        public XmlaDataSource()
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaDataSource"/> class.
        /// </summary>
        /// <param name="provider">The data provider.</param>
        public XmlaDataSource(IDataProvider provider)
            : base(provider)
        {
        }

        #endregion

        #region Events

        /// <summary>
        /// Ocurrs when either Discover or Execute xmla method is starting its initialization routine.
        /// </summary>
        public event EventHandler<InitXmlaMethodEventArgs> InitXmlaMethod;

        #endregion // Events

        #region Properties

        #region Public Properties

        #region UseNativeNonNumericValues
        /// <summary>
        /// Gets or sets a value indicating whether when the cell value cannot be parsed as numeric value, it is displayed as it is delivered by the provider.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if non-numeric values should be displayed as they are delivered; otherwise, null <c>false</c>.
        /// </value>
        public bool UseNativeNonNumericValues
        {
            get;
            set;
        }

        #endregion // UseNativeNonNumericValues

        #region XmlaNetworkCredential

        /// <summary>
        /// Gets or sets the credentials.
        /// </summary>
        /// <value>The credentials.</value>
        public XmlaNetworkCredential Credentials
        {
            get
            {
                if (this.XmlaConnectionSettings != null)
                {
                    return this.XmlaConnectionSettings.Credentials;
                }

                return this._credentials;
            }

            set
            {
                this._credentials = value;
                this.SetProviderConnectionCredentials();
            }
        }

        #endregion // XmlaNetworkCredential

        #region ServerUri

        /// <summary>
        /// Gets or sets the server URL. 
        /// </summary>
        /// <example>Microsoft SQL Analysis Server: http://[domain:port]/olap/msmdpump.dll</example>
        /// <value>The server URL.</value>
        [TypeConverter(typeof(UriTypeConverter))]
        public Uri ServerUri
        {
            get
            {
                XmlaConnectionSettings connectionSettings = this.ConnectionSettings as XmlaConnectionSettings;
                return connectionSettings != null ? connectionSettings.ServerUri : null;
            }

            set
            {
                this.ConnectionSettings =
                    new XmlaConnectionSettings
                    {
                        ServerUri = value
                    };
            }
        }

        #endregion // ServerUri

        #region Databases

        /// <summary>
        /// Gets collection of available <see cref="IDatabase"/> items.
        /// </summary>
        public OlapElementCollection<IDatabase> Databases
        {
            get
            {
                return this._databases;
            }

            private set
            {
                if (this._databases != value)
                {
                    this._databases = value;

                    this.OnPropertyChanged("Databases");
                }
            }
        }

        #endregion // Databases

        #region Database
        /// <summary>
        /// Gets or sets the database.
        /// </summary>
        /// <value>The database.</value>
        [TypeConverter(typeof(StringToDatabaseConverter))]
        public IDatabase Database
        {
            get
            {
                return this._database;
            }

            set
            {
                if (this.IsInitializing)
                {
                    this._initialDatabaseValue = value;
                    return;
                }

                if (value is StringDatabase)
                {
                    this._initialDatabaseValue = value;
                    if (this._databasesLoaded)
                    {
                        this.Database = this.Databases[this._initialDatabaseValue.Name];
                    }

                    return;
                }

                if (this._database != value && this._databasesLoaded)
                {
                    this._database = value;
                    this.OnPropertyChanged("Database");

                    if (this._database != null)
                    {
                        this.LoadCubesAsync(this._database.Name);
                    }
                }
            }
        }

        #endregion // Database

        #endregion // Public Properties

        #region Protected Properties

        #region CurrentQuery
        /// <summary>
        /// Gets the current query.
        /// </summary>
        /// <value>The current query.</value>
        protected IMdxQuery CurrentQuery { get; private set; }

        #endregion // CurrentQuery

        /// <summary>
        /// Gets the <see cref="XmlaConnectionSettings"/> instance used by this <see cref="XmlaDataSource"/>.
        /// </summary>
        protected XmlaConnectionSettings XmlaConnectionSettings
        {
            get
            {
                return this.ConnectionSettings as XmlaConnectionSettings;
            }
        }

        #endregion // Protected Properties

        #endregion // Properties

        #region Methods

        #region Public Methods

        #region GenerateInitialDatabase
        /// <summary>
        /// Generates <see cref="IDatabase"/> that can be passed to <see cref="Database"/> property
        /// in order this database to be loaded as default database.
        /// </summary>
        /// <param name="databaseName">The name of the database on server.</param>
        /// <returns><see cref="IDatabase"/> that is used for initial database loading from server.</returns>
        public static IDatabase GenerateInitialDatabase(string databaseName)
        {
            StringToDatabaseConverter converter = new StringToDatabaseConverter();
            if (converter.CanConvertFrom(null, typeof(string)))
            {
                return (IDatabase)converter.ConvertFrom(null, CultureInfo.CurrentCulture, databaseName);
            }

            return null;
        }

        #endregion // GenerateInitialDatabase

        #region CreateFilterViewModel

        /// <summary>
        /// Creates view model for the specified hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns>
        /// Instance of <see cref="IFilterViewModel"/> which wraps the hierarchy.
        /// </returns>
        public override IFilterViewModel CreateFilterViewModel(IHierarchy hierarchy)
        {
            if (hierarchy == null ||
                this.Cube == null ||
                hierarchy.ParentDimension == null ||
                this.Cube.Dimensions[hierarchy.ParentDimension.UniqueName] == null)
            {
                return null; // TODO : Consider throw exception here
            }

            IFilterViewModel filterViewModel = OlapContainer<IFilterViewModel>.Instance.Resolve(
                    this.DataProvider.ConnectionSettings,
                    this,
                    ((XmlaDataProvider)this.DataProvider).Connection,
                    this.Cube,
                    hierarchy);

            filterViewModel.LoadFilterMembersAsync();
            return filterViewModel;
        }

        #endregion // CreateFilterViewModel

        protected override void SwitchMemberWorkFinishAction(DataSourceBase.Work work)
        {
            object[] userData = (object[])work.UserData;
            SwitchAxisMemberResult switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];
            IFilterMember filterMember = switchAxisMemberResult.SwitchAxisFilterMember;

            if (!filterMember.IsLoaded)
            {
                Data.Base.Member member = (Data.Base.Member)filterMember.Member;

                if (!member.IsLoaded)
                {
                    if (this._waitFilterLoadings.ContainsKey(filterMember))
                    {
                        filterMember.FilterViewModel.LoadFilterMembersCompleted -=
                            this.SwitchAxisMemberLoadFilterMembersCompleted;
                        this._waitFilterLoadings.Remove(filterMember);

                        this.Processing = false;
                        filterMember.IsExpanded = false;
                    }
                }
            }

            base.SwitchMemberWorkFinishAction(work);
        }

        protected override bool CanAddWorkToQueue(DataSourceBase.Work work)
        {
            bool canAddWork = base.CanAddWorkToQueue(work);
            if (work.Identity == SwitchMemberWorkId)
            {
                object[] userData = (object[])work.UserData;
                SwitchAxisMemberResult switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];
                IMember member = switchAxisMemberResult.TupleMember;

                IEnumerable<Work> switchMemberWorks = this.GetWorksQueue().Where(w => w.Identity == SwitchMemberWorkId);
                foreach (Work switchMemberWork in switchMemberWorks.ToList())
                {
                    object[] userData1 = (object[])switchMemberWork.UserData;
                    SwitchAxisMemberResult switchAxisMemberResult1 = (SwitchAxisMemberResult)userData1[1];
                    IMember member1 = switchAxisMemberResult1.TupleMember;

                    if (member == member1)
                    {
                        // if the previous switch member operation was 'expand' then this one is 'collapse' (and vice versa),
                        // therefore there they cancel each other out and there is no need to perform either of them
                        this.RemoveWork(switchMemberWork);
                        canAddWork = false;
                    }
                }

                Work currentWork = this.GetCurrentWork();
                if (currentWork != null && currentWork.Identity == SwitchMemberWorkId)
                {
                    object[] userData1 = (object[])currentWork.UserData;
                    SwitchAxisMemberResult switchAxisMemberResult1 = (SwitchAxisMemberResult)userData1[1];
                    IMember member1 = switchAxisMemberResult1.TupleMember;

                    if (member == member1)
                    {
                        this.FinishWork(currentWork);
                        canAddWork = false;
                    }
                }
            }

            return canAddWork;
        }

        protected override bool SwitchMemberWorkStartAction(DataSourceBase.Work work)
        {
            bool hasAdvFilterApplied = ((ISupportFilters)this).FilterExpressions != null &&
                                       ((ISupportFilters)this).FilterExpressions.Count() > 0;

            bool isWorkStarted = false;
            if (!hasAdvFilterApplied)
            {
                isWorkStarted = base.SwitchMemberWorkStartAction(work);
            }
            else
            {
                work.IsStartWaiting = true;
            }

            if (isWorkStarted)
            {
                return true;
            }

            if (work.IsStartWaiting)
            {
                object[] userData = (object[])work.UserData;
                IMember axisMember = (IMember)userData[0];
                SwitchAxisMemberResult switchAxisMemberResult = (SwitchAxisMemberResult)userData[1];
                IFilterMember filterMember = switchAxisMemberResult.SwitchAxisFilterMember;

                if (!filterMember.IsLoaded)
                {
                    Data.Base.Member member = (Data.Base.Member)filterMember.Member;

                    if (!member.IsLoaded)
                    {
                        filterMember.FilterViewModel.LoadFilterMembersCompleted +=
                            this.SwitchAxisMemberLoadFilterMembersCompleted;

                        this._waitFilterLoadings.Add(filterMember, new object[] { switchAxisMemberResult.ExecutionContext, axisMember });

                        // member is not loaded which means it's currently in collapsed state 
                        // switching its state will produce the load operation;
                        this.Processing = true;
                        filterMember.DelayLoading = true;
                        filterMember.IsExpanded = true;
                        filterMember.DelayLoading = false;

                        return false;
                    }
                }

                bool isExpanded = false;
                if (switchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.CacheAndExpand ||
                    switchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.Expand)
                {
                    isExpanded = true;
                }

                filterMember.IsExpanded = isExpanded;
                this.OnRefreshGrid();
                return true;
            }

            return false;
        }

        #region PivotGrid

        /// <summary>
        /// Pivots the data in Result.
        /// </summary>
        public override void PivotGrid()
        {
            base.PivotGrid();

            if (this.CurrentQuery != null)
            {
                IMdxAxis axis = this._columnsMdxAxis;
                this._columnsMdxAxis = this._rowsMdxAxis;
                this._rowsMdxAxis = axis;

                if (this._columnsMdxAxis != null)
                {
                    this._columnsMdxAxis.AxisIndex = 0;
                }

                if (this._rowsMdxAxis != null)
                {
                    this._rowsMdxAxis.AxisIndex = 1;
                }

                this.CurrentQuery = new Query(
                    this.CurrentQuery.ColumnAxis,
                    this.CurrentQuery.RowAxis,
                    this.CurrentQuery.SlicerAxis,
                    this.CurrentQuery.MdxSettings,
                    this.CurrentQuery.CalculatedMembersCache,
                    this.Cube);
            }
        }

        #endregion // PivotGrid

        #region LoadSchemaAsync

        /// <summary>
        /// Loads the schema asynchronous.
        /// </summary>
        public override void LoadSchemaAsync()
        {
            if (this.IsSchemaDirty)
            {
                // clean flag only when it's necessary
                this._databasesLoaded = false;
                base.LoadSchemaAsync();
            }
        }

        #endregion // LoadSchemaAsync

        #endregion // Public Methods

        #region Protected Methods

        protected override void OnRowsChanged(System.Collections.Specialized.NotifyCollectionChangedEventArgs args)
        {
            base.OnRowsChanged(args);
            if (args.OldItems != null && !this.IsSwitchingAreaItemLocation)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                this.UpdateAdvancedFilters(oldItems);
            }
        }

        protected override void OnColumnsChanged(System.Collections.Specialized.NotifyCollectionChangedEventArgs args)
        {
            base.OnColumnsChanged(args);
            if (args.OldItems != null && !this.IsSwitchingAreaItemLocation)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                this.UpdateAdvancedFilters(oldItems);
            }
        }

        protected override void OnFiltersChanged(System.Collections.Specialized.NotifyCollectionChangedEventArgs args)
        {
            base.OnFiltersChanged(args);
            if (args.NewItems != null && this.IsSwitchingAreaItemLocation)
            {
                IEnumerable<IAreaItemViewModel> newItems = args.NewItems.Cast<IAreaItemViewModel>();
                this.UpdateAdvancedFilters(newItems);
            }
        }

        protected override void OnMeasuresChanged(System.Collections.Specialized.NotifyCollectionChangedEventArgs args)
        {
            base.OnMeasuresChanged(args);
            if (args.OldItems != null)
            {
                IEnumerable<IAreaItemViewModel> oldItems = args.OldItems.Cast<IAreaItemViewModel>();
                this.UpdateAdvancedFilters(oldItems);
            }
        }

        private void UpdateAdvancedFilters(IEnumerable<IAreaItemViewModel> removedAreaItems)
        {
            ISupportFilters supportFilters = this;
            if (supportFilters.FilterExpressions != null && supportFilters.FilterExpressions.Count() > 0)
            {
                IEnumerable<ValueConditionExpressionBase> valueExpressions =
                    supportFilters.FilterExpressions.OfType<ValueConditionExpressionBase>();
                IEnumerable<LabelConditionExpression> labelExpressions =
                    supportFilters.FilterExpressions.OfType<LabelConditionExpression>();
                IList<IFilterExpression> expressionsToRemove = new List<IFilterExpression>();

                foreach (IAreaItemViewModel item in removedAreaItems)
                {
                    IMeasureViewModel measureViewModel = item as IMeasureViewModel;
                    if (measureViewModel != null)
                    {
                        IEnumerable<ValueConditionExpressionBase> valueExpressionsToRemove =
                            valueExpressions.Where(e => e.Measure.UniqueName == measureViewModel.Measure.UniqueName);
                        foreach (ValueConditionExpressionBase valueExpression in valueExpressionsToRemove)
                        {
                            expressionsToRemove.Add(valueExpression);
                        }
                    }

                    IFilterViewModel filterViewModel = item as IFilterViewModel;
                    if (filterViewModel != null)
                    {
                        IEnumerable<LabelConditionExpression> labelExpressionsToRemove =
                            labelExpressions.Where(e => e.Level.ParentHierarchy.UniqueName == filterViewModel.Hierarchy.UniqueName);
                        foreach (LabelConditionExpression labelExpression in labelExpressionsToRemove)
                        {
                            expressionsToRemove.Add(labelExpression);
                        }

                        IEnumerable<ValueConditionExpressionBase> valueExpressionsToRemove =
                            valueExpressions.Where(e => e.Level.ParentHierarchy.UniqueName == filterViewModel.Hierarchy.UniqueName);
                        foreach (ValueConditionExpressionBase valueExpression in valueExpressionsToRemove)
                        {
                            expressionsToRemove.Add(valueExpression);
                        }
                    }
                }

                if (expressionsToRemove.Count > 0)
                {
                    IEnumerable<IFilterExpression> filterExpressions =
                        supportFilters.FilterExpressions.Except(expressionsToRemove);
                    supportFilters.FilterExpressions = filterExpressions;
                }
            }
        }

        //protected override void DetachAreaItemViewModel(IEnumerable<IAreaItemViewModel> items)
        //{
        //    base.DetachAreaItemViewModel(items);
        //    ISupportFilters supportFilters = this;
        //    if (supportFilters.FilterExpressions != null && supportFilters.FilterExpressions.Count() > 0)
        //    {
        //        IEnumerable<ValueConditionExpressionBase> valueExpressions =
        //            supportFilters.FilterExpressions.OfType<ValueConditionExpressionBase>();
        //        IEnumerable<LabelConditionExpression> labelExpressions =
        //            supportFilters.FilterExpressions.OfType<LabelConditionExpression>();
        //        IList<IFilterExpression> expressionsToRemove = new List<IFilterExpression>();

        //        foreach (IAreaItemViewModel item in items)
        //        {
        //            IMeasureViewModel measureViewModel = item as IMeasureViewModel;
        //            if (measureViewModel != null)
        //            {
        //                IEnumerable<ValueConditionExpressionBase> valueExpressionsToRemove =
        //                    valueExpressions.Where(e => e.Measure.UniqueName == measureViewModel.Measure.UniqueName);
        //                foreach (ValueConditionExpressionBase valueExpression in valueExpressionsToRemove)
        //                {
        //                    expressionsToRemove.Add(valueExpression);
        //                }
        //            }

        //            IFilterViewModel filterViewModel = item as IFilterViewModel;
        //            if (filterViewModel != null)
        //            {
        //                IEnumerable<LabelConditionExpression> labelExpressionsToRemove =
        //                    labelExpressions.Where(e => e.Level.ParentHierarchy.UniqueName == filterViewModel.Hierarchy.UniqueName);
        //                foreach (LabelConditionExpression labelExpression in labelExpressionsToRemove)
        //                {
        //                    expressionsToRemove.Add(labelExpression);
        //                }
        //            }
        //        }

        //        if (expressionsToRemove.Count > 0)
        //        {
        //            IEnumerable<IFilterExpression> filterExpressions =
        //                supportFilters.FilterExpressions.Except(expressionsToRemove);
        //            supportFilters.FilterExpressions = filterExpressions;
        //        }
        //    }
        //}

        protected override void EndInitialization()
        {
            this.IsInitializing = false;
            this.Database = this._initialDatabaseValue;

            base.EndInitialization();
        }

        protected void OnInitXmlaMethod(InitXmlaMethodEventArgs args)
        {
            if (this.InitXmlaMethod != null)
            {
                this.InitXmlaMethod(this, args);
            }
        }

        protected override void OnDataProviderChanging()
        {
            base.OnDataProviderChanging();

            XmlaDataProvider xmlaDataProvider = this.DataProvider as XmlaDataProvider;
            if (xmlaDataProvider != null)
            {
                xmlaDataProvider.InitXmlaMethod -= this.InitXmlaSoapMethod;
            }
        }

        /// <summary>
        /// Called when <see cref="DataSourceBase.DataProvider"/> property is changed.
        /// </summary>
        protected override void OnDataProviderChanged()
        {
            this.SetProviderConnectionCredentials();

            XmlaDataProvider xmlaDataProvider = this.DataProvider as XmlaDataProvider;
            if (xmlaDataProvider != null)
            {
                xmlaDataProvider.InitXmlaMethod += this.InitXmlaSoapMethod;
            }
        }

        protected virtual XmlaCommand GetXmlaCommand()
        {
            return OlapContainer<XmlaCommand>.Instance.Resolve(((XmlaDataProvider)this.DataProvider).Connection);
        }

        private int _waitSlicersReferenceUpdate;
        protected override void BuildDataAsync()
        {
            // set to false when swich axis member is called
            // or when slicers update queries are already started
            if (this._updateSlicersReferenceState)
            {
                this.UpdateSlicersReferenceState(null);
            }

            // if (this._waitSlicersReferenceUpdate == 0)
            {
                this._updateSlicersReferenceState = true;
                base.BuildDataAsync();
            }
        }

        #region BuildDataInternal
        private object _buildDataLocker = new object();
        private DataSourceState _dataSourceState;
        /// <summary>
        /// Generate the data internally.
        /// </summary>
        /// <param name="backgroundWorker">The background worker.</param>
        /// <param name="e">The <see cref="System.ComponentModel.DoWorkEventArgs"/> instance containing the event data.</param>
        protected override void BuildDataInternal(BackgroundWorker backgroundWorker, DataSourceBase.DoWorkEventArgs e)
        {
            // lock the resource until prepares the result
            // it prevents another thread to modifiy the query that is already prepared
            lock (this._buildDataLocker)
            {
                this._dataSourceState = (DataSourceState)e.Argument;
                this.InitializeQuery();

                this._buildDataException = null;
                this._buildDataEventArgs = e;
                this._buildDataWorking = true;

                XmlaCommand xmlaCommand = this.GetXmlaCommand();
                xmlaCommand.UseNativeNonNumericValues = this.UseNativeNonNumericValues;
                xmlaCommand.InitXmlaMethod += this.InitXmlaSoapMethod;

                // xmlaCommand.ParentInFront = this.ParentInFrontForColumns;
                xmlaCommand.ExecuteCommandCompleted += this.XmlaCommandExecuteCommandCompleted;
                xmlaCommand.ExecuteCommandAsync(this.CurrentQuery);

                // iterate here until ExecuteCommandCompleted is fired and processed
                while (this._buildDataWorking)
                {
                    if (backgroundWorker.CancellationPending)
                    {
                        this._buildDataWorking = false;
                        e.Cancel = false;
                        xmlaCommand.ExecuteCommandCancelAsync();
                        xmlaCommand.InitXmlaMethod -= this.InitXmlaSoapMethod;
                        xmlaCommand.ExecuteCommandCompleted -= this.XmlaCommandExecuteCommandCompleted;
                        return;
                    }

                    Thread.Sleep(300);
                }

                if (backgroundWorker.CancellationPending)
                {
                    this._buildDataWorking = false;
                    e.Cancel = false;
                    xmlaCommand.ExecuteCommandCancelAsync();
                    xmlaCommand.InitXmlaMethod -= this.InitXmlaSoapMethod;
                    xmlaCommand.ExecuteCommandCompleted -= this.XmlaCommandExecuteCommandCompleted;
                    return;
                }

                if (this._buildDataException != null)
                {
                    throw this._buildDataException;
                }
            }
        }

        #endregion // BuildDataInternal

        #region InitializeQuery

        protected virtual IMdxDimensionAxisProvider GetDimensionAxisProvider(ExecutionContext context)
        {
            if (context == ExecutionContext.Columns)
            {
                return new MdxDimensionAxisProvider(this._dataSourceState, this.HierarchyExpansionMode, this._mdxSettings.ColumnsAxisSettings);
            }

            return new MdxDimensionAxisProvider(this._dataSourceState, this.HierarchyExpansionMode, this._mdxSettings.RowsAxisSettings);
        }

        protected virtual IMdxAxisProvider GetSlicerAxisProvider()
        {
            return new MdxSlicerAxisProvider(this, this._dataSourceState, this._mdxSettings.SlicerAxisSettings, this.GetSlicers().ToList());
        }

        protected virtual IMdxCalculatedMembersCacheProvider GetCalculatedMembersCacheProvider()
        {
            return new MdxCalculatedMembersCacheProvider(this._dataSourceState.Columns, this._dataSourceState.Rows, this._dataSourceState.Filters, this._dataSourceState.Measures);
        }

        private IMdxAxis ShrinkChildrenOfMember(TupleResolver tupleResolver, IMdxAxis axisToShrink, IMember member, MdxAxisSettings mdxSettings)
        {
            IPositionItem<string, object> positionItem = (IPositionItem<string, object>)member;
            IPosition<string, object> position = positionItem.Position;
            
            IList<string> tuplePositionItems = position.GetItems().Select(i => i.Key).ToList();

            IEnumerable<PositionItemInfo<string, object>> children =
                tupleResolver.GetChildren(position, position.IndexOf(positionItem));

            IList<string> memberNamesToShrink = children.Select(tii => tii.Key).ToList();
            memberNamesToShrink.Add(member.UniqueName);

            IMdxAxis shrinkedAxis = new MdxAxis(axisToShrink.AxisIndex, mdxSettings);
            int memberIndex = member.Tuple.Members.IndexOf(member);
            foreach (IMdxSet mdxSet in axisToShrink.GetMdxSets())
            {
                bool addSet = true;
                int index = 0;
                foreach (IMdxElement mdxElement in mdxSet.GetMdxElements())
                {
                    if (index == memberIndex)
                    {
                        MdxChildrenCollectionElement collectionElement = mdxElement as MdxChildrenCollectionElement;
                        if (collectionElement != null &&
                            memberNamesToShrink.Contains(collectionElement.ElementUniqueName))
                        //collectionElement.ElementUniqueName == member.UniqueName)
                        {
                            addSet = false;
                            break;
                        }
                    }

                    if (index < memberIndex)
                    {
                        MdxSingleElement mdxSingleElement = mdxElement as MdxSingleElement;
                        if (mdxSingleElement != null)
                        {
                            string tuplePositionItemName = tuplePositionItems[index];
                            if (tuplePositionItemName != mdxSingleElement.ElementUniqueName)
                            {
                                break;
                            }
                        }
                    }

                    index++;
                    if (index > memberIndex)
                    {
                        break;
                    }
                }

                if (addSet)
                {
                    shrinkedAxis.AddSet(mdxSet);
                }
            }

            return shrinkedAxis;
        }

        protected override DataSourceBase.DataSourceState GetDataSourceState(DataSourceBase.Work work)
        {
            DataSourceBase.DataSourceState dataSourceStateBase = base.GetDataSourceState(work);
            XmlaDataSource.DataSourceState dataSourceState =
                new XmlaDataSource.DataSourceState(
                    dataSourceStateBase.Rows,
                    dataSourceStateBase.Columns,
                    dataSourceStateBase.Filters,
                    dataSourceStateBase.Measures,
                    dataSourceStateBase.MeasureListIndex,
                    dataSourceStateBase.MeasureListLocation,
                    dataSourceStateBase.RawResult,
                    dataSourceStateBase.SwitchAxisMemberResult);

            dataSourceState.FilterExpressions = ((ISupportFilters)this).FilterExpressions;
            return dataSourceState;
        }

        /// <summary>
        /// Initializes the query.
        /// </summary>
        protected override void InitializeQuery()
        {
            if (this._mdxSettings == null)
            {
                this._mdxSettings = new MdxSettings();
            }

            MdxDimensionAxisProvider columnsAxisProvider = (MdxDimensionAxisProvider)this.GetDimensionAxisProvider(ExecutionContext.Columns);
            MdxDimensionAxisProvider rowsAxisProvider = (MdxDimensionAxisProvider)this.GetDimensionAxisProvider(ExecutionContext.Rows);

            IMdxAxis mdxColumnsAxis = null;
            IMdxAxis mdxRowsAxis = null;

            if (this._dataSourceState.SwitchAxisMemberResult == null)
            {
                this._columnsMdxAxis = columnsAxisProvider.CreateAxis(0);
                this._rowsMdxAxis = rowsAxisProvider.CreateAxis(1);

                mdxColumnsAxis = this._columnsMdxAxis;
                mdxRowsAxis = this._rowsMdxAxis;
            }
            else
            {
                if (this._dataSourceState.SwitchAxisMemberResult.ExecutionContext == Olap.ExecutionContext.Columns)
                {
                    if (this._dataSourceState.SwitchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.CacheAndExpand ||
                        this._dataSourceState.SwitchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.Expand)
                    {
                        mdxColumnsAxis = columnsAxisProvider.ExtendAxis(this._columnsMdxAxis, 0);
                        //this._rowsMdxAxis = dimensionAxisProvider.CreateAxis(1);
                    }
                    else
                    {
                        IMember memberToShrink = this._dataSourceState.SwitchAxisMemberResult.TupleMember;
                        this._columnsMdxAxis = this.ShrinkChildrenOfMember(this._dataSourceState.RawResult.ColumnAxis.TupleResolver, this._columnsMdxAxis, memberToShrink, this._mdxSettings.ColumnsAxisSettings);
                        mdxColumnsAxis = this._columnsMdxAxis;
                    }

                    mdxRowsAxis = this._rowsMdxAxis;
                }
                else
                {
                    if (this._dataSourceState.SwitchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.CacheAndExpand ||
                        this._dataSourceState.SwitchAxisMemberResult.SwitchAction == SwitchAxisMemberAction.Expand)
                    {
                        mdxRowsAxis = rowsAxisProvider.ExtendAxis(this._rowsMdxAxis, 1);
                        //this._columnsMdxAxis = dimensionAxisProvider.CreateAxis(0);
                    }
                    else
                    {
                        IMember memberToShrink = this._dataSourceState.SwitchAxisMemberResult.TupleMember;
                        this._rowsMdxAxis = this.ShrinkChildrenOfMember(this._dataSourceState.RawResult.RowAxis.TupleResolver, this._rowsMdxAxis, memberToShrink, this._mdxSettings.RowsAxisSettings);
                        mdxRowsAxis = this._rowsMdxAxis;
                    }

                    mdxColumnsAxis = this._columnsMdxAxis;
                }

                bool hasAdvFilterApplied = ((ISupportFilters)this).FilterExpressions != null &&
                                           ((ISupportFilters)this).FilterExpressions.Count() > 0;
                if (hasAdvFilterApplied)
                {
                    // remove SwitchAxisMemberResult from source state
                    //this._dataSourceState.SwitchAxisMemberResult = null;
                    mdxColumnsAxis = this._columnsMdxAxis;
                    mdxRowsAxis = this._rowsMdxAxis;
                }
            }

            IMdxAxis mdxSlicerAxis = this.GetSlicerAxisProvider().CreateAxis(2);

            MdxCalculatedMembersCache calculatedMembersCache = this.GetCalculatedMembersCacheProvider().GetCalculatedMembersCache();
            this.CurrentQuery = new Query(mdxRowsAxis, mdxColumnsAxis, mdxSlicerAxis, this._mdxSettings, calculatedMembersCache, this.Cube);
        }

        #endregion // InitializeQuery

        #region XmlaCubeProviderExecuteCommandCompleted

        /// <summary>
        /// This method is called when xmla command execution iscompleted.
        /// </summary>
        /// <param name="sender">The sender.</param>
        /// <param name="e">The <see cref="Infragistics.Olap.ExecuteCommandCompletedEventArgs"/> instance containing the event data.</param>
        protected void XmlaCommandExecuteCommandCompleted(object sender, ExecuteCommandCompletedEventArgs e)
        {
            XmlaCommand xmlaCommand = (XmlaCommand)sender;
            xmlaCommand.InitXmlaMethod -= this.InitXmlaSoapMethod;
            xmlaCommand.ExecuteCommandCompleted -= this.XmlaCommandExecuteCommandCompleted;

            if (e.Error != null)
            {
                this._buildDataException = e.Error;
            }
            else
            {
                //IResult result = this.GetFixedResult(e.Result);
                //this._buildDataEventArgs.Result = result; // e.Result;

                this._buildDataEventArgs.Result = e.Result;
            }

            this._buildDataWorking = false;
        }

        #endregion // XmlaCubeProviderExecuteCommandCompleted

        /// <summary>
        /// Called when the <see cref="Data.Xmla.SqlAnalysisServices2008.Cube"/> property is changed.
        /// </summary>
        protected override void OnCubeChanged()
        {
            base.OnCubeChanged();

            this.SortDescriptors.Clear();
        }

        /// <summary>
        /// This method is called when connection to the data source is established and the initialization information
        /// is for data source is loaded.
        /// </summary>
        /// <param name="e">The event arguments with specific to this action information.</param>
        protected override void OnSchemaLoaded(LoadSchemaCompletedEventArgs e)
        {
            base.OnSchemaLoaded(e);

            if (e.Error == null && !e.Cancelled && e.Result != null)
            {
                ObservableCollection<IDatabase> databasesObservableCollection = new ObservableCollection<IDatabase>();
                OlapSchema schema = (OlapSchema)e.Result;

                foreach (IDatabase database in schema.Database)
                {
                    databasesObservableCollection.Add(database);
                }

                if (databasesObservableCollection.Count > 0)
                {
                    this._databasesLoaded = true;

                    IDatabase currentDataBase = this.Database;

                    this.Databases = new OlapElementCollection<IDatabase>(databasesObservableCollection);

                    // the database is set by someone listening for Databases property changed
                    if (currentDataBase != this.Database)
                    {
                        // property changed of setting Database inside property changed event handler
                        // for Databases property never comes to the UI (don't know why)
                        this.OnPropertyChanged("Database");
                    }

                    if (this._initialDatabaseValue != null && this.Database == null)
                    {
                        this.Database = this.Databases[this._initialDatabaseValue.Name];
                    }
                }
            }
        }

        /// <summary>
        /// Defines the way of initial loading of hierarchies and filtering of their members.
        /// </summary>
        /// <param name="hierarchiesCollection">The <see cref="AreaItemsCollection"/> where initialized hierarchies is added.
        /// That should be one of collection exposed by <see cref="DataSourceBase.Rows"/>, <see cref="DataSourceBase.Columns"/> or <see cref="DataSourceBase.Filters"/> properties.</param>
        protected override void UpdateHierarchiesCollection(AreaItemsCollection hierarchiesCollection)
        {
            string hierarchyNames = hierarchiesCollection.InitialValue;
            IDictionary<IFilterViewModel, MatchCollection> filterViewModelPrefilters = new Dictionary<IFilterViewModel, MatchCollection>();

            if (hierarchyNames != null)
            {
                MatchCollection matches = Regex.Matches(hierarchyNames, PreLoadedMembersPattern + PreFilteredMemberGroupsPattern);
                foreach (Match match in matches)
                {
                    string hierarchyFullQuery = match.Value;

                    Match memberMatch = Regex.Match(hierarchyFullQuery, PreLoadedMembersPattern);

                    IHierarchy hierarchy = (from d in this.Cube.Dimensions
                                            from h in d.Hierarchies
                                            where h.UniqueName == memberMatch.Value
                                            select h).FirstOrDefault();

                    // create and collect
                    if (hierarchy != null)
                    {
                        Match preFilteredMemberGroupMatch = Regex.Match(hierarchyFullQuery, PreFilteredMemberGroupPattern);

                        IFilterViewModel filterViewModel = this.GetFilterViewModelFromHierarchy(hierarchy);
                        if (filterViewModel == null)
                        {
                            filterViewModel =
                                OlapContainer<IFilterViewModel>.Instance.Resolve(
                                    this.DataProvider.ConnectionSettings,
                                    this,
                                    ((XmlaDataProvider)this.DataProvider).Connection,
                                    this.Cube,
                                    hierarchy);
                        }

                        this.HasInitializationData = true;

                        MatchCollection preFilteredMembersMatches = null;

                        // if there are any prefiltered members start members loading procedure
                        if (!string.IsNullOrEmpty(preFilteredMemberGroupMatch.Value))
                        {
                            // extract the unique names of the prefiltered members
                            preFilteredMembersMatches = Regex.Matches(preFilteredMemberGroupMatch.Value, @"(\[.+?\][\.]?[&]?)+");
                        }

                        if (preFilteredMembersMatches != null && preFilteredMembersMatches.Count > 0)
                        {
                            // do not do any refresh until all hierarchies are loaded and their pre-filters are set
                            this.SkipRefreshGrid = true;
                        }

                        filterViewModelPrefilters.Add(filterViewModel, preFilteredMembersMatches);
                    }
                }

                // load members async
                int areaItemIndex = 0;
                foreach (IFilterViewModel filterViewModel in filterViewModelPrefilters.Keys.ToList())
                {
                    MatchCollection preFilteredMembersMatches = filterViewModelPrefilters[filterViewModel];

                    if (preFilteredMembersMatches != null && preFilteredMembersMatches.Count > 0)
                    {
                        filterViewModel.LoadFilterMembersCompleted += this.DataProvider_LoadHierarchyMembersCompleted;

                        PrefilterInfo prefilterInfo = new PrefilterInfo
                                                          {
                                                              AreaItemIndex = areaItemIndex,
                                                              AreaItemsCollection = hierarchiesCollection,
                                                              PrefilterMatchCollection = preFilteredMembersMatches
                                                          };

                        this._filterViewModelPrefilters.Add(filterViewModel, prefilterInfo);

                        this.RegisterFilterViewModel(filterViewModel, filterViewModel.Hierarchy);
                        filterViewModel.AttachToProvider();
                        filterViewModel.DataProvider.LoadMembersAsync(this.Cube, filterViewModel.Hierarchy);
                    }
                    else
                    {
                        filterViewModel.LoadFilterMembersAsync();
                        hierarchiesCollection.Add(filterViewModel);
                    }

                    areaItemIndex++;
                }
            }
        }

        protected override void FillFilterMemberFromResult(SwitchAxisMemberResult switchAxisMemberResult, IResult result)
        {
            var filterMember = switchAxisMemberResult.SwitchAxisFilterMember;

            ReadOnlyCollection<ITuple> collection = null;
            if (switchAxisMemberResult.ExecutionContext == ExecutionContext.Rows)
            {
                collection = result.RowAxis.Tuples;
            }
            else
            {
                collection = result.ColumnAxis.Tuples;
            }

            Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Member member = (Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Member)filterMember.Member;
            if (member.IsLoaded == false)
            {
                filterMember.IsLoaded = false;
                XmlaDataProvider.AddMembersToParent(collection, filterMember, switchAxisMemberResult.HierarchyPositionIndex);
                ((FilterViewModelBase)filterMember.FilterViewModel).FillFromFilterMemberMembers(filterMember);
            }
        }
        internal override DataSourceSnapshot GetEmptySnapshot()
        {
            return new XmlaDataSourceSnapshot();
        }

        #endregion // Protected Methods

        private class PrefilterInfo
        {
            public AreaItemsCollection AreaItemsCollection { get; set; }
            public int AreaItemIndex { get; set; }
            public MatchCollection PrefilterMatchCollection { get; set; }
        }

        private void DataProvider_LoadHierarchyMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            IFilterViewModel filterViewModel = sender as IFilterViewModel;
            if (filterViewModel == null)
            {
                return;
            }

            filterViewModel.LoadFilterMembersCompleted -= this.DataProvider_LoadHierarchyMembersCompleted;

            PrefilterInfo prefilterInfo;
            if (this._filterViewModelPrefilters.TryGetValue(filterViewModel, out prefilterInfo))
            {
                MatchCollection prefilters = prefilterInfo.PrefilterMatchCollection;
                foreach (IFilterMember rootFilterMember in filterViewModel.FilterMembers)
                {
                    // uncheck filter hierarchy
                    rootFilterMember.IsSelected = false;

                    foreach (Match lookupMemberName in prefilters)
                    {
                        IFilterMember filterMember = this.FindFilterMember(rootFilterMember, lookupMemberName.Value);
                        if (filterMember != null)
                        {
                            filterMember.IsSelected = true;
                            IFilterMember parentMember = filterMember.ParentMember;

                            // expand filtered hierarchies
                            while (parentMember != null)
                            {
                                parentMember.IsExpanded = true;
                                parentMember = parentMember.ParentMember;
                            }
                        }
                    }

                    if (rootFilterMember.HasPendingChanges)
                    {
                        if (rootFilterMember.IsSelected == false &&
                            filterViewModel.FilterMembers.Count == 1)
                        {
                            // we don't want to unselect the only item we have
                            rootFilterMember.RollbackChanges();
                        }
                    }
                }

                if (filterViewModel.HasPendingChanges)
                {
                    filterViewModel.CommitChanges();
                }

                this._filterViewModelPrefilters.Remove(filterViewModel);

                AreaItemsCollection areaItemsCollection = prefilterInfo.AreaItemsCollection;
                int areaItemIndex = prefilterInfo.AreaItemIndex;

                bool measureListPresent = this.Measures.Count > 1 &&
                   ((this.MeasureListLocation == MeasureListLocation.Rows && areaItemsCollection == this.Rows) ||
                    (this.MeasureListLocation == MeasureListLocation.Columns && areaItemsCollection == this.Columns));

                // fix index in order to avoid unnecessary moving of measure list
                if (measureListPresent && this.MeasureListIndex == this.DesiredMeasureListIndex)
                {
                    if (areaItemIndex >= this.MeasureListIndex)
                    {
                        areaItemIndex++;
                    }
                }

                if (areaItemIndex > areaItemsCollection.Count)
                {
                    areaItemsCollection.Add(filterViewModel);
                }
                else
                {
                    areaItemsCollection.Insert(areaItemIndex, filterViewModel);
                }

                // be aware about the desired measure list index
                if (measureListPresent && this.DesiredMeasureListIndex != this.MeasureListIndex)
                {
                    this.IsSwitchingAreaItemLocation = true;
                    areaItemsCollection.RemoveAt(this.MeasureListIndex);

                    if (this.DesiredMeasureListIndex < 0 || this.DesiredMeasureListIndex > areaItemsCollection.Count)
                    {
                        areaItemsCollection.Add(this.MeasureListViewModel);
                    }
                    else
                    {
                        areaItemsCollection.Insert(this.DesiredMeasureListIndex, this.MeasureListViewModel);
                    }

                    this.IsSwitchingAreaItemLocation = false;
                }

                // skip refresh grid until the last filter view model is set               
                this.SkipRefreshGrid = this._filterViewModelPrefilters.Count > 0;
                if (!this.DeferredLayoutUpdate && !this.SkipRefreshGrid)
                {
                    this.QueryContinueCurrentWork();
                }
            }
        }

        private IFilterMember FindFilterMember(IFilterMember parentFilterMember, string lookupMemberName)
        {
            if (parentFilterMember.FilterMembers == null ||
                parentFilterMember.FilterMembers.Count == 0)
            {
                return null;
            }

            IFilterMember filterMember =
                parentFilterMember.FilterMembers.FirstOrDefault(fm => fm.Member.UniqueName == lookupMemberName);

            if (filterMember != null)
            {
                return filterMember;
            }

            foreach (IFilterMember childFilterMember in parentFilterMember.FilterMembers)
            {
                filterMember = this.FindFilterMember(childFilterMember, lookupMemberName);
                if (filterMember != null)
                {
                    return filterMember;
                }
            }

            return null;
        }

        #region Private Methods

        private void SwitchAxisMemberLoadFilterMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            IFilterViewModel filterViewModel = sender as IFilterViewModel;
            IFilterMember filterMember = (IFilterMember)e.UserState;

            if (filterViewModel != null)
            {
                filterViewModel.LoadFilterMembersCompleted -= this.SwitchAxisMemberLoadFilterMembersCompleted;
                object[] contextData = this._waitFilterLoadings[filterMember];
                this._waitFilterLoadings.Remove(filterMember);

                this.QueryContinueCurrentWork();
            }
        }

        private void InitXmlaSoapMethod(object sender, InitXmlaMethodEventArgs e)
        {
            this.OnInitXmlaMethod(e);
        }

        #region SetProviderConnectionCredentials

        private void SetProviderConnectionCredentials()
        {
            if (this.XmlaConnectionSettings != null)
            {
                // override the provider credentials if we have set one here
                if (this._credentials != null)
                {
                    this.XmlaConnectionSettings.Credentials = this._credentials;
                }
            }
        }

        #endregion // SetProviderConnectionCredentials

        #endregion // Private Methods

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

        protected override void OnInitialized()
        {
            base.OnInitialized();

            this.IsSlicerProviderInitialized = true;
            if (this.SlicerProviderInitialized != null)
            {
                this.SlicerProviderInitialized(this, EventArgs.Empty);
            }
        }

        public event EventHandler<EventArgs> SlicerProviderInitialized;

        public IOlapViewModel OlapViewModel
        {
            get { return this; }
        }

        public bool IsSlicerProviderInitialized { get; private set; }

        IList<WeakReference> _slicersCache = new List<WeakReference>();

        public void AddSlicer(IPivotDataSlicer slicer)
        {
            if (!this._slicersCache.Contains(slicer))
            {
                this._slicersCache.Add(slicer);
            }
        }

        public void RemoveSlicer(IPivotDataSlicer slicer)
        {
            if (this._slicersCache.Remove(slicer))
            {
                slicer.SlicerProvider = null;
            }
        }

        private FilterViewModelBase GetFilterViewModel(IHierarchy hierarchy)
        {
            if (hierarchy == null)
            {
                return null;
            }

            FilterViewModelBase filterViewModel =
                this.Rows.OfType<FilterViewModelBase>().FirstOrDefault(fvm => fvm.Hierarchy == hierarchy);

            if (filterViewModel == null)
            {
                filterViewModel =
                this.Columns.OfType<FilterViewModelBase>().FirstOrDefault(fvm => fvm.Hierarchy == hierarchy);
            }

            return filterViewModel;
        }

        private bool _updateSlicersReferenceState = true;
        public void QueryUpdateSlicersState(IPivotDataSlicer changeSource, IEnumerable<IPivotDataSlicerItem> changedSlicerItems)
        {
            if (changeSource != null)
            {
                FilterViewModelBase filterViewModel = this.GetFilterViewModel(changeSource.GetTargetHierarchy());
                if (filterViewModel != null)
                {
                    filterViewModel.IsDirty = true;
                }
            }

            if (this.UpdateSlicersReferenceState(changeSource))
            {
                // we need to set this flag to false
                // in order to avoid running the queries twice
                this._updateSlicersReferenceState = false;
            }
        }

        public IEnumerable<IPivotDataSlicer> GetSlicers()
        {
            return this._slicersCache.GetItems<IPivotDataSlicer>();
        }

        public IEnumerable<IHierarchy> GetHierarchies()
        {
            if (this.Cube != null)
            {
                return this.Cube.Dimensions.SelectMany(d => d.Hierarchies);
            }

            return null;
        }

        public IEnumerable<ILevel> GetLevels(IHierarchy hierarchy)
        {
            if (hierarchy != null)
            {
                return hierarchy.Levels;
            }

            return null;
        }

        public void GetFilterSourcesAsync(ILevel level)
        {
            Level slicerLevel = (Level)level;
            IHierarchy hierarchy = level.ParentHierarchy;
            IFilterViewModel filterViewModel = this.GetFilterViewModelFromHierarchy(hierarchy);
            if (filterViewModel == null)
            {
                filterViewModel = this.CreateFilterViewModel(hierarchy);
                this.RegisterFilterViewModel(filterViewModel, hierarchy);
            }

            if (slicerLevel.IsLoaded)
            {                
                // load root level if filter view model of this hierarchy is not registered yet 
                if (filterViewModel.FilterMembers == null)
                {
                    if (!this._waitSlicerFilterViewModelToLoad.ContainsKey(hierarchy))
                    {
                        this._waitSlicerFilterViewModelToLoad.Add(hierarchy, new List<ILevel> { level });
                    }
                    else
                    {
                        this._waitSlicerFilterViewModelToLoad[hierarchy].Add(level);
                    }

                    filterViewModel.LoadFilterMembersCompleted -= this.Slicer_LoadFilterMembersCompleted;
                    filterViewModel.LoadFilterMembersCompleted += this.Slicer_LoadFilterMembersCompleted;
                    //filterViewModel.LoadFilterMembersAsync();
                    return;
                }

                foreach (IFilterMember filterMember in filterViewModel.FilterMembers)
                {
                    this.EnsureFilterViewModelMembers(filterMember, level.Depth);
                }

                IList<IFilterSource> slicerMembers = new List<IFilterSource>();
                foreach (IMember sourceMember in level.Members.OrderBy(m => m.Caption))
                {
                    IFilterMember filterMember = filterViewModel.GetFilterMember(sourceMember);

                    // DD - 4/3/2017 - TFS216724
                    if (filterMember != null)
                        slicerMembers.Add(filterMember.FilterSource);
                }

                if (this.GetFilterSourcesCompleted != null)
                {
                    this.GetFilterSourcesCompleted(this, new GetFilterSourcesCompletedEventArgs(slicerMembers, null, false, level));
                }
            }
            else
            {
                if (!this._waitSlicerHierarchiesToLoad.ContainsKey(level.ParentHierarchy))
                {
                    filterViewModel.AttachToProvider();
                    filterViewModel.LoadFilterMembersCompleted += this.SlicerProvider_LoadHierarchyMembersCompleted;

                    this._waitSlicerHierarchiesToLoad.Add(level.ParentHierarchy, new List<ILevel> { level });
                    filterViewModel.DataProvider.LoadMembersAsync(this.Cube, level.ParentHierarchy);
                }
                else
                {
                    this._waitSlicerHierarchiesToLoad[level.ParentHierarchy].Add(level);
                }
            }
        }

        private void EnsureFilterViewModelMembers(IFilterMember parentFilterMember, int levelDepth)
        {
            if (levelDepth > parentFilterMember.Member.LevelDepth)
            {
                bool isExpanded = parentFilterMember.IsExpanded;
                parentFilterMember.IsExpanded = true;

                foreach (IFilterMember filterMember in parentFilterMember.FilterMembers)
                {
                    this.EnsureFilterViewModelMembers(filterMember, levelDepth);
                }

                parentFilterMember.IsExpanded = isExpanded;
            }
        }

        private IDictionary<IHierarchy, IList<ILevel>> _waitSlicerHierarchiesToLoad = new Dictionary<IHierarchy, IList<ILevel>>();
        private IDictionary<IHierarchy, IList<ILevel>> _waitSlicerFilterViewModelToLoad = new Dictionary<IHierarchy, IList<ILevel>>();

        private void SlicerProvider_LoadHierarchyMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            IFilterViewModel filterViewModel = (IFilterViewModel)sender;
            Hierarchy hierarchy = e.UserState as Hierarchy;
            if (hierarchy == null || !this._waitSlicerHierarchiesToLoad.ContainsKey(hierarchy))
            {
                return;
            }

            IList<ILevel> waitLevels = this._waitSlicerHierarchiesToLoad[hierarchy];
            this._waitSlicerHierarchiesToLoad.Remove(hierarchy);

            filterViewModel.DetachFromProvider();
            filterViewModel.LoadFilterMembersCompleted -= this.SlicerProvider_LoadHierarchyMembersCompleted;

            // load root level if filter view model of this hierarchy is not registered yet 
            if (filterViewModel.FilterMembers == null)
            {
                if (!this._waitSlicerFilterViewModelToLoad.ContainsKey(hierarchy))
                {
                    this._waitSlicerFilterViewModelToLoad.Add(hierarchy, waitLevels);
                }

                // detach from this provider first if we are already listening for its events
                // multiple external references might be interested in loading these members
                filterViewModel.DetachFromProvider();
                filterViewModel.LoadFilterMembersCompleted -= this.Slicer_LoadFilterMembersCompleted;

                // atach back to provider events and continue wait for loading completion
                filterViewModel.AttachToProvider();
                filterViewModel.LoadFilterMembersCompleted += this.Slicer_LoadFilterMembersCompleted;
                //filterViewModel.LoadFilterMembersAsync();
                return;
            }

            if (this.GetFilterSourcesCompleted != null)
            {
                foreach (ILevel level in waitLevels)
                {
                    foreach (IFilterMember filterMember in filterViewModel.FilterMembers)
                    {
                        this.EnsureFilterViewModelMembers(filterMember, level.Depth);
                    }

                    IList<IFilterSource> slicerMembers = new List<IFilterSource>();
                    foreach (IMember sourceMember in level.Members.OrderBy(m => m.Caption))
                    {
                        IFilterMember filterMember = filterViewModel.GetFilterMember(sourceMember);

                        // DD - 4/3/2017 - TFS216724
                        if (filterMember != null)
                            slicerMembers.Add(filterMember.FilterSource);
                    }

                    this.GetFilterSourcesCompleted(this,
                            new GetFilterSourcesCompletedEventArgs(slicerMembers, null, false, level));
                }
            }
        }

        private void Slicer_LoadFilterMembersCompleted(object sender, AsyncCompletedEventArgs e)
        {
            IFilterViewModel filterViewModel = (IFilterViewModel)sender;
            filterViewModel.DetachFromProvider();
            filterViewModel.LoadFilterMembersCompleted -= this.Slicer_LoadFilterMembersCompleted;

            IList<ILevel> waitLevels = this._waitSlicerFilterViewModelToLoad[filterViewModel.Hierarchy];
            this._waitSlicerFilterViewModelToLoad.Remove(filterViewModel.Hierarchy);

            if (this.GetFilterSourcesCompleted != null)
            {
                foreach (ILevel level in waitLevels)
                {
                    foreach (IFilterMember filterMember in filterViewModel.FilterMembers)
                    {
                        this.EnsureFilterViewModelMembers(filterMember, level.Depth);
                    }

                    IList<IFilterSource> slicerMembers = new List<IFilterSource>();
                    foreach (IMember sourceMember in level.Members.OrderBy(m => m.Caption))
                    {
                        //IFilterSource filterItemSource = this.RegisterFilterSource(sourceMember);
                        IFilterMember filterMember = filterViewModel.GetFilterMember(sourceMember);
                        slicerMembers.Add(filterMember.FilterSource);
                    }

                    if (this.GetFilterSourcesCompleted != null)
                    {
                        this.GetFilterSourcesCompleted(this, new GetFilterSourcesCompletedEventArgs(slicerMembers, null, false, level));
                    }
                }
            }
        }

        public void ReleaseFilterSourceItems(ILevel level)
        {
            this.ReleaseFilterSourceItems(level, true);
        }

        private IList<string> GetSelectedMembers(IFilterViewModel filterViewModel)
        {
            IList<string> selectedMembers = new List<string>();
            if (filterViewModel.FilterMembers != null)
            {
                this.GetSelectedMembers(filterViewModel.FilterMembers, selectedMembers);
            }

            return selectedMembers;
        }

        private void GetSelectedMembers(IList<IFilterMember> filterMembers, IList<string> selectedMembers)
        {
            foreach (IFilterMember filterMember in filterMembers)
            {
                if (filterMember.FilterSource.IsSelected == true)
                {
                    selectedMembers.Add(filterMember.Member.UniqueName);
                }
                else if (filterMember.FilterSource.IsSelected == null)
                {
                    this.GetSelectedMembers(filterMember.FilterMembers, selectedMembers);
                }
            }
        }

        private IList<string> GetSelectedMembers(IPivotDataSlicer slicer)
        {
            IList<string> selectedMembers = new List<string>();
            foreach (IPivotDataSlicerItem pivotDataSlicerItem in slicer.Items)
            {
                if (pivotDataSlicerItem.FilterSource.IsSelected == true)
                {
                    selectedMembers.Add(pivotDataSlicerItem.FilterSource.Member.UniqueName);
                }
            }

            return selectedMembers;
        }

        IDictionary<IHierarchy, IList<string>> _slicersSelectedMembers = new Dictionary<IHierarchy, IList<string>>();
        // IDictionary<IPivotDataSlicer, IList<IMember>> _slicerSelectedMembers = new Dictionary<IPivotDataSlicer, IList<IMember>>();

        /// <summary>
        /// Collect information about all <see cref="IPivotDataSlicer"/> instances which data source is working with.
        /// </summary>
        protected virtual void CollectSlicersChangeInfo()
        {
            foreach (IAreaItemViewModel areaItemViewModel in this.Columns)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                IList<string> selectedMembers = this.GetSelectedMembers(filterViewModel);
                this._slicersSelectedMembers.Add(filterViewModel.Hierarchy, selectedMembers);
            }

            foreach (IAreaItemViewModel areaItemViewModel in this.Rows)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                IList<string> selectedMembers = this.GetSelectedMembers(filterViewModel);
                this._slicersSelectedMembers.Add(filterViewModel.Hierarchy, selectedMembers);
            }

            foreach (IAreaItemViewModel areaItemViewModel in this.Filters)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel == null)
                {
                    continue;
                }

                IList<string> selectedMembers = this.GetSelectedMembers(filterViewModel);
                this._slicersSelectedMembers.Add(filterViewModel.Hierarchy, selectedMembers);
            }

            foreach (IPivotDataSlicer pivotDataSlicer in this.GetSlicers())
            {
                if (pivotDataSlicer.TargetLevel == null)
                {
                    continue;
                }

                IList<string> selectedMembers;
                IList<string> membersToAdd = this.GetSelectedMembers(pivotDataSlicer);

                if (this._slicersSelectedMembers.TryGetValue(pivotDataSlicer.TargetHierarchy, out selectedMembers))
                {
                    selectedMembers = selectedMembers.Union(membersToAdd).ToList();
                }
                else
                {
                    selectedMembers = membersToAdd;
                }

                this._slicersSelectedMembers[pivotDataSlicer.TargetHierarchy] = selectedMembers;
            }
        }

        /// <summary>
        /// Cleans the previously collected information about <see cref="IPivotDataSlicer"/> instances which data source is working with.
        /// </summary>
        protected virtual void CleanSlicersChangeInfo()
        {
            this._slicersSelectedMembers.Clear();
        }

        private bool UpdateSlicersReferenceState(IPivotDataSlicer changeSource)
        {
            bool result = false;
            this.CleanSlicersChangeInfo();
            this.CollectSlicersChangeInfo();
            IList<IPivotDataSlicer> slicers = this.GetSlicers().ToList();
            foreach (IPivotDataSlicer pivotDataSlicer in slicers)
            {
                if (pivotDataSlicer.TargetLevel == null ||
                    pivotDataSlicer.TargetHierarchy == null)
                {
                    continue;
                }

                if (changeSource != null && slicers.Count > 1 &&
                    (pivotDataSlicer == changeSource ||
                    pivotDataSlicer.TargetHierarchy == changeSource.TargetHierarchy))
                {
                    continue;
                }

                bool updateSlicer = this.UpdateSlicerReferenceState(pivotDataSlicer);
                result = updateSlicer || result;
            }

            return result;
        }

        /// <summary>
        /// Gets the MDX statement command used to determine selection state of each slicer item.
        /// </summary>
        /// <param name="target">The data slicer whose items selection state is updated.</param>
        /// <returns></returns>
        protected virtual string GetSlicerStateQuery(IPivotDataSlicer target)
        {
            int slicersCount = this.GetSlicers().Count();
            IList<IList<string>> allSelectedMembers;

            if (slicersCount > 1)
            {
                allSelectedMembers = this._slicersSelectedMembers.
                    Where(kvp => kvp.Key != target.TargetHierarchy).Select(kvp => kvp.Value).
                    ToList();
            }
            else
            {
                allSelectedMembers = this._slicersSelectedMembers.
                    Where(kvp => kvp.Key == target.TargetHierarchy).Select(kvp => kvp.Value).
                    ToList();
            }

            if (allSelectedMembers.Count == 0 && this.Measures.Count == 0)
            {
                return string.Empty;
            }

            StringBuilder stringBuilder = new StringBuilder();
            stringBuilder.Append(string.Concat("WITH", Environment.NewLine));

            MdxCalculatedMembersCache calculatedMembersCache =
                new MdxCalculatedMembersCacheProvider(this.Columns, this.Rows, this.Filters, this.Measures).GetCalculatedMembersCache();
            string calculatedMembersWithRegion = MdxCalculatedMembersCache.GetCalculatedMembers(calculatedMembersCache);

            if (!string.IsNullOrEmpty(calculatedMembersWithRegion))
            {
                stringBuilder.Append(string.Concat(calculatedMembersWithRegion, Environment.NewLine));
            }

            IList<string> slicerNames = new List<string>();

            string slicerBaseName = "_Slicer";
            for (int i = 0; i < allSelectedMembers.Count; i++)
            {
                string slicerName = string.Format("{0}{1}", slicerBaseName, i);
                slicerNames.Add(slicerName);

                stringBuilder.Append(string.Concat("SET ", slicerName, " AS {"));

                IList<string> selectedMembers = allSelectedMembers[i];
                bool addComma = false;
                foreach (string selectedMemberUniqueName in selectedMembers)
                {
                    if (addComma)
                    {
                        stringBuilder.Append(", ");
                    }

                    stringBuilder.Append(selectedMemberUniqueName);
                    addComma = true;
                }

                stringBuilder.Append(string.Concat("}", Environment.NewLine));
            }

            if (this.Measures.Count > 0)
            {
                string measuresSlicerName = string.Format("{0}{1}", slicerBaseName, allSelectedMembers.Count);
                slicerNames.Add(measuresSlicerName);

                stringBuilder.Append(string.Concat("SET ", measuresSlicerName, " AS {"));
                bool addComma = false;
                foreach (IMeasureViewModel measureViewModel in this.Measures)
                {
                    if (addComma)
                    {
                        stringBuilder.Append(", ");
                    }

                    stringBuilder.Append(measureViewModel.Measure.UniqueName);
                    addComma = true;
                }

                stringBuilder.Append(string.Concat("}", Environment.NewLine));
            }

            stringBuilder.Append(string.Concat("SET ExistingMembers AS NonEmpty(", target.TargetLevel.UniqueName, ".Members, ", Environment.NewLine));
            bool addCrossJoin = false;

            StringBuilder crossJoinPartBuilder = new StringBuilder();
            foreach (string slicerName in slicerNames)
            {
                if (addCrossJoin)
                {
                    crossJoinPartBuilder.Insert(0, "CrossJoin(");
                    crossJoinPartBuilder.Append(", ");
                }

                crossJoinPartBuilder.Append(slicerName);

                if (addCrossJoin)
                {
                    crossJoinPartBuilder.Append(")");
                }

                addCrossJoin = true;
            }

            stringBuilder.Append(string.Concat(crossJoinPartBuilder, ")", Environment.NewLine));

            stringBuilder.Append(string.Concat("MEMBER [Measures].[SelectionState] AS Intersect(", target.TargetHierarchy.UniqueName, ".CurrentMember, ExistingMembers).Count", Environment.NewLine));
            stringBuilder.Append(string.Concat("MEMBER [Measures].[UniqueNames] AS ", target.TargetHierarchy.UniqueName, ".CurrentMember.Unique_Name", Environment.NewLine));

            stringBuilder.Append(string.Concat("SELECT", Environment.NewLine));
            stringBuilder.Append(string.Concat("{[Measures].[UniqueNames], [Measures].[SelectionState]} ON 0,", Environment.NewLine));
            stringBuilder.Append(string.Concat(target.TargetLevel.UniqueName, ".Members ON 1", Environment.NewLine));
            stringBuilder.Append(string.Concat("FROM [", this.Cube.UniqueName, "]"));
            return stringBuilder.ToString();
        }

        private TaskFactory _taskFactory;
        /// <summary>
        /// Sends MDX query to the analysis service in order to determine selection state of each slicer item.
        /// </summary>
        /// <param name="target">The data slicer whose items selection state is updated.</param>
        /// <returns></returns>
        protected virtual bool UpdateSlicerReferenceState(IPivotDataSlicer target)
        {
            string query = this.GetSlicerStateQuery(target);
            if (string.IsNullOrEmpty(query))
            {
                foreach (IPivotDataSlicerItem pivotDataSlicerItem in target.Items)
                {
                    pivotDataSlicerItem.FilterSource.IsReferenceExcluded = false;
                }

                return false;
            }

            XmlaDataProvider xmlaDataProvider = (XmlaDataProvider)this.DataProvider;

            XmlaSoapWebClient<ExecuteResponseResult> client;
            if (this._slicerQueryUpdateClients.TryGetValue(target, out client))
            {
                this._slicerQueryUpdateClients.Remove(target);
            }

            client = xmlaDataProvider.Connection.GetXmlaSoapWebClient<ExecuteResponseResult>();
            this._slicerQueryUpdateClients[target] = client;

            client.RequestCompleted += this.QueryUpdateSlicersState_RequestCompleted;

            XmlaSoapMethodExecute method = new XmlaSoapMethodExecute(query);

            method.MergeProperties(xmlaDataProvider.Connection.XmlaConnectionSettings.ExecuteProperties);

            if (!method.Properties.Contains("Catalog"))
            {
                method.Properties.Add(new XmlaQueryProperty("Catalog", this.Cube.CatalogName));
            }

            if (!method.Properties.Contains("Cube"))
            {
                method.Properties.Add(new XmlaQueryProperty("Cube", this.Cube.UniqueName));
            }

            SlicerChangeInfo slicerChangeInfo = new SlicerChangeInfo { Client = client, Method = method, Slicer = target };

            this._waitSlicersReferenceUpdate++;
            try
            {
                if (this._taskFactory == null)
                {
                    this._taskFactory = new TaskFactory(TaskScheduler.FromCurrentSynchronizationContext());
                }

                slicerChangeInfo.Client.RequestAsync(slicerChangeInfo.Method, slicerChangeInfo);
            }
            catch (Exception ex)
            {
            }

            return true;
        }

        private IDictionary<IPivotDataSlicer, XmlaSoapWebClient<ExecuteResponseResult>> _slicerQueryUpdateClients =
            new Dictionary<IPivotDataSlicer, XmlaSoapWebClient<ExecuteResponseResult>>();

        private void QueryUpdateSlicersState_RequestCompleted(object sender, RequestCompletedEventArgs<ExecuteResponseResult> e)
        {
            this._taskFactory.StartNew(() =>
            {
                this._waitSlicersReferenceUpdate--;

                if (!e.Cancelled && e.Result != null)
                {
                    SlicerChangeInfo slicerChangeInfo = (SlicerChangeInfo)e.UserState;
                    XmlaSoapWebClient<ExecuteResponseResult> slicerClient;
                    if (!this._slicerQueryUpdateClients.TryGetValue(slicerChangeInfo.Slicer, out slicerClient))
                    {
                        return;
                    }

                    XmlaSoapWebClient<ExecuteResponseResult> requestClient = (XmlaSoapWebClient<ExecuteResponseResult>)sender;
                    if (requestClient != slicerClient)
                    {
                        return;
                    }

                    this._slicerQueryUpdateClients.Remove(slicerChangeInfo.Slicer);

                    XElement returnedXml = e.Result.Return;

                    try
                    {
                        Axes axes = Deserializer.GetAxes(returnedXml);
                        CellData cellData = Deserializer.GetCellData(returnedXml);
                        Axis columnAxis = axes.AxesCollection.ElementAt(0);
                        Axis rowAxis = axes.AxesCollection.ElementAt(1);

                        int resultColumnsCount = this.GetTuples(columnAxis);
                        int resultRowsCount = this.GetTuples(rowAxis);

                        ICell[,] cells = new ICell[resultRowsCount, resultColumnsCount];
                        this.FillCellData(cells, cellData);

                        for (int i = 0; i < resultRowsCount; i++)
                        {
                            string levelMemberUniqueName = cells[i, 0].FormattedValue;
                            bool isReferenceExcluded = (double)cells[i, 1].Value == 0 ? true : false;

                            //  BF 5/11/16  TFS205460
                            //
                            //  We're in a loop here that is the size of the slicer's Items
                            //  collection, which can be large (18K+ in this bug scenario).
                            //  Moreover, the Where method does a linear walk along that same
                            //  collection, which effectively squares the number of iterations.
                            //  I added a lookup method to the IPivotDataSlicer interface so we
                            //  can alleviate some of the expense here.
                            //
                            //IPivotDataSlicerItem slicerItem = slicerChangeInfo.Slicer.Items.Where(si => si.FilterSource.Member.UniqueName == levelMemberUniqueName).FirstOrDefault();
                            IPivotDataSlicerItem slicerItem = slicerChangeInfo.Slicer.GetItem(levelMemberUniqueName);
                            
                            this.UpdateSlicerItemReferenceState(slicerItem, isReferenceExcluded);
                        }
                    }
                    catch (DeserializeException deserializeException)
                    {
                    }
                }

                if (this._waitSlicersReferenceUpdate == 0)
                {
                    this._taskFactory = null;
                    // this._updateSlicersReferenceState = false;
                    // this.RefreshGrid();
                }
            });
        }

        /// <summary>
        /// Sets slicer item selection state based on the result produced by execution of the MDX query.
        /// </summary>
        /// <param name="slicerItem">The slicer item whose selection state is updated.</param>
        /// <param name="isExcludedByReference">The value indicating whether the data item this slicer item represent is excluded from the result
        /// because of another slicer item is unchecked or because there is applied a filter</param>
        protected virtual void UpdateSlicerItemReferenceState(IPivotDataSlicerItem slicerItem, bool isExcludedByReference)
        {
            if (slicerItem != null)
            {
                bool isSelfUpdate = this._slicersCache.Count == 1;
                if (isSelfUpdate && !slicerItem.IsSelected)
                {
                    isExcludedByReference = false;
                }

                slicerItem.FilterSource.IsReferenceExcluded = isExcludedByReference;
            }
        }

        private void FillCellData(ICell[,] cells, CellData cellData)
        {
            int columnsCount = cells.GetLength(1);

            foreach (Cell cell in cellData.Cells)
            {
                // TODO: Optimize
                IEnumerable<string> value = from property in cell.Properties
                                            where property.Name == Cell.PropertyNameValue
                                            select property.Value;

                IEnumerable<string> formattedValue = from property in cell.Properties
                                                     where property.Name == Cell.PropertyNameFormattedValue
                                                     select property.Value;

                int columnNumber = cell.CellOrdinal % columnsCount;
                int rowNumber = cell.CellOrdinal / columnsCount;

                string valueObject = value.FirstOrDefault();
                string formattedValueObject = formattedValue.FirstOrDefault();

                double d;

                if (double.TryParse(valueObject, NumberStyles.Float, CultureInfo.InvariantCulture, out d))
                {
                    cells[rowNumber, columnNumber] = new Data.Base.Cell(d, formattedValueObject);
                }
                else
                {
                    cells[rowNumber, columnNumber] = new Data.Base.Cell(valueObject, formattedValueObject);
                }
            }
        }

        private int GetTuples(Axis axis)
        {
            if (axis == null)
            {
                return 0;
            }

            IEnumerable<Tuples> sets =
                from tuple in axis.SetTypes
                where tuple is Tuples
                select (Tuples)tuple;

            return sets.First().Children.Count();
        }

        private class SlicerChangeInfo
        {
            public IPivotDataSlicer Slicer { get; set; }
            public XmlaSoapMethodExecute Method { get; set; }
            public XmlaSoapWebClient<ExecuteResponseResult> Client { get; set; }
        }

        public event EventHandler<GetFilterSourcesCompletedEventArgs> GetFilterSourcesCompleted;

        IEnumerable<LabelFilterCondition> ISupportFilters.SupportedLabelConditions
        {
            get
            {
                return new List<LabelFilterCondition>()
                {
                    LabelFilterCondition.BeginsWith,
                    //LabelFilterCondition.Between,
                    LabelFilterCondition.Contains,
                    LabelFilterCondition.DoesNotBeginWith,
                    LabelFilterCondition.DoesNotContain,
                    LabelFilterCondition.DoesNotEndWith,
                    LabelFilterCondition.DoesNotEqual,
                    LabelFilterCondition.EndsWith,
                    LabelFilterCondition.Equals,
                    LabelFilterCondition.GreaterThan,
                    LabelFilterCondition.GreaterThanOrEqualTo,
                    LabelFilterCondition.LessThan,
                    LabelFilterCondition.LessThanOrEqualTo,
                    //LabelFilterCondition.NotBetween
                };
            }
        }

        IEnumerable<DateFilterConditions> ISupportFilters.SupportedDateConditions
        {
            get
            {
                return new List<DateFilterConditions>()
                {
                    //DateFilterConditions.After,
                    //DateFilterConditions.AfterOrEquals,
                    //DateFilterConditions.Before,
                    //DateFilterConditions.BeforeOrEquals,
                    //DateFilterConditions.Between,
                    //DateFilterConditions.DoesNotEqual,
                    //DateFilterConditions.Equals,
                    //DateFilterConditions.NotBetween
                };
            }
        }

        IEnumerable<ValueFilterCondition> ISupportFilters.SupportedValueConditions
        {
            get
            {
                return new List<ValueFilterCondition>()
                {
                    //ValueFilterCondition.Between,
                    ValueFilterCondition.DoesNotEqual,
                    ValueFilterCondition.Equals,
                    ValueFilterCondition.GreaterThan,
                    ValueFilterCondition.GreaterThanOrEqualTo,
                    ValueFilterCondition.LessThan,
                    ValueFilterCondition.LessThanOrEqualTo,
                    //ValueFilterCondition.NotBetween
                };
            }
        }

        IEnumerable<TopValueFilterCondition> ISupportFilters.SupportedTopValueConditions
        {
            get
            {
                return new List<TopValueFilterCondition>()
                {
                    TopValueFilterCondition.Items,
                    TopValueFilterCondition.Percent,
                    TopValueFilterCondition.Sum
                };
            }
        }

        /// <summary>
        /// A collection of level filters representing the current filter state of the underlying <see cref="IOlapViewModel"/>.
        /// </summary>
        IEnumerable<IFilterExpression> ISupportFilters.FilterExpressions
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the most bottom visible level for an hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns></returns>
        ILevel ISupportFilters.GetMostBottomVisibleLevelForHierarchy(IHierarchy hierarchy)
        {
            int index;
            Olap.ExecutionContext? executionContext;
            IFilterViewModel filterViewModel =
                this.GetFilterViewModelFromHierarchy(hierarchy, out index, out executionContext);
            if (filterViewModel == null || !executionContext.HasValue)
            {
                throw new ArgumentOutOfRangeException("hierarchy", "The specified hierarchy is out of range.");
            }

            IMdxAxis mdxAxis;
            if (executionContext.Value == ExecutionContext.Columns)
            {
                mdxAxis = this._columnsMdxAxis;
            }
            else
            {
                mdxAxis = this._rowsMdxAxis;
            }

            if (mdxAxis == null)
            {
                throw new ArgumentOutOfRangeException("hierarchy", "The specified hierarchy is out of range.");
            }

            IEnumerable<IMdxElement> mdxElements =
                mdxAxis.GetMdxSets().SelectMany(s => s.GetMdxElements().Where((e, i) => i == index));

            int maxLevel = 0;
            foreach (IMdxElement mdxElement in mdxElements)
            {
                MdxSingleElement element = mdxElement as MdxSingleElement;
                if (element != null)
                {
                    int elementDepth = element.MemberDepth;
                    if (element is MdxChildrenCollectionElement)
                    {
                        elementDepth++;
                    }

                    maxLevel = Math.Max(maxLevel, elementDepth);

                }
            }

            return hierarchy.Levels[maxLevel];
        }

        /// <summary>
        /// The state of <see cref="XmlaDataSource"/> instance related to execution of particular <see cref="Work"/>.
        /// </summary>
        public new class DataSourceState : DataSourceBase.DataSourceState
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
                SwitchAxisMemberResult switchAxisMemberResult) :
                base(rows, columns, filters, measures, measureListIndex, measureListLocation, rawResult, switchAxisMemberResult)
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
            /// A collection of level filters representing the current filter state of the underlying <see cref="IOlapViewModel"/>.
            /// </summary>
            public IEnumerable<IFilterExpression> FilterExpressions
            {
                get;
                protected internal set;
            }
        }
    }
}
