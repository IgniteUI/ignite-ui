using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Globalization;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using System.Xml.Linq;
using Infragistics.Olap.Core;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008;

namespace Infragistics.Olap.Xmla
{
    using Infragistics.Olap.Data.Base;

    using Cell = Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008.Cell;
    using ResultAxis = Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008.ResultAxis;
    using System.IO;

    /// <summary>
    /// Responsible for execution of IQuery over XMLA and deserialize the returned XML result
    /// </summary>
    public class XmlaCommand
    {
        #region String constants

        protected const string CrossJoinStringConstant = "CrossJoin";
        protected const string CatalogPropertyNameStringConstant = "Catalog";
        protected const string CubePropertyNameStringConstant = "Cube";
        protected const string DataSourceInfoStringConstant = "DataSourceInfo";
        protected const string StatementStringConstant = "Statement";
        protected const string HierarchizeStringConstant = "Hierarchize";
        protected const string DrilldownMemberStringConstant = "DrilldownMember";
        protected const string DrilldownLevelStringConstant = "DrilldownLevel";
        protected const string AddCalculatedMembersStringConstant = "AddCalculatedMembers";
        protected const string OpenBracketStringConstant = "(";
        protected const string CloseBracketStringConstant = ")";
        protected const string OpenCurlyBracketStringConstant = "{";
        protected const string CloseCurlyBracketStringConstant = "}";
        protected const string OpenSquareBracketStringConstant = "[";
        protected const string CloseSquareBracketStringConstant = "]";
        protected const string CommaStringConstant = ",";
        protected const string SelectStringConstant = "SELECT ";
        protected const string NonEmptyStringConstant = " NON EMPTY ";
        protected const string AxisPropertiesStringConstant = " DIMENSION PROPERTIES";
        protected const string ChildrenCardinalityPropertyStringConstant = " CHILDREN_CARDINALITY";
        protected const string ParentUniqueNamePropertyStringConstant = " PARENT_UNIQUE_NAME";
        protected const string ColumnsAxisStringConstant = " ON COLUMNS ";
        protected const string RowsAxisStringConstant = " ON ROWS ";
        protected const string FromStringConstant = " FROM ";
        protected const string WhereStringConstant = " WHERE ";
        protected const string ExceptStringConstant = "Except";
        protected const string WithStringConstant = "WITH ";
        protected const string MemberNameTemplate = "{0}.{1}.[Set{2}_{3}]";
        protected const string MemberStringConstant = "MEMBER ";
        protected const string AsStringConstant = " AS ";
        protected const string AggregateStringConstant = "Aggregate";
        protected const string PostStringConstant = "POST";
        protected const string VisualTotalsConstant = "VisualTotals";

        #endregion

        #region Members

        private readonly XmlaConnection _connection;

        #endregion

        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaCommand"/> class.
        /// </summary>
        /// <param name="connection">The connection.</param>
        public XmlaCommand(XmlaConnection connection)
        {
            this._connection = connection;
        }

        #endregion

        #region Events

        /// <summary>
        /// Occurs before the <see cref="IXmlaSoapMethod"/> is being constructed.
        /// </summary>
        public event EventHandler<InitXmlaMethodEventArgs> InitXmlaMethod;

        /// <summary>
        /// Occurs when the execution of command is completed.
        /// </summary>
        public event EventHandler<ExecuteCommandCompletedEventArgs> ExecuteCommandCompleted;

        #endregion

        #region Properties

        /// <summary>
        /// Gets or sets a value indicating whether when the cell value cannot be parsed as numeric value, it is displayed as it is delivered by the provider.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if non-numeric values should be displayed as they are delivered in; otherwise, null<c>false</c>.
        /// </value>
        public bool UseNativeNonNumericValues
        {
            get;
            set;
        }

        #region Internal

        internal bool ParentInFront { get; set; }

        #endregion

        #region Protected

        /// <summary>
        /// Gets a value indicating whether cancelation request is pending
        /// </summary>
        /// <value><c>true</c> if cancelation request is pending; otherwise, <c>false</c>.</value>
        protected bool CancelPending { get; private set; }

        #endregion // Protected

        #endregion // Properties

        #region Methods

        #region Public

        #region ExecuteCommandCancelAsync

