using System.Collections.Generic;
namespace Infragistics.Olap.Xmla
{
    //internal static class MdxAxisBuilder
    //{
    //    private enum FilterElementType
    //    {
    //        Single,
    //        Children,
    //        Tree
    //    }

    //    /// <summary>
    //    /// Creates an MDX axis based on the content and condition of the visual members.
    //    /// </summary>
    //    /// <param name="members">Collection of visual members which describe the axis structure.</param>
    //    /// <param name="axisIndex">Index of the axis. This should be 0 for the COLUMNS axis and 1 for the ROWS axis.</param>
    //    /// <param name="mdxSettings">The MDX settings used when the <see cref="MdxExpression"/> of this axis is generated.</param>
    //    /// <returns></returns>
    //    internal static IMdxAxis CreateAxis(IEnumerable<VisualMember> members, int axisIndex, MdxSettings mdxSettings)
    //    {
    //        MdxAxis currentAxis = new MdxAxis(axisIndex, mdxSettings);
    //        foreach (VisualMember visualMember in members)
    //        {
    //            MdxSet mdxSet = new MdxSet { MdxSettings = mdxSettings };
    //            currentAxis.AddSet(mdxSet);

    //            IMdxElement mdxElement = CreateMdxElement(visualMember, FilterElementType.Single);
    //            mdxSet.AddElement(mdxElement);

    //            IList<IMdxSet> sets = new List<IMdxSet>();
    //            AddElementToSet(currentAxis, mdxSet, visualMember, sets);

    //            if (visualMember.IsExpanded)
    //            {
    //                AddChildrenSetToAxis(currentAxis, visualMember);
    //            }
    //        }

    //        return currentAxis;
    //    }

    //    /// <summary>
    //    /// Adds new sets to axis based on the condition of children of <paramref name="visualMember"/>.
    //    /// </summary>
    //    /// <param name="mdxAxis">The MDX axis to which the new sets will be added.</param>
    //    /// <param name="visualMember">The visual member whose children are used as source for new sets generation.</param>
    //    /// <returns>Collection of the new sets added to axis.</returns>
    //    internal static IList<IMdxSet> AddChildrenSetToAxis(IMdxAxis mdxAxis, VisualMember visualMember)
    //    {
    //        MdxSet mdxSet = new MdxSet();
    //        IList<IMdxSet> newSets = new List<IMdxSet>();

    //        Stack<VisualMember> parentsHierarchy = new Stack<VisualMember>();
    //        FillVisualMemberParentHierarchy(visualMember, parentsHierarchy);
    //        while (parentsHierarchy.Count > 0)
    //        {
    //            VisualMember parent = parentsHierarchy.Pop();

    //            // get just a single element expression if this visual member is a part of filter view model tree
    //            IMdxElement singleParentElement = CreateMdxElement(parent, FilterElementType.Single);

    //            mdxSet.AddElement(singleParentElement);
    //        }

    //        MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();

    //        // get children expression if this visual member is a part of filter view model tree
    //        IMdxElement mdxElement = CreateMdxElement(visualMember, FilterElementType.Children);

    //        mdxSet.AddElement(mdxElement);

    //        mdxAxis.AddSet(mdxSet);
    //        newSets.Add(mdxSet);

    //        // look up for the next hierarchy down
    //        AddElementToSet((MdxAxis)mdxAxis, mdxSet, visualMember, newSets, true);

    //        if (visualMember.IsExpanded)
    //        {
    //            foreach (VisualMember childMember in visualMember.Children)
    //            {
    //                // give a chance to the hierarchies below to add their children
    //                MdxSet tempChildSet = (MdxSet)unmodifiedSet.Clone();
    //                AddHierarchyChildrenToSet((MdxAxis)mdxAxis, tempChildSet, childMember, newSets);

    //                if (childMember.IsExpanded)
    //                {
    //                    IList<IMdxSet> additionalSets = AddChildrenSetToAxis(mdxAxis, childMember);
    //                    foreach (IMdxSet childSet in additionalSets)
    //                    {
    //                        newSets.Add(childSet);
    //                    }
    //                }
    //            }
    //        }

    //        return newSets;
    //    }

    //    private static void AddElementToSet(MdxAxis currentAxis, MdxSet mdxSet, VisualMember parent, IList<IMdxSet> newSets, bool isChildrenSubSet = false)
    //    {
    //        if (parent.HierarchyRoots.Count > 0)
    //        {
    //            MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();
    //            MdxSet currentSet = mdxSet;

