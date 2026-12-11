using System.Collections.Generic;
using System.Linq;
using Infragistics.Olap.Data;

namespace Infragistics.Olap.Xmla
{
    public class MdxSlicerAxisProviderBase : IMdxAxisProvider
    {
        private IEnumerable<IPivotDataSlicer> _externalSlicers;
        public MdxSlicerAxisProviderBase(DataSourceBase.DataSourceState sourceState, MdxSlicerAxisSettings mdxSettings) :
            this(sourceState, mdxSettings, null)
        {
        }

        public MdxSlicerAxisProviderBase(DataSourceBase.DataSourceState sourceState, MdxSlicerAxisSettings mdxSettings, IEnumerable<IPivotDataSlicer> slicers)
        {
            this.SourceState = sourceState;
            this.MdxSettings = mdxSettings;
            this._externalSlicers = slicers;
        }

        public DataSourceBase.DataSourceState SourceState { get; private set; }
        public MdxSlicerAxisSettings MdxSettings { get; private set; }

        public virtual IMdxAxis CreateAxis(int axisIndex)
        {
            MdxSlicerAxis mdxSlicerAxis = new MdxSlicerAxis(this.MdxSettings);
            mdxSlicerAxis.AxisIndex = axisIndex;

            mdxSlicerAxis.ColumnsFilter = MdxSlicerAxisBuilder.CreateFilterElement(this.SourceState.Columns, mdxSlicerAxis, null);
            mdxSlicerAxis.RowsFilter = MdxSlicerAxisBuilder.CreateFilterElement(this.SourceState.Rows, mdxSlicerAxis, null);

            mdxSlicerAxis.FiltersFilter = MdxSlicerAxisBuilder.CreateFilterElement(this.SourceState.Filters, mdxSlicerAxis, this._externalSlicers);
            mdxSlicerAxis.MeasureFilter = MdxSlicerAxisBuilder.CreateMeasureFilterElement(this.SourceState.Measures, mdxSlicerAxis);

            return mdxSlicerAxis;
        }

        private static class MdxSlicerAxisBuilder
        {
            public static MdxAxisFilterElement CreateMeasureFilterElement(IList<IAreaItemViewModel> areaItemsCollection, IMdxAxis slicerAxis)
            {
                if (areaItemsCollection.Count == 0)
                {
                    return null;
                }

                MdxAxisFilterElement measureAxisFilter = new MdxAxisFilterElement();
                MdxElementCollectionElement measuresFilterCollection = new MdxElementCollectionElement();

                foreach (IAreaItemViewModel areaItemViewModel in areaItemsCollection)
                {
                    IMeasureViewModel measureViewModel = areaItemViewModel as IMeasureViewModel;
                    if (measureViewModel == null)
                    {
                        continue;
                    }

                    IMeasure filterMeasure = measureViewModel.Measure;
                    //if (filterMeasure is )

                    MdxSingleElement measureMdxElement = new MdxSingleElement(filterMeasure.UniqueName, filterMeasure.UniqueName, 0);
                    measuresFilterCollection.AddElement(measureMdxElement);
                }

                MdxSlicerSet measureSet = new MdxSlicerSet();
                measureSet.AddElement(measureAxisFilter);
                slicerAxis.AddSet(measureSet);

                measureAxisFilter.AddFilterPart(measuresFilterCollection);

                return measureAxisFilter;
            }

