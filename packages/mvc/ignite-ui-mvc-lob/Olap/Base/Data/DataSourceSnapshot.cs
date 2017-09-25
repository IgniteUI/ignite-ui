using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Globalization;
using System.Linq;
using System.Reflection;
using System.Text;
using System.Threading;
using System.Xml.Serialization;
using Infragistics.Olap.Core;
using Infragistics.Olap.Data;
using System.Xml;
using System.IO;

namespace Infragistics.Olap
{
    /// <summary>
    /// A class that enables saving and restoring a specific state of a DataSourceBase object.
    /// </summary>
    // [xmlRoot(ROOT_ELEMENT_NAME)]
    internal class DataSourceSnapshot
    {
        #region Constants
        internal const string W3S_SCHEMA_INSTANCE = "http://www.w3.org/2001/XMLSchema-instance";
        internal const string W3S_SCHEMA = "http://www.w3.org/2001/XMLSchema";

        internal const string NULL_XML = "nil";
        internal const string TYPE_STRING = "type";
        internal const string TRUE_STRING = "true";
        internal const string FALSE_STRING = "false";
        internal const string STRING_XML_NAME = "string";
        internal const string LIST_OF_STRING_XML_NAME = "ArrayOfString";
        internal const string ROOT_ELEMENT_NAME = "DataSourceSnapshot";
        internal const string DATASOURCETYPE_XML_NAME = "DataSourceType";
        internal const string SERVER_URI_XML_NAME = "ServerUri";
        internal const string DATABASE_XML_NAME = "DataBase";
        internal const string CUBE_XML_NAME = "Cube";
        internal const string MEASURE_GROUP_XML_NAME = "MeasureGroup";
        internal const string ROW_HIERARCHIES_PROPERTY_XML_NAME = "Rows";
        internal const string COLUUMN_HIERARCHIES_PROPERTY_XML_NAME = "Columns";
        internal const string FILTER_HIERARCHIES_PROPERTY_XML_NAME = "Filters";
        internal const string SAVED_FILTER_VIEW_MODEL_XML_NAME = "FilterViewModel";
        internal const string MEASURES_PROPERTY_XML_NAME = "Measures";
        internal const string EXPANDED_ROW_MEMBERS_PROPERTY_XML_NAME = "ExpandedRowTupleMembers";
        internal const string EXPANDED_COLUMN_MEMBERS_PROPERTY_XML_NAME = "ExpandedColumnTupleMembers";
        internal const string EXPANDED_FILTER_MEMBERS_PROPERTY_XML_NAME = "ExpandedFilterMembers";
        internal const string NONSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME = "NonSelectedFilterMembers";
        internal const string NULLSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME = "NullSelectedFilterMembers";
        internal const string MEASURE_LIST_INDEX_PROPERTY_XML_NAME = "MeasureListIndex";
        internal const string MEASURE_LIST_LOCATION_PROPERTY_XML_NAME = "MeasureListLocation";
        internal const string DEFERRED_LAYOUT_UPDATE_PROPERTY_XML_NAME = "DefferedUpdate";
        internal const string ADVANCED_FILTER_GROUPS_PROPERTY_XML_NAME = "AdvancedFilters";
        internal const string SORT_DESCRIPTORS_XML_NAME = "SortDescriptors";
        internal const string LEVEL_SORT_DIRECTIONS = "SortedLevels";

        internal const string VALUE_XML_NAME = "Value";

        internal const string SAVED_FILTER_EXPRESSION_GROUP_XML = "SavedFilterExpressionGroup";
        internal const string OPERATOR_PROPERTY_XML = "Operator";
        internal const string GROUP_TYPE_XML = "GroupType";
        internal const string EXPRESSIONS_PROPERTY_XML = "Expressions";

        internal const string SAVED_TOP_VALUE_CONDITION_EXPRESSION_TYPE_NAME = "SavedTopValueConditionExpression";
        internal const string SAVED_VALUE_CONDITION_EXPRESSION_TYPE_NAME = "SavedValueConditionExpression";
        internal const string SAVED_LABEL_CONDITION_EXPRESSION_TYPE_NAME = "SavedLabelConditionExpression";

        internal const string LEVEL_UNIQUE_NAME_XML = "LevelUniqueName";
        internal const string CONDITION_XML = "Condition";
        internal const string HIERARCHY_UNIQUE_NAME_XML = "HierarchyUniqueName";
        internal const string MEASURE_NAME_XML = "MeasureName";
        internal const string IS_TOP_XML = "IsTop";
        #endregion

        #region Members
        protected DataSourceBase datasource;
        protected StringBuilder restoreErrors;
        private DateTime fillStart;
        // number of hierarchies remaining to be added
        private int remainingHierarchies;
        // After we create a filter view model from a saved hierarchy unique name we add it to this collection.
        // After all the filter view models are processed (their members expanded, selected and collapsed back again),
        // we add them to the grid's datasource's rows, columns and filters
        private List<IFilterViewModel> filterViewModelsToAdd;
        // number of active workers
        private int loadWorkersCount;
        // when restoring column members' expanded states, 
        // this variable holds the current index in the saved expanded members collection
        private int currentColumnTupleIndex;
        private int currentRowTupleIndex;
        //private Dictionary<ExecutionContext, List<string>> hierarchiesUniqueNames;

        private int activeFilterThreadCount = 0;
        private AsyncOperation _asyncOp;

        // DD - 2/6/2017 - TFS232158
        private object remainingHierarchiesLock = new object();
        private object activeFilterThreadCountLock = new object();
        private object loadWorkersCountLock = new object();
        private object endCreatingFiltersLock = new object();
        #endregion

        #region Constructor
        /// <summary>
        /// Initializes a new instance of the <see cref="DataSourceSnapshot" /> class.
        /// </summary>
        internal DataSourceSnapshot()
        {
            MeasureListIndex = -1;
            Rows = new List<SavedFilterViewModel>();
            Columns = new List<SavedFilterViewModel>();
            Filters = new List<SavedFilterViewModel>();
            Measures = new List<string>();
            RowMembersToExpand = new List<List<string>>();
            ColumnMembersToExpand = new List<List<string>>();
            AdvancedFilterExpressionGroups = new List<SavedFilterExpressionGroup>();
            SortDescriptors = new List<List<string>>();
            LevelSortDirections = new List<List<string>>();
        }

        #endregion // Constructor

        #region Properties

        #region Internal
        internal DataSourceType DataSourceType { get; set; }
        /// <summary>
        /// Gets or sets the selected database of the <see cref="DataSourceBase"/>.
        /// </summary>
        internal string DatabaseUniqueName { get; set; }
        /// <summary>
        /// Gets or sets the UniqueName for the selected <see cref="DataSourceBase.Cube"/>.
        /// </summary>
        internal string CubeUniqueName { get; set; }
        /// <summary>
        /// Gets or sets the UniqueName for the selected <see cref="DataSourceBase.MeasureGroup"/>.
        /// </summary>
        internal string MeasureGroupUniqueName { get; set; }
        /// <summary>
        /// Gets or sets list of the UniqueName strings for the saved row hierarchies.
        /// <seealso cref="IHierarchy.UniqueName"/>
        /// </summary>
        internal List<SavedFilterViewModel> Rows { get; set; }
        /// <summary>
        /// Gets or sets list of the UniqueName strings for the saved column hierarchies.
        /// <seealso cref="IHierarchy.UniqueName"/>
        /// </summary>
        internal List<SavedFilterViewModel> Columns { get; set; }
        /// <summary>
        /// Gets or sets list of the UniqueName strings for the saved filter hierarchies.
        /// <seealso cref="IHierarchy.UniqueName"/>
        /// </summary>
        internal List<SavedFilterViewModel> Filters { get; set; }
        /// <summary>
        /// Gets or sets list of the UniqueName strings for the saved measures.
        /// <seealso cref="IMeasure.UniqueName"/>
        /// </summary>
        internal List<string> Measures { get; set; }

        /// <summary>
        /// Gets or sets a list of lists of strings representing unique names of <see cref="IMember"/>s in a <see cref="ITuple"/>.
        /// </summary>
        /// <remarks>
        /// When restoring the snapshot, all <see cref="ITuple"/>s in the <see cref="IResult.RowAxis"/> are searched
        /// and the one with the members whose unique names match the saved ones has its last member expanded
        /// </remarks>
        internal List<List<string>> RowMembersToExpand { get; set; }
        /// <summary>
        /// Gets or sets a list of lists of strings representing unique names of <see cref="IMember"/>s in a <see cref="ITuple"/>.
        /// </summary>
        /// <remarks>
        /// When restoring the snapshot, all <see cref="ITuple"/>s in the <see cref="IResult.ColumnAxis"/> are searched
        /// and the one with the members whose unique names match the saved ones has its last member expanded
        /// </remarks>
        internal List<List<string>> ColumnMembersToExpand { get; set; }

        /// <summary>
        /// Gets or sets the saved <see cref="IMeasureListViewModel.Index"/> of the data source.
        /// </summary>
        internal int MeasureListIndex { get; set; }
        /// <summary>
        /// Gets or sets the saved <see cref="MeasureListLocation"/> of the data source.
        /// </summary>
        internal MeasureListLocation MeasureListLocation { get; set; }
        /// <summary>
        /// Gets or sets a value indicating whether DefferedLayoutUpdate is updated on the datasource.
        /// </summary>
        internal bool DeferedLayoutUpdate { get; set; }

