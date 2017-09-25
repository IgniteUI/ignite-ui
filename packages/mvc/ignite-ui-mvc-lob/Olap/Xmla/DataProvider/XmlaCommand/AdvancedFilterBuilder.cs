using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    ///// <summary>
    ///// Provides an interface for mdx wrapper for the advanced filters applied to a level.
    ///// </summary>
    ///// <typeparam name="T">The type of <see cref="IFilterExpression"/>.</typeparam>
    //internal interface IFilterExpressionWrapper<out T> where T : IFilterExpression
    //{
    //    /// <summary>
    //    /// Gets the level where <see cref="GetFilterExpressions"/> is applied to.
    //    /// </summary>
    //    ILevel Level { get; }

    //    /// <summary>
    //    /// Gets the filter expression of this instance.
    //    /// </summary>
    //    IEnumerable<T> GetFilterExpressions();
    //}

    /// <summary>
    /// Represents a mdx wrapper provider for given <see cref="IFilterExpression"/>.
    /// </summary>
    internal abstract class FilterExpressionWrapper //: IFilterExpressionWrapper<IFilterExpression>
    {
        IEnumerable<IFilterExpression> _filterExpressions;
        protected FilterExpressionWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level)
        {
            this.Level = level;
            this._filterExpressions = filterExpressions;
        }

        public ILevel Level { get; private set; }

        public virtual IEnumerable<IFilterExpression> GetFilterExpressions()
        {
            return this._filterExpressions;
        }

        public abstract string GetMdxExpression();
    }

    internal abstract class ValueFilterExpressionWrapper : FilterExpressionWrapper
    {
        protected ValueFilterExpressionWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure) :
        base(filterExpressions, level)
        {
            this.Measure = measure;
        }

        /// <summary>
        /// Gets the measure which this expression wrapper operates on.
        /// </summary>
        public IMeasure Measure { get; private set; }
    }

    /// <summary>
    /// Represents a mdx wrapper provider for <see cref="TopValueConditionExpression"/> filter instance.
    /// </summary>
    internal class MdxTopValueFilterWrapper : ValueFilterExpressionWrapper
    {
        private static long setCounter = 1;
        private const string FilterSetNameString = "FilterSet_";
        private const string TupleSubsetNameString = "TupleSubset_";
        private const string TabsSymbol = "  ";

        private bool _isExpressionReady;
        private string _expression;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxTopValueFilterWrapper"/> class.
        /// </summary>
        /// <param name="filterExpression">The level filter.</param>
        /// <param name="level">The level.</param>
        /// <param name="measure">The measure.</param>
        /// <param name="hierarchyIndex">Index of the hierarchy.</param>
        public MdxTopValueFilterWrapper(IEnumerable<IFilterExpression> filterExpression, ILevel level, IMeasure measure, int hierarchyIndex) :
            base(filterExpression, level, measure)
        {
            this.HierarchyIndex = hierarchyIndex;
            this.FilterSetName = string.Concat("[", FilterSetNameString, setCounter, "]");
            this.TupleSubsetName = string.Concat("[", TupleSubsetNameString, setCounter, "]");

            foreach (TopValueConditionExpression topValueConditionExpression in filterExpression)
            {
                this.TopValueConditionExpression = topValueConditionExpression;
                break;
            }

            setCounter++;
        }

        public TopValueConditionExpression TopValueConditionExpression { get; set; }

        /// <summary>
        /// Gets or sets the index of hierarchy this filter is applied to.
        /// </summary>        
        public int HierarchyIndex { get; private set; }

        public string FilterSetName { get; private set; }

        public string TupleSubsetName { get; private set; }

        public override IEnumerable<IFilterExpression> GetFilterExpressions()
        {
            return new List<TopValueConditionExpression>() { this.TopValueConditionExpression };
        }

        public override string GetMdxExpression()
        {
            StringBuilder stringBuilder = new StringBuilder();

            string mdxFunction = this.GetMdxFunctionName();
            string filterSetCurrentTuple = string.Concat(this.FilterSetName, ".Current");
            int tabs = 0;

            stringBuilder.Append(string.Concat(mdxFunction, Environment.NewLine));
            stringBuilder.Append(string.Concat("(", Environment.NewLine));
            string tabsOffset = this.GetTabsOffset(++tabs);

            stringBuilder.Append(string.Concat(tabsOffset, "Filter", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, "(", Environment.NewLine));

            tabsOffset = this.GetTabsOffset(++tabs);
            stringBuilder.Append(string.Concat(tabsOffset, "Except", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, "(", Environment.NewLine));

            tabsOffset = this.GetTabsOffset(++tabs);
            stringBuilder.Append(string.Concat(tabsOffset, "DrillDownLevel", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, "(", Environment.NewLine));

            tabsOffset = this.GetTabsOffset(++tabs);
            stringBuilder.Append(string.Concat(tabsOffset, filterSetCurrentTuple, " AS ", this.TupleSubsetName, ", ", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, ", ", this.HierarchyIndex, Environment.NewLine));

            tabsOffset = this.GetTabsOffset(--tabs);
            stringBuilder.Append(string.Concat(tabsOffset, ")", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, ",", this.TupleSubsetName, Environment.NewLine));

            tabsOffset = this.GetTabsOffset(--tabs);
            stringBuilder.Append(string.Concat(tabsOffset, ")", Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, ", (NOT IsEmpty(", this.Measure.UniqueName, "))", Environment.NewLine));

            tabsOffset = this.GetTabsOffset(--tabs);
            stringBuilder.Append(string.Concat(tabsOffset, ")", Environment.NewLine));

            stringBuilder.Append(string.Concat(tabsOffset, ", ", this.TopValueConditionExpression.Value, Environment.NewLine));
            stringBuilder.Append(string.Concat(tabsOffset, ", ", this.Measure.UniqueName, Environment.NewLine));

            tabsOffset = this.GetTabsOffset(--tabs);
            stringBuilder.Append(string.Concat(")", Environment.NewLine));

            return stringBuilder.ToString();
        }

        private string GetMdxFunctionName()
        {
            string mdxFunctionName = this.TopValueConditionExpression.IsTop ? "Top" : "Bottom";

            switch (this.TopValueConditionExpression.Condition)
            {
                case TopValueFilterCondition.Items:
                    mdxFunctionName += "Count";
                    break;

                case TopValueFilterCondition.Sum:
                    mdxFunctionName += "Sum";
                    break;

                case TopValueFilterCondition.Percent:
                    mdxFunctionName += "Percent";
                    break;
            }

            return mdxFunctionName;
        }

        private string GetTabsOffset(int tabs)
        {
            if (tabs == 0)
            {
                return string.Empty;
            }

            string tabsOffset = TabsSymbol;
            for (int i = 1; i < tabs; i++)
            {
                tabsOffset += TabsSymbol;
            }

            return tabsOffset;
        }
    }

    internal class MdxValueFilterWrapper : ValueFilterExpressionWrapper
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxTopValueFilterWrapper"/> class.
        /// </summary>
        /// <param name="filterExpressions">The filter expressions.</param>
        /// <param name="level">The level.</param>
        /// <param name="measure">The measure.</param>
        public MdxValueFilterWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure) :
            base(filterExpressions, level, measure)
        {
        }

        public override string GetMdxExpression()
        {
            StringBuilder builder = new StringBuilder();
            bool addOperator = false;
            foreach (IFilterExpression filterExpression in this.GetFilterExpressions())
            {
                ValueConditionExpression valueConditionExpression = filterExpression as ValueConditionExpression;
                if (valueConditionExpression == null)
                {
                    continue;
                }

                if (addOperator)
                {
                    string logicalOperator = "OR";
                    LogicalFilterExpressionGroup logicalGroup = filterExpression.Group as LogicalFilterExpressionGroup;
                    if (logicalGroup != null)
                    {
                        if (logicalGroup.Operator == LogicalFilterExpressionGroupOperator.And)
                        {
                            logicalOperator = "AND";
                        }
                    }

                    builder.Append(string.Concat(Environment.NewLine, logicalOperator, Environment.NewLine));
                }

                builder.Append(valueConditionExpression.Measure.UniqueName);
                builder.Append(string.Concat(" ", this.GetUnaryOperator(valueConditionExpression.Condition), " "));

                if (valueConditionExpression.Condition == ValueFilterCondition.Between ||
                    valueConditionExpression.Condition == ValueFilterCondition.NotBetween)
                {
                    builder.Append(string.Concat(valueConditionExpression.Values[0], " AND ", valueConditionExpression.Values[1]));
                }
                else
                {
                    builder.Append(valueConditionExpression.Values[0]);
                }

                addOperator = true;
            }

            return builder.ToString();
        }

        private string GetUnaryOperator(ValueFilterCondition valueFilterCondition)
        {
            switch (valueFilterCondition)
            {
                case ValueFilterCondition.Between:
                    return "BETWEEN";
                case ValueFilterCondition.DoesNotEqual:
                    return "<>";
                case ValueFilterCondition.Equals:
                    return "=";
                case ValueFilterCondition.GreaterThan:
                    return ">";
                case ValueFilterCondition.GreaterThanOrEqualTo:
                    return ">=";
                case ValueFilterCondition.LessThan:
                    return "<";
                case ValueFilterCondition.LessThanOrEqualTo:
                    return "<=";
                case ValueFilterCondition.NotBetween:
                    return "NOT BETWEEN";
            }

            throw new ArgumentOutOfRangeException("valueFilterCondition");
        }
    }

    internal class MdxLabelFilterWrapper : FilterExpressionWrapper
    {
        public MdxLabelFilterWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level) : 
            base(filterExpressions, level)
        {            
        }

        public override string GetMdxExpression()
        {
            StringBuilder builder = new StringBuilder();

            LabelConditionExpression conditionExpression =
                this.GetFilterExpressions().OfType<LabelConditionExpression>().FirstOrDefault();
            if (conditionExpression == null)
            {
                return null;
            }

            builder.Append(string.Concat(conditionExpression.Level.UniqueName, ".MEMBERS, ", Environment.NewLine));
            builder.Append(string.Concat("(", Environment.NewLine));
            bool addOperator = false;
            foreach (IFilterExpression filterExpression in this.GetFilterExpressions())
            {
                LabelConditionExpression labelConditionExpression = filterExpression as LabelConditionExpression;
                if (labelConditionExpression == null)
                {
                    continue;
                }

                if (addOperator)
                {
                    string logicalOperator = "OR";
                    LogicalFilterExpressionGroup logicalGroup = filterExpression.Group as LogicalFilterExpressionGroup;
                    if (logicalGroup != null)
                    {
                        if (logicalGroup.Operator == LogicalFilterExpressionGroupOperator.And)
                        {
                            logicalOperator = "AND";
                        }
                    }

                    builder.Append(string.Concat(Environment.NewLine, logicalOperator, Environment.NewLine));
                }

                builder.Append(string.Concat(" ", this.GetExpressionPart(labelConditionExpression), " "));

                addOperator = true;
            }

            builder.Append(string.Concat(")", Environment.NewLine));
            return builder.ToString();
        }

        private string GetExpressionPart(LabelConditionExpression labelConditionExpression)
        {
            string value = labelConditionExpression.Values[0];
            string memberCaption = string.Format("{0}.CurrentMember.Member_Caption", labelConditionExpression.Level.ParentHierarchy.UniqueName);
            switch (labelConditionExpression.Condition)
            {
                case LabelFilterCondition.Between:
                    return "BETWEEN";
                case LabelFilterCondition.DoesNotEqual:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, "<>");

                case LabelFilterCondition.Equals:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, "=");

                case LabelFilterCondition.BeginsWith:
                    return string.Format("{4}({0}, {1}) {3} \"{2}\"", memberCaption, value.Length, value, "=", "Left");
                
                case LabelFilterCondition.EndsWith:
                    return string.Format("{4}({0}, {1}) {3} \"{2}\"", memberCaption, value.Length, value, "=", "Right");
                
                case LabelFilterCondition.DoesNotBeginWith:
                    return string.Format("{4}({0}, {1}) {3} \"{2}\"", memberCaption, value.Length, value, "<>", "Left");

                case LabelFilterCondition.DoesNotEndWith:
                    return string.Format("{4}({0}, {1}) {3} \"{2}\"", memberCaption, value.Length, value, "<>", "Right");

                case LabelFilterCondition.GreaterThan:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, ">");

                case LabelFilterCondition.GreaterThanOrEqualTo:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, ">=");

                case LabelFilterCondition.LessThan:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, "<");

                case LabelFilterCondition.LessThanOrEqualTo:
                    return string.Format("{0} {2} \"{1}\"", memberCaption, value, "<=");

                case LabelFilterCondition.NotBetween:
                    return "NOT BETWEEN";

                case LabelFilterCondition.Contains:
                    return string.Format("{3}(1, {0}, \"{1}\") {2} 0", memberCaption, value, ">", "Instr");

                case LabelFilterCondition.DoesNotContain:
                    return string.Format("{3}(1, {0}, \"{1}\") {2} 0", memberCaption, value, "=", "Instr");
            }

            throw new NotSupportedException(string.Format("Expression condition {0} is not supported.", Enum.GetName(typeof(LabelFilterCondition), labelConditionExpression.Condition)));
        }
    }

    internal abstract class FiltersBuilder
    {
        private IDictionary<IHierarchy, int> _hierarchyIndexes;
        private IDictionary<int, int> _filterPosition;

        /// <summary>
        /// Initializes a new instance of the <see cref="FiltersBuilder"/> class.
        /// </summary>
        protected FiltersBuilder(IList<IHierarchy> rowHierarchies, IList<IHierarchy> columnHierarchies, ISupportFilters supportFilters)
        {
            this._hierarchyIndexes = new Dictionary<IHierarchy, int>();
            this._filterPosition = new Dictionary<int, int>();
            this.AllLevelFilters = new List<FilterExpressionWrapper>();
            this.RowHierarhies = rowHierarchies;
            this.ColumnHierarhies = columnHierarchies;
            this.SupportFilters = supportFilters;
        }

        public ISupportFilters SupportFilters { get; private set; }

        public IList<FilterExpressionWrapper> AllLevelFilters { get; private set; }

        public IList<IHierarchy> RowHierarhies { get; private set; }
        public IList<IHierarchy> ColumnHierarhies { get; private set; }

        public bool VerifyHierarchy(IHierarchy hierarchy)
        {
            return this.RowHierarhies.Where(h => h.UniqueName == hierarchy.UniqueName).Count() > 0 ||
                   this.ColumnHierarhies.Where(h => h.UniqueName == hierarchy.UniqueName).Count() > 0;
        }

        /// <summary>
        /// Gets the MDX expression generated over all applied filters of type <see cref="MdxTopValueFilterWrapper"/>.
        /// </summary>
        /// <returns>The MDX expression.</returns>
        public abstract void CreateFilterParts(IList<IMdxElement> filterParts);

        /// <summary>
        /// Adds a filter element at the end of top value filter's collection.
        /// </summary>
        /// <param name="filterExpressions">The level filter.</param>
        /// <param name="level">The level.</param>
        /// <param name="measure">The measure.</param>
        /// <param name="levelFilterPosition">The position index of level filter in global filtes list.</param>
        /// <returns></returns>
        public virtual bool AddFilterExpression(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure, int levelFilterPosition)
        {
            FilterExpressionWrapper expressionWrapper = this.CreateFilterWrapper(filterExpressions, level, measure);
            if (expressionWrapper == null)
            {
                return false;
            }

            int hierarchyIndex = this.ResolveHierarchyIndex(level.ParentHierarchy);
            if (!this._hierarchyIndexes.ContainsKey(level.ParentHierarchy))
            {
                this._hierarchyIndexes.Add(level.ParentHierarchy, hierarchyIndex);
            }

            this._filterPosition[this.AllLevelFilters.Count] = levelFilterPosition;
            this.AllLevelFilters.Add(expressionWrapper);
            return true;
        }

        public bool TryGetHierarchyIndex(IHierarchy hierarchy, out int index)
        {
            return this._hierarchyIndexes.TryGetValue(hierarchy, out index);
        }

        protected int ResolveHierarchyIndex(IHierarchy hierarchy)
        {
            return Math.Max(this.RowHierarhies.IndexOf(hierarchy), this.ColumnHierarhies.IndexOf(hierarchy));
        }

        protected abstract FilterExpressionWrapper CreateFilterWrapper(IEnumerable<IFilterExpression> filterExpression, ILevel level, IMeasure measure);

        protected abstract string GetLevelExpressionForHierarchy(FilterExpressionWrapper filterWrapper, IList<IHierarchy> hierarchies, int hierarchyIndex);

        protected string GetBaseSetExpression(IList<IHierarchy> hierarchies, int hierarchyIndex, FilterExpressionWrapper filterWrapper)
        {
            StringBuilder builder = new StringBuilder();

            IHierarchy hierarchy = hierarchies[0];
            string levelPartExpression = this.GetLevelExpressionForHierarchy(filterWrapper, hierarchies, 0);

            builder.Append(levelPartExpression);

            if (filterWrapper.Level.ParentHierarchy != hierarchy)
            {
                for (int i = 1; i <= hierarchyIndex; i++)
                {
                    builder.Insert(0, "CrossJoin(");
                    builder.Insert(10, Environment.NewLine);
                    builder.Append(",");
                    builder.Append(Environment.NewLine);

                    hierarchy = hierarchies[i];
                    levelPartExpression = this.GetLevelExpressionForHierarchy(filterWrapper, hierarchies, i);

                    builder.Append(levelPartExpression);
                    builder.Append(")");
                }
            }

            return builder.ToString();
        }

        protected int GetLevelFilterPosition(int levelFilterIndex)
        {
            int position;
            if (this._filterPosition.TryGetValue(levelFilterIndex, out position))
            {
                return position;
            }

            return -1;
        }

        protected void AddFilterPart(MdxConstantElement mdxElement, int filterIndex, IList<IMdxElement> filterParts)
        {
            int elementPosition = this.GetLevelFilterPosition(filterIndex);
            if (elementPosition > -1)
            {
                for (int j = filterParts.Count; j < elementPosition + 1; j++)
                {
                    filterParts.Add(null);
                }

                filterParts[elementPosition] = mdxElement;
            }
        }
    }

    internal class MdxTopValueFiltersBuilder : FiltersBuilder
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxTopValueFiltersBuilder"/> class.
        /// </summary>
        public MdxTopValueFiltersBuilder(IList<IHierarchy> rowHierarchies, IList<IHierarchy> columnHierarchies, ISupportFilters supportFilters) :
            base(rowHierarchies, columnHierarchies, supportFilters)
        {
        }

        /// <summary>
        /// Gets the MDX expression generated over all applied filters of type <see cref="MdxTopValueFilterWrapper"/>.
        /// </summary>
        /// <returns>The MDX expression.</returns>
        public override void CreateFilterParts(IList<IMdxElement> filterParts)
        {
            IDictionary<MdxTopValueFilterWrapper, string> expressionsList =
                new Dictionary<MdxTopValueFilterWrapper, string>();
            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxTopValueFilterWrapper filterWrapper = this.AllLevelFilters[i] as MdxTopValueFilterWrapper;
                if (filterWrapper == null)
                {
                    continue;
                }

                string expression = filterWrapper.GetMdxExpression();
                expressionsList.Add(filterWrapper, expression);
            }

            if (expressionsList.Count == 0)
            {
                return;
            }

            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxTopValueFilterWrapper mdxTopValueFilterWrapper = this.AllLevelFilters[i] as MdxTopValueFilterWrapper;
                if (mdxTopValueFilterWrapper == null)
                {
                    continue;
                }

                int hierarchyIndex;
                if (!this.TryGetHierarchyIndex(mdxTopValueFilterWrapper.Level.ParentHierarchy, out hierarchyIndex))
                {
                    continue;
                }

                IList<IHierarchy> hierarchies = null;
                if (hierarchyIndex < this.RowHierarhies.Count)
                {
                    if (this.RowHierarhies[hierarchyIndex].UniqueName == mdxTopValueFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.RowHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    if (this.ColumnHierarhies[hierarchyIndex].UniqueName == mdxTopValueFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.ColumnHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    continue;
                }

                StringBuilder stringBuilder = new StringBuilder();

                stringBuilder.Append(string.Concat("Generate", Environment.NewLine));
                stringBuilder.Append(string.Concat("(", Environment.NewLine));

                string baseSetExpression = this.GetBaseSetExpression(hierarchies, hierarchyIndex, mdxTopValueFilterWrapper);

                stringBuilder.Append(string.Concat(baseSetExpression, Environment.NewLine));
                stringBuilder.Append(string.Concat(Environment.NewLine, "AS ", mdxTopValueFilterWrapper.FilterSetName));
                stringBuilder.Append(string.Concat(",", expressionsList[mdxTopValueFilterWrapper]));
                stringBuilder.Append(string.Concat(")", Environment.NewLine));

                MdxConstantElement constantElement = new MdxConstantElement(stringBuilder.ToString());
                this.AddFilterPart(constantElement, i, filterParts);
            }
        }

        protected override FilterExpressionWrapper CreateFilterWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure)
        {
            int hierachyIndex = this.ResolveHierarchyIndex(level.ParentHierarchy);
            return new MdxTopValueFilterWrapper(filterExpressions, level, measure, hierachyIndex);
        }

        protected override string GetLevelExpressionForHierarchy(FilterExpressionWrapper filterWrapper, IList<IHierarchy> hierarchies, int hierarchyIndex)
        {
            ILevel hierarchyLevel;
            IHierarchy hierarchy = hierarchies[hierarchyIndex];
            if (hierarchy == filterWrapper.Level.ParentHierarchy)
            {
                // we always need the parent level for those filter types
                ILevel parentLevel = hierarchy.Levels[filterWrapper.Level.Depth - 1];
                hierarchyLevel = parentLevel;
            }
            else
            {
                hierarchy = hierarchies[hierarchyIndex];
                hierarchyLevel = this.SupportFilters.GetMostBottomVisibleLevelForHierarchy(hierarchy);
            }

            return string.Concat("Hierarchize(", hierarchyLevel.UniqueName, ".MEMBERS)");
        }
    }

    internal class MdxValueFiltersBuilder : FiltersBuilder
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxTopValueFiltersBuilder"/> class.
        /// </summary>
        public MdxValueFiltersBuilder(IList<IHierarchy> rowHierarchies, IList<IHierarchy> columnHierarchies, ISupportFilters supportFilters) :
            base(rowHierarchies, columnHierarchies, supportFilters)
        {
        }

        /// <summary>
        /// Gets the MDX expression generated over all applied filters of type <see cref="MdxTopValueFilterWrapper"/>.
        /// </summary>
        /// <returns>The MDX expression.</returns>
        public override void CreateFilterParts(IList<IMdxElement> filterParts)
        {
            IDictionary<MdxValueFilterWrapper, string> expressionsList =
                new Dictionary<MdxValueFilterWrapper, string>();
            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxValueFilterWrapper filterWrapper = this.AllLevelFilters[i] as MdxValueFilterWrapper;
                if (filterWrapper == null)
                {
                    continue;
                }

                string expression = filterWrapper.GetMdxExpression();
                expressionsList.Add(filterWrapper, expression);
            }

            if (expressionsList.Count == 0)
            {
                return;
            }

            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxValueFilterWrapper mdxValueFilterWrapper = this.AllLevelFilters[i] as MdxValueFilterWrapper;
                if (mdxValueFilterWrapper == null)
                {
                    continue;
                }

                int hierarchyIndex;
                if (!this.TryGetHierarchyIndex(mdxValueFilterWrapper.Level.ParentHierarchy, out hierarchyIndex))
                {
                    continue;
                }

                IList<IHierarchy> hierarchies = null;
                if (hierarchyIndex < this.RowHierarhies.Count)
                {
                    if (this.RowHierarhies[hierarchyIndex].UniqueName == mdxValueFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.RowHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    if (this.ColumnHierarhies[hierarchyIndex].UniqueName == mdxValueFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.ColumnHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    continue;
                }

                StringBuilder stringBuilder = new StringBuilder();

                stringBuilder.Append(string.Concat("Filter", Environment.NewLine));
                stringBuilder.Append(string.Concat("(", Environment.NewLine));

                string baseSetExpression = this.GetBaseSetExpression(hierarchies, hierarchyIndex, mdxValueFilterWrapper);
                stringBuilder.Append(string.Concat(baseSetExpression, Environment.NewLine));

                string wrapperExpression = expressionsList[mdxValueFilterWrapper];
                stringBuilder.Append(string.Concat(",", wrapperExpression));

                stringBuilder.Append(string.Concat(")", Environment.NewLine));

                MdxConstantElement constantElement = new MdxConstantElement(stringBuilder.ToString());
                this.AddFilterPart(constantElement, i, filterParts);
            }
        }

        protected override FilterExpressionWrapper CreateFilterWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure)
        {
            if (filterExpressions.Any(e => typeof(ValueConditionExpression).IsAssignableFrom(e.GetType())))
            {
                return new MdxValueFilterWrapper(filterExpressions, level, measure);
            }

            return null;
        }

        protected override string GetLevelExpressionForHierarchy(FilterExpressionWrapper filterWrapper, IList<IHierarchy> hierarchies, int hierarchyIndex)
        {
            IHierarchy hierarchy = hierarchies[hierarchyIndex];
            if (hierarchy == filterWrapper.Level.ParentHierarchy)
            {
                return string.Concat("Hierarchize(", filterWrapper.Level.UniqueName, ".MEMBERS)");
            }

            hierarchy = hierarchies[hierarchyIndex];

            ILevel level = this.SupportFilters.GetMostBottomVisibleLevelForHierarchy(hierarchy);
            if (level != null)
            {
                return string.Concat("Hierarchize(", level.UniqueName, ".MEMBERS)");
            }

            throw new InvalidOperationException(string.Format("Cannot create value filter for hierarchy {0} and level {1}", hierarchy.Caption, filterWrapper.Level.Caption));
        }
    }

    internal class MdxLabelFilterBuilder : FiltersBuilder
    {
        public MdxLabelFilterBuilder(IList<IHierarchy> rowHierarchies, IList<IHierarchy> columnHierarchies, ISupportFilters supportFilters) :
            base(rowHierarchies, columnHierarchies, supportFilters)
        {            
        }

        public override void CreateFilterParts(IList<IMdxElement> filterParts)
        {
            IDictionary<MdxLabelFilterWrapper, string> expressionsList =
                new Dictionary<MdxLabelFilterWrapper, string>();
            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxLabelFilterWrapper filterWrapper = this.AllLevelFilters[i] as MdxLabelFilterWrapper;
                if (filterWrapper == null)
                {
                    continue;
                }

                string expression = filterWrapper.GetMdxExpression();
                expressionsList.Add(filterWrapper, expression);
            }

            if (expressionsList.Count == 0)
            {
                return;
            }

            for (int i = 0; i < this.AllLevelFilters.Count; i++)
            {
                MdxLabelFilterWrapper mdxLevelFilterWrapper = this.AllLevelFilters[i] as MdxLabelFilterWrapper;
                if (mdxLevelFilterWrapper == null)
                {
                    continue;
                }

                int hierarchyIndex;
                if (!this.TryGetHierarchyIndex(mdxLevelFilterWrapper.Level.ParentHierarchy, out hierarchyIndex))
                {
                    continue;
                }

                IList<IHierarchy> hierarchies = null;
                if (hierarchyIndex < this.RowHierarhies.Count)
                {
                    if (this.RowHierarhies[hierarchyIndex].UniqueName == mdxLevelFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.RowHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    if (this.ColumnHierarhies[hierarchyIndex].UniqueName == mdxLevelFilterWrapper.Level.ParentHierarchy.UniqueName)
                    {
                        hierarchies = this.ColumnHierarhies;
                    }
                }

                if (hierarchies == null)
                {
                    continue;
                }

                StringBuilder stringBuilder = new StringBuilder();

                stringBuilder.Append(string.Concat("Filter", Environment.NewLine));
                stringBuilder.Append(string.Concat("(", Environment.NewLine));

                string wrapperExpression = expressionsList[mdxLevelFilterWrapper];
                stringBuilder.Append(wrapperExpression);

                stringBuilder.Append(string.Concat(")", Environment.NewLine));

                MdxConstantElement constantElement = new MdxConstantElement(stringBuilder.ToString());
                this.AddFilterPart(constantElement, i, filterParts);
            }
        }

        protected override FilterExpressionWrapper CreateFilterWrapper(IEnumerable<IFilterExpression> filterExpressions, ILevel level, IMeasure measure)
        {
            if (filterExpressions.Any(e => typeof(LabelConditionExpression).IsAssignableFrom(e.GetType())))
            {
                return new MdxLabelFilterWrapper(filterExpressions, level);
            }

            return null;
        }

        protected override string GetLevelExpressionForHierarchy(FilterExpressionWrapper filterWrapper, IList<IHierarchy> hierarchies, int hierarchyIndex)
        {
            throw new NotImplementedException();
        }        
    }
}
