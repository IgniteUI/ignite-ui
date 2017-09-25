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
    internal abstract class TreeStackAttributesBehavior
    {
        public abstract bool ShowldCollapseTreeStack(TableViewTreeHeaderCell newCell, TableViewTreeHeaderCell prevCell);
    }

    internal class TreeStackChildrenFirstBehavior : TreeStackAttributesBehavior
    {
        public override bool ShowldCollapseTreeStack(TableViewTreeHeaderCell newCell, TableViewTreeHeaderCell prevCell)
        {
            if (newCell.MemberIndex < prevCell.MemberIndex ||
            (newCell.MemberIndex == prevCell.MemberIndex && newCell.LevelNumber <= prevCell.LevelNumber))
            {
                return true;
            }

            return false;
        }
    }

    internal class TreeStackNextDimensionFirstBehavior : TreeStackAttributesBehavior
    {
        public TreeStackNextDimensionFirstBehavior(double childrenAttributesIndentation, double dimensionAttributesIndentation)
        {
            this.ChildrenAttributesIndentation = childrenAttributesIndentation;
            this.DimensionAttributesIndentation = dimensionAttributesIndentation;
        }

        public double ChildrenAttributesIndentation { get; private set; }
        public double DimensionAttributesIndentation { get; private set; }


        public override bool ShowldCollapseTreeStack(TableViewTreeHeaderCell newCell, TableViewTreeHeaderCell prevCell)
        {
            // go one level up until reach a node of the same hierarchy
            if (newCell.MemberIndex < prevCell.MemberIndex)
            {
                return true;
            }

            // the same hierarchy node is reached
            if (newCell.MemberIndex == prevCell.MemberIndex)
            {
                // go one level up until reach the parent node of the same hierarchy
                // or until reach a node of the prev hierarchy 
                if (newCell.LevelNumber <= prevCell.LevelNumber)
                {
                    return true;
                }
            }

            // go one level up until reach node of the prev hierarchy
            if (newCell.MemberIndex > prevCell.MemberIndex &&
                newCell.ParentMemberLevelNumber < prevCell.LevelNumber)
            {
                return true;
            }

            return false;
        }
    }

    /// <summary>
    /// Generates a list of header cells that should be visualized in a tree-like structure.
    /// </summary>
    internal class TableViewTreeHeadersFactory : ITableViewHeadersFactory
    {
        private Axis SourceAxis { get; set; }
        private Axis OriginalAxis { get; set; }
        private HeaderCellsLayoutOrientation LayoutOrientation { get; set; }
        private bool IsParentInFront { get; set; }
        private IList<int> OrderedTuples { get; set; }
        public double ChildrenAttributesIndentation { get; private set; }
        public double DimensionAttributesIndentation { get; private set; }

        public TableViewTreeHeadersFactory(Axis sourceAxis, Axis originalAxis, HeaderCellsLayoutOrientation layoutOrientation, IList<int> orderedTuples, double childrenAttributesIndentation, double dimensionAttributesIndentation)
        {
            this.SourceAxis = sourceAxis;
            this.OriginalAxis = originalAxis;
            this.LayoutOrientation = layoutOrientation;
            this.IsParentInFront = true;
            this.OrderedTuples = orderedTuples;
            this.ChildrenAttributesIndentation = childrenAttributesIndentation;
            this.DimensionAttributesIndentation = dimensionAttributesIndentation;
        }

        public IList<TableViewHeaderCell> CreateHeaderCells()
        {
            if (this.SourceAxis.PositionResolver.HasUnregisterdPositions)
            {
                this.SourceAxis.PositionResolver.CompleteRegisterPositions();
            }

            PositionItemInfo<string, object> rootPositionInfo = this.SourceAxis.PositionResolver.RootPositionInfo;

            // this factory is using a single collection to arrange all header cells
            List<TableViewHeaderCellSource> headerCellsCollection = new List<TableViewHeaderCellSource>();

            TableViewTreeHeadersFactory.CreateHeaderCells(rootPositionInfo, rootPositionInfo.PositionItemDepthMin, headerCellsCollection, this.OrderedTuples);

            Dictionary<string, TableViewHeaderCell> headerCells = new Dictionary<string, TableViewHeaderCell>();
            Stack<TableViewTreeHeaderCell> treeStack = new Stack<TableViewTreeHeaderCell>();

            IList<TableViewHeaderCell> result = new ArrayListCollection<TableViewHeaderCell>();

            int rowIndex = 0;
            foreach (TableViewHeaderCellSource cellSource in headerCellsCollection)
            {
                // skip adding the grouping header cells
                if (cellSource.IsHeaderCellGroup)
                {
                    continue;
                }                

                IPosition<string, object> position = this.SourceAxis.Tuples[cellSource.PositionItemInfo.PositionIndex];
                IPositionItem<string, object> positionItem = position[cellSource.PositionItemInfo.PositionItemIndex];

                Infragistics.Olap.Core.Data.Tuple tuple = this.SourceAxis.Tuples[cellSource.TupleIndex];
                if (this.OriginalAxis.PositionResolver.HasUnregisterdPositions)
                {
                    this.OriginalAxis.PositionResolver.CompleteRegisterPositions();
                }

                int originalIndex = this.OriginalAxis.PositionResolver.GetPositionIndex(tuple);
                
                TableViewTreeHeaderCell headerCell = new TableViewTreeHeaderCell
                {
                    AxisName = this.SourceAxis.Name,
                    HierarchyNumber = cellSource.PositionItemInfo.PositionItemIndex,
                    LevelNumber = cellSource.PositionItemInfo.PositionItemDepth,
                    ParentMemberLevelNumber = cellSource.ParentPositionItemInfo.PositionItemDepth,
                    Caption = positionItem.Caption,
                    ColumnIndex = 0,
                    ColumnSpan = 1,

                    IsExpanded = cellSource.IsExpanded,
                    IsExpandable = cellSource.IsExpandable,

                    TupleIndex = originalIndex,
                    MemberIndex = cellSource.PositionItemInfo.PositionItemIndex,

                    RowIndex = rowIndex,
                    RowSpan = 1
                };

                headerCells.Add(string.Format("{0}-{1}", headerCell.TupleIndex, headerCell.MemberIndex), headerCell);

                // indicates that this cell shoud not be visualized in the tree
                bool isHidden = cellSource.PositionItemInfo.PositionItemIndex > 0 &&
                                cellSource.PositionItemInfo.PositionItemDepth == 0;

                // the hidden cells do not participate in the tree and do not increase the index
                if (!cellSource.IsHeaderCellGroup && !isHidden)
                {
                    rowIndex = rowIndex + 1;
                }

                if (!isHidden)
                {
                    result.Add(headerCell);
                    this.ManageTreeStack(treeStack, headerCell, new TreeStackNextDimensionFirstBehavior(this.ChildrenAttributesIndentation, this.DimensionAttributesIndentation));
                }
            }


            foreach (TableViewTreeHeaderCell headerCell in result)
            {
                if (headerCell.MemberIndex < this.SourceAxis.TupleSize)
                {
                    string itemKey = string.Format("{0}-{1}", headerCell.TupleIndex, headerCell.MemberIndex + 1);
                    TableViewHeaderCell itemCell = null;
                    if (headerCells.TryGetValue(itemKey, out itemCell))
                    {
                        headerCell.IsItemExpanded = itemCell.IsExpanded;
                        headerCell.IsItemExpandable = itemCell.IsExpandable;
                    }
                }
            }
            return result;
        }

        private void ManageTreeStack(Stack<TableViewTreeHeaderCell> treeStack, TableViewTreeHeaderCell newCell, TreeStackAttributesBehavior stackBehavior)
        {
            TableViewTreeHeaderCell prevCell = null;
            if (treeStack.Count == 0)
            {
                this.ExpandTreeStack(treeStack, newCell, null);
                return;
            }

            prevCell = treeStack.Peek();
            if (stackBehavior.ShowldCollapseTreeStack(newCell, prevCell))
            {
                this.CollapseTreeStack(treeStack, newCell, stackBehavior);
                prevCell = null;
                if (treeStack.Count > 0)
                {
                    prevCell = treeStack.Peek();
                }
            }
            
            this.ExpandTreeStack(treeStack, newCell, prevCell);
        }

        private void ExpandTreeStack(Stack<TableViewTreeHeaderCell> treeStack, TableViewTreeHeaderCell newCell, TableViewTreeHeaderCell prevCell)
        {
            if (prevCell != null)
            {
                if (newCell.MemberIndex > prevCell.MemberIndex)
                {
                    newCell.Indent = prevCell.Indent + this.DimensionAttributesIndentation;
                }
                else
                {
                    newCell.Indent = prevCell.Indent + this.ChildrenAttributesIndentation;
                }
            }

            treeStack.Push(newCell);
        }

        private void CollapseTreeStack(Stack<TableViewTreeHeaderCell> treeStack, TableViewTreeHeaderCell newCell, TreeStackAttributesBehavior stackBehavior)
        {
            treeStack.Pop();
            if (treeStack.Count > 0)
            {
                var prevCell = treeStack.Peek();
                if (stackBehavior.ShowldCollapseTreeStack(newCell, prevCell))
                {
                    this.CollapseTreeStack(treeStack, newCell, stackBehavior);
                }
            }
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            int topMostPositionItemDetph,
            List<TableViewHeaderCellSource> headerCellsCollection,
            IList<int> orderedTuples)
        {
            LevelSpanManager spanManager = new LevelSpanManager(hostPositionItemInfo.PositionSize);
            foreach (PositionItemInfo<string, object> positionItemInfo in hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == topMostPositionItemDetph))
            {
                TableViewHeaderCellSource tableViewHeaderCell;
                int headerCellSpan;
                TableViewTreeHeadersFactory.CreateHeaderCells(hostPositionItemInfo, positionItemInfo, headerCellsCollection, spanManager, orderedTuples, true, out tableViewHeaderCell, out headerCellSpan);
            }
        }

        private static void CreateHostedHeaderCells(
            PositionItemInfo<string, object> positionItemInfo,
            List<TableViewHeaderCellSource> headerCellsCollection,
            LevelSpanManager spanManager,
            TableViewHeaderCellSource headerCellSource,
            IList<int> orderedTuples,
            bool addRoot)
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
                    TableViewTreeHeadersFactory.CreateHeaderCells(positionItemInfo, hostedItemInfo, headerCellsCollection,
                                                                spanManager, orderedTuples, addRoot, out hostedHeaderCell, out hostedCellSpan);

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

            headerCellSource.TupleIndex = positionItemInfo.PositionIndex;
        }

        private static void CreateHeaderCells(
            PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo,
            List<TableViewHeaderCellSource> headerCellsCollection,
            LevelSpanManager spanManager,
            IList<int> orderedTuples,
            bool addRoot,
            out TableViewHeaderCellSource headerCellSource, out int totalSpan)
        {
            IList<TableViewHeaderCellSource> headerCellsTargetCollection = headerCellsCollection; // headerCellsCollection[positionItemInfo.PositionItemIndex];
            SpanSource levelSpanSource = spanManager.GetSpanSource(positionItemInfo.PositionItemIndex, positionItemInfo.PositionItemDepth);

            TableViewHeaderCellSource grandTotalHeaderCellSource = new TableViewHeaderCellSource()
            {
                LevelSpanSource = levelSpanSource,
                PositionItemInfo = positionItemInfo,
                ParentPositionItemInfo = hostPositionItemInfo,
                IsExpandable = positionItemInfo.IsExpandable
            };

            headerCellSource = grandTotalHeaderCellSource;

            // this table view has parent in front always set to true
            headerCellsTargetCollection.Add(grandTotalHeaderCellSource);
            if (addRoot)
            {
                addRoot = false;
                orderedTuples.Add(positionItemInfo.PositionIndex);
            }            

            // uncomment this line in order to make the next dimension attributes to appear first
            // and comment out the same line at the end of this method
            //TableViewTreeHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellsCollection, spanManager, grandTotalHeaderCellSource, orderedTuples);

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
                    ParentPositionItemInfo = hostPositionItemInfo,
                    IsExpandable = positionItemInfo.IsExpandable
                };

                headerCellsTargetCollection.Add(headerGroupCellSource);

                foreach (PositionItemInfo<string, object> childItemInfo in childrenPosionInfo)
                {
                    TableViewHeaderCellSource childHeaderCell;
                    int childItemSpan;
                    TableViewTreeHeadersFactory.CreateHeaderCells(hostPositionItemInfo, childItemInfo, headerCellsCollection, spanManager, orderedTuples, true, out childHeaderCell, out childItemSpan);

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

                headerGroupCellSource.IsExpanded = true;
                grandTotalHeaderCellSource.HeaderCellGroup = headerGroupCellSource;

                headerGroupCellSource.TupleIndex = grandTotalHeaderCellSource.TupleIndex;
                headerCellSource = headerGroupCellSource;

                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue +
                            headerGroupCellSource.HeaderSpanSource.SpanValue - 1;
            }
            else
            {
                totalSpan = grandTotalHeaderCellSource.HeaderSpanSource.SpanValue;
            }

            // put next dimension attributes after direct children
            TableViewTreeHeadersFactory.CreateHostedHeaderCells(positionItemInfo, headerCellsCollection, spanManager, grandTotalHeaderCellSource, orderedTuples, false);
        }
    }
}