        /// <summary>
        /// Gets or sets a list of <see cref="SavedFilterExpressionGroup"/> instances that contain the
        /// needed information to restore the <see cref="ISupportFilters.FilterExpressions"/> 
        /// of the data source if it supports filters.
        /// </summary>
        internal List<SavedFilterExpressionGroup> AdvancedFilterExpressionGroups { get; set; }

        /// <summary>
        /// Gets or sets the saved sort descriptors.
        /// The first element in each of the lists is the sort direction and the other 
        /// elements represent the unique names of the members of the sorted tuple.
        /// </summary>
        internal List<List<string>> SortDescriptors { get; set; }

        internal List<List<string>> LevelSortDirections { get; set; }
        #endregion

        #region Private

        // DD - 2/6/2017 - TFS232158
        #region LoadWorkersCount
        private int LoadWorkersCount
        {
            get
            {
                lock (this.loadWorkersCountLock)
                    return this.loadWorkersCount;
            }
        }
        #endregion // LoadWorkersCount

        // DD - 2/6/2017 - TFS232158
        #region ActiveFilterThreadCount
        private int ActiveFilterThreadCount
        {
            get
            {
                lock (this.activeFilterThreadCountLock)
                    return this.activeFilterThreadCount;
            }
        }
        #endregion // ActiveFilterThreadCount

        // DD - 2/6/2017 - TFS232158
        #region RemainingHierarchies
        private int RemainingHierarchies
        {
            get
            {
                lock (this.remainingHierarchiesLock)
                    return this.remainingHierarchies;
            }
        }
        #endregion // RemainingHierarchies

        #endregion

        #endregion // Properties

        #region Save Methods

        /// <summary>
        /// Saves the current state of the <paramref name="dataSource"/> to the data source snapshot.
        /// </summary>
        /// <param name="dataSource">The data source whose state will be saved.</param>
        internal void GetSnapshot(DataSourceBase dataSource)
        {
            datasource = dataSource;
            ClearSavedData();
            GetDataSourceType();
            GetDataSourceSpecificProperties(datasource);
            
            DeferedLayoutUpdate = datasource.DeferredLayoutUpdate;

            if (datasource.Cube == null)
            {
                return;
            }
            CubeUniqueName = dataSource.Cube.UniqueName;
            MeasureGroupUniqueName = datasource.MeasureGroup == null ? null : datasource.MeasureGroup.UniqueName;
            if (dataSource.MeasureListViewModel.Measures.Count > 1)
            {
                MeasureListIndex = dataSource.MeasureListViewModel.Index;
                MeasureListLocation = dataSource.MeasureListViewModel.MeasureListLocation;
            }

            SaveHierarchies(datasource.Rows, Rows);
            SaveHierarchies(datasource.Columns, Columns);
            SaveHierarchies(datasource.Filters, Filters);
            SaveMeasures(datasource.Measures, Measures);

            // save the necessary information about the expanded members 
            // by iterating the expanded header cells in rows and columns
            SaveExpandedMembers(dataSource.Result.RowAxis, RowMembersToExpand);
            SaveExpandedMembers(dataSource.Result.ColumnAxis, ColumnMembersToExpand);

            SaveAdvancedFilters();
            SaveSortDescriptors();
            SaveLevelSortDirections();
        }

        private void ClearSavedData()
        {
            DatabaseUniqueName = null;
            CubeUniqueName = null;
            MeasureGroupUniqueName = null;
            Rows.Clear();
            Columns.Clear();
            Filters.Clear();
            Measures.Clear();
            RowMembersToExpand.Clear();
            ColumnMembersToExpand.Clear();
            AdvancedFilterExpressionGroups.Clear();
            SortDescriptors.Clear();
            LevelSortDirections.Clear();
        }

        protected virtual void GetDataSourceType()
        {
            DataSourceType = DataSourceType.Flat;
        }
        
        protected virtual void GetDataSourceSpecificProperties(DataSourceBase dataSource)
        {
            
        }

        private static void SaveHierarchies(AreaItemsCollection areaItemsCollection, List<SavedFilterViewModel> destinationList)
        {
            foreach (IAreaItemViewModel item in areaItemsCollection)
            {
                IFilterViewModel FilterViewModel = item as IFilterViewModel;
                if (FilterViewModel != null)
                    destinationList.Add(new SavedFilterViewModel(FilterViewModel));
            }
        }

        private static void SaveMeasures(AreaItemsCollection areaItemsCollection, List<string> Measures)
        {
            foreach (IAreaItemViewModel item in areaItemsCollection)
            {
                IMeasureViewModel measureViewModel = item as IMeasureViewModel;
                if (measureViewModel != null)
                    Measures.Add(measureViewModel.Measure.UniqueName);
            }
        }

        private void SaveAdvancedFilters()
        {
            var filterableDataSource = datasource as ISupportFilters;
            if (filterableDataSource == null || filterableDataSource.FilterExpressions == null)
                return;

            var allFilterViewModels = datasource.Rows.Concat(datasource.Columns).Concat(datasource.Filters).Cast<IFilterViewModel>();

            var groups = filterableDataSource.FilterExpressions.Select(fe => fe.Group).Distinct().Cast<LogicalFilterExpressionGroup>();

            foreach (LogicalFilterExpressionGroup group in groups)
            {
                var newExpressionGroup = new SavedFilterExpressionGroup();
                newExpressionGroup.Operator = group.Operator;
                newExpressionGroup.GroupType = (group.Expressions[0] is LabelConditionExpression) ?
                    SavedFilterExpressionGroupType.LabelConditionGroup : SavedFilterExpressionGroupType.ValueConditionGroup;

                SaveFilterExpressionsForGroup(newExpressionGroup, group, allFilterViewModels);
                AdvancedFilterExpressionGroups.Add(newExpressionGroup);
            }
        }

        private static void SaveFilterExpressionsForGroup(
            SavedFilterExpressionGroup savedGroup,
            LogicalFilterExpressionGroup group,
            IEnumerable<IFilterViewModel> allFilterViewModels)
        {
            if (savedGroup.GroupType == SavedFilterExpressionGroupType.LabelConditionGroup)
            {
                foreach (var iFilterExpression in group.Expressions)
                {
                    var expression = iFilterExpression as LabelConditionExpression;
                    savedGroup.Expressions.Add(new SavedLabelConditionExpression()
                    {
                        Condition = expression.Condition.ToString(),
                        LevelUniqueName = expression.Level.UniqueName,
                        HierarchyUniqueName = expression.Level.ParentHierarchy.UniqueName,
                        Value = expression.Values[0]
                    });
                }
            }
            if (savedGroup.GroupType == SavedFilterExpressionGroupType.ValueConditionGroup)
            {
                foreach (var iFilterExpression in group.Expressions)
                {
                    if (iFilterExpression is ValueConditionExpression)
                    {
                        var expression = iFilterExpression as ValueConditionExpression;
                        savedGroup.Expressions.Add(new SavedValueConditionExpression()
                        {
                            Condition = expression.Condition.ToString(),
                            HierarchyUniqueName = expression.Level.ParentHierarchy.UniqueName,
                            LevelUniqueName = expression.Level.UniqueName,
                            Value = expression.Values[0],
                            MeasureName = expression.Measure.UniqueName
                        });
                    }
                    else
                    {
                        var expression = iFilterExpression as TopValueConditionExpression;
                        savedGroup.Expressions.Add(new SavedTopValueConditionExpression()
                        {
                            Condition = expression.Condition.ToString(),
                            IsTop = expression.IsTop,
                            HierarchyUniqueName = expression.Level.ParentHierarchy.UniqueName,
                            LevelUniqueName = expression.Level.UniqueName,
                            MeasureName = expression.Measure.UniqueName,
                            Value = expression.Value
                        });
                    }
                }
            }
        }

        private void SaveExpandedMembers(IResultAxis axis, List<List<string>> savedTuples)
        {
            axis.TupleResolver.CompleteRegisterPositions();
            List<string> parentList = new List<string>();
            this.GetExpandedMembersList(axis.TupleResolver.RootPositionInfo, savedTuples, parentList);
        }

        private void GetExpandedMembersList(PositionItemInfo<string, object> rootItem, List<List<string>> itemsList, List<string> parentList)
        {
            foreach (var item in rootItem.Values.OrderBy(pi => pi.PositionItemDepth))
            {
                List<string> childList = parentList.ToList();
                if (item.HierarchyKey != null)
                {
                    // childList.Add(item.Key.Substring(item.HierarchyKey.Length + 1));
                    childList.Add(item.Key);
                }
                else
                {
                    childList.Add(item.Key);
                }
                if (item.IsExpanded)
                {
                    itemsList.Add(childList.ToList());
                }

                if (item.Count > 0 || item.HierarchyKey == null)
                {
                    this.GetExpandedMembersList(item, itemsList, childList);
                }
            }
        }