        /// <summary>
        /// Set the flag that the executing of command should cancel.
        /// </summary>
        /// <remarks>
        /// Stopping of execution can take a lot of time and it's not for sure that it will not complete during stop process
        /// </remarks>
        public void ExecuteCommandCancelAsync()
        {
            this.CancelPending = true;
        }

        #endregion // ExecuteCommandCancelAsync

        #region ExecuteCommandAsync

        /// <summary>
        /// Executes the command asynchronously with default connection passed to the constructor when this <see cref="XmlaCommand"/> is created.
        /// </summary>
        /// <param name="query">The query from which the MDX query will be generated.</param>
        public void ExecuteCommandAsync(IMdxQuery query)
        {
            this.ExecuteCommandAsync(query, this._connection);
        }

        /// <summary>
        /// Executes the command async.
        /// </summary>
        /// <param name="query">The query from which the MDX query will be generated.</param>
        /// <param name="connection">The connection which will be used for sending the XMLA query.</param>
        public virtual void ExecuteCommandAsync(IMdxQuery query, XmlaConnection connection)
        {
            string command = this.GenerateCommand(query);
            if (this.CancelPending)
            {
                return;
            }

            IList<KeyValueItem> properties = new List<KeyValueItem>();
            foreach (XmlaQueryProperty xmlaQueryProperty in connection.XmlaConnectionSettings.ExecuteProperties)
            {
                properties.Add(new KeyValueItem { Key = xmlaQueryProperty.PropertyName, Value = xmlaQueryProperty.Value });
            }

            this.EnsureProperty(properties, CatalogPropertyNameStringConstant, query.Cube.CatalogName);
            this.EnsureProperty(properties, CubePropertyNameStringConstant, query.Cube.UniqueName);
            this.EnsureProperty(properties, "Format", "Native");

            Core.XmlaDataProvider coreProvider = new Core.XmlaDataProvider(connection, this.OnInitXmlaMethod);
            Task<Infragistics.Olap.Core.Data.Result> task = coreProvider.ExecuteStatementAsync(command, properties, null);
            task.ContinueWith((t) => this.XmlaServiceExecuteCompleted(t, query));
        }

        #endregion // ExecuteCommandAsync

        #endregion // Public

        #region Protected

        #region EnsureProperty

        private void EnsureProperty(IList<KeyValueItem> properties, string propertyName, string propertyValue)
        {
            KeyValueItem keyValueItem = properties.FirstOrDefault(p => p.Key == propertyName);
            if (keyValueItem == null)
            {
                properties.Add(new KeyValueItem { Key = propertyName, Value = propertyValue });
            }
        }

        protected static void EnsureProperty(XmlaSoapMethod method, string propertyName, string catalogName)
        {
            if (!method.Properties.Contains(propertyName))
            {
                method.Properties.Add(new XmlaQueryProperty(propertyName, catalogName));
            }
        }

        #endregion // EnsureProperty

        #region GenerateCommand
        /// <summary>
        /// Generates the command.
        /// </summary>
        /// <param name="query">The query.</param>
        /// <returns>The generated MDX command</returns>
        protected virtual string GenerateCommand(IMdxQuery query)
        {
            MdxQueryBuilder builder = new MdxQueryBuilder(query.MdxSettings);
            string mdxQuery = builder.BuildMdxQuery(query.ColumnAxis, query.RowAxis, query.SlicerAxis, query.CalculatedMembersCache, query.Cube.UniqueName);

#if DEBUG
            System.Diagnostics.Debug.WriteLine("Generated MDX:");
            System.Diagnostics.Debug.WriteLine(mdxQuery);
#endif

            return mdxQuery;
        }

        #endregion // GenerateCommand

        #region GenerateAxis

