using System;
using System.Collections.Generic;
using System.Linq;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{    
    public class MdxSlicerAxisProvider : MdxSlicerAxisProviderBase
    {
        public MdxSlicerAxisProvider(XmlaDataSource dataSourceBase, DataSourceBase.DataSourceState sourceState, MdxSlicerAxisSettings mdxSettings) :
            this(dataSourceBase, sourceState, mdxSettings, null)
        {
        }

        public MdxSlicerAxisProvider(XmlaDataSource dataSourceBase, DataSourceBase.DataSourceState sourceState, MdxSlicerAxisSettings mdxSettings, IEnumerable<IPivotDataSlicer> slicers) :
            base(sourceState, mdxSettings, slicers)
        {
            this.DataSource = dataSourceBase;
        }

        public XmlaDataSource DataSource { get; private set; }

        public override IMdxAxis CreateAxis(int axisIndex)
        {
            IMdxAxis axis = base.CreateAxis(axisIndex);
            AdvancedFilterBuilder advancedFilterBuilder = new AdvancedFilterBuilder(this.SourceState, this.DataSource);
            IList<IMdxElement> additionalFilters = advancedFilterBuilder.GetFilterParts();
            IMdxExtendedFilterInfo extendedFilterInfo = axis as IMdxExtendedFilterInfo;
            if (extendedFilterInfo != null)
            {
                extendedFilterInfo.FilterElements = additionalFilters;
            }

            return axis;
        }

        private class AdvancedFilterBuilder
        {
            private DataSourceBase.DataSourceState _dataSourceState;
            private ISupportFilters FiltersProvider { get; set; }

            private IList<FiltersBuilder> _builders;

            public AdvancedFilterBuilder(DataSourceBase.DataSourceState dataSourceState, ISupportFilters filtersProvider)
            {
                this._builders = new List<FiltersBuilder>();
                IList<IHierarchy> rowHierarchies = dataSourceState.Rows.OfType<IFilterViewModel>().Select(fvm => fvm.Hierarchy).ToList();
                IList<IHierarchy> columnHierarchies = dataSourceState.Columns.OfType<IFilterViewModel>().Select(fvm => fvm.Hierarchy).ToList();
                
                if (filtersProvider.SupportedTopValueConditions.Count() > 0)
                {
                    this._builders.Add(new MdxTopValueFiltersBuilder(rowHierarchies, columnHierarchies, filtersProvider));
                }

                if (filtersProvider.SupportedValueConditions.Count() > 0)
                {
                    this._builders.Add(new MdxValueFiltersBuilder(rowHierarchies, columnHierarchies, filtersProvider));
                }

                if (filtersProvider.SupportedLabelConditions.Count() > 0)
                {
                    this._builders.Add(new MdxLabelFilterBuilder(rowHierarchies, columnHierarchies, filtersProvider));
                }

                this._dataSourceState = dataSourceState;
                this.FiltersProvider = filtersProvider;
            }


            private T GetBuilderForHierarchy<T>(IHierarchy hierarchy) where T : FiltersBuilder
            {
                foreach (T builderBase in this._builders.OfType<T>())
                {
                    if (builderBase.VerifyHierarchy(hierarchy))
                    {
                        return builderBase;
                    }
                }

                return null;
            }

            public IList<IMdxElement> GetFilterParts()
            {
                if (this.FiltersProvider.FilterExpressions == null)
                {
                    return null;
                }

                List<IFilterViewModel> filterViewModels = new List<IFilterViewModel>();
                if (this._dataSourceState.Rows != null)
                {
                    filterViewModels.AddRange(this._dataSourceState.Rows.OfType<IFilterViewModel>());
                }
                if (this._dataSourceState.Columns != null)
                {
                    filterViewModels.AddRange(this._dataSourceState.Columns.OfType<IFilterViewModel>());
                }

                bool hasNoTotalHierarchy = false;
                IEnumerable<IHierarchy> hierarchies = filterViewModels.
                    Select(vm => vm.Hierarchy).Where(h => h.AllMember == null && h.Levels.Count <= 1);
                if (hierarchies.Any())
                {
                    hasNoTotalHierarchy = true;
                }

                IList<FilterExpressionsGroupBase> filterExpressionsGroups = new List<FilterExpressionsGroupBase>();
                foreach (IFilterExpression filterExpression in this.FiltersProvider.FilterExpressions)
                {
                    Type expressionType = filterExpression.GetType();

                    FilterExpressionsGroupBase filterExpressionsGroup =
                        filterExpressionsGroups.FirstOrDefault(eg =>
                                                               eg.ExpressionsType == expressionType &&
                                                               eg.Level == filterExpression.Level &&
                                                               eg.FilterExpressionGroup == filterExpression.Group);

                    if (filterExpressionsGroup == null)
                    {
                        if (typeof(ValueConditionExpressionBase).IsAssignableFrom(expressionType) && !hasNoTotalHierarchy)
                        {
                            ValueConditionExpressionBase valueExpression = (ValueConditionExpressionBase)filterExpression;
                            filterExpressionsGroup = new FilterExpressionsGroup<IMeasure>(filterExpression.Level, valueExpression.Measure, filterExpression.Group, expressionType);
                        }

                        if (typeof(LabelConditionExpression).IsAssignableFrom(expressionType))
                        {
                            LabelConditionExpression labelExpression = (LabelConditionExpression)filterExpression;
                            filterExpressionsGroup = new FilterExpressionsGroup<IHierarchy>(filterExpression.Level, labelExpression.Level.ParentHierarchy, filterExpression.Group, expressionType);
                        }

                        if (filterExpressionsGroup != null)
                        {
                            filterExpressionsGroups.Add(filterExpressionsGroup);
                        }
                    }

                    if (filterExpressionsGroup != null)
                    {
                        filterExpressionsGroup.FilterExpressions.Add(filterExpression);
                    }
                }


                // get all value filters
                int levelFilterPosition = 0;
                foreach (FilterExpressionsGroupBase filterExpressionGroup in filterExpressionsGroups)
                {
                    if (typeof(ValueConditionExpressionBase).IsAssignableFrom(filterExpressionGroup.ExpressionsType))
                    {
                        FilterExpressionsGroup<IMeasure> valueExpressionGroup = (FilterExpressionsGroup<IMeasure>)filterExpressionGroup;
                        FiltersBuilder filtersBuilder = null;

                        if (filterExpressionGroup.ExpressionsType == typeof(TopValueConditionExpression))
                        {
                            filtersBuilder = 
                                this.GetBuilderForHierarchy<MdxTopValueFiltersBuilder>(filterExpressionGroup.Level.ParentHierarchy);                            
                        }

                        if (filterExpressionGroup.ExpressionsType == typeof(ValueConditionExpression))
                        {
                            filtersBuilder =
                                this.GetBuilderForHierarchy<MdxValueFiltersBuilder>(filterExpressionGroup.Level.ParentHierarchy);
                        }

                        if (filtersBuilder != null)
                        {
                            if (filtersBuilder.AddFilterExpression(
                                filterExpressionGroup.FilterExpressions,
                                filterExpressionGroup.Level,
                                valueExpressionGroup.OlapElement,
                                levelFilterPosition))
                            {
                                levelFilterPosition++;
                            }
                        }
                    }

                    if (typeof(LabelConditionExpression).IsAssignableFrom(filterExpressionGroup.ExpressionsType))
                    {
                        FilterExpressionsGroup<IHierarchy> labelExpressionGroup = (FilterExpressionsGroup<IHierarchy>)filterExpressionGroup;
                        if (labelExpressionGroup.ExpressionsType == typeof(LabelConditionExpression))
                        {
                            FiltersBuilder filtersBuilder =
                                this.GetBuilderForHierarchy<MdxLabelFilterBuilder>(labelExpressionGroup.OlapElement);
                            if (filtersBuilder != null)
                            {
                                if (filtersBuilder.AddFilterExpression(
                                filterExpressionGroup.FilterExpressions,
                                filterExpressionGroup.Level,
                                null,
                                levelFilterPosition))
                                {
                                    levelFilterPosition++;
                                }
                            }
                        }
                    }
                }

                IList<IMdxElement> filterParts = new List<IMdxElement>();
                foreach (FiltersBuilder builderBase in this._builders)
                {
                    builderBase.CreateFilterParts(filterParts);
                }

                return filterParts;
            }
        }

        private class FilterExpressionsGroupBase
        {
            protected FilterExpressionsGroupBase(ILevel level, IFilterExpressionGroup filterExpressionGroup, Type expressionsType)
            {

                this.Level = level;
                this.FilterExpressionGroup = filterExpressionGroup;
                this.ExpressionsType = expressionsType;
                this.FilterExpressions = new List<IFilterExpression>();
            }

            public IFilterExpressionGroup FilterExpressionGroup { get; private set; }
            public Type ExpressionsType { get; private set; }
            public ILevel Level { get; private set; }
            public IList<IFilterExpression> FilterExpressions { get; private set; }

        }

        private class FilterExpressionsGroup<T> : FilterExpressionsGroupBase where T : IOlapElement
        {
            public FilterExpressionsGroup(ILevel level, T olapElement, IFilterExpressionGroup filterExpressionGroup, Type expressionsType) :
                base(level, filterExpressionGroup, expressionsType)
            {
                this.OlapElement = olapElement;
            }

            public T OlapElement { get; private set; }
        }
    }
}