        private void SaveSortDescriptors()
        {
            foreach (var sd in datasource.SortDescriptors)
            {
                var list = new List<string>();
                list.Add(sd.Value.ToString());
                list.AddRange(sd.Key.Members.Select(m => m.UniqueName));
                SortDescriptors.Add(list);
            }
        }

        private void SaveLevelSortDirections()
        {

            foreach (var kvp in datasource.LevelSortDirections)
            {
                this.LevelSortDirections.Add(new List<string>(2) { kvp.Key, kvp.Value.ToString() });
            }
        }
        #endregion Save Methods

        #region Restore Methods

        /// <summary>
        /// Begins the restoring the snapshot to the <paramref name="dataSource"/>.
        /// </summary>
        /// <param name="dataSource">The data source to which the snapshot will be resotred.</param>
        internal void BeginRestore(DataSourceBase dataSource)
        {
            datasource = dataSource;
            InitializeRestore();

            var continuation = new RunWorkerCompletedEventHandler((s, e) =>
            {
                if (datasource.Cube == null)
                {
                    OnRestoreCompleted(false);
                    //restoreErrors.AppendLine(GetResourceStringValueByKey("NoCubeSet"));
                    return;
                }

                // Enable deferred layout update so all restore procedures are executed at once,
                // Expanding of the members in the column and row hierarchies is done at the end with DeferredLayoutUpdate set to false
                datasource.DeferredLayoutUpdate = true;

                if (!string.IsNullOrEmpty(MeasureGroupUniqueName) && datasource.MeasureGroups != null && datasource.MeasureGroups.Count > 0)
                {
                    datasource.MeasureGroup = datasource.MeasureGroups[MeasureGroupUniqueName];
                }
                List<IHierarchy> allHierarchies = dataSource.Cube.Dimensions.SelectMany(pd => pd.Hierarchies).ToList();


                // TK TFS-193479. Due to limit for 2 connection at same time to server from one client we have to make request in series of 2
                // So now join all filters together.
                var allFilters = new List<string>();
                allFilters.AddRange(Rows.Select(h => h.HierarchyUniqueName).ToList());
                allFilters.AddRange(Columns.Select(h => h.HierarchyUniqueName).ToList());
                allFilters.AddRange(Filters.Select(h => h.HierarchyUniqueName).ToList());
                CreateFilterViewModelsFromSavedHierarchies(allFilters, allHierarchies);
                //CreateFilterViewModelsFromSavedHierarchies(Rows.Select(h => h.HierarchyUniqueName).ToList(), allHierarchies);
                //CreateFilterViewModelsFromSavedHierarchies(Columns.Select(h => h.HierarchyUniqueName).ToList(), allHierarchies);
                //CreateFilterViewModelsFromSavedHierarchies(Filters.Select(h => h.HierarchyUniqueName).ToList(), allHierarchies);

                RestoreAdvancedFilters(allHierarchies);
                if (allFilters.Count == 0)
                {
                    if (this.Measures.Count > 0)
                    {
                        AddMeasuresToDataSource();

                        // Subscribe for the result changed event. When raised the handler attached below trigger expanding of members
                        datasource.ResultChanged += DataSource_ResultChanged;
                        // When ready this will raise the ResultChanged event of the datasource
                        datasource.DeferredLayoutUpdate = false;
                    }
                    else
                    {
                        if (datasource.DeferredLayoutUpdate)
                        {
                            datasource.RefreshGrid();
                        }
                        OnRestoreCompleted(false);
                    }
                }
                else
                {
                    // Start expanding and selecting of the filter members for each of the created filter view models
                    foreach (var fvm in filterViewModelsToAdd)
                    {
                        ProcessFilterViewModel(fvm);
                    }
                }
            });

            RestoreDataSourceSpecificProperties(continuation);
        }

        private void InitializeRestore()
        {
            fillStart = DateTime.Now;
            remainingHierarchies = 0;
            currentRowTupleIndex = 0;
            currentColumnTupleIndex = 0;
            loadWorkersCount = 0;
            filterViewModelsToAdd = new List<IFilterViewModel>();
            restoreErrors = new StringBuilder();

            //clear and then load the saved row, column and filter hierarchies and then the saved measures
            datasource.Rows.Clear();
            datasource.Columns.Clear();
            datasource.Filters.Clear();
            datasource.Measures.Clear();
        }

        protected virtual void RestoreDataSourceSpecificProperties(RunWorkerCompletedEventHandler continuation)
        {
            // nothing special here, the xmla snapshot will restore database and cube here
            continuation.Invoke(null, null);
        }

        private void StartCreatingFilters(object dataParam)
        {
            object[] data = (object[])dataParam;
            List<string> savedHierarchyNames = (List<string>) data[0];
            List<IHierarchy> dataSourceHierarchies =(List<IHierarchy>) data[1];

            // DD - 2/6/2017 - TFS232158
            // We can set the remaining heirarchies directly here, because we haven't start the other threads yet.
            remainingHierarchies = savedHierarchyNames.Count;

            foreach (string value in savedHierarchyNames)
            {
                while (ActiveFilterThreadCount >= 2)
                {
                    Thread.Sleep(300);
                }

                IHierarchy hierarchy = dataSourceHierarchies.FirstOrDefault(h => h.UniqueName == value);
                if (hierarchy != null)
                {
                    this.IncrementActiveFiltersCount();

                    IFilterViewModel fvm = datasource.CreateFilterViewModel(hierarchy);
                    if (!fvm.IsLoadingMembers)
                    {
                        filterViewModelsToAdd.Add(fvm);
                        ProcessFilterViewModelMembers(fvm, new AsyncCompletedEventArgs(null, false, false));
                    }
                    else
                    {
                        fvm.LoadFilterMembersCompleted += ProcessFilterViewModelMembers;
                        filterViewModelsToAdd.Add(fvm);
                    }
                    // Add the filter view model to a collection to preserve the correct order.
                    // When all filter view models are created, we can start expanding/selecting their filter members.
                    // After the members of all filter view models are expanded/selected 
                    // we add the fvms to the datasource's columns, rows, filters.
                    //filterViewModelsToAdd.Add(fvm);
                }
                else
                {
                    lock (this.endCreatingFiltersLock)
                    {
                        this.DecrementRemainingHierarchies();

                        restoreErrors.AppendLine(string.Format(GetResourceStringValueByKey("HierarchyNotFound"), value));

                        EndCreatingFiltersIfNeeded(null);
                    }
                }
            }
        }

        // DD - 2/6/2017 - TFS232158
        // Encapsulated the logic here in a method since I need it called from multiple places now.
        private void EndCreatingFiltersIfNeeded(IFilterViewModel fvm)
        {
            if (this.ActiveFilterThreadCount == 0 && this.RemainingHierarchies == 0 && this.LoadWorkersCount == 0)
            {
                this._asyncOp.Post(ac =>
                {
                    // update data from ui thread
                    AddViewModelsToDataSource();

                    if (fvm != null)
                        // Subscribe for the result changed event. When raised the handler attached below trigger expanding of members
                        fvm.ViewModel.ResultChanged += DataSource_ResultChanged;
                    else
                        datasource.ResultChanged += DataSource_ResultChanged;

                    // When ready this will raise the ResultChanged event of the datasource
                    datasource.DeferredLayoutUpdate = false;
                }, null);
            }
        }

        // For each of the saved saved hierarchy unique names, create a filter view model
        private void CreateFilterViewModelsFromSavedHierarchies(List<string> savedHierarchyNames, List<IHierarchy> dataSourceHierarchies)
        {
            // TK TFS-193479 execute filter loading in separate thread where we can control how many requests to run against server
            _asyncOp = AsyncOperationManager.CreateOperation(null);
            var para = new object[]{savedHierarchyNames, dataSourceHierarchies};
            Thread tr = new Thread(this.StartCreatingFilters);
            tr.Start(para);
        }

        // If the filter view model members are loaded - directly calls the ProcessFilterViewModelMembers method,
        // otherwise attaches it as an event handler for the LoadFilterMembers event.
        private void ProcessFilterViewModel(IFilterViewModel fvm)
        {
            //if (fvm != null)
            //{
            //    if (fvm.IsLoadingMembers)
            //    {
            //        loadWorkersCount++;
            //        fvm.LoadFilterMembersCompleted += ProcessFilterViewModelMembers;
            //    }
            //    else
            //    {
            //        loadWorkersCount++;
            //        ProcessFilterViewModelMembers(fvm, new AsyncCompletedEventArgs(null, false, true));
            //    }
            //    remainingHierarchies--;
            //}
        }