            public static MdxAxisFilterElement CreateFilterElement(IList<IAreaItemViewModel> areaItemsCollection, IMdxAxis slicerAxis, IEnumerable<IPivotDataSlicer> slicers)
            {
                bool isSlicerAreaCollection = slicers != null;
                MdxAxisFilterElement axisFilterElement = new MdxAxisFilterElement();

                foreach (IAreaItemViewModel areaItemViewModel in areaItemsCollection)
                {
                    IFilterViewModel filterViewModel = areaItemViewModel as IFilterViewModel;
                    if (filterViewModel == null || filterViewModel.FilterMembers == null)
                    {
                        continue;
                    }

                    MdxElementCollectionElement filterElementCollection = new MdxElementCollectionElement();
                    IDictionary<string, MdxDimensionMember> mdxDimensionMembers = new Dictionary<string, MdxDimensionMember>();
                    foreach (IFilterMember filterMember in filterViewModel.FilterMembers)
                    {
                        if (filterMember.Member.IsCalculated)
                        {
                            // do not add calculated members in subquery
                            continue;
                        }

                        MdxDimensionMember mdxDimensionElement;
                        if (!mdxDimensionMembers.TryGetValue(filterMember.UniqueName, out mdxDimensionElement))
                        {
                            mdxDimensionElement = new MdxDimensionMember(
                                filterMember.UniqueName,
                                filterMember.UniqueName,
                                filterMember.Member.LevelDepth,
                                filterViewModel.Hierarchy.UniqueName,
                                null);

                            mdxDimensionMembers.Add(filterMember.UniqueName, mdxDimensionElement);
                        }

                        if (filterMember.IsSelected == true)
                        {
                            // we fill items of filter area or
                            // we have more than one root and also there is unselected root items
                            if (isSlicerAreaCollection || filterViewModel.IsAllSelected != true)
                            {
                                filterElementCollection.AddElement(mdxDimensionElement);
                            }
                        }
                        else if (filterMember.IsSelected == null)
                        {
                            FillFilterElement(filterMember, filterElementCollection, mdxDimensionElement);
                        }
                    }

                    axisFilterElement.AddFilterPart(filterElementCollection, isSlicerAreaCollection);
                }

                if (isSlicerAreaCollection)
                {
                    IEnumerable<IGrouping<IHierarchy, IPivotDataSlicer>> slicersByHiearchy = slicers.GroupBy(s => s.GetTargetHierarchy());
                    foreach (var slicerGroup in slicersByHiearchy)
                    {
                        // keep one collection for all items of given hierarchy
                        MdxElementCollectionElement slicerElementCollection = new MdxElementCollectionElement();

                        foreach (IPivotDataSlicer slicer in slicerGroup)
                        {
                            if (areaItemsCollection.Where(ai => ai is IFilterViewModel && ((IFilterViewModel)ai).Hierarchy == slicer.GetTargetHierarchy()).Count() > 0)
                            {
                                // this slicer is duplicated by filter
                                continue;
                            }

                            IList<IPivotDataSlicerItem> selectedSlicerItems = slicer.Items.Where(si => si.FilterSource.IsSelected != false).ToList();

                            if (selectedSlicerItems.Count > 0 && selectedSlicerItems.Count < slicer.Items.Count())
                            {
                                foreach (IPivotDataSlicerItem slicerItem in selectedSlicerItems)
                                {
                                    if (slicerItem.FilterSource.Member.IsCalculated)
                                    {
                                        // do not add calculated members in subquery
                                        continue;
                                    }

                                    MdxSingleElement mdxElement =
                                        new MdxSingleElement(slicerItem.FilterSource.Member.UniqueName, slicerItem.FilterSource.Member.UniqueName, slicerItem.FilterSource.Member.LevelDepth);
                                    slicerElementCollection.AddElement(mdxElement);
                                }
                            }
                        }

                        if (slicerElementCollection.CollectionElements.Count > 0)
                        {
                            axisFilterElement.AddFilterPart(slicerElementCollection, false);
                        }
                    }
                }

                if (axisFilterElement.FilterCollection.Count == 0 &&
                    axisFilterElement.SingleFilterElements.Count == 0)
                {
                    return null;
                }

                MdxSlicerSet slicerSet = new MdxSlicerSet();
                slicerSet.AddElement(axisFilterElement);

                slicerAxis.AddSet(slicerSet);

                return axisFilterElement;
            }

            private static void FillFilterElement(
                IFilterMember filterMember,
                MdxElementCollectionElement filterElementCollection,
                MdxDimensionMember parent)
            {
                foreach (IFilterMember childMember in filterMember.FilterMembers)
                {
                    MdxDimensionMember singleElement = new MdxDimensionMember(childMember.UniqueName, childMember.UniqueName,
                                                               childMember.Member.LevelDepth,
                                                               filterMember.FilterViewModel.Hierarchy.UniqueName,
                                                               parent);
                    if (childMember.IsSelected == true)
                    {
                        filterElementCollection.AddElement(singleElement);
                    }
                    else if (childMember.IsSelected == null)
                    {
                        FillFilterElement(childMember, filterElementCollection, singleElement);
                    }
                }
            }
        }
    }
}