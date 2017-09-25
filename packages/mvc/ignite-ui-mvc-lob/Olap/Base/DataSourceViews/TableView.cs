using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.ComponentModel;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
#else
using System.Collections.ObjectModel;
using System.Linq;

#endif
namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.ClientName("TableViewImpl")]
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [EditorBrowsable(EditorBrowsableState.Never)]
    public
#else
    internal
#endif
 class TableView
    {

#if WINFORMS
        /// <summary>For Infragistics internal use.</summary>
        [EditorBrowsable(EditorBrowsableState.Never)]
#endif
        public TableView(Result result, bool hasColumns, bool hasRows, TableViewSettings viewSettings)
        {
            if (result == null)
            {
                throw new ArgumentNullException("result");
            }

            this.Result = result;
            this.OriginalResult = result;
            if (viewSettings == null)
            {
                this.ViewSettings = new TableViewSettings();
            }
            else
            {
                this.ViewSettings = viewSettings;
            }

            this.HasColumns = hasColumns;
            this.HasRows = hasRows;

            this.ColumnSortDirections = new ArrayListCollection<TupleSortDirection>();
            ((ArrayListCollection<TupleSortDirection>)this.ColumnSortDirections).CollectionChanged +=
                (sender, e) =>
                {
                    this.IsModified = true;
                };

            this.LevelSortDirections = new ArrayListCollection<LevelSortDirection>();
            ((ArrayListCollection<LevelSortDirection>)this.LevelSortDirections).CollectionChanged +=
                (sender, e) =>
                {
                    this.IsModified = true;
                };

            this.AppliedColumnSortDirections = new List<TupleSortDirection>();
            this.AppliedLevelSortDirections = new List<LevelSortDirection>();
            this.AppliedSortDirectionsMap = new Dictionary<string, IDictionary<int, IDictionary<int, ListSortDirection>>>();
        }

        public TableViewSettings ViewSettings { get; set; }
        public Result Result { get; private set; }
        public Result OriginalResult { get; private set; }
        public bool HasRows { get; private set; }
        public bool HasColumns { get; private set; }

#if WINFORMS
        internal
#else
        protected
#endif
 ITableViewHeadersFactory RowHeadersFactory { get; set; }

#if WINFORMS
        internal
#else
        protected
#endif
 ITableViewHeadersFactory ColumnHeadersFactory { get; set; }

        protected bool IsInitialized { get; set; }
        protected bool IsModified { get; set; }

        private IList<TableViewHeaderCell> _rowHeaders;
        private IList<TableViewHeaderCell> _columnHeaders;
        private IList<TableViewResultCell> _resultCells;

        public IList<TableViewHeaderCell> RowHeaders
        {
            get
            {
                if (!this.IsInitialized || this.IsModified)
                {
                    this.Initialize();
                }

                return this._rowHeaders;
            }

            protected set { this._rowHeaders = value; }
        }

        public IList<TableViewHeaderCell> ColumnHeaders
        {
            get
            {
                if (!this.IsInitialized || this.IsModified)
                {
                    this.Initialize();
                }

                return this._columnHeaders;
            }

            protected set { this._columnHeaders = value; }
        }

        public IList<TableViewResultCell> ResultCells
        {
            get
            {
                if (!this.IsInitialized || this.IsModified)
                {
                    this.Initialize();
                }

                return this._resultCells;
            }

            protected set { this._resultCells = value; }
        }

        /// <summary>
        /// Gets the list of tuple sort directions.
        /// </summary>
        public IList<TupleSortDirection> ColumnSortDirections { get; private set; }

        /// <summary>
        /// Gets the list of level sort directions.
        /// </summary>
        public IList<LevelSortDirection> LevelSortDirections { get; private set; }

        /// <summary>
        /// Gets a list of the tuple sort directions, which are applied to the result.
        /// </summary>
        public IList<TupleSortDirection> AppliedColumnSortDirections { get; private set; }

        /// <summary>
        /// Gets a list of the level sort directions, which are applied to the result.
        /// </summary>
        public IList<LevelSortDirection> AppliedLevelSortDirections { get; private set; }

        public IDictionary<string, IDictionary<int, IDictionary<int, ListSortDirection>>> AppliedSortDirectionsMap { get; private set; }

        public virtual void Initialize()
        {
            this.RowHeadersFactory = null;
            this.ColumnHeadersFactory = null;
            this.RowHeaders = null;
            this.ColumnHeaders = null;
            this.ResultCells = null;

            this.Result = this.OriginalResult;

            if (this.Result.IsEmpty)
            {
                this.IsModified = false;
                this.IsInitialized = true;
                return;
            }

            if (this.LevelSortDirections.Count > 0)
            {
                ResultHeaderSorter resultHeaderSorter = new ResultHeaderSorter(
                    this.Result,
                    this.HasRows,
                    this.HasColumns,
                    this.LevelSortDirections);
                this.Result = resultHeaderSorter.Sort();

                this.AppliedLevelSortDirections = resultHeaderSorter.AppliedSortDirections;
                this.AppliedSortDirectionsMap = resultHeaderSorter.AppliedSortDirectionsMap;
            }
            else
            {
                this.AppliedLevelSortDirections = new List<LevelSortDirection>();
                this.AppliedSortDirectionsMap = new Dictionary<string, IDictionary<int, IDictionary<int, ListSortDirection>>>();
            }

            if (this.HasRows && this.ColumnSortDirections.Count > 0)
            {
                if (this.AppliedLevelSortDirections.Count > 0)
                {
                    if (this.OriginalResult.Axes[0].PositionResolver.HasUnregisterdPositions)
                    {
                        this.OriginalResult.Axes[0].PositionResolver.CompleteRegisterPositions();
                    }
                    if (this.Result.Axes[0].PositionResolver.HasUnregisterdPositions)
                    {
                        this.Result.Axes[0].PositionResolver.CompleteRegisterPositions();
                    }

                    IList<TupleSortDirection> sortDirections = new List<TupleSortDirection>(this.ColumnSortDirections.Count);
                    IDictionary<int, int> tupleIndicesMap = new Dictionary<int, int>(this.AppliedColumnSortDirections.Count);
                    foreach (TupleSortDirection sd in this.ColumnSortDirections)
                    {
                        Infragistics.Olap.Core.Data.Tuple tuple = this.OriginalResult.Axes[0].Tuples[sd.TupleIndex];
                        int newTupleIndex = this.Result.Axes[0].PositionResolver.GetPositionIndex(tuple);

                        TupleSortDirection newTupleSortDirection = new TupleSortDirection();
                        newTupleSortDirection.SortDirection = sd.SortDirection;
                        newTupleSortDirection.TupleIndex = newTupleIndex;
                        newTupleSortDirection.Comparer = sd.Comparer;

                        sortDirections.Add(newTupleSortDirection);
                        tupleIndicesMap[newTupleIndex] = sd.TupleIndex;
                    }

                    ResultColumnValueSorter resultColumnValueSorter = new ResultColumnValueSorter(
                        this.Result,
                        this.HasRows,
                        this.HasColumns,
                        sortDirections);
                    this.Result = resultColumnValueSorter.Sort();

                    foreach (TupleSortDirection sd in resultColumnValueSorter.AppliedSortDirections)
                    {
                        sd.TupleIndex = tupleIndicesMap[sd.TupleIndex];
                    }
                    this.AppliedColumnSortDirections = resultColumnValueSorter.AppliedSortDirections;
                }
                else
                {
                    ResultColumnValueSorter resultColumnValueSorter = new ResultColumnValueSorter(
                        this.Result,
                        this.HasRows,
                        this.HasColumns,
                        this.ColumnSortDirections);
                    this.Result = resultColumnValueSorter.Sort();
                    this.AppliedColumnSortDirections = resultColumnValueSorter.AppliedSortDirections;
                }
            }
            else
            {
                this.AppliedColumnSortDirections = new List<TupleSortDirection>();
            }

            int axisIndex = 0;
            IDictionary<int, int> columnIndexesMap = new Dictionary<int, int>();

            int columnsCount = 1;
            if (this.HasColumns)
            {
                Axis columnAxis = this.Result.Axes[axisIndex];
                Axis originalColumnAxis = this.OriginalResult.Axes[axisIndex];
                IList<int> orderedColumnTuples = this.InitializeColumnHeaders(columnAxis, originalColumnAxis);

                for (int i = 0; i < orderedColumnTuples.Count; i++)
                {
                    int index = orderedColumnTuples[i];
                    columnIndexesMap.Add(index, i);
                }

                axisIndex++;
                columnsCount = columnAxis.Tuples.Count;
            }

            IDictionary<int, int> rowIndexesMap = new Dictionary<int, int>();
            if (this.HasRows)
            {
                Axis rowAxis = this.Result.Axes[axisIndex];
                Axis originalRowAxis = this.OriginalResult.Axes[axisIndex];
                IList<int> orderedRowTuples = this.InitializeRowHeaders(rowAxis, originalRowAxis);

                for (int i = 0; i < orderedRowTuples.Count; i++)
                {
                    int index = orderedRowTuples[i];
                    rowIndexesMap.Add(index, i);
                }
            }

            ArrayListCollection<TableViewResultCell> resultCells = new ArrayListCollection<TableViewResultCell>();
            for (int i = 0; i < this.Result.Cells.Count; i++)
            {
                Cell cell = this.Result.Cells[i];
                object cellValue;
                cell.Properties.TryGetValue("Value", out cellValue);

                object formatedValue;
                cell.Properties.TryGetValue("FmtValue", out formatedValue);

                int cellOrdinal = cell.CellOrdinal;

#if WINFORMS
                Type dataType = cell.DataType;
#endif

                if (this.HasColumns)
                {
                    int columnIndex = cellOrdinal % columnsCount;
                    int newIndex = columnIndexesMap[columnIndex];

                    if (columnIndex != newIndex)
                    {
                        int rowIndex = cellOrdinal / columnsCount;
                        cellOrdinal = rowIndex * columnsCount + newIndex;
                    }
                }

                if (this.HasRows)
                {
                    // we are going to display rows only
                    int rowIndex = cellOrdinal / columnsCount;

                    int newIndex = rowIndexesMap[rowIndex];
                    if (rowIndex != newIndex)
                    {
                        int columnIndex = cellOrdinal % columnsCount;
                        cellOrdinal = newIndex * columnsCount + columnIndex;
                    }
                }

                resultCells.Add(new TableViewResultCell
                                         {
                                             Value = cellValue,
                                             FormattedValue = (string)formatedValue,
                                             CellOrdinal = cellOrdinal,
                                             ResultCellIndex = i
#if WINFORMS
                                             , DataType = dataType
#endif
                                         });

                this.ResultCells = resultCells;
            }

            this.IsModified = false;
            this.IsInitialized = true;
        }

        //public virtual void SortHeaders(LevelSortDirection sortDirection)
        //{
        //    LevelSortDirection existingSortDirection = this.LevelDefaultSortDirections.
        //        Where(s => s.LevelUniqueName == sortDirection.LevelUniqueName).FirstOrDefault();
        //    if (existingSortDirection != null)
        //    {
        //        existingSortDirection.SortBehavior = sortDirection.SortBehavior;
        //        existingSortDirection.SortDirection = sortDirection.SortDirection;
        //    }
        //    else
        //    {
        //        this.LevelDefaultSortDirections.Add(sortDirection);
        //    }
        //    this.Initialize();
        //}

        protected virtual IList<int> InitializeColumnHeaders(Axis columnAxis, Axis originalColumnAxis)
        {
            IList<int> orderedTuples = new List<int>();

            if (this.ViewSettings.CompactColumnHeaders)
            {
                this.ColumnHeadersFactory = new TableSuperCompactViewHeadersFactory(columnAxis, originalColumnAxis, HeaderCellsLayoutOrientation.Horizontal, this.ViewSettings.IsParentInFrontForColumns, orderedTuples);
            }
            else
            {
                this.ColumnHeadersFactory = new TableViewHeadersFactory(columnAxis, originalColumnAxis, HeaderCellsLayoutOrientation.Horizontal, this.ViewSettings.IsParentInFrontForColumns, orderedTuples);
            }

            this.ColumnHeaders = this.ColumnHeadersFactory.CreateHeaderCells();
            return orderedTuples;
        }

        protected double ChildrenAttributesIndentation = 40;
        protected double DimensionAttributesIndentation = 20;
        protected virtual IList<int> InitializeRowHeaders(Axis rowAxis, Axis originalRowAxis)
        {
            IList<int> orderedTuples = new List<int>();

            RowHeaderLayout layout = this.ViewSettings.RowHeaderLayout;
#if WINFORMS
            bool parentOnTop = (layout == RowHeaderLayout.SuperCompact);
#else
            bool parentOnTop = this.ViewSettings.IsParentInFrontForRows;
#endif
            switch ( layout )
            {
                case RowHeaderLayout.Standard:
                    this.RowHeadersFactory =
                        new TableViewHeadersFactory(
                            rowAxis,
                            originalRowAxis,
                            HeaderCellsLayoutOrientation.Vertical,
                            parentOnTop,
                            orderedTuples);
                    break;
#if WINFORMS
                case RowHeaderLayout.Compact:
                    this.RowHeadersFactory =
                        new TableCompactViewHeadersFactory(
                            rowAxis,
                            originalRowAxis,
                            orderedTuples);
                    break;
#endif
                case RowHeaderLayout.SuperCompact:
                    this.RowHeadersFactory =
                        new TableSuperCompactViewHeadersFactory(
                            rowAxis,
                            originalRowAxis,
                            HeaderCellsLayoutOrientation.Vertical,
                            parentOnTop,
                            orderedTuples);
                    break;

#if !WINFORMS
                case RowHeaderLayout.Tree:
                    double childrenAttributesIndentation = ChildrenAttributesIndentation;
                    double dimensionAttributesIndentation = DimensionAttributesIndentation;
                    var settings = this.ViewSettings as TreeLayoutTableViewSettings;
                    if (settings != null)
                    {
                        childrenAttributesIndentation = settings.ChildrenAttributesIndentation;
                        dimensionAttributesIndentation = settings.DimensionAttributesIndentation;
                    }

                    this.RowHeadersFactory =
                        new TableViewTreeHeadersFactory(
                            rowAxis,
                            originalRowAxis,
                            HeaderCellsLayoutOrientation.Vertical,
                            orderedTuples,
                            childrenAttributesIndentation,
                            dimensionAttributesIndentation);
                    break;
#endif
            }

            this.RowHeaders = this.RowHeadersFactory.CreateHeaderCells();
            return orderedTuples;
        }
    }