        // Expanding and selecting the FilterViewModel members is done in a background thread
        private void ProcessFilterViewModelMembers(object sender, AsyncCompletedEventArgs e)
        {
            this.IncrementLoadWorkersCount();
            this.DecrementActiveFiltersCount();
            this.DecrementRemainingHierarchies();

            IFilterViewModel fvm = (IFilterViewModel)sender;
            // if the method was not called because the LoadFilterMembers event was raised, no need to unsubscribe from this event
            bool? isCalledByUser = e.UserState is bool ? (bool?)e.UserState : null;
            if (isCalledByUser != true)
                fvm.LoadFilterMembersCompleted -= ProcessFilterViewModelMembers;

            // Iterate through all filter members, expand them according to the saved values, 
            // select the members which were saved as selected and then collapse them back.
            // Expansion of members is later done in the ExpandRow/ColumnMembers methods
            BackgroundWorker worker = new BackgroundWorker();
            worker.DoWork += (s, a) =>
            {
                if (fvm.FilterMembers != null)
                {
                    //TODO optimize this:
                    var savedFilterViewModel = Rows.Concat(Columns).Concat(Filters).FirstOrDefault(sfvm => sfvm.HierarchyUniqueName == fvm.Hierarchy.UniqueName);
                    foreach (IFilterMember filterMember in fvm.FilterMembers)
                        ExpandFilterMembers(fvm, filterMember, savedFilterViewModel);

                    foreach (IFilterMember filterMember in fvm.FilterMembers)
                        SelectAndCollapseMembers(filterMember, savedFilterViewModel);
                }
            };

            worker.RunWorkerCompleted += (s, a) =>
            {
                lock (this.endCreatingFiltersLock)
                {
                    this.DecrementLoadWorkersCount();

                    EndCreatingFiltersIfNeeded(fvm);
                }
            };
            worker.RunWorkerAsync();
        }

        // this method adds all the filterViewModels whoose members are already expanded/selected to the grid's datasource
        // it then creates and adds measureViewModels for each of the saved measure unique names
        private void AddViewModelsToDataSource()
        {
            // restore the location and the index at which measure list item appears
            datasource.MeasureListLocation = this.MeasureListLocation;
            datasource.MeasureListIndex = this.MeasureListIndex;

            // Add the filterViewModels to the datasource of the grid
            foreach (var fvm in filterViewModelsToAdd)
            {
                if (Rows.Select(h => h.HierarchyUniqueName).Contains(fvm.Hierarchy.UniqueName))
                    datasource.Rows.Add(fvm);
                if (Columns.Select(h => h.HierarchyUniqueName).Contains(fvm.Hierarchy.UniqueName))
                    datasource.Columns.Add(fvm);
                if (Filters.Select(h => h.HierarchyUniqueName).Contains(fvm.Hierarchy.UniqueName))
                    datasource.Filters.Add(fvm);
            }

            AddMeasuresToDataSource();
            RestoreLevelSortDirections();
            //InitializeHierarchiesLists();
        }

        #region Commented Out
        //private void InitializeHierarchiesLists()
        //{

        //    hierarchiesUniqueNames = new Dictionary<ExecutionContext, List<string>>();
        //    hierarchiesUniqueNames.Add(ExecutionContext.Columns, new List<string>());
        //    hierarchiesUniqueNames.Add(ExecutionContext.Rows, new List<string>());

        //    for (int i = 0; i < datasource.Columns.Count; i++)
        //    {
        //        if (datasource.Columns[i] is IFilterViewModel)
        //        {
        //            hierarchiesUniqueNames[ExecutionContext.Columns].Add(((IFilterViewModel)datasource.Columns[i]).Hierarchy.UniqueName + '.');
        //        }
        //        if (datasource.Columns[i] is IMeasureListViewModel)
        //        {
        //            hierarchiesUniqueNames[ExecutionContext.Columns].Add(string.Empty);
        //        }

        //    }
        //    for (int i = 0; i < datasource.Rows.Count; i++)
        //    {
        //        if (datasource.Rows[i] is IFilterViewModel)
        //        {
        //            hierarchiesUniqueNames[ExecutionContext.Rows].Add(((IFilterViewModel)datasource.Rows[i]).Hierarchy.UniqueName + '.');
        //        }
        //        if (datasource.Rows[i] is IMeasureListViewModel)
        //        {
        //            hierarchiesUniqueNames[ExecutionContext.Rows].Add(string.Empty);
        //        }
        //    }

        //} 
        #endregion

        private void AddMeasuresToDataSource()
        {
            Measures.ForEach(measureUniqueName =>
            {
                var iMeasure = datasource.Cube.Measures.FirstOrDefault(m => m.UniqueName == measureUniqueName);
                if (iMeasure != null)
                {
                    IMeasureViewModel mvm = datasource.CreateMeasureViewModel(iMeasure);
                    datasource.Measures.Add(mvm);
                }
                else
                {
                    restoreErrors.AppendLine(string.Format(GetResourceStringValueByKey("MeasureNotFound"), measureUniqueName));
                }
            });
        }

        // In this event handler check if there are any more members of column/row hierarchies to be expanded.
        // If yes - call the respective method, if not - loading of the view has finished.
        // Note that the ExpandColumn/RowMembers methods will expand a member
        // When the expansion has finished the ResultChanged event on the data source will be raised again.
        private void DataSource_ResultChanged(object sender, System.ComponentModel.AsyncCompletedEventArgs e)
        {
            DataSourceBase dataSourceBase = (DataSourceBase)sender;
            dataSourceBase.ResultChanged -= DataSource_ResultChanged;

            if (currentColumnTupleIndex < ColumnMembersToExpand.Count)
            {
                ExpandTupleMember(ExecutionContext.Columns);
                return;
            }
            if (currentRowTupleIndex < RowMembersToExpand.Count)
            {
                ExpandTupleMember(ExecutionContext.Rows);
                return;
            }
            OnRestoreCompleted();
        }

        private void OnRestoreCompleted(bool hasHierarchies = true)
        {
            if (hasHierarchies)
            {
                RestoreFilterMembersExpansionStates();
                RestoreSortDescriptors();
            }
            datasource.DeferredLayoutUpdate = DeferedLayoutUpdate;
            // raise the RestoreCompleted event
            if (RestoreCompleted != null)
                RestoreCompleted(this, new DataSourceSnapshotRestoreCompletedEventArgs(DateTime.Now - fillStart, restoreErrors.ToString()));
        }

        // Recursive method that iterates through the children of a filter member 
        // and sets their IsExpanded property according to the saved values
        private void ExpandFilterMembers(IFilterViewModel filterViewModel, IFilterMember filterMember, SavedFilterViewModel savedFilterViewModel)
        {
            //var shortUniqueName = SavedFilterViewModel.GetShortUniqueName(filterMember);
            if (savedFilterViewModel.FilterMembersToExpand.Contains(filterMember.UniqueName) ||
                savedFilterViewModel.NullSelectedMembers.Contains(filterMember.UniqueName))
            {
                filterMember.IsExpanded = true;
            }
            else
            {
                filterMember.IsExpanded = false;
                return;
            }

            //use this event for syncronizing the otherwise async load of members
            ManualResetEvent manualResetEvent = null;

            EventHandler<AsyncCompletedEventArgs> handler =
                delegate(object sender, AsyncCompletedEventArgs args) { manualResetEvent.Set(); };

            if (filterViewModel.IsLoadingMembers) // if no members are being loaded, no need to use the manual reset event for waiting
            {
                manualResetEvent = new ManualResetEvent(false);
                filterViewModel.LoadFilterMembersCompleted += handler;
            }

            if (manualResetEvent != null)
            {
                manualResetEvent.WaitOne();
                filterViewModel.LoadFilterMembersCompleted -= handler;
            }

            foreach (IFilterMember fm in filterMember.FilterMembers)
                ExpandFilterMembers(filterViewModel, fm, savedFilterViewModel);
        }

        // Recursive method that iterates through the children of a filter member,
        // sets their IsSelected property according to the saved values.
        private void SelectAndCollapseMembers(IFilterMember filterMember, SavedFilterViewModel savedFilterViewModel)
        {
            if (filterMember.FilterMembers != null && filterMember.FilterMembers.Count > 0)
                foreach (IFilterMember subFilterMember in filterMember.FilterMembers)
                    SelectAndCollapseMembers(subFilterMember, savedFilterViewModel);

            if (savedFilterViewModel.FilterMembersToUnSelect.Contains(filterMember.UniqueName)) //SavedFilterViewModel.GetShortUniqueName(filterMember)))
            {
                filterMember.FilterSource.IsSelected = false;
            }
            filterMember.IsExpanded = false;
        }

        private void RestoreFilterMembersExpansionStates()
        {
            var allSavedFilterViewModels = Columns.Concat(Rows).Concat(Filters);
            foreach (var filterViewModel in filterViewModelsToAdd)
            {
                var savedFilterViewModel = allSavedFilterViewModels.FirstOrDefault(sfvm => sfvm.HierarchyUniqueName == filterViewModel.Hierarchy.UniqueName);
                if (savedFilterViewModel != null)
                {
                    foreach (var filterMember in filterViewModel.FilterMembers)
                    {
                        CollapsetMembers(filterMember, savedFilterViewModel.FilterMembersToExpand);
                    }
                }
            }
        }

        private void CollapsetMembers(IFilterMember filterMember, IList<string> savedFilterMembersToExpand)
        {
            if (filterMember.FilterMembers != null)
                foreach (IFilterMember subFilterMember in filterMember.FilterMembers)
                    CollapsetMembers(subFilterMember, savedFilterMembersToExpand);

            if (savedFilterMembersToExpand.Contains(filterMember.UniqueName))//SavedFilterViewModel.GetShortUniqueName(filterMember)))
            {
                filterMember.IsExpanded = true;
            }
            else
            {
                filterMember.IsExpanded = false;
            }
        }

