using System;
using System.Collections.Generic;
using System.Text;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    //internal class MdxTopValueFiltersBuilder
    //{
    //    private IDictionary<int, IList<MdxTopValueFilterWrapper>> _elementsList;
    //    private int _maxHierarchyIndex;
    //    private IList<IHierarchy> _hierarchies;

    //    /// <summary>
    //    /// Initializes a new instance of the <see cref="MdxTopValueFiltersBuilder"/> class.
    //    /// </summary>
    //    public MdxTopValueFiltersBuilder(IList<IHierarchy> hierarchies)
    //    {
    //        this._hierarchies = hierarchies;
    //        this._elementsList = new Dictionary<int, IList<MdxTopValueFilterWrapper>>();
    //    }

    //    /// <summary>
    //    /// Adds a filter element at the end of top value filter's collection.
    //    /// </summary>
    //    /// <param name="mdxElement">The MDX element.</param>
    //    /// <param name="hierarchyIndex">The hierarchy index the <paramref name="mdxElement"/> is applied to.</param>
    //    public void AddElement(MdxTopValueFilterWrapper mdxElement, int hierarchyIndex)
    //    {
    //        this._maxHierarchyIndex = Math.Max(this._maxHierarchyIndex, hierarchyIndex);

    //        IList<MdxTopValueFilterWrapper> hierarchyList;
    //        if (!this._elementsList.TryGetValue(hierarchyIndex, out hierarchyList))
    //        {
    //            hierarchyList = new List<MdxTopValueFilterWrapper>();
    //            this._elementsList.Add(hierarchyIndex, hierarchyList);
    //        }

    //        hierarchyList.Add(mdxElement);
    //    }

    //    /// <summary>
    //    /// Gets the MDX expression generated over all applied filters of type <see cref="MdxTopValueFilterWrapper"/>.
    //    /// </summary>
    //    /// <returns>The MDX expression.</returns>
    //    public void AddFilterParts(IList<IMdxElement> filterParts)
    //    {
    //        for (int i = 0; i < this._maxHierarchyIndex + 1; i++)
    //        {
    //            IList<MdxTopValueFilterWrapper> hierarchyList;
    //            if (this._elementsList.TryGetValue(i, out hierarchyList))
    //            {
    //                if (hierarchyList.Count > 0)
    //                {
    //                    for (int m = 0; m < hierarchyList.Count; m++)
    //                    {
    //                        StringBuilder stringBuilder = new StringBuilder();
    //                        MdxTopValueFilterWrapper mdxTopValueFilterElement = hierarchyList[m];
    //                        mdxTopValueFilterElement.HierarchyIndex = i;

    //                        //stringBuilder.Insert(0, string.Concat("SELECT", Environment.NewLine));
    //                        stringBuilder.Append(string.Concat("Generate", Environment.NewLine));
    //                        stringBuilder.Append(string.Concat("(", Environment.NewLine));

    //                        string baseSetExpression = this.GetBaseSetExpression(i, mdxTopValueFilterElement);
    //                        stringBuilder.Append(string.Concat(baseSetExpression, Environment.NewLine));

    //                        stringBuilder.Append(string.Concat(",", mdxTopValueFilterElement.MdxExpression));
    //                        stringBuilder.Append(string.Concat(")", Environment.NewLine));
    //                        //stringBuilder.Append(string.Concat("ON COLUMNS", Environment.NewLine));

    //                        MdxConstantElement constantElement = new MdxConstantElement(stringBuilder.ToString());
    //                        filterParts.Add(constantElement);
    //                    }
    //                }
    //            }
    //        }
    //    }

    //    private string GetBaseSetExpression(int hierarchyIndex, MdxTopValueFilterWrapper topValueFilterElement)
    //    {
    //        StringBuilder builder = new StringBuilder();

    //        IHierarchy hierarchy = this._hierarchies[0];
    //        ILevel hierarchyLevel;

    //        if (hierarchy == topValueFilterElement.Level.ParentHierarchy)
    //        {
    //            // we always need the parent level for those filter types
    //            ILevel parentLevel = hierarchy.Levels[topValueFilterElement.Level.Depth - 1];
    //            hierarchyLevel = parentLevel;
    //        }
    //        else
    //        {
    //            hierarchyLevel = hierarchy.Levels[0];
    //        }

    //        builder.Append(string.Concat("Hierarchize(", hierarchyLevel.UniqueName, ".MEMBERS)"));

    //        if (topValueFilterElement.Level.ParentHierarchy != hierarchy)
    //        {
    //            for (int i = 1; i <= hierarchyIndex; i++)
    //            {
    //                builder.Insert(0, "CrossJoin(");
    //                builder.Insert(10, Environment.NewLine);
    //                builder.Append(",");
    //                builder.Append(Environment.NewLine);

    //                hierarchy = this._hierarchies[i];
    //                if (hierarchy == topValueFilterElement.Level.ParentHierarchy)
    //                {
    //                    // we always need the parent level for those filter types
    //                    ILevel parentLevel = hierarchy.Levels[topValueFilterElement.Level.Depth - 1];
    //                    hierarchyLevel = parentLevel;
    //                }
    //                else
    //                {
    //                    hierarchyLevel = hierarchy.Levels[0];
    //                }

    //                builder.Append(string.Concat("Hierarchize(", hierarchyLevel.UniqueName, ".MEMBERS)"));
    //                builder.Append(")");
    //            }
    //        }

    //        builder.Append(string.Concat(Environment.NewLine, "AS ", topValueFilterElement.FilterSetName));
    //        return builder.ToString();
    //    }
    //}
}