        protected virtual Data.Base.ResultAxis GenerateAxis(Axis axis)
        {
            List<ITuple> tuples = new List<ITuple>();

            if (axis == null)
            {
                return Data.Base.ResultAxis.Empty;
            }

            IEnumerable<Tuples> sets =
                from tuple in axis.SetTypes
                where tuple is Tuples
                select (Tuples)tuple;

            IEnumerable<ILevel> levels = this._cube.Dimensions.SelectMany(d => d.Hierarchies).SelectMany(h => h.Levels);

            // Tuple prevTuple = null;))
            foreach (Data.Xmla.Provider.SqlAnalysisServices2008.Tuple tuple in sets.First().Children)
            {
                List<IMember> members = new List<IMember>();

                foreach (Data.Xmla.Provider.SqlAnalysisServices2008.Member memberType in tuple.Members)
                {
                    string name = string.Empty;
                    string uniqueName = string.Empty;
                    string caption = string.Empty;
                    string parentUniqueName = string.Empty;
                    string levelName = string.Empty;
                    int levelDepth = 0;
                    int childCount = 0;
                    bool drilledDown = false;
                    bool parentSameAsPrevious = false;

                    foreach (XmlaProperty property in memberType.Properties)
                    {
                        switch (property.Name)
                        {
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameUniqueName:
                                uniqueName = property.Value;
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameCaption:
                                caption = property.Value;
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameParentUniqueName:
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameAncestorNames:
                                parentUniqueName = this.ResolveMemberParentUniqueName(property.Value);
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameLName:
                                levelName = property.Value;
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameLNumber:
                                levelDepth = int.Parse(property.Value, CultureInfo.InvariantCulture);
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameChildrenCardinality:
                                childCount = int.Parse(property.Value, CultureInfo.InvariantCulture);
                                break;
                            case Data.Xmla.Provider.SqlAnalysisServices2008.Member.PropertyNameDisplayInfo:
                                uint data = uint.Parse(property.Value, CultureInfo.InvariantCulture);

                                // the member is drilled down
                                if ((data & 0x00010000) == 0x00010000)
                                {
                                    drilledDown = true;
                                }

                                // the member has the same parent as the member from the previous tuple 
                                // at the same index
                                if ((data & 0x00020000) == 0x00020000)
                                {
                                    parentSameAsPrevious = true;
                                }

                                childCount = (int)((data & ~0x00010000) & ~0x00020000);
                                break;
                        }
                    }

                    ILevel parentLevel = levels.FirstOrDefault(l => l.UniqueName == levelName);
                    IMember originalMember = null;
                    Data.Xmla.SqlAnalysisServices2008.Member member;
                    if (parentLevel == null || !parentLevel.TryGetMember(uniqueName, out originalMember))
                    {
                        // fix level depth for measure members
                        if (parentLevel == null)
                        {
                            levelDepth = 0;
                        }

                        member = new Data.Xmla.SqlAnalysisServices2008.Member(
                            name, uniqueName, caption, parentUniqueName, levelName, levelDepth, parentLevel, childCount,
                            drilledDown, parentSameAsPrevious, false);
                    }
                    else
                    {
                        member = new Data.Xmla.SqlAnalysisServices2008.Member(
                            name, uniqueName, caption, parentUniqueName, levelName, levelDepth, parentLevel, childCount,
                            drilledDown, parentSameAsPrevious, false, originalMember.UniqueId);
                    }

                    if (!string.IsNullOrEmpty(parentUniqueName) && parentLevel != null)
                    {
                        ILevel upperLevel = parentLevel.ParentHierarchy.Levels[levelDepth - 1];
                        IMember parentMember;
                        upperLevel.TryGetMember(parentUniqueName, out parentMember);
                        member.ParentMember = parentMember;
                    }

                    members.Add(member);
                }

                Data.Xmla.SqlAnalysisServices2008.Tuple axisTuple = new Data.Xmla.SqlAnalysisServices2008.Tuple(new OlapElementCollection<IMember>(members));

                tuples.Add(axisTuple);
            }

            if (tuples.Count == 0)
            {
                return Data.Base.ResultAxis.Empty;
            }

            return new ResultAxis(tuples);
        }

        #endregion // GenerateAxis

        protected virtual string ResolveMemberParentUniqueName(string parentUniqueName)
        {
            return parentUniqueName;
        }

        #region OnInitXmlaMethod

        protected void OnInitXmlaMethod(IXmlaSoapMethod method)
        {
            InitXmlaMethodEventArgs initMethodArgs = new InitXmlaMethodEventArgs(method);
            if (this.InitXmlaMethod != null)
            {
                this.InitXmlaMethod(this, initMethodArgs);
            }
        }

        #endregion / /OnInitXmlaMethod

        #region OnExecuteCommandCompleted
        /// <summary>
        /// Raises the <see cref="ExecuteCommandCompleted"/> event.
        /// </summary>
        /// <param name="args">The <see cref="Infragistics.Olap.ExecuteCommandCompletedEventArgs"/> instance containing the event data.</param>
        protected void OnExecuteCommandCompleted(ExecuteCommandCompletedEventArgs args)
        {
            if (this.ExecuteCommandCompleted != null)
            {
                this.ExecuteCommandCompleted(this, args);
            }
        }