#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
    public
#else
    internal
#endif
    enum RowHeaderLayout
    {
        Standard,
#if WINFORMS
        Compact,
#endif
        SuperCompact,
#if !WINFORMS
        Tree
#endif
    }

#if TINYCLR
    [System.Runtime.CompilerServices.WidgetModule("OlapDataSource")]
    [System.Runtime.CompilerServices.ClientName("OlapResultView")]

#endif

#if WINFORMS
    /// <summary>For Infragistics internal use.</summary>
    [System.ComponentModel.EditorBrowsable(System.ComponentModel.EditorBrowsableState.Never)]
    public
#else
    internal
#endif
 class ResultView
    {
        public ResultView(Result result, Result visibleResult, bool hasColumns, bool hasRows)
        {
            if (result == null)
            {
                throw new ArgumentNullException("result");
            }

            this.Result = result;
            this.VisibleResult = visibleResult;

            this.HasColumns = hasColumns;
            this.HasRows = hasRows;
        }

        public Result Result { get; private set; }
        public Result VisibleResult { get; private set; }
        public bool HasRows { get; private set; }
        public bool HasColumns { get; private set; }

        private Result GetSubResult(Result result, Axis rowAxis, Axis columnAxis, bool hasRows, bool hasColumns)
        {
            int axisIndex = 0;
            Axis fullColumnAxis = null;
            int fullColumnsCount = 1;
            if (hasColumns)
            {
                fullColumnAxis = result.Axes[axisIndex];
                fullColumnsCount = fullColumnAxis.Tuples.Count;
                axisIndex++;
            }

            Axis fullRowAxis = null;
            int fullRowsCount = 1;
            if (hasRows)
            {
                fullRowAxis = result.Axes[axisIndex];
                fullRowsCount = fullRowAxis.Tuples.Count;
            }

            int rowsCount = 1;
            if (rowAxis != null)
            {
                rowsCount = rowAxis.Tuples.Count;
            }

            int columnsCount = 1;
            if (columnAxis != null)
            {
                columnsCount = columnAxis.Tuples.Count;
            }

            Cell[] cells = new Cell[rowsCount * columnsCount];

            if (result.Cells.Count > 0)
            {
                int cellIndex = 0;
                Cell cell = result.Cells[cellIndex];

                for (int i = 0; i < fullRowsCount; i++)
                {
                    int cellRowIndex = cell.CellOrdinal / fullColumnsCount;
                    if (cellRowIndex != i)
                    {
                        // this cell does not belong to this row
                        // go ahead until we hit the row this cell belongs to
                        continue;
                    }

                    int rowTupleIndex = 0;
                    if (rowAxis != null && fullRowAxis != null)
                    {
                        Infragistics.Olap.Core.Data.Tuple rowTuple = fullRowAxis.Tuples[i];
                        rowTupleIndex = rowAxis.PositionResolver.GetPositionIndex(rowTuple);
                    }

                    // we dont care about this row cells
                    if (rowTupleIndex == -1)
                    {
                        // move it forward to the next row cell
                        while (cellRowIndex == i)
                        {
                            cellIndex++;
                            if (cellIndex < result.Cells.Count)
                            {
                                cell = result.Cells[cellIndex];
                                cellRowIndex = cell.CellOrdinal / fullColumnsCount;
                            }
                            else
                            {
                                break;
                            }
                        }

                        // go ahead to the next row now
                        continue;
                    }

                    int cellColumnIndex = cell.CellOrdinal % fullColumnsCount;
                    for (int j = 0; j < fullColumnsCount; j++)
                    {
                        if (cellColumnIndex != j)
                        {
                            // this cell does not belong to this column
                            // go ahead until we hit the column this cell belongs to
                            continue;
                        }

                        int columnTupleIndex = -1;
                        if (columnAxis == null || fullColumnAxis == null)
                        {
                            columnTupleIndex = 0;
                        }
                        else
                        {
                            Infragistics.Olap.Core.Data.Tuple columnTuple = fullColumnAxis.Tuples[j];
                            columnTupleIndex = columnAxis.PositionResolver.GetPositionIndex(columnTuple);
                        }

                        // we dont care about this column cell
                        if (columnTupleIndex == -1)
                        {
                            // try to move one cell forward
                            cellIndex++;
                            if (cellIndex < result.Cells.Count)
                            {
                                cell = result.Cells[cellIndex];

                                cellRowIndex = cell.CellOrdinal / fullColumnsCount;
                                if (cellRowIndex > i)
                                {
                                    // this cell does not belong to the current row
                                    // so go ahead to the next row and skip the rest of the columns
                                    break;
                                }

                                cellColumnIndex = cell.CellOrdinal % fullColumnsCount;
                            }

                            // now go ahead until we hit the column this cell belongs to                        
                            continue;
                        }

                        Cell newCell = cell.Clone();
                        newCell.CellOrdinal = rowTupleIndex * columnsCount + columnTupleIndex;
                        cells[newCell.CellOrdinal] = newCell;

                        // try to move one cell forward
                        cellIndex++;
                        if (cellIndex < result.Cells.Count)
                        {
                            cell = result.Cells[cellIndex];

                            cellRowIndex = cell.CellOrdinal / fullColumnsCount;
                            if (cellRowIndex > i)
                            {
                                // this cell does not belong to the current row
                                // so go ahead to the next row and skip the rest of the columns
                                break;
                            }

                            cellColumnIndex = cell.CellOrdinal % fullColumnsCount;
                        }
                    }
                }
            }

            IList<Cell> resultCells = new List<Cell>();
            foreach (Cell cell1 in cells)
            {
                if (cell1 != null)
                {
                    resultCells.Add(cell1);
                }
            }

            IList<Axis> resultAxes = new List<Axis>();
            if (hasColumns)
            {
                resultAxes.Add(columnAxis);
            }

            if (hasRows)
            {
                resultAxes.Add(rowAxis);
            }

            return new Result() { Axes = resultAxes, Cells = resultCells, IsEmpty = !hasRows && !hasColumns && resultCells.Count == 0 };
        }

        private Axis CreateSubAxis(Axis sourceAxis, IList<int> indexes, bool inner)
        {
            IList<Infragistics.Olap.Core.Data.Tuple> tuples = new List<Infragistics.Olap.Core.Data.Tuple>();
            if (inner)
            {
                for (int i = 0; i < indexes.Count; i++)
                {
                    int index = indexes[i];
                    tuples.Add(sourceAxis.Tuples[index].Clone());
                }
            }
            else
            {
                int index = 0;
                int skipIndex = indexes[index];
                for (int i = 0; i < sourceAxis.Tuples.Count; i++)
                {
                    if (i == skipIndex)
                    {
                        index++;
                        if (index < indexes.Count)
                        {
                            skipIndex = indexes[index];
                        }
                    }
                    else
                    {
                        tuples.Add(sourceAxis.Tuples[i].Clone());
                    }
                }
            }

            Axis subAxis = new Axis(tuples, sourceAxis.TupleSize) { Name = sourceAxis.Name };
            return subAxis;
        }

        public ResultView ExpandTupleMember(string axisName, int tupleIndex, int memberIndex)
        {
            PositionItemInfo<string, object> positionInfo = this.GetPositionItem(axisName, tupleIndex, memberIndex, this.VisibleResult);
            if (positionInfo == null)
            {
                return null;
            }

            if (!positionInfo.IsExpandable)
            {
                throw new InvalidOperationException("The position is not expandable.");
            }

            if (positionInfo.IsExpanded)
            {
                return this;
                //throw new InvalidOperationException("The position is already expanded.");
            }

            //this.UpdatePositionExpanedState(axisName, tupleIndex, memberIndex, this.Result);
            //this.UpdatePositionExpanedState(axisName, tupleIndex, memberIndex, this.VisibleResult);

            Axis visibleAxis = this.VisibleResult.Axes.Where(a => a.Name == axisName).First();
            Axis cellsAxis = this.Result.Axes.Where(a => a.Name == axisName).First();
            bool isRowAxis = (axisName == "Axis0" && !this.HasColumns) ||
                            (axisName == "Axis1" && this.HasRows);

            Infragistics.Olap.Core.Data.Tuple visibleTuple = visibleAxis.Tuples[tupleIndex];
            int cachedTupleIndex = cellsAxis.PositionResolver.GetPositionIndex(visibleTuple);
            IList<int> childrenIndexes = this.GetChildrenPositionIndexes(axisName, cachedTupleIndex, memberIndex, this.Result);
            if (childrenIndexes.Count == 0)
            {
                // this cell children result is not cached yet
                return null;
            }

            Axis rowAxis = null;
            Axis columnAxis = null;
            if (isRowAxis)
            {
                rowAxis = this.CreateSubAxis(cellsAxis, childrenIndexes, true);
                if (this.HasColumns)
                {
                    // get only what is visible at the moment
                    columnAxis = this.VisibleResult.Axes[0];
                }
            }
            else
            {
                columnAxis = this.CreateSubAxis(cellsAxis, childrenIndexes, true);
                if (this.HasRows)
                {
                    // get only what is visible at the moment
                    rowAxis = this.VisibleResult.Axes[1];
                }
            }

            Result subResult = this.GetSubResult(this.Result, rowAxis, columnAxis, this.HasRows, this.HasColumns);

            Result extendedResult = this.ExtendResult(this.VisibleResult, subResult, cellsAxis.Name);
            return new ResultView(this.Result, extendedResult, this.HasColumns, this.HasRows);
        }

        public ResultView CollapseTupleMember(string axisName, int tupleIndex, int memberIndex)
        {
            PositionItemInfo<string, object> positionInfo = this.GetPositionItem(axisName, tupleIndex, memberIndex, this.VisibleResult);
            if (positionInfo == null)
            {
                return null;
            }

            if (!positionInfo.IsExpandable)
            {
                throw new InvalidOperationException("The position is not expandable.");
            }

            if (!positionInfo.IsExpanded)
            {
                return this;
                //throw new InvalidOperationException("The position is already collapsed.");
            }

            IList<int> childrenIndexes = this.GetChildrenPositionIndexes(axisName, tupleIndex, memberIndex, this.VisibleResult);
            if (childrenIndexes.Count == 0)
            {
                // this cell children result is not cached yet
                return null;
            }

            Axis cellsAxis = this.VisibleResult.Axes.Where(a => a.Name == axisName).First();
            bool isRowAxis = (axisName == "Axis0" && !this.HasColumns) ||
                             (axisName == "Axis1" && this.HasRows);

            Axis rowAxis = null;
            Axis columnAxis = null;
            if (isRowAxis)
            {
                rowAxis = this.CreateSubAxis(cellsAxis, childrenIndexes, false);
                if (this.HasColumns)
                {
                    // get only what is visible at the moment
                    columnAxis = this.VisibleResult.Axes[0];
                }
            }
            else
            {
                columnAxis = this.CreateSubAxis(cellsAxis, childrenIndexes, false);
                if (this.HasRows)
                {
                    // get only what is visible at the moment
                    rowAxis = this.VisibleResult.Axes[1];
                }
            }

            // keep the full result position expansion state synchronized
            Axis resultAxis = this.Result.Axes.Where(a => a.Name == axisName).First();
            IPosition<string, object> position = resultAxis.Tuples[tupleIndex];

            // DD - 3/10/2017 - TFS186665
            // The index in the host positions may not be the same as the one in the visible result.
            // Use the ResultViewHelper method instead. The method uses the position key from the visible result
            // in order to make sure that it will collapse the correct PositionItemInfo.
            #region Commented Out
            //if (resultAxis.PositionResolver.HasUnregisterdPositions)
            //{
            //    resultAxis.PositionResolver.CompleteRegisterPositions();
            //}

            //PositionItemInfo<string, object> hostPosition = resultAxis.PositionResolver.GetHostPositionItemInfo(position, memberIndex);
            //PositionItemInfo<string, object> itemPosition = hostPosition[position[memberIndex].Key];
            //itemPosition.IsExpanded = false; 
            #endregion

            var postionInfo = new PositionInfo() { AxisName = axisName, MemberIndex = memberIndex, TupleIndex = tupleIndex };
            ResultViewHelper.SetPositionIsExpaned(postionInfo, false, resultAxis.PositionResolver, this.VisibleResult);

            Result subResult = this.GetSubResult(this.VisibleResult, rowAxis, columnAxis, this.HasRows, this.HasColumns);
            return new ResultView(this.Result, subResult, this.HasColumns, this.HasRows);
        }

        public ResultView Extend(Result partialResult, string axisName)
        {
            Axis cellsAxis = this.VisibleResult.Axes.Where(a => a.Name == axisName).First();
            bool isRowAxis = (axisName == "Axis0" && !this.HasColumns) ||
                            (axisName == "Axis1" && this.HasRows);

            Axis rowsVisibleAxis = null;
            Axis columnsVisibleAxis = null;
            Axis fullOpositeAxis = null;
            bool resetCache = false;
            if (isRowAxis)
            {
                rowsVisibleAxis = cellsAxis;
                if (this.HasColumns)
                {
                    columnsVisibleAxis = this.VisibleResult.Axes.Where(a => a.Name != axisName).First();
                    fullOpositeAxis = this.Result.Axes.Where(a => a.Name != axisName).First();

                    // reset cache if there are collapsed tuples on the oposite axis
                    // otherwise their collapsed cells will remain empty
                    resetCache = columnsVisibleAxis.Tuples.Count != fullOpositeAxis.Tuples.Count;
                }
            }
            else
            {
                columnsVisibleAxis = cellsAxis;
                if (this.HasRows)
                {
                    rowsVisibleAxis = this.VisibleResult.Axes.Where(a => a.Name != axisName).First();
                    fullOpositeAxis = this.Result.Axes.Where(a => a.Name != axisName).First();
                    resetCache = rowsVisibleAxis.Tuples.Count != fullOpositeAxis.Tuples.Count;
                }
            }

            Data.Result result = null;
            Data.Result visibleResult = null;
            if (fullOpositeAxis != null && resetCache)
            {
                // keep as max as possible of result view cache
                Result subResult = this.GetSubResult(this.Result, rowsVisibleAxis, columnsVisibleAxis, this.HasRows, this.HasColumns);

                // it's safe to use the same result instanse 
                // since it will be cloned when extended result is generated
                result = this.ExtendResult(subResult, partialResult, axisName);
                visibleResult = this.ExtendResult(subResult, partialResult, axisName);
            }
            else
            {
                result = this.ExtendResult(this.Result, partialResult, axisName);
                visibleResult = this.ExtendResult(this.VisibleResult, partialResult, axisName);
            }

            return new ResultView(result, visibleResult, this.HasColumns, this.HasRows);
        }

        private Result ExtendResult(Result result, Result partialResult, string axisName)
        {
            //Result result = result;
            Axis axisToExtend = result.Axes.Where(a => a.Name == axisName).First();
            if (axisToExtend == null)
            {
                return null;
            }

            Axis sourceAxis = partialResult.Axes.Where(a => a.Name == axisName).First();
            bool isRowAxis = (axisName == "Axis0" && !this.HasColumns) ||
                            (axisName == "Axis1" && this.HasRows);

            // get the oposite axises
            Axis opositeAxisToExtend = null;
            Axis opositeSourceAxis = null;
            if (isRowAxis)
            {
                if (this.HasColumns)
                {
                    opositeAxisToExtend = result.Axes.Where(a => a.Name != axisName).First();
                    opositeSourceAxis = partialResult.Axes.Where(a => a.Name != axisName).First();
                }
            }
            else
            {
                if (this.HasRows)
                {
                    opositeAxisToExtend = result.Axes.Where(a => a.Name != axisName).First();
                    opositeSourceAxis = partialResult.Axes.Where(a => a.Name != axisName).First();
                }
            }

            IList<Infragistics.Olap.Core.Data.Tuple> tuples = new List<Infragistics.Olap.Core.Data.Tuple>();
            foreach (Infragistics.Olap.Core.Data.Tuple tuple in axisToExtend.Tuples)
            {
                tuples.Add(tuple.Clone());
            }

            foreach (Infragistics.Olap.Core.Data.Tuple tuple in sourceAxis.Tuples)
            {
                tuples.Add(tuple);
            }

            int sourceAxisTuplesCount = sourceAxis.Tuples.Count;
            int opositeSourceAxisTuplesCount = opositeSourceAxis != null && opositeSourceAxis.Tuples.Count > 0 ? opositeSourceAxis.Tuples.Count : 1;
            int axisToExtendTuplesCount = axisToExtend.Tuples.Count > 0 ? axisToExtend.Tuples.Count : 1;
            int notChangedAxisTuplesCount = opositeAxisToExtend != null && opositeAxisToExtend.Tuples.Count > 0 ? opositeAxisToExtend.Tuples.Count : 1;
            int cellsArrayMaxSize = axisToExtendTuplesCount * notChangedAxisTuplesCount;

            IList<Cell> cells = new List<Cell>();

            if (isRowAxis)
            {
                foreach (Cell cell in result.Cells)
                {
                    cells.Add(cell.Clone());
                }

                Cell[] newCells = new Cell[sourceAxisTuplesCount * notChangedAxisTuplesCount];
                int offset = axisToExtendTuplesCount * notChangedAxisTuplesCount;
                foreach (Cell cell in partialResult.Cells)
                {
                    Cell newCell = cell.Clone();

                    // get the column index mapped to column index index of cached result
                    // that's because the partial result can have just very few of the columns the cached result has
                    int columnIndex = this.GetMappedCellColumnIndex(newCell.CellOrdinal, opositeAxisToExtend, opositeSourceAxis);

                    int currentRowIndex = newCell.CellOrdinal / opositeSourceAxisTuplesCount;
                    newCell.CellOrdinal = currentRowIndex * notChangedAxisTuplesCount + columnIndex;

                    // do not use += operator because of javascript translator
                    newCell.CellOrdinal = newCell.CellOrdinal + cellsArrayMaxSize;
                    newCells[newCell.CellOrdinal - offset] = newCell;
                    //cells.Add(newCell);
                }

                for (int i = 0; i < newCells.Length; i++)
                {
                    Cell newCell = newCells[i];
                    if (newCell != null)
                    {
                        cells.Add(newCell);
                    }
                }
            }
            else
            {
                Cell[] cellsArray = new Cell[notChangedAxisTuplesCount * (axisToExtendTuplesCount + sourceAxisTuplesCount)];
                foreach (Cell cell in result.Cells)
                {
                    Cell newCell = cell.Clone();
                    int rowIndex = newCell.CellOrdinal / axisToExtendTuplesCount;

                    newCell.CellOrdinal = newCell.CellOrdinal + rowIndex * sourceAxisTuplesCount;
                    cellsArray[newCell.CellOrdinal] = newCell;
                }

                foreach (Cell cell in partialResult.Cells)
                {
                    Cell newCell = cell.Clone();

                    // get the column index mapped to column index index of cached result
                    // that's because the partial result can have just very few of the rows the cached result has
                    int rowIndex = this.GetMappedCellRowIndex(newCell.CellOrdinal, opositeAxisToExtend, opositeSourceAxis, sourceAxisTuplesCount);
                    int currentRowIndex = cell.CellOrdinal / sourceAxisTuplesCount;

                    if (rowIndex != currentRowIndex)
                    {
                    }

                    int currentColumnIndex = newCell.CellOrdinal % sourceAxisTuplesCount;
                    newCell.CellOrdinal = rowIndex * sourceAxisTuplesCount + currentColumnIndex;

                    // do not use += operator because of javascript translator
                    newCell.CellOrdinal = newCell.CellOrdinal + (rowIndex + 1) * axisToExtendTuplesCount;

                    cellsArray[newCell.CellOrdinal] = newCell;
                }

                foreach (Cell cell in cellsArray)
                {
                    if (cell != null)
                    {
                        cells.Add(cell);
                    }
                }
            }

            Result combinedResult = new Result();
            combinedResult.Axes = new List<Axis>();
            Axis combinedAxis = new Axis(tuples, axisToExtend.TupleSize) { Name = axisToExtend.Name };

            //combinedAxis.PositionResolver.CompleteRegisterPositions();
            //this.SetExpansionStates(axisToExtend.PositionResolver.RootPositionInfo, combinedAxis.PositionResolver.RootPositionInfo);

            if (isRowAxis)
            {
                if (opositeAxisToExtend != null)
                {
                    // reuse partial result axis
                    combinedResult.Axes.Add(opositeAxisToExtend);
                }
                combinedResult.Axes.Add(combinedAxis);
            }
            else
            {
                combinedResult.Axes.Add(combinedAxis);
                if (opositeAxisToExtend != null)
                {
                    // reuse partial result axis
                    combinedResult.Axes.Add(opositeAxisToExtend);
                }
            }

            combinedResult.Cells = cells;
            combinedResult.IsEmpty = !this.HasColumns && !this.HasRows && cells.Count == 0;
            return combinedResult;
        }

        private int GetMappedCellColumnIndex(int cellOrdinal, Axis targetAxis, Axis sourceAxis)
        {
            if (sourceAxis == null)
            {
                return 0;
            }

            int columnIndex = cellOrdinal % sourceAxis.Tuples.Count;
            Infragistics.Olap.Core.Data.Tuple tuple = sourceAxis.Tuples[columnIndex];

            int tupleIndex = targetAxis.PositionResolver.GetPositionIndex(tuple);
            return tupleIndex;
        }

        private int GetMappedCellRowIndex(int cellOrdinal, Axis targetAxis, Axis sourceAxis, int columnsCount)
        {
            if (sourceAxis == null)
            {
                return 0;
            }

            int rowIndex = cellOrdinal / columnsCount;
            Infragistics.Olap.Core.Data.Tuple tuple = sourceAxis.Tuples[rowIndex];

            int tupleIndex = targetAxis.PositionResolver.GetPositionIndex(tuple);
            return tupleIndex;
        }

        private IList<int> GetChildrenPositionIndexes(string axisName, int tupleIndex, int memberIndex, Result result)
        {
            Axis cellAxis = result.Axes.Where(a => a.Name == axisName).First();
            IPosition<string, object> position = cellAxis.Tuples[tupleIndex];
            IPositionItem<string, object> positionItem = position[memberIndex];

            if (cellAxis.PositionResolver.HasUnregisterdPositions)
            {
                cellAxis.PositionResolver.CompleteRegisterPositions();
            }

            IEnumerable<int> indexList = cellAxis.PositionResolver.
                GetChildPositionsIndexes(positionItem, ListSortDirection.Ascending);

            if (indexList != null)
            {
                return indexList.ToList();
            }

            return null;
        }

        private PositionItemInfo<string, object> GetPositionItem(string axisName, int tupleIndex, int memberIndex, Result result)
        {
            Axis cellAxis = result.Axes.Where(a => a.Name == axisName).First();
            IPosition<string, object> position = cellAxis.Tuples[tupleIndex];
            IPositionItem<string, object> positionItem = position[memberIndex];

            if (cellAxis.PositionResolver.HasUnregisterdPositions)
            {
                cellAxis.PositionResolver.CompleteRegisterPositions();
            }

            PositionItemInfo<string, object> hostPositionInfo = cellAxis.PositionResolver.GetHostPositionItemInfo(position, memberIndex);
            PositionItemInfo<string, object> positionInfo;

            hostPositionInfo.TryGetValue(positionItem.Key, out positionInfo);
            return positionInfo;
        }
    }

    #region ResultViewHelper
    // DD - 3/10/2017 - TFS186665
    // I revamped this class (at least its SetPositionIsExpanded portion) since it had one major flaw.
    // It assumed that the indexes of the tuples in the full result are the same as the ones in the 
    // visible result. This is not always the case as some of the previous tuples might be collapsed
    // an thus not part of the visible result. In that case we are unable to get the correct position
    // by simply using its index in the visible result. 
    // I changed the SetPositionIsExpanded methods to get the tuple  from the visible result and 
    // then use it to get correct tuple in the full result.
    internal static class ResultViewHelper
    {
        #region Public Methods
        public static void SetPositionIsExpaned(PositionInfo info, bool isExpanded, ResultView resultView)
        {
            var visibleResultAxis = ResultViewHelper.GetAxis(info.AxisName, resultView.VisibleResult);
            var resultAxis = ResultViewHelper.GetAxis(info.AxisName, resultView.Result);

            ResultViewHelper.SetPositionIsExpaned(info, isExpanded, visibleResultAxis.PositionResolver, resultView.VisibleResult);
            ResultViewHelper.SetPositionIsExpaned(info, isExpanded, resultAxis.PositionResolver, resultView.VisibleResult);

        }

        public static void SetPositionIsExpaned(PositionInfo info, bool isExpanded, PositionResolver<string, object> positionResolver, Result result)
        {
            if (positionResolver.HasUnregisterdPositions)
            {
                positionResolver.CompleteRegisterPositions();
            }

            var position = ResultViewHelper.GetPosition(info.AxisName, info.TupleIndex, result);
            ResultViewHelper.SetPositionIsExpaned(position, info.MemberIndex, isExpanded, positionResolver);
        }

        public static void SyncPositionExpansionState(string axisName, ResultView sourceResultView, ResultView targetResultView)
        {
            Axis sourceVisibleAxis = sourceResultView.VisibleResult.Axes.Where(ax => ax.Name == axisName).First();
            Axis targetVisibleAxis = targetResultView.VisibleResult.Axes.Where(ax => ax.Name == axisName).First();
            SetExpansionStates(sourceVisibleAxis.PositionResolver, targetVisibleAxis.PositionResolver);

            Axis sourceAxis = sourceResultView.Result.Axes.Where(ax => ax.Name == axisName).First();
            Axis targetAxis = targetResultView.Result.Axes.Where(ax => ax.Name == axisName).First();
            SetExpansionStates(sourceAxis.PositionResolver, targetAxis.PositionResolver);
        }

        public static void SetExpansionStates(PositionResolver<string, object> source, PositionResolver<string, object> target)
        {
            if (source.HasUnregisterdPositions)
            {
                source.CompleteRegisterPositions();
            }

            if (target.HasUnregisterdPositions)
            {
                target.CompleteRegisterPositions();
            }

            SetExpansionStates(source.RootPositionInfo, target.RootPositionInfo);
        }
        #endregion // Public Methods

        #region Private Methods
        private static Axis GetAxis(string axisName, Result result)
        {
            return result.Axes.First(a => a.Name == axisName);
        }

        private static void SetExpansionStates(PositionItemInfo<string, object> source, PositionItemInfo<string, object> target)
        {
            foreach (KeyValuePair<string, PositionItemInfo<string, object>> sourcePositionInfo in source)
            {
                PositionItemInfo<string, object> sourceItem = sourcePositionInfo.Value;

                PositionItemInfo<string, object> targetItem;
                if (target.TryGetValue(sourcePositionInfo.Key, out targetItem))
                {
                    if (sourceItem.IsExpanded != true)
                    {
                        targetItem.IsExpanded = false;
                    }

                    if (targetItem.Count > 0)
                    {
                        SetExpansionStates(sourceItem, targetItem);
                    }
                }
            }
        }

        private static void SetPositionIsExpaned(IPosition<string, object> position, int memberIndex, bool isExpanded, PositionResolver<string, object> positionResolver)
        {
            var comparer = new IPostionComparer();
            IPosition<string, object> targetPosition = positionResolver.Positions.First(p => comparer.Equals(position, p));
            PositionItemInfo<string, object> hostPosition = positionResolver.GetHostPositionItemInfo(targetPosition, memberIndex);
            PositionItemInfo<string, object> itemPosition = hostPosition[targetPosition[memberIndex].Key];
            itemPosition.IsExpanded = isExpanded;
        }

        private static IPosition<string, object> GetPosition(string axisName, int tupleIndex, Result result)
        {
            var axis = ResultViewHelper.GetAxis(axisName, result);

            if (axis.PositionResolver.HasUnregisterdPositions)
                axis.PositionResolver.CompleteRegisterPositions();

            var position = axis.PositionResolver.Positions[tupleIndex];

            return position;
        }
        #endregion // Private Methods
    }
    #endregion // ResultViewHelper

    #region IPostionComparer
    internal class IPostionComparer : IEqualityComparer<IPosition<string, object>>
    {
        public bool Equals(IPosition<string, object> x, IPosition<string, object> y)
        {
            var xItems = x.GetItems().ToList();
            var yItems = y.GetItems().ToList();

            if (xItems.Count != yItems.Count)
                return false;

            for (int i = 0; i < xItems.Count; i++)
            {
                if (xItems[i].Key != yItems[i].Key)
                    return false;
            }

            return true;
        }

        public int GetHashCode(IPosition<string, object> obj)
        {
            var items = obj.GetItems().ToList();

            int hash = 17;

            foreach (var item in items)
            {
                hash ^= items.GetHashCode();
            }

            return hash;
        }
    }
    #endregion // IPostionComparer
}