        // Takes the next tuple info from the saved members, finds the corresponding tuple in the
        // result of the datasource and expands the saved member.
        private void ExpandTupleMember(ExecutionContext context)
        {
            bool isContextRows = context == ExecutionContext.Rows;
            int savedTuplesCount = isContextRows ? RowMembersToExpand.Count : ColumnMembersToExpand.Count;

            if (isContextRows)
            {
                if (savedTuplesCount == 0 || savedTuplesCount == currentRowTupleIndex)
                {
                    OnRestoreCompleted();
                    return;
                }
            }
            else // columns
            {
                if (savedTuplesCount == 0 || savedTuplesCount == currentColumnTupleIndex)
                {
                    ExpandTupleMember(ExecutionContext.Rows);
                    return;
                }
            }

            List<string> currentTuple = isContextRows ? RowMembersToExpand[currentRowTupleIndex] : ColumnMembersToExpand[currentColumnTupleIndex];
            int nextIndex = isContextRows ? ++currentRowTupleIndex : ++currentColumnTupleIndex;
            IResultAxis currentAxis = isContextRows ? datasource.Result.RowAxis : datasource.Result.ColumnAxis;

            currentAxis.TupleResolver.CompleteRegisterPositions();
            //var memberNames = new string[currentTuple.Count];
            //for (int i = 0; i < currentTuple.Count; i++)
            //{
            //    if (i == this.MeasureListIndex)
            //    {
            //        memberNames[i] = currentTuple[i];
            //        continue;
            //    }
            //    memberNames[i] = string.Concat(hierarchiesUniqueNames[context][i], currentTuple[i]);
            //}

            int tupleIndex = currentAxis.TupleResolver.RootPositionInfo.GetIndex(currentTuple.ToArray());

            if (tupleIndex == -1) // the tuple was not found
            {
                restoreErrors.AppendLine(String.Format(CultureInfo.InvariantCulture, GetResourceStringValueByKey("MemberExpansionError"), currentTuple.Last(), context));

                if (nextIndex > savedTuplesCount)
                {
                    if (!isContextRows) // No more column members to be expanded
                    {
                        ExpandTupleMember(ExecutionContext.Rows);
                    }
                    else // Expanding for both columns and rows has finished
                    {
                        OnRestoreCompleted();
                    }
                    return;
                }
                else
                {
                    ExpandTupleMember(context);
                }
            }
            else
            {
                ITuple resultTuple = currentAxis.Tuples[tupleIndex];
                IMember member = resultTuple.Members[currentTuple.Count - 1];

                // When the member is expanded ResultChanged will be raised by the data source
                // Subscribe for it in order to continue expanding members
                datasource.ResultChanged += DataSource_ResultChanged;
                datasource.SwitchAxisMember(member);
            }
        }

        private void RestoreAdvancedFilters(List<IHierarchy> allHierarchies)
        {
            var filterableDataSource = datasource as ISupportFilters;
            if (filterableDataSource == null && AdvancedFilterExpressionGroups.Count > 0)
            {
                restoreErrors.AppendLine(GetResourceStringValueByKey("ExcelStyleFiltersLoadingFailed"));
                return;
            }
            if (filterableDataSource == null || AdvancedFilterExpressionGroups.Count == 0)
            {
                return;
            }

            var filters = new List<IFilterExpression>();
            foreach (var savedGroup in this.AdvancedFilterExpressionGroups)
            {
                var group = new LogicalFilterExpressionGroup();
                group.Operator = savedGroup.Operator;

                RestoreFilterExpressionsForGroup(savedGroup, group, allHierarchies);

                foreach (var expression in group.Expressions)
                {
                    filters.Add(expression);
                }
            }
            filterableDataSource.FilterExpressions = filters;
        }

        private void RestoreFilterExpressionsForGroup(SavedFilterExpressionGroup savedGroup, LogicalFilterExpressionGroup newGroup, List<IHierarchy> allHierarchies)
        {
            if (savedGroup.GroupType == SavedFilterExpressionGroupType.LabelConditionGroup)
            {
                foreach (var savedExpression in savedGroup.Expressions)
                {
                    var expression = new LabelConditionExpression();
                    var savedLabelFilterExpression = savedExpression as SavedLabelConditionExpression;
                    expression.Condition = (LabelFilterCondition)Enum.Parse(typeof(LabelFilterCondition), savedLabelFilterExpression.Condition, true);
                    expression.Group = newGroup;
                    expression.Level = allHierarchies.FirstOrDefault(h => h.UniqueName == savedLabelFilterExpression.HierarchyUniqueName)
                        .Levels.FirstOrDefault(l => l.UniqueName == savedLabelFilterExpression.LevelUniqueName);
                    expression.Values = new List<string>() { savedLabelFilterExpression.Value };
                    newGroup.Expressions.Add(expression);
                }
                return;
            }

            var measures = datasource.Cube.Measures;

            if (savedGroup.GroupType == SavedFilterExpressionGroupType.ValueConditionGroup)
            {
                foreach (var savedExpression in savedGroup.Expressions)
                {
                    if (savedExpression is SavedTopValueConditionExpression)
                    {
                        var expression = new TopValueConditionExpression();
                        var savedTopValueFilterExpression = savedExpression as SavedTopValueConditionExpression;
                        expression.Condition = (TopValueFilterCondition)Enum.Parse(typeof(TopValueFilterCondition), savedTopValueFilterExpression.Condition, true);
                        expression.Group = newGroup;
                        expression.IsTop = savedTopValueFilterExpression.IsTop;
                        expression.Level = expression.Level = allHierarchies.FirstOrDefault(h => h.UniqueName == savedTopValueFilterExpression.HierarchyUniqueName)
                            .Levels.FirstOrDefault(l => l.UniqueName == savedTopValueFilterExpression.LevelUniqueName);
                        expression.Measure = measures.First(m => m.UniqueName == savedTopValueFilterExpression.MeasureName);
                        expression.Value = savedTopValueFilterExpression.Value;
                        newGroup.Expressions.Add(expression);
                    }
                    else
                    {
                        var expression = new ValueConditionExpression();
                        var savedValueFilterExpression = savedExpression as SavedValueConditionExpression;
                        expression.Condition = (ValueFilterCondition)Enum.Parse(typeof(ValueFilterCondition), savedValueFilterExpression.Condition, true);
                        expression.Group = newGroup;
                        expression.Level = expression.Level = allHierarchies.FirstOrDefault(h => h.UniqueName == savedValueFilterExpression.HierarchyUniqueName)
                            .Levels.FirstOrDefault(l => l.UniqueName == savedValueFilterExpression.LevelUniqueName);
                        expression.Measure = measures.First(m => m.UniqueName == savedValueFilterExpression.MeasureName);
                        expression.Values = new List<double>() { savedValueFilterExpression.Value };
                        newGroup.Expressions.Add(expression);
                    }
                }
            }
        }

        private void RestoreSortDescriptors()
        {
            var resolver = datasource.Result.ColumnAxis.TupleResolver;
            resolver.CompleteRegisterPositions();
            foreach (var savedDescriptor in SortDescriptors)
            {
                var members = new string[savedDescriptor.Count - 1];
                for (int i = 1; i < savedDescriptor.Count; i++)
                {
                    members[i - 1] = savedDescriptor[i];
                }

                int tupleIndex = resolver.RootPositionInfo.GetIndex(members);

                if (tupleIndex != -1)
                {
                    var sortDirection = (SortDirection)Enum.Parse(typeof(SortDirection), savedDescriptor[0], true);
                    datasource.SortDescriptors.Add(new KeyValuePair<ITuple, SortDirection>(datasource.Result.ColumnAxis.Tuples[tupleIndex], sortDirection));
                }
            }
            if (datasource.SortDescriptors.Count > 0)
            {
                datasource.RefreshGrid();
            }
        }

        private void RestoreLevelSortDirections()
        {
            // remove all current sortings

            datasource.LevelSortDirections.Clear();

            foreach (var listDirectionList in LevelSortDirections)
            {

                datasource.LevelSortDirections.Add(new KeyValuePair<string, ListSortDirection>(
                    listDirectionList[0],
                    (ListSortDirection)Enum.Parse(typeof(ListSortDirection),
                    listDirectionList[1], true)));
            }
        }
        #endregion Restore Methods

        #region XmlExporting

        #region Writting
        internal string ToXmlString()
        {
            StringBuilder sb = new StringBuilder();
            using (XmlWriter writer = XmlWriter.Create(sb, new XmlWriterSettings() { Indent = true }))
            {
                WriteXmlInformation(writer);
                writer.WriteEndDocument();
                writer.Flush();
            }
            return sb.ToString();
        }

        internal void ToXmlStream(Stream stream)
        {
            stream.SetLength(0);
            using (XmlWriter writer = XmlWriter.Create(stream, new XmlWriterSettings() { Encoding = new UnicodeEncoding(), Indent = true }))
            {
                WriteXmlInformation(writer);
                writer.WriteEndDocument();
                writer.Flush();
            }
        }

