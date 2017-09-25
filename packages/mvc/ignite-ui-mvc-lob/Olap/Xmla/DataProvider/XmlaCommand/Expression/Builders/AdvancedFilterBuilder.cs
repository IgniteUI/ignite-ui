using System.Linq;
using System.Collections.Generic;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    //internal class AdvancedFilterBuilder
    //{
    //    private DataSourceBase _dataSourceBase;
    //    private MdxTopValueFiltersBuilder _rowTopValueFiltersBuilder;
    //    private MdxTopValueFiltersBuilder _columnTopValueFiltersBuilder;
    //    private MdxTopValueFiltersBuilder _filterTopValueFiltersBuilder;

    //    public AdvancedFilterBuilder(DataSourceBase dataSourceBase, ISupportFilters filtersProvider)
    //    {
    //        this._rowTopValueFiltersBuilder = new MdxTopValueFiltersBuilder(dataSourceBase.Rows.OfType<IFilterViewModel>().Select(fvm => fvm.Hierarchy).ToList());
    //        this._columnTopValueFiltersBuilder = new MdxTopValueFiltersBuilder(dataSourceBase.Columns.OfType<IFilterViewModel>().Select(fvm => fvm.Hierarchy).ToList());
    //        this._filterTopValueFiltersBuilder = new MdxTopValueFiltersBuilder(dataSourceBase.Filters.OfType<IFilterViewModel>().Select(fvm => fvm.Hierarchy).ToList());

    //        this._dataSourceBase = dataSourceBase;
    //        this.FiltersProvider = filtersProvider;
    //    }

    //    public ISupportFilters FiltersProvider { get; set; }

    //    public IList<IMdxElement> GetFilterParts()
    //    {
    //        if (this.FiltersProvider.LevelFilters == null)
    //        {
    //            return null;
    //        }

    //        // get all value filters
    //        IEnumerable<LevelFilter> valueFilters = this.FiltersProvider.LevelFilters.Where(lf => lf.ValueFilter != null);

    //        // group level filters by their hierarchy)
    //        foreach (IGrouping<IHierarchy, LevelFilter> levelFilters in valueFilters.GroupBy(lf => lf.Level.ParentHierarchy))
    //        {
    //            int hierarchyIndex;
    //            MdxTopValueFiltersBuilder topValueFilterCollection =
    //                this.ResolveTopValueFilterCollection(levelFilters.Key, out hierarchyIndex);

    //            // sort level filters by level depth)
    //            foreach (LevelFilter levelFilter in levelFilters.OrderBy(lf => lf.Level.Depth))
    //            {
    //                IList<TopValueConditionExpression> topValueLevelExpressions = new List<TopValueConditionExpression>();
    //                this.GetExpressions(levelFilter.ValueFilter, topValueLevelExpressions);

    //                foreach (TopValueConditionExpression topValueConditionExpression in topValueLevelExpressions)
    //                {
    //                    MdxTopValueFilterWrapper mdxTopValueFilter = new MdxTopValueFilterWrapper(levelFilter.Level, topValueConditionExpression);
    //                    topValueFilterCollection.AddElement(mdxTopValueFilter, hierarchyIndex);
    //                }
    //            }
    //        }

    //        IList<IMdxElement> filterParts = new List<IMdxElement>();
    //        this._filterTopValueFiltersBuilder.AddFilterParts(filterParts);
    //        this._rowTopValueFiltersBuilder.AddFilterParts(filterParts);
    //        this._columnTopValueFiltersBuilder.AddFilterParts(filterParts);

    //        return filterParts;
    //    }

    //    private MdxTopValueFiltersBuilder ResolveTopValueFilterCollection(IHierarchy hierarchy, out int hierarchyIndex)
    //    {
    //        IFilterViewModel filterViewModel = this._dataSourceBase.GetFilterViewModelFromHierarchy(hierarchy);
    //        hierarchyIndex = -1;
    //        if (filterViewModel != null)
    //        {
    //            hierarchyIndex = this._dataSourceBase.Rows.IndexOf(filterViewModel);
    //            if (hierarchyIndex > -1)
    //            {
    //                return this._rowTopValueFiltersBuilder;
    //            }

    //            hierarchyIndex = this._dataSourceBase.Columns.IndexOf(filterViewModel);
    //            if (hierarchyIndex > -1)
    //            {
    //                return this._columnTopValueFiltersBuilder;
    //            }

    //            hierarchyIndex = this._dataSourceBase.Filters.IndexOf(filterViewModel);
    //            if (hierarchyIndex > -1)
    //            {
    //                return this._filterTopValueFiltersBuilder;
    //            }
    //        }

    //        return null;
    //    }

    //    private void GetExpressions<T>(IFilterExpression expression, IList<T> expressions) where T : class, IFilterExpression
    //    {
    //        T lookupExpression = expression as T;
    //        if (lookupExpression != null)
    //        {
    //            expressions.Add(lookupExpression);
    //            return;
    //        }

    //        AndFilterExpression andExpression = expression as AndFilterExpression;
    //        if (andExpression != null)
    //        {
    //            foreach (IFilterExpression filterExpression in andExpression.Conjuncts)
    //            {
    //                this.GetExpressions(filterExpression, expressions);
    //            }

    //            return;
    //        }

    //        OrFilterExpression orExpression = expression as OrFilterExpression;
    //        if (orExpression != null)
    //        {
    //            foreach (IFilterExpression filterExpression in orExpression.Disjuncts)
    //            {
    //                this.GetExpressions(filterExpression, expressions);
    //            }

    //            return;
    //        }
    //    }
    //}
}