        #endregion // OnExecuteCommandCompleted

        #region XmlaServiceExecuteCompleted

        protected virtual void OnXmlaServiceExecuteCompleted(RequestCompletedEventArgs<ExecuteResponseResult> e)
        {
            IMdxQuery query = e.UserState as IMdxQuery;
            if (query == null)
            {
                return;
            }

            Result result = Result.Empty;

            if (e.Error == null)
            {
                if (!e.Cancelled && !this.CancelPending && e.Result != null)
                {
                    XElement returnedXml = e.Result.Return;
                    try
                    {
                        Axes axes = Deserializer.GetAxes(returnedXml);
                        CellData cellData =Deserializer.GetCellData(returnedXml);
                        Axis columnAxis = null;
                        if (query.ColumnAxis != null)
                        {
                            columnAxis = axes.AxesCollection.ElementAt(0);
                        }

                        Axis rowAxis = null;
                        if (query.RowAxis != null)
                        {
                            rowAxis = axes.AxesCollection.ElementAt(columnAxis == null ? 0 : 1);
                        }

                        result = this.GenerateResult(columnAxis, rowAxis, cellData, query);
                    }
                    catch (DeserializeException deserializeException)
                    {
                        if (this.ExecuteCommandCompleted != null)
                        {
                            this.ExecuteCommandCompleted(
                                this,
                                new ExecuteCommandCompletedEventArgs(result, deserializeException, e.Cancelled, e.UserState));
                        }
                    }
                }
            }

            if (this.ExecuteCommandCompleted != null)
            {
                this.ExecuteCommandCompleted(
                    this,
                    new ExecuteCommandCompletedEventArgs(result, e.Error, e.Cancelled || this.CancelPending, e.UserState));
            }
        }

        #endregion // XmlaServiceExecuteCompleted


        #endregion // Protected

        #region FillCellData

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
                else if (this.UseNativeNonNumericValues)
                {
                    cells[rowNumber, columnNumber] = new Data.Base.Cell(valueObject, formattedValueObject);
                }
            }
        }

        #endregion // FillCellData

        #region GenerateResult

        private ICube _cube;
        private Result GenerateResult(Axis columnAxis, Axis rowAxis, CellData cellData, IMdxQuery query)
        {
            this._cube = query.Cube;
            Data.Base.ResultAxis resultColumnAxis = this.GenerateAxis(columnAxis);
            Data.Base.ResultAxis resultRowAxis = this.GenerateAxis(rowAxis);

            ICell[,] cells = new ICell[resultRowAxis.Tuples.Count, resultColumnAxis.Tuples.Count];
            if (((MdxSlicerAxis)query.SlicerAxis).MeasureFilter != null)
            {
                this.FillCellData(cells, cellData);
            }

            this._cube = null;
            if (resultColumnAxis == Data.Base.ResultAxis.Empty &&
                resultRowAxis == Data.Base.ResultAxis.Empty &&
                cells[0, 0] == null)
            {
                return Result.Empty;
            }

            return new Result(resultRowAxis, resultColumnAxis, cells);
        }

        #endregion // GenerateResult

        private void XmlaServiceExecuteCompleted(Task<Infragistics.Olap.Core.Data.Result> task, IMdxQuery query)
        {
            ExecuteResponseResult responseResult = null;

            if (!task.IsFaulted && !task.IsCanceled)
            {
                //StringReader sr = new StringReader(TrunkUnusedSchemaStuff(task.Result.SourceXml));
                responseResult = new ExecuteResponseResult();
                responseResult.Return = (XElement)task.Result.SourceNode;//XElement.Load(sr);
            }

            RequestCompletedEventArgs<ExecuteResponseResult> args =
                new RequestCompletedEventArgs<ExecuteResponseResult>(responseResult, task.Exception, task.IsCanceled, query);
            
            this.OnXmlaServiceExecuteCompleted(args);
        }

        private string TrunkUnusedSchemaStuff(string xml)
        {
            int ind = xml.IndexOf('>') + 1;
            int olapInd = xml.IndexOf("</OlapInfo>") + 11;
            var ret = xml.Remove(ind, olapInd - ind);
            return ret;
        }
        #endregion // Methods
    }
}