        private void WriteXmlInformation(XmlWriter writer)
        {
            AppendRootElement(writer);
            writer.WriteElementString(DATASOURCETYPE_XML_NAME, DataSourceType.ToString());

            if (DataSourceType == DataSourceType.Xmla)
            {
                if (DatabaseUniqueName != null)
                {
                    writer.WriteElementString(DATABASE_XML_NAME, DatabaseUniqueName);
                }
                if (CubeUniqueName != null)
                {
                    writer.WriteElementString(CUBE_XML_NAME, CubeUniqueName);
                }
                if (MeasureGroupUniqueName != null)
                {
                    writer.WriteElementString(MEASURE_GROUP_XML_NAME, MeasureGroupUniqueName);
                }
            }

            AppendListSavedFilterViewModels(ROW_HIERARCHIES_PROPERTY_XML_NAME, Rows, writer);
            AppendListSavedFilterViewModels(COLUUMN_HIERARCHIES_PROPERTY_XML_NAME, Columns, writer);
            AppendListSavedFilterViewModels(FILTER_HIERARCHIES_PROPERTY_XML_NAME, Filters, writer);

            AppendListOfStringPropertyXml(MEASURES_PROPERTY_XML_NAME, Measures, writer);

            AppendNestedListsOfStringPropertyXml(EXPANDED_ROW_MEMBERS_PROPERTY_XML_NAME, RowMembersToExpand, writer);
            AppendNestedListsOfStringPropertyXml(EXPANDED_COLUMN_MEMBERS_PROPERTY_XML_NAME, ColumnMembersToExpand, writer);

            if (MeasureListIndex != -1)
            {
                writer.WriteElementString(MEASURE_LIST_INDEX_PROPERTY_XML_NAME, MeasureListIndex.ToString());
                writer.WriteElementString(MEASURE_LIST_LOCATION_PROPERTY_XML_NAME, MeasureListLocation.ToString());
            }
            writer.WriteElementString(DEFERRED_LAYOUT_UPDATE_PROPERTY_XML_NAME, DeferedLayoutUpdate ? TRUE_STRING : FALSE_STRING);
            AppendAdvancedFiltersXml(writer);
            AppendNestedListsOfStringPropertyXml(SORT_DESCRIPTORS_XML_NAME, SortDescriptors, writer);
            AppendNestedListsOfStringPropertyXml(LEVEL_SORT_DIRECTIONS, LevelSortDirections, writer);
        }

        private void AppendRootElement(XmlWriter writer)
        {
            writer.WriteStartElement(ROOT_ELEMENT_NAME);
            //writer.WriteAttributeString("xmlns", "xsi", null, W3S_SCHEMA_INSTANCE);
            //writer.WriteAttributeString("xmlns", "xsd", null, W3S_SCHEMA);
        }

        private void AppendListSavedFilterViewModels(string elementName, List<SavedFilterViewModel> savedFilterViewModels, XmlWriter writer)
        {
            if (savedFilterViewModels.Count == 0)
            {
                return;
            }
            writer.WriteStartElement(elementName);
            foreach (var sfvm in savedFilterViewModels)
            {
                writer.WriteStartElement(SAVED_FILTER_VIEW_MODEL_XML_NAME);
                writer.WriteElementString(HIERARCHY_UNIQUE_NAME_XML, sfvm.HierarchyUniqueName);
                AppendListOfStringPropertyXml(EXPANDED_FILTER_MEMBERS_PROPERTY_XML_NAME, sfvm.FilterMembersToExpand, writer);
                AppendListOfStringPropertyXml(NONSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME, sfvm.FilterMembersToUnSelect, writer);
                AppendListOfStringPropertyXml(NULLSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME, sfvm.NullSelectedMembers, writer);
                writer.WriteEndElement();
            }
            writer.WriteEndElement();
        }

        private void AppendListOfStringPropertyXml(string elementName, List<string> strings, XmlWriter writer)
        {
            if (strings.Count == 0)
            {
                return;
            }
            writer.WriteStartElement(elementName);
            foreach (var s in strings)
            {
                writer.WriteElementString(STRING_XML_NAME, s);
            }
            writer.WriteEndElement();
        }

        private void AppendNestedListsOfStringPropertyXml(string elementName, List<List<string>> values, XmlWriter writer)
        {
            if (values.Count == 0)
            {
                return;
            }
            writer.WriteStartElement(elementName);
            foreach (var list in values)
            {
                AppendListOfStringPropertyXml(LIST_OF_STRING_XML_NAME, list, writer);
            }
            writer.WriteEndElement();
        }

        private void AppendAdvancedFiltersXml(XmlWriter writer)
        {
            if (AdvancedFilterExpressionGroups.Count == 0)
            {
                return;
            }
            writer.WriteStartElement(ADVANCED_FILTER_GROUPS_PROPERTY_XML_NAME);
            foreach (var group in AdvancedFilterExpressionGroups)
            {
                writer.WriteStartElement(SAVED_FILTER_EXPRESSION_GROUP_XML);
                writer.WriteElementString(OPERATOR_PROPERTY_XML, group.Operator.ToString());
                writer.WriteElementString(GROUP_TYPE_XML, group.GroupType.ToString());
                writer.WriteStartElement(EXPRESSIONS_PROPERTY_XML);
                foreach (var expression in group.Expressions)
                {
                    AppendFilterExpressionXml(expression, writer);
                }

                writer.WriteEndElement(); //expressions
                writer.WriteEndElement(); // group
            }
            writer.WriteEndElement();
        }

        private void AppendFilterExpressionXml(SavedFilterExpressionBase expression, XmlWriter writer)
        {
            //writer.WriteStartElement(SAVED_FILTER_EXPRESSION_BASE_XML);
            if (expression is SavedLabelConditionExpression)
            {
                writer.WriteStartElement(SAVED_LABEL_CONDITION_EXPRESSION_TYPE_NAME);
                writer.WriteElementString(VALUE_XML_NAME, ((SavedLabelConditionExpression)expression).Value);
            }
            bool isTopValueCondition = expression is SavedTopValueConditionExpression;
            if (isTopValueCondition)
            {
                var topValueExpression = (SavedTopValueConditionExpression)expression;
                writer.WriteStartElement(SAVED_TOP_VALUE_CONDITION_EXPRESSION_TYPE_NAME);
                writer.WriteElementString(VALUE_XML_NAME, (topValueExpression.Value.ToString()));
                writer.WriteElementString(MEASURE_NAME_XML, (topValueExpression.MeasureName));
                if (((SavedTopValueConditionExpression)expression).IsTop)
                {
                    writer.WriteElementString(IS_TOP_XML, TRUE_STRING);
                }
                else
                {
                    writer.WriteElementString(IS_TOP_XML, FALSE_STRING);
                }
            }
            if (expression is SavedValueConditionExpression && !isTopValueCondition)
            {
                var valueExpression = (SavedValueConditionExpression)expression;
                writer.WriteStartElement(SAVED_VALUE_CONDITION_EXPRESSION_TYPE_NAME);
                writer.WriteElementString(VALUE_XML_NAME, (valueExpression.Value.ToString()));
                writer.WriteElementString(MEASURE_NAME_XML, (valueExpression.MeasureName));
            }

            writer.WriteElementString(LEVEL_UNIQUE_NAME_XML, expression.LevelUniqueName);
            writer.WriteElementString(CONDITION_XML, expression.Condition);
            writer.WriteElementString(HIERARCHY_UNIQUE_NAME_XML, expression.HierarchyUniqueName);
            writer.WriteEndElement();
        }

        #endregion //Writting

        #region Reading
        // only call this method on new DataSourceSnapshotInstances, or clear the saved data first.
        internal void LoadXmlString(string savedState)
        {
            StringReader input = new StringReader(savedState);
            XmlReader reader = XmlReader.Create(input);
            while (reader.Read())
            {
                if (reader.NodeType == XmlNodeType.Element)
                {
                    ProcessCurrentElement(reader);
                }
            }
        }

        internal void LoadXmlStream(Stream stream)
        {
            XmlReader reader = XmlReader.Create(stream, new XmlReaderSettings() { IgnoreProcessingInstructions = true });
            while (reader.Read())
            {
                if (reader.NodeType == XmlNodeType.Element)
                {
                    ProcessCurrentElement(reader);
                }
            }
        }

