using System;
using System.Collections.Generic;
using System.Linq;
using Infragistics.Olap.Core;
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides generation of <see cref="IMdxAxis"/>.
    /// </summary>
    public class MdxDimensionAxisProvider : IMdxDimensionAxisProvider
    {        
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxDimensionAxisProvider"/> class.
        /// </summary>
        /// <param name="sourceState">The data source state object.</param>
        /// <param name="hierarchyExpansionMode">The hierarchy expansion mode this axis follows.</param>
        /// <param name="mdxSettings">The MDX settings.</param>
        public MdxDimensionAxisProvider(
            DataSourceBase.DataSourceState sourceState,
            HierarchyExpansionMode hierarchyExpansionMode,
            MdxDimensionAxisSettings mdxSettings)
        {
            this.SourceState = sourceState;
            this.HierarchyExpansionMode = hierarchyExpansionMode;
            this.MdxSettings = mdxSettings;
        }

        public DataSourceBase.DataSourceState SourceState { get; private set; }

        public HierarchyExpansionMode HierarchyExpansionMode { get; private set; }

        public MdxDimensionAxisSettings MdxSettings { get; set; }

        public virtual IMdxAxis CreateAxis(int axisIndex)
        {
            IList<IAreaItemViewModel> areaItems;
            IResultAxis resultAxis;
            switch (axisIndex)
            {
                case 0:
                    areaItems = this.SourceState.Columns;
                    resultAxis = this.SourceState.RawResult.ColumnAxis;
                    break;

                case 1:
                    areaItems = this.SourceState.Rows;
                    resultAxis = this.SourceState.RawResult.RowAxis;
                    break;

                default:
                    return null;
            }

            IList<VisualMember> visualMembers = this.BuildVisualMembers(resultAxis, areaItems, this.SourceState.Measures);
            if (visualMembers.Count > 0)
            {
                return MdxAxisBuilder.CreateAxis(visualMembers, axisIndex, this.MdxSettings);
            }

            return null;
        }

        public virtual IMdxAxis ExtendAxis(IMdxAxis axisToExtend, int axisIndex)
        {
            IList<IAreaItemViewModel> areaItems;
            switch (axisIndex)
            {
                case 0:
                    areaItems = this.SourceState.Columns;
                    break;

                case 1:
                    areaItems = this.SourceState.Rows;
                    break;

                default:
                    return axisToExtend;
            }

            VisualMember visualMember = this.BuildVisualMember(this.SourceState.SwitchAxisMemberResult.TupleMember, areaItems, this.SourceState.Measures);
            IList<IMdxSet> extensionSets = MdxAxisBuilder.AddChildrenSetToAxis(axisToExtend, visualMember);
            IMdxAxis partialAxis = new MdxAxis(axisToExtend.AxisIndex, this.MdxSettings);

            foreach (IMdxSet columnSet in extensionSets)
            {
                partialAxis.AddSet(columnSet);
            }

            return partialAxis;
        }

        private bool ValidateAreaItem(ResultAxis resultAxis, IList<IAreaItemViewModel> areaItems, int itemIndex)
        {
            bool matchAreaItem = resultAxis.AxisAreaItems[itemIndex] == areaItems[itemIndex];
            if (matchAreaItem)
            {
                IFilterViewModel filterViewModel = areaItems[itemIndex] as IFilterViewModel;
                if (filterViewModel != null)
                {
                    return !filterViewModel.IsDirty;
                }
            }

            return matchAreaItem;
        }

        private IList<VisualMember> BuildVisualMembers(IResultAxis resultAxis, IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures)
        {
            IList<VisualMember> resultList = new List<VisualMember>();
            if (areaItems.Count == 0)
            {
                return resultList;
            }

            if (resultAxis != ResultAxis.Empty)
            {
                IAreaItemViewModel areaItem = areaItems[0];
                IMeasureListViewModel measureListViewModel = areaItem as IMeasureListViewModel;
                IFilterViewModel filterViewModel = areaItem as IFilterViewModel;

                if (this.ValidateAreaItem((ResultAxis)resultAxis, areaItems, 0))
                {
                    Infragistics.Olap.Data.Base.TupleIndexInfo rootTupleIndexInfo =
                        resultAxis.TupleResolver.RootTupleIndexInfo;

                    IEnumerable<IMember> levelMembers =
                        rootTupleIndexInfo.Values.Where(tii => tii.PositionItemDepth == rootTupleIndexInfo.PositionItemDepthMin).
                        Select(tii => tii.PositionItem).OfType<IMember>();

                    foreach (IMember levelMember in levelMembers)
                    {
                        if (measureListViewModel != null)
                        {
                            // check if a measure is removed
                            if (this.SourceState.Measures.FirstOrDefault(m => m.Caption == levelMember.Caption) == null)
                            {
                                continue;
                            }
                        }

                        if (filterViewModel != null)
                        {
                            IFilterMember filterMember = filterViewModel.GetFilterMember(levelMember);
                            if (filterMember == null || filterMember.IsSelected == false)
                            {
                                continue;
                            }
                        }

                        VisualMember visualMember = this.BuildVisualMembers(resultAxis, levelMember, rootTupleIndexInfo, areaItems, measures);
                        resultList.Add(visualMember);
                    }

                    if (measureListViewModel != null)
                    {
                        foreach (IMeasureViewModel measureViewModel in measures)
                        {
                            if (levelMembers.FirstOrDefault(m => m.Caption == measureViewModel.Measure.Caption) != null)
                            {
                                continue;
                            }

                            VisualMember visualMember = this.BuildVisualMember((Olap.ICoreOlapElement)measureViewModel.Measure, areaItems, measures, 0);
                            resultList.Add(visualMember);
                        }
                    }
                }
                else
                {
                    IList<VisualMember> hierarchyRootMembers = this.BuildVisualMembers(areaItems, measures, 0);
                    foreach (VisualMember hierarchyRoot in hierarchyRootMembers)
                    {
                        resultList.Add(hierarchyRoot);
                    }
                }
            }
            else if (areaItems.Count > 0)
            {
                // generate result based on items added to the area
                IList<VisualMember> hierarchyRootMembers = this.BuildVisualMembers(areaItems, measures, 0);
                foreach (VisualMember hierarchyRoot in hierarchyRootMembers)
                {
                    resultList.Add(hierarchyRoot);
                }
            }

            foreach (IAreaItemViewModel areaItemViewModel in areaItems)
            {
                IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                if (filterViewModel != null)
                {
                    ((FilterViewModelBase)filterViewModel).IsDirty = false;
                }
            }

            return resultList;
        }

        private VisualMember BuildVisualMember(IMember tupleMember, IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures)
        {
            Stack<VisualMember> visualMembers = new Stack<VisualMember>();
            int tupleMemberIndex = tupleMember.Tuple.Members.IndexOf(tupleMember);

            ITuple tuple = tupleMember.Tuple;
            for (int i = 0; i < tuple.Members.Count; i++)
            {
                VisualMember visualMember;
                if (i > tupleMemberIndex)
                {
                    visualMember = visualMembers.Peek();
                    IFilterViewModel filterViewModel = areaItems[i] as IFilterViewModel;
                    if (filterViewModel != null)
                    {
                        foreach (Olap.ICoreMember childCoreMember in filterViewModel.FilterMembers.OfType<Olap.ICoreMember>())
                        {
                            VisualMember hierarchyRoot = this.BuildVisualMember(childCoreMember, areaItems, measures, i);
                            visualMember.AddChild(hierarchyRoot, true);
                        }
                    }

                    IMeasureListViewModel measureListViewModel = areaItems[i] as IMeasureListViewModel;
                    if (measureListViewModel != null)
                    {
                        foreach (Olap.ICoreOlapElement coreElement in measures.Select(m => ((IMeasureViewModel)m).Measure).OfType<Olap.ICoreOlapElement>())
                        {
                            VisualMember hierarchyRoot = this.BuildVisualMember(coreElement, areaItems, measures, i);
                            visualMember.AddChild(hierarchyRoot, true);
                        }
                    }

                    ICalculatedItemViewModel calculatedItemViewModel = areaItems[i] as ICalculatedItemViewModel;
                    if (calculatedItemViewModel != null)
                    {
                        VisualMember hierarchyRoot = this.BuildVisualMember((Olap.ICoreCalculatedElement)calculatedItemViewModel.Member, areaItems, measures, i);
                        visualMember.AddChild(hierarchyRoot, true);
                    }

                    break;
                }

                visualMember = this.CreateVisualMember(i, tuple.Members[i], areaItems, measures);
                if (visualMembers.Count > 0)
                {
                    VisualMember parent = visualMembers.Peek();
                    parent.AddChild(visualMember, true);
                }

                visualMembers.Push(visualMember);
            }

            while (visualMembers.Count > tupleMemberIndex + 1)
            {
                visualMembers.Pop();
            }

            return visualMembers.Pop();
        }

        private VisualMember CreateVisualMember(int i, IMember member, IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures)
        {
            VisualMember visualMember = new VisualMember();
            Olap.ICoreOlapElement olapElement = this.GetOlapSourceElement(member, areaItems[i]);
            visualMember.RegisterKey = olapElement;
            visualMember.Name = olapElement.UniqueName;

            visualMember.IsHierarchyRoot = true;
            visualMember.HierarchyRoot = visualMember;

            if (this.HierarchyExpansionMode == HierarchyExpansionMode.ExpandAll ||
                this.HierarchyExpansionMode == HierarchyExpansionMode.DrillDown)
            {
                Infragistics.Olap.ICoreMember coreMember = visualMember.RegisterKey as Infragistics.Olap.ICoreMember;
                if (coreMember != null && coreMember.IsExpanded)
                {
                    foreach (Infragistics.Olap.ICoreMember childCoreMember in coreMember.GetChildren())
                    {
                        this.BuildVisualMember(childCoreMember, areaItems, measures, i, visualMember);
                    }

                    if (visualMember.Children.Count > 0)
                    {
                        visualMember.IsLoaded = true;
                    }

                    visualMember.IsExpanded = coreMember.IsExpanded;
                }
            }
            return visualMember;
        }

        private Olap.ICoreOlapElement GetOlapSourceElement(IMember member, IAreaItemViewModel areaItemViewModel)
        {
            ICalculatedItemViewModel calculatedItemViewModel = areaItemViewModel as ICalculatedItemViewModel;
            if (calculatedItemViewModel != null && calculatedItemViewModel.Member.UniqueName == member.UniqueName)
            {
                return (Olap.ICoreCalculatedElement)calculatedItemViewModel.Member;
            }

            IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
            if (filterViewModel != null)
            {
                ILevel level = filterViewModel.Hierarchy.Levels[member.LevelDepth];
                IMember levelMember;
                if (level.TryGetMember(member.UniqueName, out levelMember))
                {
                    return (Olap.ICoreOlapElement)filterViewModel.GetFilterMember(levelMember);
                }
            }

            IMeasureListViewModel measureListViewModel = areaItemViewModel as IMeasureListViewModel;
            if (measureListViewModel != null)
            {
                IMeasure measure = measureListViewModel.Measures.FirstOrDefault(m => m.UniqueName == member.UniqueName);
                return (Olap.ICoreOlapElement)measure;
            }

            throw new InvalidOperationException("Not supported area item type");
        }

        private VisualMember BuildVisualMembers(IResultAxis resultAxis, IMember member, Infragistics.Olap.Data.Base.TupleIndexInfo tupleIndexInfo, IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures, VisualMember parent = null)
        {
            VisualMember visualMember = new VisualMember();
            Olap.ICoreOlapElement olapElement = this.GetOlapSourceElement(member, areaItems[tupleIndexInfo.HierarchyDepth + 1]);
            visualMember.RegisterKey = olapElement;
            visualMember.Name = member.UniqueName;

            if (parent == null)
            {
                visualMember.HierarchyRoot = visualMember;
                visualMember.IsHierarchyRoot = true;
            }
            else
            {
                visualMember.HierarchyRoot = parent.HierarchyRoot;
                parent.AddChild(visualMember, false);
            }

            // build the children
            // these children are not dependent of HierarchyExpansionMode since this area item pass
            // the validation of its positioning and there are no changes of the filter members' selection
            if (member.LevelDepth < tupleIndexInfo.PositionItemDepthMax)
            {
                IEnumerable<IMember> childMembers =
                        tupleIndexInfo.Values.Where(tii => tii.PositionItemDepth == member.LevelDepth + 1 && tii.ParentKey == member.UniqueName).
                        Select(tii => tii.PositionItem).OfType<IMember>();
                //IEnumerable<IMember> childMembers =
                //    tupleIndexInfo.GetLevelMembers(member.LevelDepth + 1).Where(
                //        m => m.ParentUniqueName == member.UniqueName);

                foreach (IMember childMember in childMembers)
                {
                    this.BuildVisualMembers(resultAxis, childMember, tupleIndexInfo, areaItems, measures,
                                            visualMember);
                }

                if (visualMember.Children.Count > 0)
                {
                    visualMember.IsLoaded = true;
                    visualMember.IsExpanded = true;
                }
            }

            TupleIndexInfo memberTupleIndexInfo = (TupleIndexInfo)tupleIndexInfo[member.UniqueName];

            //if (memberTupleIndexInfo.HierarchyDepth == 0 || this.HierarchyExpansionMode == HierarchyExpansionMode.DrillDown)
            //{
            //    // check about members that missing from tuple index info object
            //    // these could be missing because of filter applied on slicer
            //    IFilterMember filterMember = olapElement as IFilterMember;
            //    if (filterMember != null && filterMember.IsExpanded)
            //    {
            //        foreach (IFilterMember childFilterMember in filterMember.FilterMembers)
            //        {
            //            if (!tupleIndexInfo.ContainsKey(childFilterMember.UniqueName))
            //            {
            //                this.BuildVisualMember(childFilterMember, areaItems, measures,
            //                                       memberTupleIndexInfo.HierarchyDepth, visualMember);
            //            }
            //        }

            //        if (visualMember.Children.Count > 0)
            //        {
            //            visualMember.IsLoaded = true;
            //        }

            //        visualMember.IsExpanded = filterMember.IsExpanded;
            //    }
            //}

            // built the hierarchy roots
            // check if this operation is within area items range
            if (memberTupleIndexInfo.HierarchyDepth + 1 < areaItems.Count)
            {
                bool isValid = false;
                bool canValidate = memberTupleIndexInfo.HierarchyDepth + 1 < memberTupleIndexInfo.MembersCount;
                if (canValidate)
                {
                    isValid = this.ValidateAreaItem((ResultAxis)resultAxis, areaItems, memberTupleIndexInfo.HierarchyDepth + 1);
                }

                // check if this operation is within result axis cached info range
                if (isValid)
                {
                    if (memberTupleIndexInfo.Count > 0)
                    {
                        IMeasureListViewModel measureListViewModel =
                            areaItems[memberTupleIndexInfo.HierarchyDepth + 1] as IMeasureListViewModel;
                        IFilterViewModel filterViewModel =
                            areaItems[memberTupleIndexInfo.HierarchyDepth + 1] as IFilterViewModel;

                        IEnumerable<IMember> levelMembers =
                            memberTupleIndexInfo.Values.Where(tii => tii.PositionItemDepth == memberTupleIndexInfo.PositionItemDepthMin).
                            Select(tii => tii.PositionItem).OfType<IMember>();

                        //IEnumerable<IMember> levelMembers = memberTupleIndexInfo.GetLevelMembers(0);
                        foreach (IMember levelMember in levelMembers)
                        {
                            if (measureListViewModel != null)
                            {
                                if (this.SourceState.Measures.FirstOrDefault(m => m.Caption == levelMember.Caption) == null)
                                {
                                    continue;
                                }
                            }

                            if (filterViewModel != null)
                            {
                                IFilterMember nextHierarchyfilterMember = filterViewModel.GetFilterMember(levelMember);
                                if (nextHierarchyfilterMember == null || nextHierarchyfilterMember.IsSelected == false)
                                {
                                    continue;
                                }
                            }

                            VisualMember hierarchyRoot = this.BuildVisualMembers(resultAxis, levelMember, memberTupleIndexInfo, areaItems, measures);
                            visualMember.AddChild(hierarchyRoot, true);
                        }

                        if (measureListViewModel != null)
                        {
                            foreach (IMeasureViewModel measureViewModel in measures)
                            {
                                if (levelMembers.FirstOrDefault(m => m.Caption == measureViewModel.Measure.Caption) != null)
                                {
                                    continue;
                                }

                                VisualMember hierarchyRoot = this.BuildVisualMember((Olap.ICoreOlapElement)measureViewModel.Measure, areaItems, measures, memberTupleIndexInfo.HierarchyDepth + 1);
                                visualMember.AddChild(hierarchyRoot, true);
                            }
                        }
                    }
                }
                else
                {
                    // add the rest of items using the information provided by area item
                    IList<VisualMember> hierarchyRootMembers = this.BuildVisualMembers(areaItems, measures, memberTupleIndexInfo.HierarchyDepth + 1);
                    foreach (VisualMember hierarchyRoot in hierarchyRootMembers)
                    {
                        visualMember.AddChild(hierarchyRoot, true);
                    }
                }
            }

            return visualMember;
        }

        private IList<VisualMember> BuildVisualMembers(IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures, int itemIndex, VisualMember parent = null)
        {
            // this implementation will add as children of a visual member only members that are expanded
            // except the hierarchy root member which is mandatory
            IList<VisualMember> resultList = new List<VisualMember>();

            IAreaItemViewModel areaItemViewModel = areaItems[itemIndex];
            ICalculatedItemViewModel calculatedItemViewModel = areaItemViewModel as ICalculatedItemViewModel;
            if (calculatedItemViewModel != null)
            {
                VisualMember visualMember = this.BuildVisualMember((Olap.ICoreOlapElement)calculatedItemViewModel.Member, areaItems, measures, itemIndex, parent);
                resultList.Add(visualMember);
                return resultList;
            }

            IMeasureListViewModel measureListViewModel = areaItemViewModel as IMeasureListViewModel;
            if (measureListViewModel != null)
            {
                foreach (IMeasureViewModel measureViewModel in measures)
                {
                    VisualMember visualMember = this.BuildVisualMember((Olap.ICoreOlapElement)measureViewModel.Measure, areaItems, measures, itemIndex, parent);
                    resultList.Add(visualMember);
                }

                return resultList;
            }

            IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
            if (filterViewModel != null)
            {
                if (filterViewModel.FilterMembers == null && filterViewModel.IsLoadingMembers)
                {
                    ((FilterViewModelBase)filterViewModel).WaitToLoad();
                }

                foreach (Olap.ICoreMember coreMember in filterViewModel.FilterMembers.OfType<Olap.ICoreMember>())
                {
                    if (coreMember.IsSelected == false)
                    {
                        continue;
                    }

                    VisualMember visualMember = this.BuildVisualMember(coreMember, areaItems, measures, itemIndex, parent);
                    resultList.Add(visualMember);
                }

                return resultList;
            }

            return resultList;
        }

        private VisualMember BuildVisualMember(Infragistics.Olap.ICoreOlapElement olapElement, IList<IAreaItemViewModel> areaItems, IList<IAreaItemViewModel> measures, int itemIndex, VisualMember parent = null)
        {
            VisualMember visualMember = new VisualMember();
            visualMember.RegisterKey = olapElement;
            visualMember.Name = olapElement.UniqueName;

            if (parent == null)
            {
                visualMember.HierarchyRoot = visualMember;
                visualMember.IsHierarchyRoot = true;
            }
            else
            {
                visualMember.HierarchyRoot = parent.HierarchyRoot;
                parent.AddChild(visualMember, false);
            }

            IFilterMember filterMember = olapElement as IFilterMember;
            if (filterMember != null &&
                (itemIndex == 0 ||
                filterMember.FilterViewModel.IsDirty ||
                this.HierarchyExpansionMode == HierarchyExpansionMode.ExpandAll ||
                this.HierarchyExpansionMode == HierarchyExpansionMode.DrillDown))
            {
                if (filterMember.FilterMembers != null)
                {
                    foreach (Olap.ICoreMember childCoreMember in filterMember.FilterMembers.OfType<Olap.ICoreMember>())
                    {
                        this.BuildVisualMember(childCoreMember, areaItems, measures, itemIndex, visualMember);
                    }
                }

                if (visualMember.Children.Count > 0)
                {
                    visualMember.IsLoaded = true;
                }

                visualMember.IsExpanded = filterMember.IsExpanded;
            }

            if (itemIndex + 1 < areaItems.Count)
            {
                IList<VisualMember> hierarchyRootMembers = this.BuildVisualMembers(areaItems, measures, itemIndex + 1);
                foreach (VisualMember hierarchyRoot in hierarchyRootMembers)
                {
                    visualMember.AddChild(hierarchyRoot, true);
                }
            }

            return visualMember;
        }

        private enum FilterElementType
        {
            Single,
            Children,
            Tree
        }

        private static class MdxAxisBuilder
        {
            /// <summary>
            /// Creates an MDX axis based on the content and condition of the visual members.
            /// </summary>
            /// <param name="members">Collection of visual members which describe the axis structure.</param>
            /// <param name="axisIndex">Index of the axis. This should be 0 for the COLUMNS axis and 1 for the ROWS axis.</param>
            /// <param name="mdxSettings">The MDX settings used when the <see cref="MdxExpression"/> of this axis is generated.</param>
            /// <returns></returns>
            public static IMdxAxis CreateAxis(IEnumerable<VisualMember> members, int axisIndex, MdxDimensionAxisSettings mdxSettings)
            {
                MdxAxis currentAxis = new MdxAxis(axisIndex, mdxSettings);
                foreach (VisualMember visualMember in members)
                {
                    MdxSet mdxSet = new MdxSet { MdxSettings = mdxSettings.MdxSetSettings };
                    currentAxis.AddSet(mdxSet);

                    IMdxElement mdxElement = CreateMdxElement(visualMember, FilterElementType.Single);
                    mdxSet.AddElement(mdxElement);

                    IList<IMdxSet> sets = new List<IMdxSet>();
                    AddElementToSet(currentAxis, mdxSet, visualMember, sets);

                    if (visualMember.IsExpanded)
                    {
                        AddChildrenSetToAxis(currentAxis, visualMember);
                    }
                }

                return currentAxis;
            }

            /// <summary>
            /// Adds new sets to axis based on the condition of children of <paramref name="visualMember"/>.
            /// </summary>
            /// <param name="mdxAxis">The MDX axis to which the new sets will be added.</param>
            /// <param name="visualMember">The visual member whose children are used as source for new sets generation.</param>
            /// <returns>Collection of the new sets added to axis.</returns>
            public static IList<IMdxSet> AddChildrenSetToAxis(IMdxAxis mdxAxis, VisualMember visualMember)
            {
                MdxSet mdxSet = new MdxSet();
                IList<IMdxSet> newSets = new List<IMdxSet>();

                Stack<VisualMember> parentsHierarchy = new Stack<VisualMember>();
                FillVisualMemberParentHierarchy(visualMember, parentsHierarchy);
                while (parentsHierarchy.Count > 0)
                {
                    VisualMember parent = parentsHierarchy.Pop();

                    // get just a single element expression if this visual member is a part of filter view model tree
                    IMdxElement singleParentElement = CreateMdxElement(parent, FilterElementType.Single);

                    mdxSet.AddElement(singleParentElement);
                }

                MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();

                // get children expression if this visual member is a part of filter view model tree
                IMdxElement mdxElement = CreateMdxElement(visualMember, FilterElementType.Children);

                mdxSet.AddElement(mdxElement);

                mdxAxis.AddSet(mdxSet);
                newSets.Add(mdxSet);

                // look up for the next hierarchy down
                AddElementToSet((MdxAxis)mdxAxis, mdxSet, visualMember, newSets, true);

                if (visualMember.IsExpanded)
                {
                    foreach (VisualMember childMember in visualMember.Children)
                    {
                        // give a chance to the hierarchies below to add their children
                        MdxSet tempChildSet = (MdxSet)unmodifiedSet.Clone();
                        AddHierarchyChildrenToSet((MdxAxis)mdxAxis, tempChildSet, childMember, newSets);

                        if (childMember.IsExpanded)
                        {
                            IList<IMdxSet> additionalSets = AddChildrenSetToAxis(mdxAxis, childMember);
                            foreach (IMdxSet childSet in additionalSets)
                            {
                                newSets.Add(childSet);
                            }
                        }
                    }
                }

                return newSets;
            }

            private static void AddElementToSet(MdxAxis currentAxis, MdxSet mdxSet, VisualMember parent, IList<IMdxSet> newSets, bool isChildrenSubSet = false)
            {
                if (parent.HierarchyRoots.Count > 0)
                {
                    MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();
                    MdxSet currentSet = mdxSet;

                    bool createParallelSet = parent.HierarchyRoots.Count > 1;
                    int count = 1;
                    foreach (VisualMember hierarchyRoot in parent.HierarchyRoots)
                    {
                        // complete current set for this hierarchy
                        // basically that should complete the query for all visible children as well
                        int elementDepth = 0;
                        IFilterMember filterMember = hierarchyRoot.RegisterKey as IFilterMember;
                        if (filterMember != null)
                        {
                            elementDepth = filterMember.Member.LevelDepth;
                        }

                        IMdxElement singleParent = new MdxSingleElement(hierarchyRoot.RegisterKey.UniqueName, hierarchyRoot.RegisterKey.UniqueName, elementDepth);
                        currentSet.AddElement(singleParent);

                        if (hierarchyRoot.IsExpanded && !isChildrenSubSet)
                        {
                            // add new children sets
                            IList<IMdxSet> hierarchyNewSets = AddChildrenSetToAxis(currentAxis, hierarchyRoot);
                            foreach (IMdxSet hierarchyNewSet in hierarchyNewSets)
                            {
                                newSets.Add(hierarchyNewSet);
                            }
                        }

                        // look up for the next hierarchy down
                        AddElementToSet(currentAxis, currentSet, hierarchyRoot, newSets, isChildrenSubSet);

                        if (createParallelSet && count < parent.HierarchyRoots.Count)
                        {
                            count++;

                            MdxSet parallelSet = (MdxSet)unmodifiedSet.Clone();
                            currentAxis.AddSet(parallelSet);
                            newSets.Add(parallelSet);

                            currentSet = parallelSet;
                        }
                    }
                }
            }

            private static void FillVisualMemberParentHierarchy(VisualMember visualMember, Stack<VisualMember> hiearchy)
            {
                if (visualMember.HierarchyRoot.Parent == null)
                {
                    return;
                }

                hiearchy.Push(visualMember.HierarchyRoot.Parent);
                FillVisualMemberParentHierarchy(visualMember.HierarchyRoot.Parent, hiearchy);
            }

            private static void AddHierarchyChildrenToSet(MdxAxis currentAxis, MdxSet mdxSet, VisualMember parent, IList<IMdxSet> newSets)
            {
                if (parent.HierarchyRoots.Count > 0)
                {
                    MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();
                    MdxSet currentSet = mdxSet;

                    bool createParallelSet = parent.HierarchyRoots.Count > 1;
                    int count = 1;
                    foreach (VisualMember hierarchyRoot in parent.HierarchyRoots)
                    {
                        if (hierarchyRoot.IsExpanded)
                        {
                            // add new children sets
                            IList<IMdxSet> hierarchyNewSets = AddChildrenSetToAxis(currentAxis, hierarchyRoot);
                            foreach (IMdxSet hierarchyNewSet in hierarchyNewSets)
                            {
                                newSets.Add(hierarchyNewSet);
                            }
                        }

                        // look up for the next hierarchy down
                        AddHierarchyChildrenToSet(currentAxis, currentSet, hierarchyRoot, newSets);

                        if (createParallelSet && count < parent.HierarchyRoots.Count)
                        {
                            count++;

                            MdxSet parallelSet = (MdxSet)unmodifiedSet.Clone();
                            currentSet = parallelSet;
                        }
                    }
                }
            }

            private static IMdxElement CreateMdxElement(VisualMember visualMember, FilterElementType? filterElementType = null)
            {
                Infragistics.Olap.ICoreMember member = visualMember.RegisterKey as Infragistics.Olap.ICoreMember;
                if (member != null)
                {
                    if (filterElementType == FilterElementType.Single)
                    {
                        return new MdxSingleElement(member.UniqueName, member.UniqueName, member.LevelDepth);
                    }

                    if (filterElementType == FilterElementType.Children)
                    {
                        MdxChildrenCollectionElement childrenCollectionElement =
                            new MdxChildrenCollectionElement(member.UniqueName,
                                member.UniqueName,
                                member.LevelDepth,
                                member.HierarchyUniqueName,
                                null);

                        return childrenCollectionElement;
                    }

                    return new MdxSingleElement(member.UniqueName, member.UniqueName, member.LevelDepth);
                }

                Infragistics.Olap.ICoreCalculatedElement calculatedMember = visualMember.RegisterKey as Infragistics.Olap.ICoreCalculatedElement;
                if (calculatedMember != null)
                {
                    return new MdxSingleElement(calculatedMember.Expression, calculatedMember.UniqueName, 0, MdxElementType.Calculated);
                }

                return new MdxSingleElement(visualMember.RegisterKey.UniqueName, visualMember.RegisterKey.UniqueName, 0);
            }
        }
    }
}