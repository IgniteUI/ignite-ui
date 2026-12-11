using System;
using System.Text;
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
    internal interface ITableViewHeadersFactory
    {
        IList<TableViewHeaderCell> CreateHeaderCells();
    }

    internal class TableViewHeadersFactory : ITableViewHeadersFactory
    {
        private Axis SourceAxis { get; set; }
        private Axis OriginalAxis { get; set; }
        private HeaderCellsLayoutOrientation LayoutOrientation { get; set; }
        private bool IsParentInFront { get; set; }
        private IList<int> OrderedTuples { get; set; }

        public TableViewHeadersFactory(Axis sourceAxis, Axis originalAxis, HeaderCellsLayoutOrientation layoutOrientation, bool isParentInFront, IList<int> orderedTuples)
        {
            this.SourceAxis = sourceAxis;
            this.OriginalAxis = originalAxis;
            this.LayoutOrientation = layoutOrientation;
            this.IsParentInFront = isParentInFront;
            this.OrderedTuples = orderedTuples;
        }

        public IList<TableViewHeaderCell> CreateHeaderCells()
        {
            if (this.SourceAxis.PositionResolver.HasUnregisterdPositions)
            {
                this.SourceAxis.PositionResolver.CompleteRegisterPositions();
            }

            PositionItemInfo<string, object> rootPositionInfo = this.SourceAxis.PositionResolver.RootPositionInfo;
            IList<IList<TableViewHeaderCellSource>> headerCellCollections = new List<IList<TableViewHeaderCellSource>>();
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                headerCellCollections.Add(new List<TableViewHeaderCellSource>());
            }

            TableViewHeadersFactory.CreateHeaderCells(rootPositionInfo, rootPositionInfo.PositionItemDepthMin, headerCellCollections, this.IsParentInFront, this.OrderedTuples);

            IList<TableViewHeaderCell> result = new ArrayListCollection<TableViewHeaderCell>();
            int levelDepthOffset = 0;
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                IList<TableViewHeaderCellSource> headerCellsCollection = headerCellCollections[i];
                int directionIndex = 0;
                int maxLevelDepth = 0;
                foreach (TableViewHeaderCellSource cellSource in headerCellsCollection)
                {
                    int columnIndex;
                    int columnSpan;
                    int rowIndex;
                    int rowSpan;

                    if (this.LayoutOrientation == HeaderCellsLayoutOrientation.Horizontal)
                    {
                        columnIndex = directionIndex;
                        columnSpan = cellSource.HeaderSpanSource.SpanValue;

                        rowIndex = cellSource.PositionItemInfo.PositionItemDepth + levelDepthOffset;
                        rowSpan = cellSource.LevelSpanSource.SpanValue;
                    }
                    else
                    {
                        rowIndex = directionIndex;
                        rowSpan = cellSource.HeaderSpanSource.SpanValue;

                        columnIndex = cellSource.PositionItemInfo.PositionItemDepth + levelDepthOffset;
                        columnSpan = cellSource.LevelSpanSource.SpanValue;
                    }

                    IPosition<string, object> position = this.SourceAxis.Tuples[cellSource.PositionItemInfo.PositionIndex];
                    IPositionItem<string, object> positionItem = position[cellSource.PositionItemInfo.PositionItemIndex];

                    Infragistics.Olap.Core.Data.Tuple tuple = this.SourceAxis.Tuples[cellSource.TupleIndex];
                    if (this.OriginalAxis.PositionResolver.HasUnregisterdPositions)
                    {
                        this.OriginalAxis.PositionResolver.CompleteRegisterPositions();
                    }

                    int originalIndex = this.OriginalAxis.PositionResolver.GetPositionIndex(tuple);

                    TableViewHeaderCell headerCell = new TableViewHeaderCell
                    {
                        AxisName = this.SourceAxis.Name,
                        HierarchyNumber = cellSource.PositionItemInfo.PositionItemIndex,
                        LevelNumber = cellSource.PositionItemInfo.PositionItemDepth,
                        Caption = positionItem.Caption,
                        ColumnIndex = columnIndex,
                        ColumnSpan = columnSpan,

                        IsExpanded = cellSource.IsExpanded,
                        IsExpandable = cellSource.IsExpandable,

                        TupleIndex = originalIndex,
                        MemberIndex = cellSource.PositionItemInfo.PositionItemIndex,

                        RowIndex = rowIndex,
                        RowSpan = rowSpan
                    };

                    if (!cellSource.IsHeaderCellGroup)
                    {
                        directionIndex = directionIndex + cellSource.HeaderSpanSource.SpanValue;
                    }

                    maxLevelDepth = Math.Max(maxLevelDepth, cellSource.PositionItemInfo.PositionItemDepth);

                    result.Add(headerCell);
                }

                levelDepthOffset += maxLevelDepth + 1;
            }
            return result;
        }
        
        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            int topMostPositionItemDetph,
            IList<IList<TableViewHeaderCellSource>> headerCellsCollections,
            bool isParentInFront,
            IList<int> orderedTuples)
        {
            LevelSpanManager spanManager = new LevelSpanManager(hostPositionItemInfo.PositionSize);
            foreach (PositionItemInfo<string, object> positionItemInfo in hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == topMostPositionItemDetph))
            {
                TableViewHeaderCellSource tableViewHeaderCell;
                int headerCellSpan;
                TableViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, positionItemInfo, headerCellsCollections, spanManager, isParentInFront, orderedTuples, out tableViewHeaderCell, out headerCellSpan);
            }
        }

        private static void CreateHostedHeaderCells(
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            TableViewHeaderCellSource headerCellSource,
            IList<int> orderedTuples)
        {
            IList<PositionItemInfo<string, object>> hostedPosionsInfo = positionItemInfo.Values.
                Where(pi => pi.PositionItemDepth == positionItemInfo.PositionItemDepthMin).ToList();

            if (hostedPosionsInfo.Count > 0)
            {
                // go down through position's hosted items
                foreach (PositionItemInfo<string, object> hostedItemInfo in hostedPosionsInfo)
                {
                    TableViewHeaderCellSource hostedHeaderCell;
                    int hostedCellSpan;
                    TableViewHeadersFactory.CreateHeaderCells(positionItemInfo, hostedItemInfo, headerCellCollections,
                                                                spanManager, isParentInFront, orderedTuples, out hostedHeaderCell, out hostedCellSpan);

                    headerCellSource.HeaderSpanSource.SpanValue =
                        headerCellSource.HeaderSpanSource.SpanValue + hostedCellSpan; // hostedHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span adding one more cell for this child itself
                    if (hostedHeaderCell.IsHeaderCellGroup)
                    {
                        headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                orderedTuples.Add(positionItemInfo.PositionIndex);
            }

            headerCellSource.TupleIndex = positionItemInfo.PositionIndex;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            IList<int> orderedTuples,
            out TableViewHeaderCellSource headerCellSource, out int totalSpan)
        {
            IList<TableViewHeaderCellSource> headerCellsTargetCollection = headerCellCollections[positionItemInfo.PositionItemIndex];
            SpanSource levelSpanSource = spanManager.GetSpanSource(positionItemInfo.PositionItemIndex, positionItemInfo.PositionItemDepth);

            TableViewHeaderCellSource grandTotalHeaderCellSource = new TableViewHeaderCellSource()
            {
                LevelSpanSource = levelSpanSource,
                PositionItemInfo = positionItemInfo,
                ParentPositionItemInfo = hostPositionItemInfo,
                IsExpandable = positionItemInfo.IsExpandable
            };

            headerCellSource = grandTotalHeaderCellSource;

            if (isParentInFront)
            {
                headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                TableViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, true, grandTotalHeaderCellSource, orderedTuples);
            }

            IList<PositionItemInfo<string, object>> childrenPosionInfo = null;
            if (positionItemInfo.IsExpanded)
            {
                childrenPosionInfo =
                    hostPositionItemInfo.Values.Where(pi => pi.ParentKey == positionItemInfo.Key).ToList();
            }

            if (childrenPosionInfo != null && childrenPosionInfo.Count > 0)
            {
                TableViewHeaderCellSource headerGroupCellSource = new TableViewHeaderCellSource
                {
                    IsHeaderCellGroup = true,
                    PositionItemInfo = positionItemInfo,
                    IsExpandable = positionItemInfo.IsExpandable
                };

                headerCellsTargetCollection.Add(headerGroupCellSource);

                foreach (PositionItemInfo<string, object> childItemInfo in childrenPosionInfo)
                {
                    TableViewHeaderCellSource childHeaderCell;
                    int childItemSpan;
                    TableViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, childItemInfo, headerCellCollections, spanManager, isParentInFront, orderedTuples, out childHeaderCell, out childItemSpan);

                    headerGroupCellSource.HeaderSpanSource.SpanValue =
                        headerGroupCellSource.HeaderSpanSource.SpanValue + childItemSpan; //childHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span for this child
                    if (childHeaderCell.IsHeaderCellGroup)
                    {
                        headerGroupCellSource.HeaderSpanSource.SpanValue =
                            headerGroupCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerGroupCellSource.HeaderSpanSource.SpanValue = headerGroupCellSource.HeaderSpanSource.SpanValue - 1;

                grandTotalHeaderCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.IsExpandable = false;

                headerGroupCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.HeaderCellGroup = headerGroupCellSource;

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                headerGroupCellSource.TupleIndex = grandTotalHeaderCellSource.TupleIndex;
                headerCellSource = headerGroupCellSource;

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue +
                            headerGroupCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                if (positionItemInfo.IsExpanded)
                {
                    grandTotalHeaderCellSource.IsExpandable = false;
                }

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue;
            }
        }
    }    

    internal class TableSuperCompactViewHeadersFactory : ITableViewHeadersFactory
    {
        private Axis SourceAxis { get; set; }
        private Axis OriginalAxis { get; set; }
        private HeaderCellsLayoutOrientation LayoutOrientation { get; set; }
        private bool IsParentInFront { get; set; }
        private IList<int> OrderedTuples { get; set; }

        public TableSuperCompactViewHeadersFactory(Axis sourceAxis, Axis originalAxis, HeaderCellsLayoutOrientation layoutOrientation, bool isParentInFront, IList<int> orderedTuples)
        {
            this.SourceAxis = sourceAxis;
            this.OriginalAxis = originalAxis;
            this.LayoutOrientation = layoutOrientation;
            this.IsParentInFront = isParentInFront;
            this.OrderedTuples = orderedTuples;
        }

        public IList<TableViewHeaderCell> CreateHeaderCells()
        {
            if (this.SourceAxis.PositionResolver.HasUnregisterdPositions)
            {
                this.SourceAxis.PositionResolver.CompleteRegisterPositions();
            }

            PositionItemInfo<string, object> rootPositionInfo = this.SourceAxis.PositionResolver.RootPositionInfo;
            IList<IList<TableViewHeaderCellSource>> headerCellCollections = new List<IList<TableViewHeaderCellSource>>();
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                headerCellCollections.Add(new List<TableViewHeaderCellSource>());
            }

            TableSuperCompactViewHeadersFactory.CreateHeaderCells(rootPositionInfo, rootPositionInfo.PositionItemDepthMin, headerCellCollections, this.IsParentInFront, this.OrderedTuples);

            IList<TableViewHeaderCell> result = new ArrayListCollection<TableViewHeaderCell>();
            int levelDepthOffset = 0;
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                IList<TableViewHeaderCellSource> headerCellsCollection = headerCellCollections[i];
                int directionIndex = 0;
                int maxLevelDepth = 0;
                foreach (TableViewHeaderCellSource cellSource in headerCellsCollection)
                {
                    int columnIndex;
                    int columnSpan;
                    int rowIndex;
                    int rowSpan;

                    if (this.LayoutOrientation == HeaderCellsLayoutOrientation.Horizontal)
                    {
                        columnIndex = directionIndex;
                        columnSpan = cellSource.HeaderSpanSource.SpanValue;

                        rowIndex = levelDepthOffset;
                        rowSpan = 1;
                    }
                    else
                    {
                        rowIndex = directionIndex;
                        rowSpan = cellSource.HeaderSpanSource.SpanValue;

                        columnIndex = levelDepthOffset;
                        columnSpan = 1;
                    }

                    IPosition<string, object> position = this.SourceAxis.Tuples[cellSource.PositionItemInfo.PositionIndex];
                    IPositionItem<string, object> positionItem = position[cellSource.PositionItemInfo.PositionItemIndex];

                    Infragistics.Olap.Core.Data.Tuple tuple = this.SourceAxis.Tuples[cellSource.TupleIndex];
                    if (this.OriginalAxis.PositionResolver.HasUnregisterdPositions)
                    {
                        this.OriginalAxis.PositionResolver.CompleteRegisterPositions();
                    }

                    int originalIndex = this.OriginalAxis.PositionResolver.GetPositionIndex(tuple);

                    TableViewHeaderCell headerCell = new TableViewHeaderCell
                    {
                        AxisName = this.SourceAxis.Name,
                        HierarchyNumber = cellSource.PositionItemInfo.PositionItemIndex,
                        LevelNumber = cellSource.PositionItemInfo.PositionItemDepth,
                        Caption = positionItem.Caption,
                        ColumnIndex = columnIndex,
                        ColumnSpan = columnSpan,

                        IsExpanded = cellSource.IsExpanded,
                        IsExpandable = cellSource.IsExpandable,
                        TupleIndex = originalIndex,
                        MemberIndex = cellSource.PositionItemInfo.PositionItemIndex,

                        RowIndex = rowIndex,
                        RowSpan = rowSpan
                    };

                    if (!cellSource.IsHeaderCellGroup)
                    {
                        directionIndex = directionIndex + cellSource.HeaderSpanSource.SpanValue;
                    }

                    result.Add(headerCell);
                }

                levelDepthOffset += maxLevelDepth + 1;
            }
            return result;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            int topMostPositionItemDetph,
            IList<IList<TableViewHeaderCellSource>> headerCellsCollections,
            bool isParentInFront,
            IList<int> orderedTuples)
        {
            LevelSpanManager spanManager = new LevelSpanManager(hostPositionItemInfo.PositionSize);
            foreach (PositionItemInfo<string, object> positionItemInfo in hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == topMostPositionItemDetph))
            {
                TableViewHeaderCellSource tableViewHeaderCell;
                int headerCellSpan;
                TableSuperCompactViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, positionItemInfo, headerCellsCollections, spanManager, isParentInFront, orderedTuples, out tableViewHeaderCell, out headerCellSpan);
            }
        }

        private static void CreateHostedHeaderCells(
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            TableViewHeaderCellSource headerCellSource,
            IList<int> orderedTuples)
        {
            IList<PositionItemInfo<string, object>> hostedPosionsInfo = positionItemInfo.Values.
                Where(pi => pi.PositionItemDepth == positionItemInfo.PositionItemDepthMin).ToList();

            if (hostedPosionsInfo.Count > 0)
            {
                // go down through position's hosted items
                foreach (PositionItemInfo<string, object> hostedItemInfo in hostedPosionsInfo)
                {
                    TableViewHeaderCellSource hostedHeaderCell;
                    int hostedCellSpan;
                    TableSuperCompactViewHeadersFactory.CreateHeaderCells(positionItemInfo, hostedItemInfo, headerCellCollections,
                                                                spanManager, isParentInFront, orderedTuples, out hostedHeaderCell, out hostedCellSpan);

                    headerCellSource.HeaderSpanSource.SpanValue =
                        headerCellSource.HeaderSpanSource.SpanValue + hostedCellSpan; // hostedHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span adding one more cell for this child itself
                    if (hostedHeaderCell.HeaderCellGroup != null)
                    {
                        headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                orderedTuples.Add(positionItemInfo.PositionIndex);
            }

            headerCellSource.TupleIndex = positionItemInfo.PositionIndex;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            IList<int> orderedTuples,
            out TableViewHeaderCellSource headerCellSource, out int totalSpan)
        {
            IList<TableViewHeaderCellSource> headerCellsTargetCollection = headerCellCollections[positionItemInfo.PositionItemIndex];
            SpanSource levelSpanSource = spanManager.GetSpanSource(positionItemInfo.PositionItemIndex, positionItemInfo.PositionItemDepth);

            TableViewHeaderCellSource grandTotalHeaderCellSource = new TableViewHeaderCellSource()
            {
                LevelSpanSource = levelSpanSource,
                PositionItemInfo = positionItemInfo,
                IsExpandable = positionItemInfo.IsExpandable
            };

            headerCellSource = grandTotalHeaderCellSource;

            if (isParentInFront)
            {
                headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                TableSuperCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, true, grandTotalHeaderCellSource, orderedTuples);
            }

            IList<PositionItemInfo<string, object>> childrenPosionInfo = null;
            if (positionItemInfo.IsExpanded)
            {
                childrenPosionInfo =
                    hostPositionItemInfo.Values.Where(pi => pi.ParentKey == positionItemInfo.Key).ToList();
            }

            if (childrenPosionInfo != null && childrenPosionInfo.Count > 0)
            {
                TableViewHeaderCellSource headerGroupCellSource = new TableViewHeaderCellSource
                {
                    IsHeaderCellGroup = true,
                    PositionItemInfo = positionItemInfo,
                    IsExpandable = positionItemInfo.IsExpandable
                };

                //headerCellsTargetCollection.Add(headerGroupCellSource);

                foreach (PositionItemInfo<string, object> childItemInfo in childrenPosionInfo)
                {
                    TableViewHeaderCellSource childHeaderCell;
                    int childItemSpan;
                    TableSuperCompactViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, childItemInfo, headerCellCollections, spanManager, isParentInFront, orderedTuples, out childHeaderCell, out childItemSpan);

                    headerGroupCellSource.HeaderSpanSource.SpanValue =
                        headerGroupCellSource.HeaderSpanSource.SpanValue + childItemSpan; //childHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span for this child
                    if (childHeaderCell.HeaderCellGroup != null)
                    {
                        headerGroupCellSource.HeaderSpanSource.SpanValue =
                            headerGroupCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerGroupCellSource.HeaderSpanSource.SpanValue = headerGroupCellSource.HeaderSpanSource.SpanValue - 1;

                grandTotalHeaderCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.IsExpandable = true;

                //headerGroupCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.HeaderCellGroup = headerGroupCellSource;

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableSuperCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                headerGroupCellSource.TupleIndex = grandTotalHeaderCellSource.TupleIndex;
                //headerCellSource = headerGroupCellSource;

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue +
                            headerGroupCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                if (positionItemInfo.IsExpanded)
                {
                    grandTotalHeaderCellSource.IsExpandable = false;
                }

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableSuperCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue;
            }
        }        
    }

#if WINFORMS
    #region TableCompactViewHeadersFactory
    internal class TableCompactViewHeadersFactory : ITableViewHeadersFactory
    {
        private Axis SourceAxis { get; set; }
        private Axis OriginalAxis { get; set; }
        private HeaderCellsLayoutOrientation LayoutOrientation { get; set; }
        private bool IsParentInFront { get; set; }
        private IList<int> OrderedTuples { get; set; }

        public TableCompactViewHeadersFactory(
            Axis sourceAxis,
            Axis originalAxis,
            IList<int> orderedTuples)
        {
            this.SourceAxis = sourceAxis;
            this.OriginalAxis = originalAxis;
            this.LayoutOrientation = HeaderCellsLayoutOrientation.Vertical;
            this.IsParentInFront = false;
            this.OrderedTuples = orderedTuples;
        }

    #region GetHierarchyZeroPositions
        private IList<PositionItemInfo<string, object>> GetHierarchyZeroPositions(PositionItemInfo<string, object> rootPositionInfo)
        {
            List<PositionItemInfo<string, object>> list = new List<PositionItemInfo<string, object>>();
            foreach ( PositionItemInfo<string, object> item in rootPositionInfo.Values)
            {
                if ( item.PositionItemIndex == 0 )
                    list.Add(item);
            }

            return list;
        }
        #endregion GetHierarchyZeroPositions

        public IList<TableViewHeaderCell> CreateHeaderCells()
        {
            if (this.SourceAxis.PositionResolver.HasUnregisterdPositions)
            {
                this.SourceAxis.PositionResolver.CompleteRegisterPositions();
            }

            PositionItemInfo<string, object> rootPositionInfo = this.SourceAxis.PositionResolver.RootPositionInfo;

            //  BF 5/14/14  CompactRowHeaders
            IList<PositionItemInfo<string, object>> list = this.GetHierarchyZeroPositions(rootPositionInfo);
            HeaderTree tree = new HeaderTree(list, rootPositionInfo.PositionSize);

            IList<IList<TableViewHeaderCellSource>> headerCellCollections = new List<IList<TableViewHeaderCellSource>>();
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                headerCellCollections.Add(new List<TableViewHeaderCellSource>());
            }

            TableCompactViewHeadersFactory.CreateHeaderCells(rootPositionInfo, rootPositionInfo.PositionItemDepthMin, headerCellCollections, this.IsParentInFront, this.OrderedTuples);

            IList<TableViewHeaderCell> result = new ArrayListCollection<TableViewHeaderCell>();
            int levelDepthOffset = 0;
            for (int i = 0; i < rootPositionInfo.PositionSize; i++)
            {
                IList<TableViewHeaderCellSource> headerCellsCollection = headerCellCollections[i];
                int directionIndex = 0;
                int maxLevelDepth = 0;
                foreach (TableViewHeaderCellSource cellSource in headerCellsCollection)
                {
                    int columnIndex;
                    int columnSpan;
                    int rowIndex;
                    int rowSpan;

                    if (this.LayoutOrientation == HeaderCellsLayoutOrientation.Horizontal)
                    {
                        columnIndex = directionIndex;
                        columnSpan = cellSource.HeaderSpanSource.SpanValue;

                        rowIndex = levelDepthOffset;
                        rowSpan = 1;
                    }
                    else
                    {
                        rowIndex = directionIndex;
                        rowSpan = cellSource.HeaderSpanSource.SpanValue;

                        columnIndex = levelDepthOffset;
                        columnSpan = 1;
                    }

                    IPosition<string, object> position = this.SourceAxis.Tuples[cellSource.PositionItemInfo.PositionIndex];
                    IPositionItem<string, object> positionItem = position[cellSource.PositionItemInfo.PositionItemIndex];

                    Infragistics.Olap.Core.Data.Tuple tuple = this.SourceAxis.Tuples[cellSource.TupleIndex];
                    if (this.OriginalAxis.PositionResolver.HasUnregisterdPositions)
                    {
                        this.OriginalAxis.PositionResolver.CompleteRegisterPositions();
                    }

                    int originalIndex = this.OriginalAxis.PositionResolver.GetPositionIndex(tuple);
                    Header header = tree[cellSource.PositionItemInfo];

                    //  BF 5/14/14  CompactRowHeaders
                    int headerSpan = header != null ? header.HeaderSpan : 0;
                    int rowOrigin = header != null ? header.RowOrigin : 0;

                    TableViewHeaderCell headerCell = new TableViewHeaderCell
                    {
                        AxisName = this.SourceAxis.Name,
                        HierarchyNumber = cellSource.PositionItemInfo.PositionItemIndex,
                        LevelNumber = cellSource.PositionItemInfo.PositionItemDepth,
                        Caption = positionItem.Caption,
                        ColumnIndex = columnIndex,
                        ColumnSpan = columnSpan,

                        IsExpanded = cellSource.IsExpanded,
                        IsExpandable = cellSource.IsExpandable,
                        TupleIndex = originalIndex,
                        MemberIndex = cellSource.PositionItemInfo.PositionItemIndex,

                        RowIndex = rowIndex,
                        RowSpan = rowSpan,

                        //  BF 5/14/14  CompactRowHeaders
                        HeaderSpan = headerSpan,
                        RowOrigin = rowOrigin
                    };

                    if (!cellSource.IsHeaderCellGroup)
                    {
                        directionIndex = directionIndex + cellSource.HeaderSpanSource.SpanValue;
                    }

                    result.Add(headerCell);
                }

                levelDepthOffset += maxLevelDepth + 1;
            }
            return result;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            int topMostPositionItemDetph,
            IList<IList<TableViewHeaderCellSource>> headerCellsCollections,
            bool isParentInFront,
            IList<int> orderedTuples)
        {
            LevelSpanManager spanManager = new LevelSpanManager(hostPositionItemInfo.PositionSize);
            foreach (PositionItemInfo<string, object> positionItemInfo in hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == topMostPositionItemDetph))
            {
                TableViewHeaderCellSource tableViewHeaderCell;
                int headerCellSpan;
                TableCompactViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, positionItemInfo, headerCellsCollections, spanManager, isParentInFront, orderedTuples, out tableViewHeaderCell, out headerCellSpan);
            }
        }

        private static void CreateHostedHeaderCells(
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            TableViewHeaderCellSource headerCellSource,
            IList<int> orderedTuples)
        {
            IList<PositionItemInfo<string, object>> hostedPosionsInfo = positionItemInfo.Values.
                Where(pi => pi.PositionItemDepth == positionItemInfo.PositionItemDepthMin).ToList();

            if (hostedPosionsInfo.Count > 0)
            {
                // go down through position's hosted items
                foreach (PositionItemInfo<string, object> hostedItemInfo in hostedPosionsInfo)
                {
                    TableViewHeaderCellSource hostedHeaderCell;
                    int hostedCellSpan;
                    TableCompactViewHeadersFactory.CreateHeaderCells(positionItemInfo, hostedItemInfo, headerCellCollections,
                                                                spanManager, isParentInFront, orderedTuples, out hostedHeaderCell, out hostedCellSpan);

                    headerCellSource.HeaderSpanSource.SpanValue =
                        headerCellSource.HeaderSpanSource.SpanValue + hostedCellSpan; // hostedHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span adding one more cell for this child itself
                    if (hostedHeaderCell.HeaderCellGroup != null)
                    {
                        headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerCellSource.HeaderSpanSource.SpanValue = headerCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                orderedTuples.Add(positionItemInfo.PositionIndex);
            }

            headerCellSource.TupleIndex = positionItemInfo.PositionIndex;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo,
            IList<IList<TableViewHeaderCellSource>> headerCellCollections,
            LevelSpanManager spanManager,
            bool isParentInFront,
            IList<int> orderedTuples,
            out TableViewHeaderCellSource headerCellSource, out int totalSpan)
        {
            IList<TableViewHeaderCellSource> headerCellsTargetCollection = headerCellCollections[positionItemInfo.PositionItemIndex];
            SpanSource levelSpanSource = spanManager.GetSpanSource(positionItemInfo.PositionItemIndex, positionItemInfo.PositionItemDepth);

            TableViewHeaderCellSource grandTotalHeaderCellSource = new TableViewHeaderCellSource()
            {
                LevelSpanSource = levelSpanSource,
                PositionItemInfo = positionItemInfo,
                IsExpandable = positionItemInfo.IsExpandable
            };

            headerCellSource = grandTotalHeaderCellSource;

            if (isParentInFront)
            {
                headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                TableCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, true, grandTotalHeaderCellSource, orderedTuples);
            }

            IList<PositionItemInfo<string, object>> childrenPosionInfo = null;
            if (positionItemInfo.IsExpanded)
            {
                childrenPosionInfo =
                    hostPositionItemInfo.Values.Where(pi => pi.ParentKey == positionItemInfo.Key).ToList();
            }

            if (childrenPosionInfo != null && childrenPosionInfo.Count > 0)
            {
                TableViewHeaderCellSource headerGroupCellSource = new TableViewHeaderCellSource
                {
                    IsHeaderCellGroup = true,
                    PositionItemInfo = positionItemInfo,
                    IsExpandable = positionItemInfo.IsExpandable
                };

                //headerCellsTargetCollection.Add(headerGroupCellSource);

                foreach (PositionItemInfo<string, object> childItemInfo in childrenPosionInfo)
                {
                    TableViewHeaderCellSource childHeaderCell;
                    int childItemSpan;
                    TableCompactViewHeadersFactory.CreateHeaderCells(hostPositionItemInfo, childItemInfo, headerCellCollections, spanManager, isParentInFront, orderedTuples, out childHeaderCell, out childItemSpan);

                    headerGroupCellSource.HeaderSpanSource.SpanValue =
                        headerGroupCellSource.HeaderSpanSource.SpanValue + childItemSpan; //childHeaderCell.HeaderSpanSource.SpanValue;

                    // increase span for this child
                    if (childHeaderCell.HeaderCellGroup != null)
                    {
                        headerGroupCellSource.HeaderSpanSource.SpanValue =
                            headerGroupCellSource.HeaderSpanSource.SpanValue + 1;
                    }
                }

                headerGroupCellSource.HeaderSpanSource.SpanValue = headerGroupCellSource.HeaderSpanSource.SpanValue - 1;

                grandTotalHeaderCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.IsExpandable = true;

                //headerGroupCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.HeaderCellGroup = headerGroupCellSource;

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                headerGroupCellSource.TupleIndex = grandTotalHeaderCellSource.TupleIndex;
                //headerCellSource = headerGroupCellSource;

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue +
                            headerGroupCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                if (positionItemInfo.IsExpanded)
                {
                    grandTotalHeaderCellSource.IsExpandable = false;
                }

                if (!isParentInFront)
                {
                    headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
                    TableCompactViewHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellCollections, spanManager, false, grandTotalHeaderCellSource, orderedTuples);
                }

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue;
            }
        }

    #region Header class
        internal class Header
        {
            private List<Header> headers = null;
            private int? headerSpan = null;
            // DD - 11/16/2015 - TFS208777
            // We may have more than one zero level (root) headers, so we will keep them in the sibling collection
            private List<Header> siblingHeaders = null;

            internal Header(PositionItemInfo<string, object> positionItem)
            {
                this.PositionItem = positionItem;
                this.Index = -1;
            }

            internal PositionItemInfo<string, object> PositionItem
            {
                get;
                private set;
            }

            internal IList<Header> Headers
            {
                get
                {
                    if ( this.headers == null )
                        this.headers = new List<Header>();

                    return this.headers;
                }
            }

            internal IList<Header> SiblingHeaders
            {
                get
                {
                    if (this.siblingHeaders == null)
                        this.siblingHeaders = new List<Header>();

                    return this.siblingHeaders;
                }
            }

            internal Header Parent
            {
                get;
                private set;
            }

            internal Header NextHierarchyRoot
            {
                get;
                set;
            }

            internal Header PreviousHierarchyParent
            {
                get;
                set;
            }

            internal int HeaderSpan
            {
                get
                {
                    if ( this.headerSpan.HasValue == false )
                    {
                        int span = 0;
                        Header.GetHeaderSpan(this.headers, ref span);

                        //  If there are no expanded headers in any of the descendant
                        //  hierarchies, increase span by one to account for the header itself.
                        if (this.NextHierarchyRoot != null)
                        {
                            span += this.NextHierarchyRoot.HeaderSpan;
                            // DD - 11/16/2015 - TFS208777
                            // Take into account the sibling headers.
                            Header.GetHeaderSpan(this.NextHierarchyRoot.siblingHeaders, ref span);
                        }
                        else
                            span += 1;

                        this.headerSpan = Math.Max(span, 1);
                    }

                    return this.headerSpan.Value;
                }
            }

            internal int CurrentChildOffset
            {
                get;
                set;
            }

            internal int RowOrigin
            {
                get;
                set;
            }

            internal int Index
            {
                get;
                private set;
            }

            internal void AddChild(Header child)
            {
                int index = this.Headers.Count;
                this.Headers.Add(child);
                child.Parent = this;
                child.Index = index;
            }

            static private void GetHeaderSpan(List<Header> headers, ref int span)
            {
                if ( headers == null )
                    return;

                foreach( Header child in headers )
                {
                    span += child.HeaderSpan;
                }
            }

            public override string ToString()
            {
#if DEBUG
                if ( this.Parent == null )
                    return this.PositionItem.Caption;

                StringBuilder sb = new StringBuilder();
                Header header = this;

                while ( header != null )
                {
                    sb.Insert(0, string.Format("/{0}", header.PositionItem.Caption));
                    header = header.Parent;
                }

                return sb.ToString();
#else
                return base.ToString();
#endif
            }
        }
        #endregion Header class

    #region HeaderTree class