        private void ProcessCurrentElement(XmlReader reader)
        {
            switch (reader.Name)
            {
                case ROOT_ELEMENT_NAME:
                    return;
                case DATASOURCETYPE_XML_NAME:
                    reader.Read();
                    DataSourceType = (DataSourceType)Enum.Parse(typeof(DataSourceType), reader.Value, true);
                    break;
                //case SERVER_URI_XML_NAME:
                //    reader.Read();
                //    ServerUri = reader.Value;
                //    break;
                case DATABASE_XML_NAME:
                    reader.Read();
                    DatabaseUniqueName = reader.Value;
                    break;
                case CUBE_XML_NAME:
                    reader.Read();
                    CubeUniqueName = reader.Value;
                    break;
                case MEASURE_GROUP_XML_NAME:
                    reader.Read();
                    MeasureGroupUniqueName = reader.Value;
                    break;
                case MEASURE_LIST_LOCATION_PROPERTY_XML_NAME:
                    reader.Read();
                    MeasureListLocation = (MeasureListLocation)Enum.Parse(typeof(MeasureListLocation), reader.Value, true);
                    break;
                case DEFERRED_LAYOUT_UPDATE_PROPERTY_XML_NAME:
                    reader.Read();
                    DeferedLayoutUpdate = bool.Parse(reader.Value);
                    break;
                case MEASURE_LIST_INDEX_PROPERTY_XML_NAME:
                    reader.Read();
                    MeasureListIndex = int.Parse(reader.Value);
                    break;
                case ROW_HIERARCHIES_PROPERTY_XML_NAME:
                    SetListOfSavedFilterViewModelProperty(reader, Rows);
                    break;
                case COLUUMN_HIERARCHIES_PROPERTY_XML_NAME:
                    SetListOfSavedFilterViewModelProperty(reader, Columns);
                    break;
                case FILTER_HIERARCHIES_PROPERTY_XML_NAME:
                    SetListOfSavedFilterViewModelProperty(reader, Filters);
                    break;
                case MEASURES_PROPERTY_XML_NAME:
                    SetListOfStringProperty(reader, Measures);
                    break;
                case EXPANDED_ROW_MEMBERS_PROPERTY_XML_NAME:
                    SetNestedListProperty(reader, RowMembersToExpand);
                    break;
                case EXPANDED_COLUMN_MEMBERS_PROPERTY_XML_NAME:
                    SetNestedListProperty(reader, ColumnMembersToExpand);
                    break;
                case ADVANCED_FILTER_GROUPS_PROPERTY_XML_NAME:
                    SetAdvancedFilters(reader);
                    break;
                case SORT_DESCRIPTORS_XML_NAME:
                    SetNestedListProperty(reader, SortDescriptors);
                    break;
                case LEVEL_SORT_DIRECTIONS:
                    SetNestedListProperty(reader, LevelSortDirections);
                    break;
                default:
                    break;
            }
        }

        private void SetListOfStringProperty(XmlReader reader, IList<string> destinationList)
        {
            var innerReader = reader.ReadSubtree();
            innerReader.Read(); // skip the current node and process all the strings
            while (innerReader.Read())
            {
                if (innerReader.NodeType == XmlNodeType.Element)
                {
                    innerReader.Read();
                    destinationList.Add(innerReader.Value);
                }
            }
            innerReader.Close();
        }

        private void SetNestedListProperty(XmlReader reader, IList<List<string>> destinationList)
        {
            var innerReader = reader.ReadSubtree();
            innerReader.Read(); // skip the current node and process all inner lists of strings
            while (innerReader.Read())
            {
                if (innerReader.NodeType == XmlNodeType.Element)
                {
                    var list = new List<string>();
                    SetListOfStringProperty(innerReader, list);
                    destinationList.Add(list);
                }
            }
            innerReader.Close();
        }

        private void SetListOfSavedFilterViewModelProperty(XmlReader reader, IList<SavedFilterViewModel> list)
        {
            var innerReader = reader.ReadSubtree();
            innerReader.Read();
            var sfvm = new SavedFilterViewModel();
            while (innerReader.Read())
            {
                if (innerReader.NodeType == XmlNodeType.Element)
                {
                    if (innerReader.Name == SAVED_FILTER_VIEW_MODEL_XML_NAME)
                    {
                        continue;
                    }

                    if (innerReader.Name == HIERARCHY_UNIQUE_NAME_XML)
                    {
                        innerReader.Read();
                        sfvm.HierarchyUniqueName = innerReader.Value;
                    }

                    if (innerReader.Name == EXPANDED_FILTER_MEMBERS_PROPERTY_XML_NAME)
                    {
                        SetListOfStringProperty(reader, sfvm.FilterMembersToExpand);
                    }
                    if (innerReader.Name == NONSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME)
                    {
                        SetListOfStringProperty(reader, sfvm.FilterMembersToUnSelect);
                    }
                    if (innerReader.Name == NULLSELECTED_FILTER_MEMBERS_PROPERTY_XML_NAME)
                    {
                        SetListOfStringProperty(reader, sfvm.NullSelectedMembers);
                    }
                }
                if (innerReader.NodeType == XmlNodeType.EndElement && innerReader.Name == SAVED_FILTER_VIEW_MODEL_XML_NAME)
                {
                    list.Add(sfvm);
                    sfvm = new SavedFilterViewModel();
                }
            }
            innerReader.Close();
        }

        private void SetAdvancedFilters(XmlReader reader)
        {
            var innerReader = reader.ReadSubtree();
            innerReader.Read(); // skip the current node and process the innner content
            var group = new SavedFilterExpressionGroup();
            int remainingPropertiesToSet = 3;
            while (innerReader.Read())
            {
                if (innerReader.NodeType == XmlNodeType.Element)
                {
                    switch (innerReader.Name)
                    {
                        case OPERATOR_PROPERTY_XML:
                            innerReader.Read();
                            group.Operator = (LogicalFilterExpressionGroupOperator)Enum.Parse(typeof(LogicalFilterExpressionGroupOperator), innerReader.Value, true);
                            remainingPropertiesToSet--;
                            break;
                        case GROUP_TYPE_XML:
                            innerReader.Read();
                            group.GroupType = (SavedFilterExpressionGroupType)Enum.Parse(typeof(SavedFilterExpressionGroupType), innerReader.Value, true);
                            remainingPropertiesToSet--;
                            break;
                        case EXPRESSIONS_PROPERTY_XML:
                            SetFilterExpressions(reader.ReadSubtree(), group.Expressions);
                            remainingPropertiesToSet--;
                            break;
                    }

                    if (remainingPropertiesToSet == 0)
                    {
                        remainingPropertiesToSet = 3;
                        AdvancedFilterExpressionGroups.Add(group);
                        group = new SavedFilterExpressionGroup();
                    }
                }
            }
            innerReader.Close();
        }

        private void SetFilterExpressions(XmlReader reader, IList<SavedFilterExpressionBase> expressions)
        {
            while (reader.Read())
            {
                if (reader.NodeType == XmlNodeType.Element)
                {
                    var expressionTypeName = reader.Name;
                    XmlReader innerReader;
                    switch (expressionTypeName)
                    {
                        case SAVED_LABEL_CONDITION_EXPRESSION_TYPE_NAME:
                            var labelConditionExpression = new SavedLabelConditionExpression();
                            innerReader = reader.ReadSubtree();
                            innerReader.Read(); //skip the root node
                            while (innerReader.Read())
                            {
                                if (innerReader.NodeType != XmlNodeType.Element)
                                {
                                    continue;
                                }
                                var elementName = innerReader.Name;
                                switch (elementName)
                                {
                                    case VALUE_XML_NAME:
                                        innerReader.Read();
                                        labelConditionExpression.Value = innerReader.Value;
                                        break;
                                    default:
                                        innerReader.Read();
                                        SetSavedFilterExpressionBaseProperty(labelConditionExpression, elementName, innerReader.Value);
                                        break;
                                }
                            }
                            innerReader.Close();
                            expressions.Add(labelConditionExpression);
                            break;
                        case SAVED_VALUE_CONDITION_EXPRESSION_TYPE_NAME:
                            var valueConditionExpression = new SavedValueConditionExpression();
                            innerReader = reader.ReadSubtree();
                            innerReader.Read(); //skip the root node
                            while (innerReader.Read())
                            {
                                if (innerReader.NodeType != XmlNodeType.Element)
                                {
                                    continue;
                                }
                                var elementName = innerReader.Name;
                                switch (elementName)
                                {
                                    case VALUE_XML_NAME:
                                        innerReader.Read();
                                        valueConditionExpression.Value = double.Parse(innerReader.Value);
                                        break;
                                    case MEASURE_NAME_XML:
                                        innerReader.Read();
                                        valueConditionExpression.MeasureName = innerReader.Value;
                                        break;
                                    default:
                                        innerReader.Read();
                                        SetSavedFilterExpressionBaseProperty(valueConditionExpression, elementName, innerReader.Value);
                                        break;
                                }
                            }
                            innerReader.Close();
                            expressions.Add(valueConditionExpression);
                            break;
                        case SAVED_TOP_VALUE_CONDITION_EXPRESSION_TYPE_NAME:
                            var topValueConditionExpression = new SavedTopValueConditionExpression();
                            innerReader = reader.ReadSubtree();
                            innerReader.Read(); //skip the root node
                            while (innerReader.Read())
                            {
                                if (innerReader.NodeType != XmlNodeType.Element)
                                {
                                    continue;
                                }
                                var elementName = innerReader.Name;
                                switch (elementName)
                                {
                                    case VALUE_XML_NAME:
                                        innerReader.Read();
                                        topValueConditionExpression.Value = double.Parse(innerReader.Value);
                                        break;
                                    case MEASURE_NAME_XML:
                                        innerReader.Read();
                                        topValueConditionExpression.MeasureName = innerReader.Value;
                                        break;
                                    case IS_TOP_XML:
                                        innerReader.Read();
                                        topValueConditionExpression.IsTop = bool.Parse(innerReader.Value);
                                        break;
                                    default:
                                        innerReader.Read();
                                        SetSavedFilterExpressionBaseProperty(topValueConditionExpression, elementName, innerReader.Value);
                                        break;
                                }
                            }
                            innerReader.Close();
                            expressions.Add(topValueConditionExpression);
                            break;
                    }
                }
            }
        }

