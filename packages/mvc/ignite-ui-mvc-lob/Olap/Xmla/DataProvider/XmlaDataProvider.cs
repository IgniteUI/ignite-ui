using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.Threading.Tasks;
using System.Xml.Linq;
using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008;
using Cube = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Cube;
using Dimension = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Dimension;
using Hierarchy = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Hierarchy;
using Level = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Level;
using Measure = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Measure;
using Member = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Member;
using OlapSchema = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.OlapSchema;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using CubeType = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.CubeType;
using Database = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.Database;
using DimensionType = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.DimensionType;
using MeasureGroup = Infragistics.Olap.Data.Base.MeasureGroup;

using Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008;
using System.Collections.ObjectModel;
//using Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008;
//using Cell = Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008.Cell;
//using Hierarchy = Infragistics.Olap.Data.Base.Hierarchy;
//using Level = Infragistics.Olap.Data.Base.Level;
//using OlapSchema = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.OlapSchema;
//using ResultAxis = Infragistics.Olap.Data.Base.ResultAxis;
//using Tuple = Infragistics.Olap.Data.Base.Tuple;
//using Infragistics.Olap.Data.Xmla;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Responsible for generating the Model from XMLA source
    /// </summary>
    public class XmlaDataProvider : DataProviderBase
    {
        #region String constants
        protected const string SchemaCatalogsStringConstant = "DBSCHEMA_CATALOGS";
        protected const string SchemaCubesStringConstant = "MDSCHEMA_CUBES";
        protected const string RestrictionListStringConstant = "RestrictionList";
        protected const string PropertyListStringConstant = "PropertyList";
        protected const string CatalogNameStringConstant = "CATALOG_NAME";
        protected const string DataSourceInfoStringConstant = "DataSourceInfo";
        protected const string CatalogPropertyNameStringConstant = "Catalog";
        protected const string SchemaNameStringConstant = "SCHEMA_NAME";
        protected const string RowStringConstant = "row";
        protected const string CubeNameStringConstant = "CUBE_NAME";
        protected const string CubeCaptionStringConstant = "CUBE_CAPTION";
        protected const string DescriptionStringConstant = "DESCRIPTION";
        protected const string CubeTypeStringConstant = "CUBE_TYPE";
        protected const string LastDataUpdateStringConstant = "LAST_DATA_UPDATE";
        protected const string LastSchemaUpdateStringConstant = "LAST_SCHEMA_UPDATE";
        protected const string CubeStringConstant = "CUBE";
        protected const string DimensionStringConstant = "DIMENSION";
        protected const string SchemaDimensionsStringConstant = "MDSCHEMA_DIMENSIONS";
        protected const string SchemaMeasureGroupsStringConstant = "MDSCHEMA_MEASUREGROUPS";
        protected const string MeasureGroupNameStringConstant = "MEASUREGROUP_NAME";
        protected const string MeasureGroupCaptionStringConstant = "MEASUREGROUP_CAPTION";
        protected const string SchemaMeasureGroupDimensionsStringConstant = "MDSCHEMA_MEASUREGROUP_DIMENSIONS";
        protected const string DimensionNameStringConstant = "DIMENSION_NAME";
        protected const string DimensionUniqueNameStringConstant = "DIMENSION_UNIQUE_NAME";
        protected const string DimensionCaptionStringConstant = "DIMENSION_CAPTION";
        protected const string SchemaMeasuresStringConstant = "MDSCHEMA_MEASURES";
        protected const string MeasureNameStringConstant = "MEASURE_NAME";
        protected const string MeasureUniqueNameStringConstant = "MEASURE_UNIQUE_NAME";
        protected const string MeasureCaptionStringConstant = "MEASURE_CAPTION";
        protected const string MeasureAggregatorStringConstant = "MEASURE_AGGREGATOR";
        protected const string DimensionTypeStringConstant = "DIMENSION_TYPE";
        protected const string SchemaHierarchiesStringConstant = "MDSCHEMA_HIERARCHIES";
        protected const string HierarchyNameStringConstant = "HIERARCHY_NAME";
        protected const string HierarchyUniqueNameStringConstant = "HIERARCHY_UNIQUE_NAME";
        protected const string HierarchyCaptionStringConstant = "HIERARCHY_CAPTION";
        protected const string HierarchyOriginStringConstant = "HIERARCHY_ORIGIN";
        protected const string DefaultMemberStringConstant = "DEFAULT_MEMBER";
        protected const string AllMemberStringConstant = "ALL_MEMBER";
        protected const string LevelNameStringConstant = "LEVEL_NAME";
        protected const string LevelCaptionStringConstant = "LEVEL_CAPTION";
        protected const string LevelUniqueNameStringConstant = "LEVEL_UNIQUE_NAME";
        protected const string LevelNumberStringConstant = "LEVEL_NUMBER";
        protected const string LevelCardinalityStringConstant = "LEVEL_CARDINALITY";
        protected const string SchemaLevelsStringConstant = "MDSCHEMA_LEVELS";
        protected const string SchemaMembersStringConstant = "MDSCHEMA_MEMBERS";
        protected const string TreeOpStringConstant = "TREE_OP";
        protected const string MemberNameStringConstant = "MEMBER_NAME";
        protected const string MemberUniqueNameStringConstant = "MEMBER_UNIQUE_NAME";
        protected const string MemberCaptionStringConstant = "MEMBER_CAPTION";
        protected const string ParentUniqueNameStringConstant = "PARENT_UNIQUE_NAME";
        protected const string ChildrenCardinalityStringConstant = "CHILDREN_CARDINALITY";
        protected const string DefaultFormatStringConstant = "DEFAULT_FORMAT_STRING";
        protected const string HierarchyDisplayFolderStringConstant = "HIERARCHY_DISPLAY_FOLDER";
        protected const string ScopeStringConstant = "SCOPE";
        #endregion

        #region Members

        private readonly XmlaConnection _xmlaConnection;

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaDataProvider"/> class.
        /// </summary>
        /// <param name="connection">The connection should be of type <see cref="XmlaConnection" />.</param>
        public XmlaDataProvider(IOlapConnection connection)
        {
            this._xmlaConnection = connection as XmlaConnection;
            this._taskScheduler = TaskContinuationOptions.ExecuteSynchronously;
        }

        #endregion

        #region Events

        /// <summary>
        /// Occurs before the <see cref="IXmlaSoapMethod"/> is being constructed.
        /// </summary>
        public event EventHandler<InitXmlaMethodEventArgs> InitXmlaMethod;

        #endregion // Events

        #region Properties

        #region Public Properties

        #region ConnectionSettings
        /// <summary>
        /// Gets the connection settings that are needed for accessing the data source
        /// </summary>
        /// <value>The connection settings.</value>
        public override IConnectionSettings ConnectionSettings
        {
            get { return this._xmlaConnection.ConnectionSettings; }
        }

        #endregion // ConnectionSettings

        #region Connection
        /// <summary>
        /// Gets the connection.
        /// </summary>
        /// <value>The connection.</value>
        public XmlaConnection Connection
        {
            get
            {
                return this._xmlaConnection;
            }
        }
        #endregion // Connection

        #endregion // Public Properties

        #region Protected Properties

        #region XmlaConnectionSettings
        /// <summary>
        /// Gets the <see cref="XmlaConnectionSettings"/> instance used by this <see cref="XmlaDataProvider"/>.
        /// </summary>
        protected XmlaConnectionSettings XmlaConnectionSettings
        {
            get
            {
                return this.ConnectionSettings as XmlaConnectionSettings;
            }
        }

        #endregion // XmlaConnectionSettings

        #region DiscoverProperties
        /// <summary>
        /// Gets the collection of properties used when XMLA Discover method is executed.
        /// </summary>
        protected XmlaPropertiesCollection DiscoverProperties
        {
            get
            {
                return this.XmlaConnectionSettings.DiscoverProperties;
            }
        }

        #endregion // DiscoverProperties

        #endregion // Protected Properties

        #endregion // Properties

        #region Methods

        #region Public

        #region LoadSchemaAsync

        private TaskContinuationOptions _taskScheduler;
        /// <summary>
        /// Loads the schema asynchronously.
        /// </summary>
        public override void LoadSchemaAsync()
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            Task<IEnumerable<Olap.Core.Data.Catalog>> task = provider.DiscoverCatalogsAsync(properties, null);
            task.ContinueWith(this.XmlaServiceDiscoverSchemaCompleted, _taskScheduler);
        }

        #endregion // LoadSchemaAsync

        #region LoadCubesAsync

        /// <summary>
        /// Loads the cubes asynchronously.
        /// </summary>
        /// <param name="catalogName">The name of catalog cubes belong to.</param>
        public override void LoadCubesAsync(string catalogName)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);

            IList<KeyValueItem> restrictions = new List<KeyValueItem> { new KeyValueItem { Key = CubeRestrictions.CatalogName, Value = catalogName } };
            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, catalogName);
            Task<IEnumerable<Olap.Core.Data.Cube>> task = provider.DiscoverCubesAsync(properties, restrictions);
            task.ContinueWith(this.XmlaServiceDiscoverCubesCompleted, _taskScheduler);
        }

        #endregion // LoadCubesAsync

        #region LoadMeasuresAsync

        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill measures in.</param>
        public override void LoadMeasuresAsync(ICube cube)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);
            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = MeasureRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = MeasureRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.Measure>> task = provider.DiscoverMeasuresAsync(properties, restrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverMeasuresCompleted(t, (Cube)cube), 
                //TaskContinuationOptions.ExecuteSynchronously
                _taskScheduler);
        }

        #endregion // LoadMeasuresAsync

        #region LoadDimensionsAsync

        /// <summary>
        /// Loads the dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill dimensions in.</param>
        public override void LoadDimensionsAsync(ICube cube)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);

            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = DimensionRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = DimensionRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.Dimension>> task = provider.DiscoverDimensionsAsync(properties, restrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverDimensionsCompleted(t, (Cube)cube), 
                _taskScheduler);
        }

        #endregion // LoadDimensionsAsync

        #region LoadMeasureGroupDimensionsAsync

        /// <summary>
        /// Loads the measure group dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill groups in.</param>
        public override void LoadMeasureGroupDimensionsAsync(ICube cube)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);

            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = MeasureGroupDimensionConstants.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = MeasureGroupDimensionConstants.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.MeasureGroupDimension>> task = provider.DiscoverMeasureGroupDimensionsAsync(properties, restrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverMeasureGroupDimensionsCompleted(t, (Cube)cube), 
                //this._taskScheduler
                _taskScheduler);
        }

        #endregion // LoadMeasureGroupDimensionsAsync

        #region LoadMeasureGroupsAsync

        /// <summary>
        /// Loads the dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill dimensions in.</param>
        public override void LoadMeasureGroupsAsync(ICube cube)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);

            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = MeasureGroupRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = MeasureGroupRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.MeasureGroup>> task = provider.DiscoverMeasureGroupsAsync(properties, restrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverMeasureGroupsCompleted(t, (Cube)cube), 
                //this._taskScheduler
                _taskScheduler);
        }

        #endregion // LoadMeasureGroupsAsync

        #region LoadMembersAsync

        /// <summary>
        /// Loads the members and add them as a children to the level.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="level">The parent level.</param>
        public override void LoadMembersAsync(ICube cube, ILevel level)
        {
            Level levelToFill = level as Level;
            if (levelToFill == null)
            {
                return;
            }

            Dictionary<string, object> restrictions = new Dictionary<string, object>();
            restrictions.Add(LevelUniqueNameStringConstant, level.UniqueName);

            this.LoadMembersAsyncImpl(
                cube,
                levelToFill,
                restrictions);
        }

        /// <summary>
        /// Loads the members and add them as a children to the level.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="hierarchy">The parent level.</param>
        public override void LoadMembersAsync(ICube cube, IHierarchy hierarchy)
        {
            Hierarchy hierarchyToFill = hierarchy as Hierarchy;
            if (hierarchyToFill == null)
            {
                return;
            }

            Dictionary<string, object> restrictions = new Dictionary<string, object>();
            restrictions.Add(HierarchyUniqueNameStringConstant, hierarchy.UniqueName);

            this.LoadMembersAsyncImpl(
                cube,
                hierarchyToFill,
                restrictions);
        }

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="filterMember">The parent member.</param>
        public override void LoadMembersAsync(ICube cube, IFilterMember filterMember)
        {
            if (filterMember.DelayLoading)
            {
                filterMember.IsLoaded = true;
                this.OnLoadMembersCompleted(new AsyncCompletedEventArgs(null, false, filterMember));
                return;
            }

            // TK skip discovery for members. We will polulate them later in execute command
            Member parentMember = filterMember.Member as Member;
            int treeOpValue = 1;

            if (parentMember == null)
            {
                return;
            }

            Dictionary<string, object> restrictions = new Dictionary<string, object>();
            restrictions.Add(TreeOpStringConstant, treeOpValue);
            restrictions.Add(MemberUniqueNameStringConstant, parentMember.UniqueName);

            this.LoadMembersAsyncImpl(
                cube,
                filterMember,
                restrictions);
        }


        private void QueryUpdateSlicersState_RequestCompleted(object sender, RequestCompletedEventArgs<ExecuteResponseResult> e)
        {
            if (!e.Cancelled && e.Result != null)
            {
                //SlicerChangeInfo slicerChangeInfo = (SlicerChangeInfo)e.UserState;
                //XmlaSoapWebClient<ExecuteResponseResult> slicerClient;
                //if (!this._slicerQueryUpdateClients.TryGetValue(slicerChangeInfo.Slicer, out slicerClient))
                //{
                //    return;
                //}

                XmlaSoapWebClient<ExecuteResponseResult> requestClient = (XmlaSoapWebClient<ExecuteResponseResult>)sender;
                //if (requestClient != slicerClient)
                //{
                //    return;
                //}
                //this._slicerQueryUpdateClients.Remove(slicerChangeInfo.Slicer);

                XElement returnedXml = e.Result.Return;

                try
                {
                    var axes = Deserializer.GetAxes(returnedXml);
                    var cellData = Deserializer.GetCellData(returnedXml);
                    var columnAxis = axes.AxesCollection.ElementAt(0);
                    var rowAxis = axes.AxesCollection.ElementAt(1);
                    int columnsCount = 2;
                    int rowsCount = cellData.Cells.Count() / columnsCount;
                    var members = new List<Infragistics.Olap.Core.Data.Member>();

                    int index = 0;
                    //var member = new Infragistics.Olap.Core.Data.Member();
                    //foreach (Cell cell in cellData.Cells)
                    //{
                    //    // TODO: Optimize
                    //    IEnumerable<string> value = from property in cell.Properties
                    //                                where property.Name == Cell.PropertyNameValue
                    //                                select property.Value;

                    //    IEnumerable<string> formattedValue = from property in cell.Properties
                    //                                         where property.Name == Cell.PropertyNameFormattedValue
                    //                                         select property.Value;
                    //    if(index%columnsCount)
                    //    {
                    //         member = new Infragistics.Olap.Core.Data.Member()
                    //    }
                    //    member.CatalogName = value;

                    //}

                    var cells = cellData.Cells as List<Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008.Cell>;
                    for (int rowIndex = 0; rowIndex < rowsCount; rowIndex++ )
                    {
                        var cellOffset = rowIndex * columnsCount;
                        var cell = cells[cellOffset];

                        IEnumerable<string> value = from property in cell.Properties
                                                    where property.Name == Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008.Cell.PropertyNameValue
                                                    select property.Value;

                        var member = new Infragistics.Olap.Core.Data.Member()
                        {
                            CatalogName = cells[cellOffset].Properties.ElementAt(0).Value,
                            CubeName = cells[cellOffset + 1].Properties.ElementAt(0).Value,
                            //DimensionUniqueName = cellData.Cells[cellOffset],
                            //HierarchyUniqueName = cellData.Cells[cellOffset],
                            //LevelUniqueName = cellData.Cells[cellOffset],
                            //LevelDepth = int.Parse(levelDepth),
                            //Name = cellData.Cells[cellOffset],
                            //UniqueName = cellData.Cells[cellOffset],
                            ////MemberType = (MemberType)int.Parse(memberTypeValue),
                            //Caption = cellData.Cells[cellOffset],
                            ////ChildrenCardinality = int.Parse(childrenCardinality),
                            //Description = cellData.Cells[cellOffset],
                            //ParentUniqueName = cellData.Cells[cellOffset],
                            ////Scope = scope == null ? nullValue : (int?)int.Parse(scope),
                            ////ParentLevel = string.IsNullOrEmpty(parentLevelValue) ? 0 : int.Parse(parentLevelValue)
                        };

                        members.Add(member);
                    }
                        //foreach (Cell cell in cellData.Cells)
                        //{
                        //    // TODO: Optimize
                        //    IEnumerable<string> value = from property in cell.Properties
                        //                                where property.Name == Cell.PropertyNameValue
                        //                                select property.Value;

                        //    IEnumerable<string> formattedValue = from property in cell.Properties
                        //                                         where property.Name == Cell.PropertyNameFormattedValue
                        //                                         select property.Value;

                        //    int columnNumber = cell.CellOrdinal % columnsCount;
                        //    int rowNumber = cell.CellOrdinal / columnsCount;

                        //    string valueObject = value.FirstOrDefault();
                        //    string formattedValueObject = formattedValue.FirstOrDefault();

                        //    double d;

                        //    if (double.TryParse(valueObject, NumberStyles.Float, CultureInfo.InvariantCulture, out d))
                        //    {
                        //        cells[rowNumber, columnNumber] = new Data.Base.Cell(d, formattedValueObject);
                        //    }
                        //    else
                        //    {
                        //        cells[rowNumber, columnNumber] = new Data.Base.Cell(valueObject, formattedValueObject);
                        //    }
                        //}

                    //int resultColumnsCount = this.GetTuples(columnAxis);
                    //int resultRowsCount = this.GetTuples(rowAxis);

                    //ICell[,] cells = new ICell[resultRowsCount, resultColumnsCount];
                    //this.FillCellData(cells, cellData);

                    //for (int i = 0; i < resultRowsCount; i++)
                    //{
                    //    string levelMemberUniqueName = cells[i, 0].FormattedValue;
                    //    bool isReferenceExcluded = (double)cells[i, 1].Value == 0 ? true : false;

                    //    //IPivotDataSlicerItem slicerItem = slicerChangeInfo.Slicer.Items.Where(si => si.FilterSource.Member.UniqueName == levelMemberUniqueName).FirstOrDefault();
                    //    //this.UpdateSlicerItemReferenceState(slicerItem, isReferenceExcluded);
                    //}
                    Cube cube = null;
                    TaskCompletionSource<IEnumerable<Infragistics.Olap.Core.Data.Member>> tcs = new TaskCompletionSource<IEnumerable<Infragistics.Olap.Core.Data.Member>>();
                    tcs.SetResult(members);
                    this.XmlaServiceDiscoverMembersCompleted(tcs.Task, (Cube)cube, e.UserState);

                }
                catch (DeserializeException deserializeException)
                {
                }
            }
        }

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="member">The parent member.</param>
        public override void LoadMembersAsync(ICube cube, IMember member)
        {
            Member parentMember = member as Member;
            if (parentMember == null)
            {
                return;
            }

            Dictionary<string, object> restrictions = new Dictionary<string, object>();
            restrictions.Add(TreeOpStringConstant, 1);
            restrictions.Add(MemberUniqueNameStringConstant, parentMember.UniqueName);

            this.LoadMembersAsyncImpl(
                cube,
                parentMember,
                restrictions);
        }

        #endregion // LoadMembersAsync

        #region LoadKpisAsync

        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill measures in.</param>
        public override void LoadKpisAsync(ICube cube)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);
            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = MeasureRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = MeasureRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.Kpi>> task = provider.DiscoverKpisAsync(properties, restrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverKpisCompleted(t, (Cube)cube),
                //TaskContinuationOptions.ExecuteSynchronously
                _taskScheduler);
        }

        #endregion // LoadKpisAsync

        #endregion // Public

        #region Protected

        protected void OnInitXmlaMethod(IXmlaSoapMethod method)
        {
            InitXmlaMethodEventArgs initMethodArgs = new InitXmlaMethodEventArgs(method);
            if (this.InitXmlaMethod != null)
            {
                this.InitXmlaMethod(this, initMethodArgs);
            }
        }

        #region AddKeyPerformanceIndicator

        /// <summary>
        /// Adds the key performance indicator to cube KPI's collection
        /// </summary>
        /// <param name="cube">The cube in which the KPI will be added.</param>
        /// <param name="keyPerformanceIndicator">The key performance indicator.</param>
        protected static void AddKeyPerformanceIndicator(Cube cube, KeyPerformanceIndicator keyPerformanceIndicator)
        {
            cube.KeyPerformanceIndicatorsCollection.Add(keyPerformanceIndicator);
        }

        #endregion // AddKeyPerformanceIndicator

        #region AddDatabase

        /// <summary>
        /// Adds the database to schema.
        /// </summary>
        /// <param name="schema">The schema.</param>
        /// <param name="database">The database.</param>
        protected static void AddDatabase(OlapSchema schema, Infragistics.Olap.Data.Xmla.IDatabase database)
        {
            schema.DatabasesCollection.Add(database);
        }

        #endregion // AddDatabase

        #endregion // Protected

        #region Private

        private void EnsureCatalogNameProperty(XmlaSoapMethod method, string catalogName)
        {
            if (!method.Properties.Contains(CatalogPropertyNameStringConstant))
            {
                method.Properties.Add(new XmlaQueryProperty(CatalogPropertyNameStringConstant, catalogName));
            }
        }

        private void EnsureCatalogNameProperty(IList<KeyValueItem> properties, string catalogName)
        {
            KeyValueItem keyValueItem = properties.FirstOrDefault(p => p.Key == CatalogPropertyNameStringConstant);
            if (keyValueItem == null)
            {
                properties.Add(new KeyValueItem {Key = CatalogPropertyNameStringConstant, Value = catalogName});
            }
        }

        #region StringOrNull

        private static string StringOrNull(XElement element)
        {
            return element == null ? null : (string)element;
        }

        #endregion // StringOrNull

        #region StringOrEmpty

        private static string StringOrEmpty(XElement element)
        {
            return element == null ? string.Empty : (string)element;
        }

        #endregion // StringOrEmpty

        #region DateTimeOrDeafult

        private static DateTime DateTimeOrDeafult(XElement element, DateTime defaultDateTime)
        {
            return element == null ? defaultDateTime : (DateTime)element;
        }

        #endregion // DateTimeOrDeafult

        #region IntValue

        private static int IntValue(XElement element)
        {
            return element == null ? 0 : (int)element;
        }

        #endregion // IntValue

        private static string EnumValue(XElement element, int enumDefault)
        {
            return element == null ? enumDefault.ToString() : (string)element;
        }

        #region LoadMembersAsyncImpl

        private void LoadMembersAsyncImpl(ICube cube, object userState, IDictionary<string, object> restrictions)
        {
            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);
            IList<KeyValueItem> providerRestrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = MeasureRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = MeasureRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            // add additional restrictions
            foreach (var item in restrictions)
            {
                providerRestrictions.Add(new KeyValueItem {Key = item.Key, Value = item.Value.ToString()});
            }

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.Member>> task = provider.DiscoverMembersAsync(properties, providerRestrictions);
            task.ContinueWith((t) => this.XmlaServiceDiscoverMembersCompleted(t, (Cube)cube, userState), _taskScheduler);

            //TaskCompletionSource<IEnumerable<Infragistics.Olap.Core.Data.Member>> tcs = new TaskCompletionSource<IEnumerable<Infragistics.Olap.Core.Data.Member>>();
            //tcs.SetResult(new List<Infragistics.Olap.Core.Data.Member>());
            //this.XmlaServiceDiscoverMembersCompleted(tcs.Task, (Cube)cube, userState);

        }

        #endregion // LoadMembersAsyncImpl

        #region XmlaServiceDiscoverSchemaCompleted

        private void XmlaServiceDiscoverSchemaCompleted(Task<IEnumerable<Olap.Core.Data.Catalog>> task)
        {
            OlapSchema schema = new OlapSchema();
            if (!task.IsFaulted && !task.IsCanceled)
            {
                foreach (Olap.Core.Data.Catalog coreObject in task.Result)
                {
                    Database database =
                        new Database(coreObject.Name, coreObject.UniqueName, coreObject.Caption, coreObject.Description);
                    AddDatabase(schema, database);
                }
            }

            this.OnLoadSchemaCompleted(new LoadSchemaCompletedEventArgs(schema, task.Exception, task.IsCanceled, schema));
        }

        #endregion // XmlaServiceDiscoverSchemaCompleted

        #region XmlaServiceDiscoverCubesCompleted

        private void XmlaServiceDiscoverCubesCompleted(Task<IEnumerable<Olap.Core.Data.Cube>> task)
        {
            OlapSchema schema = new OlapSchema();
            if (!task.IsFaulted && !task.IsCanceled)
            {
                ClearCubes(schema);
                foreach (Olap.Core.Data.Cube coreObject in task.Result)
                {
                    Cube cube = new Cube(
                        coreObject.Name,
                        coreObject.Caption,
                        coreObject.Description,
                        (CubeType)coreObject.CubeType,
                        coreObject.CatalogName,
                        coreObject.LastProcessed,
                        coreObject.LastUpdated);
                    AddCube(schema, cube);
                }
            }

            this.OnLoadCubesCompleted(new LoadCubesCompletedEventArgs(schema, task.Exception, task.IsCanceled, schema));
        }

        #endregion // XmlaServiceDiscoverCubesCompleted

        #region XmlaServiceDiscoverMeasuresCompleted

        private void XmlaServiceDiscoverMeasuresCompleted(Task<IEnumerable<Olap.Core.Data.Measure>> task, Cube cube)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {                
                foreach (Olap.Core.Data.Measure coreObject in task.Result)
                {
                    Measure measure =
                        new Measure(
                            coreObject.Name,
                            coreObject.UniqueName,
                            coreObject.Caption,
                            coreObject.Description,
                            coreObject.DefaultFormatString,
                            coreObject.MeasureGroupName,
                            (AggregatorType)coreObject.AggregatorType);

                    measure.MeasureDisplayFolder = coreObject.MeasureDisplayFolder;
                    AddMeasure(cube, measure);
                }
            }

            this.OnLoadMeasuresCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, cube));
        }

        #endregion // XmlaServiceDiscoverMeasuresCompleted

        #region XmlaServiceDiscoverDimensionsCompleted

        private void XmlaServiceDiscoverDimensionsCompleted(Task<IEnumerable<Olap.Core.Data.Dimension>> task, Cube cube)
        {
            if (task.IsFaulted || task.IsCanceled)
            {
                this.OnLoadDimensionsCompleted(new AsyncCompletedEventArgs(null, task.IsCanceled, cube));
                return;
            }

            foreach (Olap.Core.Data.Dimension coreObject in task.Result)
            {
                Dimension dimension =
                    new Dimension(
                        coreObject.Name,
                        coreObject.UniqueName,
                        coreObject.Caption,
                        coreObject.Description,
                        (DimensionType)coreObject.DimensionType);

                if (dimension.DimensionType != DimensionType.Measure)
                {
                    AddDimension(cube, dimension);
                }
                else
                {
                    cube.MeasureDimension = dimension;
                }
            }

            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);
            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = HierarchyRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = HierarchyRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName); 
            Task<IEnumerable<Olap.Core.Data.Hierarchy>> loadHierarchiesTask = provider.DiscoverHierarchiesAsync(properties, restrictions);
            loadHierarchiesTask.ContinueWith((t) => this.XmlaServiceDiscoverHierarchiesCompleted(t, cube), 
                //TaskContinuationOptions.ExecuteSynchronously
                _taskScheduler);
        }

        #endregion // XmlaServiceDiscoverDimensionsCompleted

        #region XmlaServiceDiscoverMeasureGroupDimensionsCompleted

        private void XmlaServiceDiscoverMeasureGroupDimensionsCompleted(Task<IEnumerable<Olap.Core.Data.MeasureGroupDimension>> task, Cube cube)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {
                foreach (MeasureGroupDimension coreObject in task.Result)
                {
                    MeasureGroupDimension dimension = new MeasureGroupDimension
                                                    {
                                                        DimensionUniqueName = coreObject.DimensionUniqueName,
                                                        MeasureGroupName = coreObject.MeasureGroupName
                                                    };

                    AddMeasureGroupDimensions(cube, dimension.MeasureGroupName, dimension.DimensionUniqueName);
                }
            }

            this.OnLoadMeasureGroupDimensionsCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, cube));
        }

        #endregion // XmlaServiceDiscoverMeasureGroupDimensionsCompleted

        #region XmlaServiceDiscoverMeasureGroupsCompleted

        private void XmlaServiceDiscoverMeasureGroupsCompleted(Task<IEnumerable<Olap.Core.Data.MeasureGroup>> task, Cube cube)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {
                if (task.Result.Count() > 0)
                {
                    AddMeasureGroup(cube, MeasureGroup.AllMeasureGroup);                    
                }

                foreach (Olap.Core.Data.MeasureGroup coreObject in task.Result)
                {
                    MeasureGroup measureGroup = new MeasureGroup(coreObject.Name, coreObject.Caption, coreObject.Description);
                    AddMeasureGroup(cube, measureGroup);
                }
            }

            this.OnLoadMeasureGroupsCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, cube));
        }

        #endregion // XmlaServiceDiscoverMeasureGroupsCompleted

        #region XmlaServiceDiscoverHierarchiesCompleted

        private void XmlaServiceDiscoverHierarchiesCompleted(Task<IEnumerable<Olap.Core.Data.Hierarchy>> task, Cube cube)
        {
            if (task.IsFaulted || task.IsCanceled)
            {
                this.OnLoadDimensionsCompleted(new AsyncCompletedEventArgs(null, task.IsCanceled, cube));
                return;
            }

            foreach (Olap.Core.Data.Hierarchy coreObject in task.Result)
            {
                IDimension parentDimension = cube.Dimensions[coreObject.DimensionUniqueName];
                Hierarchy hierarchy =
                    new Hierarchy(
                        coreObject.Name,
                        coreObject.UniqueName,
                        coreObject.Caption,
                        coreObject.Description,
                        coreObject.DefaultMember,
                        coreObject.AllMember,
                        parentDimension,
                        coreObject.HierarchyDisplayFolder,
                        (HierarchyOrigin)coreObject.HierarchyOrigin);

                if (hierarchy.ParentDimension != null)
                {
                    AddHierarchy(hierarchy.ParentDimension as Dimension, hierarchy);
                }
            }

            Core.XmlaDataProvider provider = new Core.XmlaDataProvider(this._xmlaConnection, this.OnInitXmlaMethod);
            IList<KeyValueItem> restrictions = new List<KeyValueItem>
                                                       (
                                                           new KeyValueItem[] {
                                                           new KeyValueItem { Key = LevelRestrictions.CatalogName, Value = cube.CatalogName },
                                                           new KeyValueItem { Key = LevelRestrictions.CubeName, Value = cube.Name }
                                                           }.ToList()
                                                       );

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in this.DiscoverProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureCatalogNameProperty(properties, cube.CatalogName);
            Task<IEnumerable<Olap.Core.Data.Level>> loadLevelsTask = provider.DiscoverLevelsAsync(properties, restrictions);
            loadLevelsTask.ContinueWith((t) => this.XmlaServiceDiscoverLevelsCompleted(t, cube), 
                //TaskContinuationOptions.ExecuteSynchronously
                _taskScheduler);
        }

        #endregion // XmlaServiceDiscoverHierarchiesCompleted

        #region XmlaServiceDiscoverLevelsCompleted

        private void XmlaServiceDiscoverLevelsCompleted(Task<IEnumerable<Olap.Core.Data.Level>> task, Cube cube)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {
                foreach (Olap.Core.Data.Level coreObject in task.Result.OrderBy(l => l.Depth))
                {
                    IDimension dimension = cube.Dimensions[coreObject.DimensionUniqueName];
                    if (dimension == null)
                    {
                        continue;
                    }

                    IHierarchy parentHierarhy = dimension.Hierarchies[coreObject.HierarchyUniqueName];
                    Level level =
                        new Level(
                            coreObject.Name,
                            coreObject.Caption,
                            coreObject.UniqueName,
                            coreObject.Description,
                            coreObject.Depth,
                            parentHierarhy)
                            {
                                MembersCount = coreObject.MembersCount
                            };

                    if (level.ParentHierarchy != null)
                    {
                        AddLevel(level.ParentHierarchy as Hierarchy, level);
                    }
                }
            }

            this.OnLoadDimensionsCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, cube));
        }

        #endregion // XmlaServiceDiscoverLevelsCompleted

        #region XmlaServiceDiscoverMembersCompleted

        private void XmlaServiceDiscoverLevelMembersCompleted(IEnumerable<Olap.Core.Data.Member> members, Level levelToFill)
        {
            if (levelToFill.IsLoaded && !(levelToFill.Members.Count == 0 && members.Any()))
            {
                return;
            }

            foreach (Olap.Core.Data.Member coreObject in members)
            {
                Member member = new Member(
                    coreObject.Name,
                    coreObject.UniqueName,
                    coreObject.Caption,
                    coreObject.ParentUniqueName,
                    coreObject.LevelUniqueName,
                    coreObject.LevelDepth,
                    levelToFill,
                    coreObject.ChildrenCardinality,
                    false,
                    false,
                    false) {Scope = coreObject.Scope};
                AddMember(levelToFill, member);
            }

            levelToFill.IsLoaded = true;
        }

        private void XmlaServiceDiscoverMemberMembersCompleted(IEnumerable<Olap.Core.Data.Member> members, Member parentMember)
        {
            if (parentMember.IsLoaded)
            {
                return;
            }

            IHierarchy hierarchy = parentMember.ParentLevel.ParentHierarchy;
            if (parentMember.ParentLevel.Depth + 1 < hierarchy.Levels.Count)
            {
                ILevel parentLevel = hierarchy.Levels[parentMember.ParentLevel.Depth + 1];
                foreach (Olap.Core.Data.Member coreObject in members)
                {
                    Member member = new Member(
                        coreObject.Name,
                        coreObject.UniqueName,
                        coreObject.Caption,
                        coreObject.ParentUniqueName,
                        coreObject.LevelUniqueName,
                        coreObject.LevelDepth,
                        parentLevel,
                        coreObject.ChildrenCardinality,
                        false,
                        false,
                        false) {Scope = coreObject.Scope};

                    AddMember((Level) parentLevel, member);
                    AddMember(parentMember, member);
                }
            }

            parentMember.IsLoaded = true;
        }


        //internal static void AddMembersToParent(IEnumerable<Olap.Core.Data.Member> members, Member parentMember)
        internal static void AddMembersToParent(ReadOnlyCollection<ITuple> newTuples, IFilterMember filterMember, int hierarchyPosition)
        {
            Member parentMember = (Member)filterMember.Member;
            if (parentMember.IsLoaded)
            {
                return;
            }

            IHierarchy hierarchy = parentMember.ParentLevel.ParentHierarchy;
            if (parentMember.ParentLevel.Depth + 1 < hierarchy.Levels.Count)
            {
                ILevel parentLevel = hierarchy.Levels[parentMember.ParentLevel.Depth + 1];
                foreach (ITuple tuple in newTuples)
                //foreach (/*Olap.Core.Data.Member*/ IMember coreObject in newTuples[0].Members)
                {
                    var coreObject = tuple.Members[hierarchyPosition];
                    Member member = new Member(
                        coreObject.Name,
                        coreObject.UniqueName,
                        coreObject.Caption,
                        coreObject.ParentUniqueName,
                        coreObject.LevelName,
                        coreObject.LevelDepth,
                        parentLevel,
                        coreObject.ChildCount, //coreObject.ChildrenCardinality,
                        false,
                        false,
                        false) { Scope = coreObject.Scope };

                    AddMember((Level)parentLevel, member);
                    AddMember(parentMember, member);
                }
            }

            parentMember.IsLoaded = true;
        }

        private void XmlaServiceDiscoverHierarchyMembersCompleted(IEnumerable<Olap.Core.Data.Member> members, Hierarchy parentHierarchy)
        {
            if (parentHierarchy.IsLoaded)
            {
                return;
            }

            for (int i = 0; i < parentHierarchy.Levels.Count; i++)
            {
                Level level = (Level)parentHierarchy.Levels[i];
                if (!level.IsLoaded)
                {
                    this.ResolveLoadedMembers(members, level);
                    level.IsLoaded = true;
                }
            }
        }

        private void ResolveLoadedMembers(IEnumerable<Olap.Core.Data.Member> coreMembers, Level parentLevel)
        {
            IEnumerable<Olap.Core.Data.Member> levelCoreMembers =
                coreMembers.Where(coreObject => coreObject.LevelDepth == parentLevel.Depth);

            IList<Member> levelMembers =
                    (from coreObject in
                         levelCoreMembers
                     select new Member(
                         coreObject.Name,
                        coreObject.UniqueName,
                        coreObject.Caption,
                        coreObject.ParentUniqueName,
                        coreObject.LevelUniqueName,
                        coreObject.LevelDepth,
                        parentLevel,
                        coreObject.ChildrenCardinality,
                        false,
                        false,
                        false) { Scope = coreObject.Scope }).ToList();

            foreach (Member levelMember in levelMembers)
            {
                AddMember(parentLevel, levelMember);
            }

            if (parentLevel.Depth > 0)
            {
                ILevel upperLevel = parentLevel.ParentHierarchy.Levels[parentLevel.Depth - 1];
                if (upperLevel != null)
                {
                    foreach (Member parentMember in upperLevel.Members)
                    {
                        IMember parentMemberItem = parentMember;
                        IEnumerable<Member> children = levelMembers.Where(lm => lm.ParentUniqueName == parentMemberItem.UniqueName);

                        foreach (Member levelMember in children)
                        {
                            AddMember(parentMember, levelMember);
                        }

                        parentMember.IsLoaded = true;
                    }
                }
            }
        }

        private void XmlaServiceDiscoverMembersCompleted(Task<IEnumerable<Olap.Core.Data.Member>> task, Cube cube, object userState)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {
                Hierarchy hierarchyToFill = userState as Hierarchy;
                Level levelToFill = userState as Level;
                Member parentMember = null;
                if (hierarchyToFill == null && levelToFill == null)
                {
                    parentMember = userState as Member;
                    if (parentMember == null)
                    {
                        IFilterMember filterMember = userState as IFilterMember;
                        if (filterMember == null)
                        {
                            return;
                        }

                        parentMember = filterMember.Member as Member;
                        if (parentMember == null)
                        {
                            return;
                        }
                    }
                }

                if (hierarchyToFill != null)
                {
                    this.XmlaServiceDiscoverHierarchyMembersCompleted(task.Result, hierarchyToFill);
                }
                else
                {                    
                    if (levelToFill != null)
                    {
                        this.XmlaServiceDiscoverLevelMembersCompleted(task.Result, levelToFill);
                    }
                    else
                    {
                        this.XmlaServiceDiscoverMemberMembersCompleted(task.Result, parentMember);
                    }
                }
            }

            this.OnLoadMembersCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, userState));
        }

        #endregion // XmlaServiceDiscoverMembersCompleted

        #region XmlaServiceDiscoverKpisCompleted

        private void XmlaServiceDiscoverKpisCompleted(Task<IEnumerable<Olap.Core.Data.Kpi>> task, Cube cube)
        {
            if (!task.IsFaulted && !task.IsCanceled)
            {
                foreach (Olap.Core.Data.Kpi coreObject in task.Result)
                {
                    Infragistics.Olap.Data.Base.Kpi kpi =
                        new Infragistics.Olap.Data.Base.Kpi
                        {
                            Caption = coreObject.Caption,
                            CurrentTimeMember = coreObject.CurrentTimeMember,
                            Description = coreObject.Description,
                            KpiDisplayFolder = coreObject.KpiDisplayFolder,
                            KpiGoal = coreObject.KpiGoal,
                            KpiStatus = coreObject.KpiStatus,
                            KpiStatusGraphic = coreObject.KpiStatusGraphic,
                            KpiTrend = coreObject.KpiTrend,
                            KpiTrendGraphic = coreObject.KpiTrendGraphic,
                            KpiValue = coreObject.KpiValue,
                            KpiWeight = coreObject.KpiWeight,
                            MeasureGroupName = coreObject.MeasureGroupName,
                            Name = coreObject.Name,
                            ParentKpiName = coreObject.ParentKpiName,
                            UniqueName = coreObject.UniqueName
                        };

                    AddKpi(cube, kpi);

                    if (!string.IsNullOrEmpty(kpi.KpiValue))
                    {
                        IMeasure measure = cube.Measures[kpi.KpiValue];
                        if (measure == null)
                        {
                            measure = new Data.Base.KpiMeasure(kpi, coreObject.KpiValue, string.Format("{0} Value", kpi.Caption));
                            AddMeasure(cube, measure);
                        }

                    }

                    if (!string.IsNullOrEmpty(kpi.KpiGoal))
                    {
                        IMeasure measure = cube.Measures[kpi.KpiGoal];
                        if (measure == null)
                        {
                            measure = new Data.Base.KpiMeasure(kpi, coreObject.KpiGoal, string.Format("{0} Goal", kpi.Caption));
                            AddMeasure(cube, measure);
                        }
                    }

                    if (!string.IsNullOrEmpty(kpi.KpiStatus))
                    {
                        Data.Base.KpiMeasure measure = new Data.Base.KpiMeasure(kpi, coreObject.KpiStatus, string.Format("{0} Status", kpi.Caption), kpi.KpiStatusGraphic);                        
                        AddMeasure(cube, measure);
                    }

                    if (!string.IsNullOrEmpty(kpi.KpiTrend))
                    {
                        Data.Base.KpiMeasure measure = new Data.Base.KpiMeasure(kpi, coreObject.KpiTrend, string.Format("{0} Trend", kpi.Caption), kpi.KpiTrendGraphic);                        
                        AddMeasure(cube, measure);
                    }

                    if (!string.IsNullOrEmpty(kpi.KpiWeight))
                    {
                        IMeasure measure = new Data.Base.KpiMeasure(kpi, coreObject.KpiStatus, string.Format("{0} Weight", kpi.Caption));
                        AddMeasure(cube, measure);
                    }
                }
            }

            this.OnLoadKpisCompleted(new AsyncCompletedEventArgs(task.Exception, task.IsCanceled, cube));
        }

        #endregion // XmlaServiceDiscoverKpisCompleted

        #endregion // Private
        
        #endregion // Methods
    }
}
