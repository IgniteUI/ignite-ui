using System;
using System.Collections.Generic;
using System.ComponentModel;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap.Core
{
    #region Header Sorting

    internal class ResultHeaderSorter : ResultSorter<AxisHeaderSortingVisitor>
    {
        private IDictionary<string, LevelSortDirection> _sortDirections;

        public IList<LevelSortDirection> AppliedSortDirections { get; private set; }
        public IDictionary<string, IDictionary<int, IDictionary<int, ListSortDirection>>> AppliedSortDirectionsMap { get; private set; }

        public ResultHeaderSorter(Result result, bool hasRows, bool hasColumns, IList<LevelSortDirection> sortDirections)
            : base(result, hasRows, hasColumns)
        {
            this._sortDirections = new Dictionary<string, LevelSortDirection>(sortDirections.Count);
            // NOTE: ToDictionary is not implemented in the translator.
            foreach (var levelSortDirection in sortDirections)
            {
                this._sortDirections[levelSortDirection.LevelUniqueName] = levelSortDirection;
            }
        }

        public override Result Sort()
        {
            this.AppliedSortDirections = new List<LevelSortDirection>();
            this.AppliedSortDirectionsMap = new Dictionary<string, IDictionary<int, IDictionary<int, ListSortDirection>>>();

            if (this.Result.IsEmpty)
            {
                return this.Result;
            }

            IList<Axis> sortedAxes = new List<Axis>();

            int axisIndex = 0;
            int columnsCount = 1;
            IDictionary<int, int> columnIndicesMap = new Dictionary<int, int>();
            IDictionary<int, int> rowIndecesMap = new Dictionary<int, int>();
            if (this.HasColumns)
            {
                Axis columnAxis = this.Result.Axes[axisIndex];
                IDictionary<int, IDictionary<int, ListSortDirection>> columnSortDirectionsMap = 
                    new Dictionary<int, IDictionary<int, ListSortDirection>>();

                AxisHeaderSortingVisitor visitor = new AxisHeaderSortingVisitor(
                    columnAxis, this._sortDirections, this.AppliedSortDirections, columnSortDirectionsMap);
                IEnumerable<Infragistics.Olap.Core.Data.Tuple> sortedTuples = this.SortAxis(visitor, columnAxis, columnIndicesMap);
                Axis sortedColumnAxis = new Axis(sortedTuples, columnAxis.TupleSize)
                {
                    Name = columnAxis.Name
                };
                sortedAxes.Add(sortedColumnAxis);
                this.AppliedSortDirectionsMap[columnAxis.Name] = columnSortDirectionsMap;

                columnsCount = columnAxis.Tuples.Count;
                axisIndex++;
            }
            if (this.HasRows)
            {
                Axis rowAxis = this.Result.Axes[axisIndex];
                IDictionary<int, IDictionary<int, ListSortDirection>> rowSortDirectionsMap =
                    new Dictionary<int, IDictionary<int, ListSortDirection>>();

                AxisHeaderSortingVisitor visitor = new AxisHeaderSortingVisitor(
                    rowAxis, this._sortDirections, this.AppliedSortDirections, rowSortDirectionsMap);
                IEnumerable<Infragistics.Olap.Core.Data.Tuple> sortedTuples = this.SortAxis(visitor, rowAxis, rowIndecesMap);
                Axis sortedRowAxis = new Axis(sortedTuples, rowAxis.TupleSize)
                {
                    Name = rowAxis.Name
                };
                sortedAxes.Add(sortedRowAxis);
                this.AppliedSortDirectionsMap[rowAxis.Name] = rowSortDirectionsMap;
            }

            IList<Cell> sortedCells = new List<Cell>(this.Result.Cells.Count);
            foreach (Cell c in this.Result.Cells)
            {
                Cell cell = c.Clone();

                int cellOrdinal = cell.CellOrdinal;

                if (this.HasColumns)
                {
                    int columnIndex = cellOrdinal % columnsCount;
                    int newIndex = columnIndicesMap[columnIndex];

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

                    int newIndex = rowIndecesMap[rowIndex];
                    if (rowIndex != newIndex)
                    {
                        int columnIndex = cellOrdinal % columnsCount;
                        cellOrdinal = newIndex * columnsCount + columnIndex;
                    }
                }

                cell.CellOrdinal = cellOrdinal;
                sortedCells.Add(cell);
            }

            Result sortedResult = new Result
            {
                IsEmpty = this.Result.IsEmpty,
                Axes = sortedAxes,
                Cells = sortedCells
            };

            return sortedResult;
        }
    }

    internal class AxisHeaderSortingVisitor : AxisTupleVisitor
    {
        private IDictionary<string, LevelSortDirection> _sortDirections;
        private IList<LevelSortDirection> _appliedSortDirections;
        private IDictionary<int, IDictionary<int, ListSortDirection>> _appliedSortDirectionsMap;

        public AxisHeaderSortingVisitor(
            Axis axis,
            IDictionary<string, LevelSortDirection> sortDirections,
            IList<LevelSortDirection> appliedSortDirections,
            IDictionary<int, IDictionary<int, ListSortDirection>> appliedSortDirectionsMap) :
            base(axis)
        {
            this._sortDirections = sortDirections;
            this._appliedSortDirections = appliedSortDirections;
            this._appliedSortDirectionsMap = appliedSortDirectionsMap;
        }

        protected override IEnumerable<PositionItemInfo<string, object>> GetChildPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo)
        {
            IEnumerable <PositionItemInfo<string, object>> childPositions = hostPositionItemInfo.Values
                .Where(pi => pi.ParentKey == positionItemInfo.Key);

            // DD - 3/13/2017 - TFS231884
            // I am not sure why we have so much duplicated code, but this definitely shouldn't be the case.
            #region Duplicate Code
            //if (childPositions.Count > 0)
            //{
            //PositionItemInfo<string, object> childPositionInfo = childPositions[0];
            //LevelSortDirection sortDirection;
            //if (this._sortDirections.TryGetValue(childPositionInfo.HierarchyLevelKey, out sortDirection))
            //{
            //    if (sortDirection.SortBehavior == LevelSortBehavior.System)
            //    {
            //        childPositions = sortDirection.SortDirection == ListSortDirection.Ascending
            //                                 ? childPositions.OrderBy(pi => pi.SortKey).ToList()
            //                                 : childPositions.OrderByDescending(pi => pi.SortKey).ToList();
            //    }
            //    else
            //    {
            //        childPositions = sortDirection.SortDirection == ListSortDirection.Ascending
            //                                 ? childPositions.OrderBy(pi => pi.Caption).ToList()
            //                                 : childPositions.OrderByDescending(pi => pi.Caption).ToList();
            //    }
            //    if (!this._appliedSortDirections.Select(x => x.LevelUniqueName).Contains(sortDirection.LevelUniqueName))
            //    {
            //        // Add the sort direction to the actual sort directions.
            //        this._appliedSortDirections.Add(sortDirection);
            //    }
            //    // Add the hierarchy index and the level depth to the sort dorections map.
            //    IDictionary<int, ListSortDirection> positions;
            //    if (!this._appliedSortDirectionsMap.TryGetValue(childPositionInfo.PositionItemIndex, out positions))
            //    {
            //        positions = new Dictionary<int, ListSortDirection>();
            //        this._appliedSortDirectionsMap.Add(positionItemInfo.PositionItemIndex, positions);
            //    }
            //    positions[positionItemInfo.PositionItemDepth] = sortDirection.SortDirection;
            //}
            //}

            //return childPositions; 
            #endregion

            return this.SortPositions(hostPositionItemInfo, childPositions);

        }

        protected override IEnumerable<PositionItemInfo<string, object>> SortPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            IEnumerable<PositionItemInfo<string, object>> positionItemInfos)
        {
            IList<PositionItemInfo<string, object>> positionItemInfosList = positionItemInfos.ToList();
            if (positionItemInfosList.Count > 0)
            {
                PositionItemInfo<string, object> childPositionInfo = positionItemInfosList[0];
                LevelSortDirection sortDirection;
                if (childPositionInfo.HierarchyLevelKey != null && 
                    this._sortDirections.TryGetValue(childPositionInfo.HierarchyLevelKey, out sortDirection))
                {
                    if (sortDirection.SortBehavior == LevelSortBehavior.System)
                    {
                        positionItemInfosList = sortDirection.SortDirection == ListSortDirection.Ascending
                                                 ? positionItemInfosList.OrderBy(pi => pi.SortKey).ToList()
                                                 : positionItemInfosList.OrderByDescending(pi => pi.SortKey).ToList();
                    }
                    else
                    {
                        positionItemInfosList = sortDirection.SortDirection == ListSortDirection.Ascending
                                                 ? positionItemInfosList.OrderBy(pi => pi.Caption).ToList()
                                                 : positionItemInfosList.OrderByDescending(pi => pi.Caption).ToList();
                    }

                    if (this._appliedSortDirections.Any(sd => sd.LevelUniqueName == sortDirection.LevelUniqueName) == false)
                    {
                        // Add the sort direction to the actual sort directions.
                        this._appliedSortDirections.Add(sortDirection);
                    }

                    // Add the hierarchy index and the level depth to the sort directions map.
                    IDictionary<int, ListSortDirection> positions;
                    if (!this._appliedSortDirectionsMap.TryGetValue(childPositionInfo.PositionItemIndex, out positions))
                    {
                        positions = new Dictionary<int, ListSortDirection>();

                        // DD - 3/13/2017 - TFS231884
                        // We may now have different indexes for the child and the host ItemIndexes.
                        //this._appliedSortDirectionsMap.Add(hostPositionItemInfo.PositionItemIndex, positions);
                        this._appliedSortDirectionsMap.Add(childPositionInfo.PositionItemIndex, positions);
                    }
                    // DD - 3/13/2017 - TFS231884
                    // We may now have different indexes for the child and the host ItemIndexes.
                    //positions[hostPositionItemInfo.PositionItemDepth] = sortDirection.SortDirection;
                    positions[childPositionInfo.PositionItemDepth] = sortDirection.SortDirection;
                }
            }

            return positionItemInfosList;
        }
    }

    #endregion

    #region Value Sorting

    internal class ResultColumnValueSorter : ResultSorter<AxisValueSortingVisitor>
    {
        private IList<TupleSortDirection> _tupleSortDirections;

        public IList<TupleSortDirection> AppliedSortDirections { get; private set; }

        public ResultColumnValueSorter(
            Result result,
            bool hasRows,
            bool hasColumns,
            IList<TupleSortDirection> tupleSortDirections)
            : base(result, hasRows, hasColumns)
        {
            this._tupleSortDirections = tupleSortDirections;
        }

        public override Result Sort()
        {
            this.AppliedSortDirections = new List<TupleSortDirection>();

            if (!this.HasRows || this.Result.IsEmpty)
            {
                return this.Result;
            }

            IList<Axis> sortedAxes = new List<Axis>();

            int axisIndex = 0;

            Axis columnAxis = null;
            int columnsCount = 1;
            if (this.HasColumns)
            {
                columnAxis = this.Result.Axes[axisIndex];
                columnsCount = columnAxis.Tuples.Count;

                sortedAxes.Add(columnAxis.Clone());
                axisIndex++;
            }

            Axis rowAxis = this.Result.Axes[axisIndex];
            int rowsCount = this.Result.Axes[axisIndex].Tuples.Count;

            IDictionary<int, object> cellsMap = new Dictionary<int, object>(this.Result.Cells.Count);
            foreach (Cell cell in this.Result.Cells)
            {
                //  TFS164728
                //  In this scenario there was no value, only formatted value
                object value = null;
                if ( cell.Properties.TryGetValue("Value", out value) )
                    cellsMap[cell.CellOrdinal] = value;
                else
                {
                    cell.Properties.TryGetValue("FmtValue", out value);
                    cellsMap[cell.CellOrdinal] = value;
                }
            }

            IList<KeyValuePair<TupleSortDirection, object[]>> columnValuesToSort =
                new List<KeyValuePair<TupleSortDirection, object[]>>(this._tupleSortDirections.Count);
            foreach (TupleSortDirection tupleSortDirection in this._tupleSortDirections)
            {
                int columnIndex;
                if (columnAxis != null && tupleSortDirection.MemberNames != null)
                {
                    if (columnAxis.PositionResolver.HasUnregisterdPositions)
                    {
                        columnAxis.PositionResolver.CompleteRegisterPositions();
                    }

                    columnIndex = columnAxis.PositionResolver.RootPositionInfo.GetIndex(tupleSortDirection.MemberNames);
                    tupleSortDirection.TupleIndex = columnIndex;
                }
                else
                {
                    columnIndex = tupleSortDirection.TupleIndex;
                }

                if (columnIndex > -1 && columnIndex < columnsCount)
                {
                    object[] column = new object[rowsCount];
                    for (int rowIndex = 0; rowIndex < rowsCount; rowIndex++)
                    {
                        object cell = null;
                        cellsMap.TryGetValue(rowIndex*columnsCount + columnIndex, out cell);
                        column[rowIndex] = cell;
                    }
                    columnValuesToSort.Add(new KeyValuePair<TupleSortDirection, object[]>(tupleSortDirection, column));
                    this.AppliedSortDirections.Add(tupleSortDirection);
                }
            }

            IDictionary<int, int> rowIndecesMap = new Dictionary<int, int>();

            AxisValueSortingVisitor visitor = new AxisValueSortingVisitor(
                rowAxis, columnValuesToSort/*, this.AppliedSortDirectionsMap*/);
            IEnumerable<Infragistics.Olap.Core.Data.Tuple> sortedTuples = this.SortAxis(visitor, rowAxis, rowIndecesMap);
            Axis sortedRowAxis = new Axis(sortedTuples, rowAxis.TupleSize)
                {
                    Name = rowAxis.Name
                };
            sortedAxes.Add(sortedRowAxis);

            IList<Cell> sortedCells = new List<Cell>(this.Result.Cells.Count);
            foreach (Cell c in this.Result.Cells)
            {
                Cell cell = c.Clone();

                int cellOrdinal = cell.CellOrdinal; int rowIndex = cellOrdinal / columnsCount;

                int newIndex = rowIndecesMap[rowIndex];
                if (rowIndex != newIndex)
                {
                    int columnIndex = cellOrdinal % columnsCount;
                    cellOrdinal = newIndex * columnsCount + columnIndex;
                }

                cell.CellOrdinal = cellOrdinal;
                sortedCells.Add(cell);
            }

            Result sortedResult = new Result
            {
                IsEmpty = this.Result.IsEmpty,
                Axes = sortedAxes,
                Cells = sortedCells
            };

            return sortedResult;
        }
    }

    internal class AxisValueSortingVisitor : AxisTupleVisitor
    {
        private IList<KeyValuePair<TupleSortDirection, object[]>> _tupleSortDirections;

        public AxisValueSortingVisitor(
            Axis axis,
            IList<KeyValuePair<TupleSortDirection, object[]>> tupleSortDirections) :
            base(axis)
        {
            this._tupleSortDirections = tupleSortDirections;
        }

        protected override IEnumerable<PositionItemInfo<string, object>> GetChildPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo)
        {
            IEnumerable<PositionItemInfo<string, object>> childPositions = hostPositionItemInfo.Values
                .Where(pi => pi.ParentKey == positionItemInfo.Key);

            return this.SortPositions(hostPositionItemInfo, childPositions);

        }

        protected override IEnumerable<PositionItemInfo<string, object>> SortPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            IEnumerable<PositionItemInfo<string, object>> positionItemInfos)
        {
            PositionItemInfo<string, object>[] positionItemInfos_ = positionItemInfos.ToArray();
            if (positionItemInfos_.Length > 0)
            {
#if TINYCLR
                KeyValuePair<TupleSortDirection, object[]>[] tupleSortDirections_ = this._tupleSortDirections.ToArray();
                Script.Literal(
@"
var sortFunction = function (tupleSortDirections) {
    var compareCells = function (comparer, cell1, cell2) {
        var result = comparer(cell1, cell2);
        if (result < 0) {
            return -1;
        }
        if (result > 0) {
            return 1;
        }
        return (!isNaN(parseFloat(result)) && isFinite(result)) ? result : 0;
    };
    return function (o1, o2) {
        var i, length, tupleSortDirection, cells, direction,
            cell1, cell2, arr1 = [], arr2 = [];

        for (i=0;i<tupleSortDirections.length;i++) {
            tupleSortDirection = tupleSortDirections[i].key();
            cells = tupleSortDirections[i].value();

            if (tupleSortDirection.sortDirection() === $.ig.ListSortDirection.prototype.ascending) {
                direction = 1;
            } else {
                direction = -1;
            }

            comparer = tupleSortDirection.comparer();

            cell1 = cells[o1.positionIndex()];
            cell2 = cells[o2.positionIndex()];
            if (tupleSortDirections.length === 1) {
                arr1 = direction * compareCells(comparer, cell1, cell2);
                arr2 = direction * compareCells(comparer, cell2, cell1);
            } else {
                arr1.push(direction * compareCells(comparer, cell1, cell2));
                arr2.push(direction * compareCells(comparer, cell2, cell1));
            }
        }

        if (arr1 < arr2) {
            return -1;
        }
        if (arr1 > arr2) {
            return 1;
        }
        return 0;
    };
};

positionItemInfos_.sort(sortFunction(tupleSortDirections_));
");
#else
                IOrderedEnumerable<PositionItemInfo<string, object>> orderedQuery = null;
                foreach (KeyValuePair<TupleSortDirection, object[]> resultRow in this._tupleSortDirections)
                {
                    TupleSortDirection tupleSortDirection = resultRow.Key;
                    object[] cells = resultRow.Value;

                    IComparer<object> comparer = null;
                    if (tupleSortDirection.Comparer != null)
                    {
                        comparer = tupleSortDirection.Comparer;
                    }
                    else
                    {
                        comparer = new DefaultComparer();
                    }

                    if (orderedQuery == null)
                    {
                        if (tupleSortDirection.SortDirection == ListSortDirection.Ascending)
                        {
                            orderedQuery = positionItemInfos_.OrderBy(pi => cells[pi.PositionIndex], comparer);
                        }
                        else
                        {
                            orderedQuery = positionItemInfos_.OrderByDescending(pi => cells[pi.PositionIndex], comparer);
                        }
                    }
                    else
                    {
                        if (tupleSortDirection.SortDirection == ListSortDirection.Ascending)
                        {
                            orderedQuery = orderedQuery.ThenBy(pi => cells[pi.PositionIndex], comparer);
                        }
                        else
                        {
                            orderedQuery = orderedQuery.ThenByDescending(pi => cells[pi.PositionIndex], comparer);
                        }
                    }

                    positionItemInfos_ = orderedQuery.ToArray();
                }
#endif
            }

            return positionItemInfos_;
        }

#if !TINYCLR
        private class DefaultComparer : IComparer<object>
        {
            public int Compare(object x, object y)
            {
                double x1, y1;
                double.TryParse((string)x, out x1);
                double.TryParse((string)y, out y1);
                return (int)(x1 - y1);
            }
        }
#endif
    }

    #endregion

    #region Sorting Base

    internal abstract class ResultSorter<T> where T : AxisTupleVisitor
    {
        public Result Result { get; private set; }
        public bool HasRows { get; private set; }
        public bool HasColumns { get; private set; }

        protected ResultSorter(Result result, bool hasRows, bool hasColumns)
        {
            this.Result = result;
            this.HasRows = hasRows;
            this.HasColumns = hasColumns;
        }

        public abstract Result Sort();

        protected IEnumerable<Infragistics.Olap.Core.Data.Tuple> SortAxis(T visitor, Axis axis, IDictionary<int, int> indicesMap)
        {
            visitor.VisitTuples();

            IList<int> tupleIndices = visitor.VisitedTupleIndices;
            Infragistics.Olap.Core.Data.Tuple[] tuples = new Infragistics.Olap.Core.Data.Tuple[tupleIndices.Count];

            for (int i = 0; i < tupleIndices.Count; i++)
            {
                int index = tupleIndices[i];
                indicesMap.Add(index, i);
            }

            for (int i = 0; i < tupleIndices.Count; i++)
            {
                int index = tupleIndices[i];
                Infragistics.Olap.Core.Data.Tuple tuple = axis.Tuples[index];

                tuples[i] = tuple;
            }

#if TINYCLR
            return new List<Infragistics.Olap.Core.Data.Tuple>(tuples);
#else
            return tuples;
#endif
        }
    }

    internal abstract class AxisTupleVisitor
    {
        public Axis Axis { get; private set; }
        public IList<int> VisitedTupleIndices { get; private set; }

        public AxisTupleVisitor(Axis axis)
        {
            this.Axis = axis;
        }

        public virtual void VisitTuples()
        {
            if (this.Axis.PositionResolver.HasUnregisterdPositions)
            {
                this.Axis.PositionResolver.CompleteRegisterPositions();
            }

            this.VisitedTupleIndices = new List<int>(this.Axis.Tuples.Count);

            PositionItemInfo<string, object> rootItemPositionInfo = this.Axis.PositionResolver.RootPositionInfo;
            IEnumerable<PositionItemInfo<string, object>> positionItemInfos = rootItemPositionInfo.Values
                .Where(pi => pi.PositionItemDepth == rootItemPositionInfo.PositionItemDepthMin);
            foreach (PositionItemInfo<string, object> positionItemInfo in this.SortPositions(rootItemPositionInfo, positionItemInfos))
            {
                this.VisitTuples(rootItemPositionInfo, positionItemInfo);
            }
        }

        protected abstract IEnumerable<PositionItemInfo<string, object>> GetChildPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo);

        protected abstract IEnumerable<PositionItemInfo<string, object>> SortPositions(
            PositionItemInfo<string, object> hostPositionItemInfo,
            IEnumerable<PositionItemInfo<string, object>> positionItemInfos);

        private void VisitTuples(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo)
        {
            IEnumerable<PositionItemInfo<string, object>> hostedPositionsInfo = positionItemInfo.Values
                .Where(pi => pi.PositionItemDepth == positionItemInfo.PositionItemDepthMin);
            if (hostedPositionsInfo.Count() > 0)
            {
                // DD - 4/10/2017 - TFS235222
                // Added a missing null check for the HierarchyLevelKey property.
                // DD - 3/13/2017 - TFS231884
                // When we don't have an "all" level we will be unable to sort the hierarchy.
                // So we should sort any hierarchy which isn't the root one, doesn't have
                // a parent (since normally that would be the "all" level) and doesn't contain any "all" level.
                if (hostedPositionsInfo.All(p => p.PositionItemDepth > -1 && 
                                                 p.ParentKey == null && 
                                                 p.HierarchyLevelKey != null &&
                                                 p.HierarchyLevelKey.Contains("[all]") == false))
                    hostedPositionsInfo = this.SortPositions(hostPositionItemInfo, hostedPositionsInfo);

                foreach (PositionItemInfo<string, object> hostedItemInfo in hostedPositionsInfo)
                {
                    this.VisitTuples(positionItemInfo, hostedItemInfo);
                }
            }
            else
            {
                this.VisitedTupleIndices.Add(positionItemInfo.PositionIndex);
            }

            IEnumerable<PositionItemInfo<string, object>> childrenPosionInfo =
                this.GetChildPositions(hostPositionItemInfo, positionItemInfo);
            foreach (PositionItemInfo<string, object> childItemInfo in childrenPosionInfo)
            {
                this.VisitTuples(hostPositionItemInfo, childItemInfo);
            }
        }
    }

    #endregion
}