        private void SetSavedFilterExpressionBaseProperty(SavedFilterExpressionBase expression, string propertyName, string value)
        {
            switch (propertyName)
            {
                case LEVEL_UNIQUE_NAME_XML:
                    expression.LevelUniqueName = value;
                    break;
                case CONDITION_XML:
                    expression.Condition = value;
                    break;
                case HIERARCHY_UNIQUE_NAME_XML:
                    expression.HierarchyUniqueName = value;
                    break;
                default:
                    break;
            }
        }
        #endregion
        #endregion // XmlExporting

        #region StringResourcesMethods

        protected internal virtual string GetResourceStringValueByKey(string key)
        {
            string resourceStringValue = SR.GetString(key);

            return resourceStringValue;
        }

        #endregion //StringResourcesMethods

        #region Thread Safe Methods

        // DD - 2/6/2017 - TFS232158
        #region IncrementActiveFiltersCount
        private void IncrementActiveFiltersCount()
        {
            lock (this.activeFilterThreadCountLock)
                this.activeFilterThreadCount++;
        }
        #endregion // IncrementActiveFiltersCount

        // DD - 2/6/2017 - TFS232158
        #region DecrementActiveFiltersCount
        private void DecrementActiveFiltersCount()
        {
            lock (this.activeFilterThreadCountLock)
                this.activeFilterThreadCount--;
        }
        #endregion // DecrementActiveFiltersCount

        // DD - 2/6/2017 - TFS232158
        #region IncrementLoadWorkersCount
        private void IncrementLoadWorkersCount()
        {
            lock (this.loadWorkersCountLock)
                this.loadWorkersCount++;
        }
        #endregion // IncrementLoadWorkersCount

        // DD - 2/6/2017 - TFS232158
        #region DecrementLoadWorkersCount
        private void DecrementLoadWorkersCount()
        {
            lock (this.loadWorkersCountLock)
                this.loadWorkersCount--;
        }
        #endregion // DecrementLoadWorkersCount

        // DD - 2/6/2017 - TFS232158
        #region DecrementRemainingHierarchies
        private void DecrementRemainingHierarchies()
        {
            lock (this.remainingHierarchiesLock)
                this.remainingHierarchies--;
        }
        #endregion // DecrementRemainingHierarchies

        #endregion

        /// <summary>
        /// Occurs when restoring the snapshot has completed.
        /// </summary>
        internal event EventHandler<DataSourceSnapshotRestoreCompletedEventArgs> RestoreCompleted;     
    }

    /// <summary>
    /// Stores data for restoring the <see cref="ISupportFilters.FilterExpressions"/> of an <see cref="ISupportFilters"/> instance.
    /// </summary>
    internal class SavedFilterExpressionGroup
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SavedFilterExpressionGroup" /> class.
        /// </summary>
        internal SavedFilterExpressionGroup()
        {
            this.Expressions = new List<SavedFilterExpressionBase>();
        }

        /// <summary>
        /// Gets or sets the <see cref="LogicalFilterExpressionGroupOperator"/> for the group.
        /// </summary>
        internal LogicalFilterExpressionGroupOperator Operator { get; set; }
        /// <summary>
        /// Gets a list of <see cref="SavedFilterExpressionBase"/> that belong to this group.
        /// </summary>
        internal List<SavedFilterExpressionBase> Expressions { get; private set; }
        /// <summary>
        /// Gets or sets the type of the group.
        /// </summary>
        /// <value>
        /// <see cref="SavedFilterExpressionGroupType.ValueConditionGroup"/> indicates
        /// a group containing saved <see cref="ValueConditionExpressionBase"/> expressions
        /// and <see cref="SavedFilterExpressionGroupType.LabelConditionGroup"/> indicates a group
        /// containing saved <see cref="LabelConditionExpression"/> expressions.
        /// </value>
        internal SavedFilterExpressionGroupType GroupType { get; set; }
    }

    /// <summary>
    /// A base class for saved filter expressions.
    /// </summary>
    internal abstract class SavedFilterExpressionBase
    {
        /// <summary>
        /// Gets or sets the unique name for the level for the expression in the <see cref="IHierarchy"/>.
        /// </summary>
        // [xmlElement(DataSourceSnapshot.LEVEL_UNIQUE_NAME_XML)]
        internal string LevelUniqueName { get; set; }
        /// <summary>
        /// Gets or sets a string representation of the condition.
        /// </summary>
        // [xmlElement(DataSourceSnapshot.CONDITION_XML)]
        internal string Condition { get; set; }
        /// <summary>
        /// Gets or sets the <see cref="IHierarchy.UniqueName"/> for which this saved filter expression.
        /// </summary>
        // [xmlElement(DataSourceSnapshot.HIERARCHY_UNIQUE_NAME_XML)]
        internal string HierarchyUniqueName { get; set; }
    }

    /// <summary>
    /// Contains the information needed to construct a <see cref="LabelConditionExpression"/>.
    /// </summary>
    internal class SavedLabelConditionExpression : SavedFilterExpressionBase
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SavedLabelConditionExpression" /> class.
        /// </summary>
        internal SavedLabelConditionExpression() { }
        /// <summary>
        /// Gets or sets the value for the condition.
        /// <seealso cref="LabelConditionExpression.Value"/>
        /// </summary>
        internal string Value { get; set; }
    }

    /// <summary>
    /// Contains the information needed to construct a <see cref="ValueConditionExpression"/>.
    /// </summary>
    internal class SavedValueConditionExpression : SavedFilterExpressionBase
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SavedValueConditionExpression" /> class.
        /// </summary>
        internal SavedValueConditionExpression() { }
        /// <summary>
        /// Gets or sets the <see cref="IMeasure.UniqueName"/> of the measure.
        /// </summary>
        internal string MeasureName { get; set; }
        /// <summary>
        /// Gets or sets the value for the condition expression.
        /// <seealso cref="ValueConditionExpression.Value"/>
        /// </summary>
        internal double Value { get; set; }
    }

    /// <summary>
    /// Contains the information needed to construct a <see cref="TopValueConditionExpression"/>.
    /// </summary>
    internal class SavedTopValueConditionExpression : SavedValueConditionExpression
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="SavedTopValueConditionExpression" /> class.
        /// </summary>
        internal SavedTopValueConditionExpression() { }
        /// <summary>
        /// Gets or sets a value indicating whether the condition expression is a top condition expression.
        /// <seealso cref="TopValueConditionExpression.IsTop"/>
        /// </summary>
        internal bool IsTop { get; set; }
    }

    internal class SavedFilterViewModel
    {
        internal SavedFilterViewModel()
        {
            FilterMembersToExpand = new List<string>();
            FilterMembersToUnSelect = new List<string>();
            NullSelectedMembers = new List<string>();
        }

        internal SavedFilterViewModel(IFilterViewModel fvm)
            : this()
        {
            this.HierarchyUniqueName = fvm.Hierarchy.UniqueName;
            foreach (var filterMember in fvm.FilterMembers)
            {
                SaveSubFilterTreeMembersStates(filterMember, false);
            }
        }

        internal string HierarchyUniqueName { get; set; }
        internal List<string> FilterMembersToExpand { get; set; }
        internal List<string> FilterMembersToUnSelect { get; set; }
        internal List<string> NullSelectedMembers { get; set; }

        private void SaveSubFilterTreeMembersStates(IFilterMember filterMember, bool hasCollapsedParent)
        {
            bool isCurrentCollapsedParent = hasCollapsedParent || !filterMember.IsExpanded;

            if (filterMember.IsExpanded && filterMember.FilterMembers.Count > 0 && !hasCollapsedParent)
            {
                FilterMembersToExpand.Add(filterMember.UniqueName);
            }

            if (filterMember.IsSelected == false && 
                (filterMember.ParentMember == null || !filterMember.ParentMember.IsSelected.HasValue))
            {
                FilterMembersToUnSelect.Add(filterMember.UniqueName);
            }
            else if (!filterMember.IsSelected.HasValue && isCurrentCollapsedParent)
            {
                NullSelectedMembers.Add(filterMember.UniqueName);
            }

            if (filterMember.FilterMembers != null && filterMember.FilterMembers.Count > 0 &&
                (filterMember.IsExpanded || filterMember.IsSelected != true))
            {
                foreach (IFilterMember subFilterMember in filterMember.FilterMembers)
                {
                    SaveSubFilterTreeMembersStates(subFilterMember, isCurrentCollapsedParent);
                }
            }
        }

        // returns the uniquename without the unique name of the hierarchy and the '.' after it
        //internal static string GetShortUniqueName(IFilterMember fm)
        //{
        //    return fm.UniqueName.Substring(fm.FilterViewModel.Hierarchy.UniqueName.Length + 1);
        //}
    }

    /// <summary>
    /// Used for specifying what kind of filter condition expressions a <see cref="SavedFilterExpressionGroup"/> contains.
    /// </summary>
    internal enum SavedFilterExpressionGroupType
    {
        ValueConditionGroup = 1,
        LabelConditionGroup = 2
    }

    internal enum DataSourceType
    {
        Xmla = 1,
        Flat = 2
    }
}