    //            bool createParallelSet = parent.HierarchyRoots.Count > 1;
    //            int count = 1;
    //            foreach (VisualMember hierarchyRoot in parent.HierarchyRoots)
    //            {
    //                // complete current set for this hierarchy
    //                // basically that should complete the query for all visible children as well
    //                IMdxElement singleParent = new MdxSingleElement(hierarchyRoot.RegisterKey.UniqueName, hierarchyRoot.RegisterKey.UniqueName);
    //                currentSet.AddElement(singleParent);

    //                if (hierarchyRoot.IsExpanded && !isChildrenSubSet)
    //                {
    //                    // add new children sets
    //                    IList<IMdxSet> hierarchyNewSets = AddChildrenSetToAxis(currentAxis, hierarchyRoot);
    //                    foreach (IMdxSet hierarchyNewSet in hierarchyNewSets)
    //                    {
    //                        newSets.Add(hierarchyNewSet);
    //                    }
    //                }

    //                // look up for the next hierarchy down
    //                AddElementToSet(currentAxis, currentSet, hierarchyRoot, newSets, isChildrenSubSet);

    //                if (createParallelSet && count < parent.HierarchyRoots.Count)
    //                {
    //                    count++;

    //                    MdxSet parallelSet = (MdxSet)unmodifiedSet.Clone();
    //                    currentAxis.AddSet(parallelSet);
    //                    newSets.Add(parallelSet);

    //                    currentSet = parallelSet;
    //                }
    //            }
    //        }
    //    }

    //    private static void FillVisualMemberParentHierarchy(VisualMember visualMember, Stack<VisualMember> hiearchy)
    //    {
    //        if (visualMember.HierarchyRoot.Parent == null)
    //        {
    //            return;
    //        }

    //        hiearchy.Push(visualMember.HierarchyRoot.Parent);
    //        FillVisualMemberParentHierarchy(visualMember.HierarchyRoot.Parent, hiearchy);
    //    }

    //    private static void AddHierarchyChildrenToSet(MdxAxis currentAxis, MdxSet mdxSet, VisualMember parent, IList<IMdxSet> newSets)
    //    {
    //        if (parent.HierarchyRoots.Count > 0)
    //        {
    //            MdxSet unmodifiedSet = (MdxSet)mdxSet.Clone();
    //            MdxSet currentSet = mdxSet;

    //            bool createParallelSet = parent.HierarchyRoots.Count > 1;
    //            int count = 1;
    //            foreach (VisualMember hierarchyRoot in parent.HierarchyRoots)
    //            {
    //                if (hierarchyRoot.IsExpanded)
    //                {
    //                    // add new children sets
    //                    IList<IMdxSet> hierarchyNewSets = AddChildrenSetToAxis(currentAxis, hierarchyRoot);
    //                    foreach (IMdxSet hierarchyNewSet in hierarchyNewSets)
    //                    {
    //                        newSets.Add(hierarchyNewSet);
    //                    }
    //                }

    //                // look up for the next hierarchy down
    //                AddHierarchyChildrenToSet(currentAxis, currentSet, hierarchyRoot, newSets);

    //                if (createParallelSet && count < parent.HierarchyRoots.Count)
    //                {
    //                    count++;

    //                    MdxSet parallelSet = (MdxSet)unmodifiedSet.Clone();
    //                    currentSet = parallelSet;
    //                }
    //            }
    //        }
    //    }

    //    private static IMdxElement CreateMdxElement(VisualMember visualMember, FilterElementType? filterElementType = null)
    //    {
    //        Infragistics.Olap.Core.ICoreMember member = visualMember.RegisterKey as Infragistics.Olap.Core.ICoreMember;
    //        if (member != null)
    //        {
    //            if (filterElementType == FilterElementType.Single)
    //            {
    //                return new MdxSingleElement(member.UniqueName, member.UniqueName);
    //            }

    //            if (filterElementType == FilterElementType.Children)
    //            {
    //                MdxChildrenCollectionElement childrenCollectionElement = 
    //                    new MdxChildrenCollectionElement(member.UniqueName,
    //                        member.UniqueName,
    //                        member.LevelDepth,
    //                        member.HierarchyUniqueName,
    //                        null);
                            
    //                return childrenCollectionElement;
    //            }

    //            return new MdxSingleElement(member.UniqueName, member.UniqueName);
    //        }

    //        Infragistics.Olap.Core.ICoreCalculatedElement calculatedMember = visualMember.RegisterKey as Infragistics.Olap.Core.ICoreCalculatedElement;
    //        if (calculatedMember != null)
    //        {
    //            return new MdxSingleElement(calculatedMember.Expression, calculatedMember.UniqueName, MdxElementType.Calculated);
    //        }

    //        return new MdxSingleElement(visualMember.RegisterKey.UniqueName, visualMember.RegisterKey.UniqueName);
    //    }
    //}
}