#if DEBUG
        /// <summary>
        /// Creates a tree structure from PositionItemInfo objects.
        /// Each hierarchy is processed separately; the PositionItemInfo
        /// objects that belong to a given hierarchy are arranged so that
        /// the level n items become members of the Headers collections
        /// of level (n - 1) items, i.e., their logical parent. This process
        /// continues recursively until all levels for that hierarchy are
        /// processed. All of this business was necessary to get the number
        /// of headers vertically spanned, since a level[n] header needs to
        /// treat it's level[n + 1] headers as logical children, even though
        /// they belong to the same hierarchy.
        /// 
        /// Each header in hierarchy[n] references the 'root' header for
        /// hierarchy[n + 1] via the NextHierarchyRoot property. Similarly,
        /// each header references the header from the previous hierarchy
        /// with which it is associated, via the PreviousHierarchyParent
        /// property. This was necessary to (a) derive the additional span
        /// needed to accommodate the hierarchy[n + 1] items, and (b) to track
        /// the row origin, since items do not appear in the PositionItemInfo
        /// list in the same order as they need to be positioned.
        /// 
        /// </summary>
#endif
        internal class HeaderTree
        {
    #region Fields
            private Dictionary<PositionItemInfo<string, object>, Header> table = null;
            private int[] levelsByHierarchy = null;
            #endregion Fields

    #region Constructor
            internal HeaderTree(IList<PositionItemInfo<string, object>> list, int hierarchyCount)
            {
                this.levelsByHierarchy = new int[hierarchyCount];
                this.Initialize(list);
                this.CalcRowOrigins();
            }
            #endregion Constructor

    #region Initialize
            private void Initialize(IList<PositionItemInfo<string, object>> list)
            {
                this.ProcessHierarchyZero(list);

                //  Iterate the hierarchy zero position items again, this time
                //  processing their next hierarchy descendants.
                foreach( PositionItemInfo<string, object> item in list ) 
                {
                    Header header = this.GetHeader(item);

                    if ( header == null )
                        continue;

                    this.ProcessNextHierarchy(header);
                }
            }
            #endregion Initialize

    #region ProcessHierarchyZero
            /// <summary>
            /// Creates headers for the position items from hierarchy zero.
            /// </summary>
            private void ProcessHierarchyZero(IList<PositionItemInfo<string, object>> list)
            {
                Dictionary<string, PositionItemInfo<string, object>> keyTable =
                    new Dictionary<string, PositionItemInfo<string, object>>(list.Count);

                //  First table all the hierarchy zero position items by key
                //  We can do this because keys are unique in hierarchy zero
                //
                //  We also set the root header here since there is only one
                //  level zero position item in this list (assert that)
                for ( int i = 0, count = list.Count; i < count; i ++ )
                {
                    PositionItemInfo<string, object> item = list[i];
                    keyTable.Add( item.Key, item);

                    if (item.PositionItemDepth == 0)
                    {
                        // DD - 11/16/2015 - TFS208777
                        // We may have more than one zero level (root) headers, so we will keep them in the sibling collection
                        if (this.Root == null)
                            this.Root = this.AddHeader(item);
                        else
                        {
                            var header = this.AddHeader(item);
                            this.Root.SiblingHeaders.Add(header);
                            header.PreviousHierarchyParent = this.Root.PreviousHierarchyParent;
                        }
                    }
                }

                //  Now iterate the list again, this time finding the parent
                //  header for each one, and adding itself to that parent's
                //  Headers collection.
                for ( int i = 0, count = list.Count; i < count; i ++ )
                {
                    PositionItemInfo<string, object> item = list[i];

                    //  Find the parent position item
                    PositionItemInfo<string, object> parentItem = null;
                    string parentKey = item.ParentKey;
                    if ( string.IsNullOrEmpty(parentKey) == false &&
                         keyTable.TryGetValue(parentKey, out parentItem) )
                    {
                        Header parentHeader = this.AddHeader(parentItem);
                        Header header = this.AddHeader(item);
                        
                        parentHeader.AddChild(header);
                    }

                }
            }
            #endregion ProcessHierarchyZero

    #region ProcessNextHierarchy
            /// <summary>
            /// Creates headers for the children of the specified header
            /// from the previous hierarchy.
            /// </summary>
            private void ProcessNextHierarchy(Header previousHierarchy)
            {
                //  Get the position item
                PositionItemInfo<string, object> positionItem = previousHierarchy.PositionItem;

                //  If there are no children, we have drilled down to the last hierarchy so return
                PositionItemInfo<string, object>.ValueCollection values = positionItem.Values;
                if ( values.Count == 0 )
                    return;

                //  Table the key of each item since we have to do a lookup
                //  for each iteration of the item's values.
                Dictionary<string, PositionItemInfo<string, object>> keyTable =
                    new Dictionary<string, PositionItemInfo<string, object>>(values.Count);

                Header root = null;
                foreach( PositionItemInfo<string, object> item in values ) 
                {
                    keyTable.Add( item.Key, item);

                    //  Also track the root item, which is the level zero item
                    //  for this hierarchy
                    if (item.PositionItemDepth == 0)
                    {
                        // DD - 11/16/2015 - TFS208777
                        // We may have multiple level zero items, so we will keep the additional items in the SiblingHeaders collection
                        if (root == null)
                            root = this.AddHeader(item);
                        else
                            root.SiblingHeaders.Add(this.AddHeader(item));
                    }
                }

                //  If there is only one header, and it has no parent key, it is the root
                //  for the next hierarchy, and collapsed, so process differently.
                if ( values.Count == 1 && root != null && root.PositionItem.ParentKey == null )
                {
                    this.ProcessNextHierarchy(root);
                }
                else
                {
                    //  Now iterate the list again, this time finding the parent
                    //  header for each one, and adding itself to that parent's
                    //  Headers collection.
                    foreach( PositionItemInfo<string, object> item in values ) 
                    {
                        //  Find the parent position item
                        PositionItemInfo<string, object> parentItem = null;
                        Header header = null;
                        string parentKey = item.ParentKey;
                        if ( string.IsNullOrEmpty(parentKey) == false &&
                             keyTable.TryGetValue(parentKey, out parentItem) )
                        {
                            Header parentHeader = this.AddHeader(parentItem);
                            header = this.AddHeader(item);
                            parentHeader.AddChild(header);
                        }
                        else
                        {
                            //  If there is no parent key, just add the header
                            //  Note that this means it won't belong to any Headers
                            //  collection. This was needed to handle the case where
                            //  there were 3 hierarchies, and the last one had no headers
                            //  expanded.
                            header = this.AddHeader(item);
                        }

                        //  Now, call this method recursively on the header
                        //  that was just created
                        if ( header != null )
                            this.ProcessNextHierarchy(header);
                    }
                }

                //  Store a reference on the previous hierarchy's header to the
                //  root for the next hierarchy
                previousHierarchy.NextHierarchyRoot = root;
                root.PreviousHierarchyParent = previousHierarchy;

                // DD - 11/16/2015 - TFS208777
                // Link the sibling headers to the root's parent
                foreach (var sibling in root.SiblingHeaders)
                {
                    sibling.PreviousHierarchyParent = previousHierarchy;
                }
            }
            #endregion ProcessHierarchy

    #region AddHeader
            /// <summary>
            /// Adds one if it doesn't already exist
            /// </summary>
            private Header AddHeader(PositionItemInfo<string, object> positionItemInfo)
            {
                Header header = null;

                if ( this.table != null )
                {
                    if ( this.table.TryGetValue(positionItemInfo, out header) )
                        return header;
                }
                else
                    this.table = new Dictionary<PositionItemInfo<string, object>, Header>();

                header = new Header(positionItemInfo);
                this.table.Add(positionItemInfo, header);

                //  Track the deepest level for each hierarchy so we don't
                //  have to iterate the entire list to get that later
                int hierarchy = positionItemInfo.PositionItemIndex;
                int level = positionItemInfo.PositionItemDepth;
                this.levelsByHierarchy[hierarchy] = Math.Max(this.levelsByHierarchy[hierarchy], level + 1);

                return header;
            }
            #endregion AddHeader

    #region GetHeader
            /// <summary>
            /// Returns the header for the specified position item or null
            /// if it does not exist.
            /// </summary>
            private Header GetHeader(PositionItemInfo<string, object> positionItemInfo)
            {
                Header header = null;

                return this.table.TryGetValue(positionItemInfo, out header) ? header : null;
            }
            #endregion GetHeader

    #region Root
            internal Header Root
            {
                get;
                private set;
            }
            #endregion Root

    #region Indexer
            internal Header this[PositionItemInfo<string, object> positionItemInfo]
            {
                get
                {
                    Header header = null;
                    return  this.table != null &&
                            this.table.TryGetValue(positionItemInfo, out header) ?
                            header :
                            null;
                }
            }
            #endregion Indexer

    #region Dump
            //public string Dump(int hierarchy)
            //{
            //    StringBuilder sb = new StringBuilder();

            //    IEnumerable<Header> headers =
            //        this.table.Values
            //        .Where(h => (h.PositionItem.PositionItemIndex == hierarchy));

            //    sb.AppendLine( string.Format("Headers for Hierarchy[{0}]", hierarchy) );
            //    foreach( Header header in headers )
            //    {
            //        PositionItemInfo<string, object> item = header.PositionItem;
            //        sb.AppendLine( string.Format("{0}: Level={1}, Span={2}, Parent={3}, Index = {4}", item.Caption, item.PositionItemDepth, header.HeaderSpan, header.Parent != null ? header.Parent.PositionItem.Caption : "{NULL}", header.Index) );
            //    }

            //    return sb.ToString();
            //}
            #endregion Dump

    #region Indexers

            /// <summary>
            /// Returns the headers belonging to the specified hierarchy
            /// at the specified level.
            /// </summary>
            public IEnumerable<Header> this[int hierarchy, int level]
            {
                get
                {
                    IEnumerable<Header> headers =
                        this.table.Values
                        .Where(
                            h => h.PositionItem.PositionItemIndex == hierarchy &&
                                 h.PositionItem.PositionItemDepth == level);

                    return headers;
                }
            }

            /// <summary>
            /// Returns the headers belonging to the specified hierarchy.
            /// </summary>
            public IEnumerable<Header> this[int hierarchy]
            {
                get
                {
                    IEnumerable<Header> headers =
                        this.table.Values
                        .Where(h => h.PositionItem.PositionItemIndex == hierarchy);

                    return headers;
                }
            }

            #endregion Indexers

    #region GetLevelCount
            public int GetLevelCount(int hierarchy)
            {
                return hierarchy >= this.levelsByHierarchy.Length ? 0 : this.levelsByHierarchy[hierarchy];
            }
            #endregion GetLevelCount

    #region CalcRowOrigins
            private void CalcRowOrigins()
            {
                for ( int hierarchy = 0, count = this.levelsByHierarchy.Length; hierarchy < count; hierarchy ++ )
                {
                    this.CalcRowOrigins(hierarchy);
                }
            }

            private void CalcRowOrigins(int hierarchy)
            {
                for ( int level = 0, count = this.levelsByHierarchy[hierarchy]; level < count; level ++ )
                {
                    this.CalcRowOrigins(hierarchy, level);
                }
            }

            private void CalcRowOrigins(int hierarchy, int level)
            {
                IEnumerable<Header> headers = this[hierarchy, level];

                int origin = 0;

                foreach ( Header header in headers )
                {
                    //  Initialize the CurrentChildOffset for this header
                    //  This is used when the next level is processed
                    header.CurrentChildOffset = 0;

                    //  Level zero headers are always relative to 0 for hierarchy
                    //  zero, and the previous hiearchy parent for all other
                    //  hierarchies
                    if ( level == 0 )
                    {
                        if ( hierarchy == 0 )
                        {
                            header.RowOrigin = origin;
                            origin += header.HeaderSpan;
                        }
                        else
                        {
                            //  Reset CurrentChildOffset if this is the first child
                            if ( header.Index == 0 )
                                header.PreviousHierarchyParent.CurrentChildOffset = 0;

                            //  Since previous hierarchies have already been processed,
                            //  use the row origin of the parent from the previous hierarchy
                            //  as an offset for this one.
                            header.RowOrigin = header.PreviousHierarchyParent.RowOrigin;
                            header.RowOrigin += header.PreviousHierarchyParent.CurrentChildOffset;
                            header.PreviousHierarchyParent.CurrentChildOffset += header.HeaderSpan;
                        }
                    }
                    else
                    {
                        //  Since previous levels have already been processed,
                        //  use the parent's row origin as an offset for this one.
                        Header parent = header.Parent;
                        header.RowOrigin = (parent.RowOrigin + parent.CurrentChildOffset);
                        parent.CurrentChildOffset += header.HeaderSpan;
                    }
                }
            }
            #endregion CalcRowOrigins
        }
        #endregion HeaderTree class
    }
    #endregion TableSuperCompactViewHeadersFactory

#endif  //  #if WINFORMS

    internal class TableViewHeaderCellSource
    {
        internal TableViewHeaderCellSource()
        {
            this.HeaderSpanSource = new SpanSource();
            this.LevelSpanSource = new SpanSource();
        }

        public bool IsHeaderCellGroup { get; set; }
        public int RowIndex { get; set; }
        public int ColumnIndex { get; set; }
        public SpanSource LevelSpanSource { get; set; }
        public SpanSource HeaderSpanSource { get; set; }

        public TableViewHeaderCellSource HeaderCellGroup { get; set; }

        public PositionItemInfo<string, object> PositionItemInfo { get; set; }
        public PositionItemInfo<string, object> ParentPositionItemInfo { get; set; }

        public int TupleIndex { get; set; }
        public int MemberIndex { get; set; }

        public bool IsExpanded { get; set; }
        public bool IsExpandable { get; set; }

        public override string ToString()
        {
            return string.Format("{0}-{1}", this.PositionItemInfo.PositionIndex, this.PositionItemInfo.PositionItemIndex);
        }
    }
}
