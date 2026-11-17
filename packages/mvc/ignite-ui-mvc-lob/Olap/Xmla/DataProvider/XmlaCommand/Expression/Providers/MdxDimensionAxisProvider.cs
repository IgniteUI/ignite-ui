using System;
using System.Collections.Generic;

using System.Text;
using Infragistics.Olap.Core;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap.Xmla
{
    internal enum MdxDimensionAxisCreateMode
    {
        Create,
        Extend,
        Change
    }

    internal class MdxDimensionAxisProvider : IMdxDimensionAxisProvider
    {
        private IDictionary<string, MdxElementCollectionElement> _hierarchyLevelsCollection =
                new Dictionary<string, MdxElementCollectionElement>();
        private IList<string> _measureNames = new List<string>();
        private int _measureListIndex = -1;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxDimensionAxisProvider"/> class.
        /// The mdx axis created by <see cref="CreateAxis"/> method depends on <paramref name="rootPositionInfo"/> only.
        /// </summary>
        /// <param name="xmlaDataSource">The xmla data source.</param>
        /// <param name="mdxSettings">The settings.</param>
        /// <param name="sourceAxis">The source axis.</param>
        /// <param name="rootPositionInfo">The current result axis root position info.</param>
        public MdxDimensionAxisProvider(IOlapDataSource xmlaDataSource, MdxDimensionAxisSettings mdxSettings, IList<ICoreOlapElement> sourceAxis, PositionItemInfo<string, object> rootPositionInfo)
        {
            if (xmlaDataSource == null)
            {
                throw new ArgumentNullException("xmlaDataSource");
            }

            this.XmlaDataSource = xmlaDataSource;
            this.MdxSettings = mdxSettings;
            this.SourceAxis = sourceAxis;
            this.RootPositionInfo = rootPositionInfo;
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxDimensionAxisProvider"/> class.
        /// </summary>
        /// <param name="curentResultAxis">The curent result axis.</param>
        /// <param name="mdxSettings">The MDX settings.</param>
        /// <param name="positionsToExtend">The positions to extend.</param>
        public MdxDimensionAxisProvider(Axis curentResultAxis, MdxDimensionAxisSettings mdxSettings, IList<IPositionItem<string, object>> positionsToExtend)
        {
            this.MdxSettings = mdxSettings;
            this.CurrentResultAxis = curentResultAxis;
            this.PositionsToExtend = positionsToExtend;
        }

        /// <summary>
        /// Gets the latest created axis.
        /// </summary>
        public IMdxAxis Axis { get; private set; }

        private PositionItemInfo<string, object> _rootPositionInfo;
        /// <summary>
        /// Gets or sets the root position info cache the axis provider is given with.        
        /// </summary>
        public PositionItemInfo<string, object> RootPositionInfo
        {
            get { return this._rootPositionInfo; }
            set { this._rootPositionInfo = value; }
        }

        public MdxDimensionAxisSettings MdxSettings { get; set; }
        public IOlapDataSource XmlaDataSource { get; private set; }
        public IList<ICoreOlapElement> SourceAxis { get; private set; }

        public IList<IPositionItem<string, object>> PositionsToExtend { get; private set; }
        public Axis CurrentResultAxis { get; private set; }

        /// <summary>
        /// Clears the axis.
        /// </summary>
        internal void ClearAxis()
        {
            this.Axis = null;
        }

        /// <summary>
        /// Extends the provided axis using the positions cache of <see cref="CurrentResultAxis"/>.
        /// </summary>
        /// <param name="axisToExtend">The axis to extend.</param>
        /// <param name="axisIndex">Index of the axis.</param>
        /// <returns>The partial axis.</returns>
        public IMdxAxis ExtendAxis(IMdxAxis axisToExtend, int axisIndex)
        {
            MdxAxis axis = (MdxAxis)axisToExtend;

            IList<IPositionItem<string, object>> positionsToExtend = this.PositionsToExtend;
            PositionResolver<string, object> positionResolver = this.CurrentResultAxis.PositionResolver;

            IMdxAxis partialAxis = new MdxAxis(axisToExtend.AxisIndex, this.MdxSettings);
            foreach (IPositionItem<string, object> positionItemToExpand in positionsToExtend)
            {
                MdxSet mdxSet = new MdxSet(((MdxDimensionAxisSettings)axis.MdxSettings).MdxSetSettings);
                IList<IMdxSet> sets = new List<IMdxSet>();
                PositionItemInfo<string, object> hostPositionInfo =
                    positionResolver.GetHostPositionItemInfo(positionItemToExpand.Position, positionItemToExpand.Position.IndexOf(positionItemToExpand));

                foreach (IHierarchicalPositionItem<string, object> positionItem in positionItemToExpand.Position.GetItems())
                {
                    IMdxElement mdxElement;
                    if (positionItem == positionItemToExpand)
                    {
                        mdxElement = new MdxChildrenCollectionElement(positionItem.Key, positionItem.Key, -1, null, null);
                        mdxSet.AddElement(mdxElement);
                        break;
                    }

                    mdxElement = new MdxSingleElement(positionItem.Key, positionItem.Key, positionItem.Depth);
                    mdxSet.AddElement(mdxElement);
                }

                PositionItemInfo<string, object> positionItemInfo =
                    hostPositionInfo.Values.
                    Where(pi => pi.Key == positionItemToExpand.Key).
                    FirstOrDefault();

                if (positionItemInfo != null)
                {
                    if (positionItemInfo.Count == 0)
                    {
                        sets.Add(mdxSet);
                    }
                    else
                    {
                        this.AddRootPositionsToSet(positionItemInfo, mdxSet, sets, false, true, false);
                    }

                    foreach (IMdxSet set in sets)
                    {
                        axisToExtend.AddSet(set);
                        partialAxis.AddSet(set);
                    }
                }
            }

            return partialAxis;
        }

        private void GenerateSets(PositionItemInfo<string, object> hostPositionItemInfo, IList<IMdxSet> sets)
        {
            if (this._measureListIndex != 0)
            {
                MdxSet mainRootSet = new MdxSet(this.MdxSettings.MdxSetSettings);
                if (this._measureListIndex == -1)
                {
                    // only one root set will be used
                    sets.Add(mainRootSet);
                }

                // if there is measure list mainRootSet will be used just like a prototype
                this.GenerateMainRootSet(hostPositionItemInfo, mainRootSet, sets);

                // add just .Children sets 
                this.AddRootPositionsToSet(hostPositionItemInfo, new MdxSet(this.MdxSettings.MdxSetSettings), sets, true, false, true);
            }
            else
            {
                this.AddRootPositionsToSet(hostPositionItemInfo, new MdxSet(this.MdxSettings.MdxSetSettings), sets, false, false, true);
            }
        }

        private void GenerateMainRootSet(PositionItemInfo<string, object> hostPositionItemInfo, IMdxSet set, IList<IMdxSet> sets)
        {
            IList<PositionItemInfo<string, object>> rootItems = hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == hostPositionItemInfo.PositionItemDepthMin).ToList();
            if (rootItems.Count == 0)
            {
                return;
            }

            // use single set for each measure element
            if (this._measureListIndex == hostPositionItemInfo.PositionItemIndex + 1)
            {
                foreach (PositionItemInfo<string, object> positionItemInfo in hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == 0))
                {
                    IMdxSet setClone = set.Clone();
                    MdxSingleElement measureElement = new MdxSingleElement(positionItemInfo.PositionItem.Key, positionItemInfo.PositionItem.Key, 0);
                    setClone.AddElement(measureElement);

                    sets.Add(setClone);
                    this.ValidateHostedItems(positionItemInfo);
                    if (positionItemInfo.Count == 0)
                    {
                        this.AddElementsToSet(this.SourceAxis, positionItemInfo.PositionItemIndex + 1, setClone);
                    }
                    else
                    {
                        this.GenerateMainRootSet(positionItemInfo, setClone, sets);
                    }
                }
            }
            else
            {
                PositionItemInfo<string, object> rootSample = rootItems[0];
                MdxLevelMembersElement levelMembersElement = new MdxLevelMembersElement(rootSample.HierarchyLevelKey, rootSample.HierarchyLevelKey, hostPositionItemInfo.PositionItemDepthMin);
                set.AddElement(levelMembersElement);

                this.ValidateHostedItems(rootSample);
                if (rootSample.Count == 0)
                {
                    if (this._measureListIndex != -1)
                    {
                        sets.Add(set);
                    }

                    this.AddElementsToSet(this.SourceAxis, rootSample.PositionItemIndex + 1, set);
                }
                else
                {
                    this.GenerateMainRootSet(rootSample, set, sets);
                }
            }
        }

        public IMdxAxis CreateAxis(int axisIndex)
        {
            if (this.Axis != null)
            {
                return this.Axis;
            }

            // this axis is not usig a cache
            if (this.RootPositionInfo == null)
            {
                // create the axis from source axis info only
                this.Axis = this.CreateAxis(axisIndex, this.SourceAxis);
                return this.Axis;
            }

            this.CreateValidationEntries(axisIndex);

            // this axis is already usig a cache created by another axis
            // and we should validate that cache first
            this.ValidateHostedItems(this.RootPositionInfo);

            // hosted items are not valid and are cleared
            if (this.RootPositionInfo.Count == 0)
            {
                this.Axis = this.CreateAxis(axisIndex, this.SourceAxis);
                return this.Axis;
            }

            // generate the axis sets using the provided info
            IList<IMdxSet> sets = new List<IMdxSet>();
            this.GenerateSets(this.RootPositionInfo, sets);

            IMdxAxis axis = new MdxAxis(axisIndex, this.MdxSettings);
            foreach (IMdxSet mdxSet in sets)
            {
                axis.AddSet(mdxSet);
            }

            this.Axis = axis;
            return axis;
        }

        private void CreateValidationEntries(int axisIndex)
        {
            bool hasColumns = this.XmlaDataSource.ColumnAxis.Count > 0;
            bool hasRows = this.XmlaDataSource.RowAxis.Count > 0;
            bool checkRoot = this.XmlaDataSource.Measures.Count > 1;
            if (checkRoot)
            {
                if (axisIndex == 0)
                {
                    if (hasColumns)
                    {
                        if (this.XmlaDataSource.MeasureListLocation == MeasureListLocation.Columns)
                        {
                            this._measureListIndex = this.XmlaDataSource.MeasureListIndex;
                        }
                    }
                    else if (hasRows && this.XmlaDataSource.MeasureListLocation == MeasureListLocation.Rows)
                    {
                        this._measureListIndex = this.XmlaDataSource.MeasureListIndex;
                    }
                }
                else if (axisIndex == 1 && hasRows && this.XmlaDataSource.MeasureListLocation == MeasureListLocation.Rows)
                {
                    this._measureListIndex = this.XmlaDataSource.MeasureListIndex;
                }
            }

            foreach (Measure measure in this.XmlaDataSource.Measures)
            {
                this._measureNames.Add(measure.UniqueName);
            }
        }

        private void ValidateHostedItems(PositionItemInfo<string, object> positionItemInfo)
        {
            if (this.SourceAxis != null)
            {
                int itemIndex = positionItemInfo.PositionItemIndex + 1;
                if (itemIndex < this.SourceAxis.Count)
                {
                    ICoreOlapElement axisCoreElement = this.SourceAxis[itemIndex];
                    MeasureList measureList = axisCoreElement as MeasureList;
                    if (measureList != null)
                    {
                        IList<PositionItemInfo<string, object>> rootItemsInfo = positionItemInfo.Values.ToList();
                        foreach (PositionItemInfo<string, object> itemInfo in rootItemsInfo)
                        {
                            if (!this._measureNames.Contains(itemInfo.Key))
                            {
                                positionItemInfo.Remove(itemInfo.Key);
                            }
                        }
                    }

                    Hierarchy hierarchy = axisCoreElement as Hierarchy;
                    if (hierarchy != null)
                    {
                        PositionItemInfo<string, object> hostedItemInfo = positionItemInfo.Values.FirstOrDefault();
                        if (hostedItemInfo != null)
                        {
                            if (hostedItemInfo.HierarchyKey != hierarchy.UniqueName)
                            {
                                positionItemInfo.Clear();
                            }
                        }
                    }
                }
                else
                {
                    // remove the rest of positions info
                    positionItemInfo.Clear();
                }
            }
        }

        private IMdxAxis CreateAxis(int axisIndex, IList<ICoreOlapElement> dataSourceAxis)
        {
            IMdxSet mdxSet = new MdxSet(this.MdxSettings.MdxSetSettings);
            AddElementsToSet(dataSourceAxis, 0, mdxSet);
            IMdxAxis axis = new MdxAxis(axisIndex, this.MdxSettings);
            axis.AddSet(mdxSet);

            return axis;
        }

        private void AddElementsToSet(IList<ICoreOlapElement> dataSourceAxis, int startIndex, IMdxSet mdxSet)
        {
            if (dataSourceAxis == null)
            {
                return;
            }

            for (int i = startIndex; i < dataSourceAxis.Count; i++)
            {
                ICoreOlapElement coreOlapElement = dataSourceAxis[i];
                Hierarchy hierarchy = coreOlapElement as Hierarchy;
                if (hierarchy != null)
                {
                    if (hierarchy.AllMember == null)
                    {
                        IList<ICoreOlapElement> levels =
                            this.XmlaDataSource.GetCoreElements(e => ((Level)e).HierarchyUniqueName == hierarchy.UniqueName, typeof(Level)).ToList();
                        Level rootLevel = (Level)levels[0];
                        mdxSet.AddElement(new MdxLevelMembersElement(rootLevel.UniqueName, rootLevel.UniqueName, 0));
                    }
                    else
                    {
                        mdxSet.AddElement(new MdxSingleElement(hierarchy.DefaultMember, hierarchy.DefaultMember, 0));
                    }

                    continue;
                }

                Level level = coreOlapElement as Level;
                if (level != null)
                {
                    MdxElementCollectionElement levelsCollection;
                    if (!this._hierarchyLevelsCollection.TryGetValue(level.HierarchyUniqueName, out levelsCollection))
                    {
                        levelsCollection = new MdxElementCollectionElement();
                        mdxSet.AddElement(levelsCollection);

                        this._hierarchyLevelsCollection.Add(level.HierarchyUniqueName, levelsCollection);
                    }

                    levelsCollection.AddElement(new MdxLevelMembersElement(level.UniqueName, level.UniqueName, level.Depth));
                    continue;
                }

                MeasureList measureList = coreOlapElement as MeasureList;
                if (measureList != null)
                {
                    MdxElementCollectionElement collectionElement = new MdxElementCollectionElement();
                    foreach (Measure measure in measureList.Measures)
                    {
                        collectionElement.AddElement(new MdxSingleElement(measure.UniqueName, measure.UniqueName, 0));
                    }

                    mdxSet.AddElement(collectionElement);
                }
            }
        }

        private void AddPositionToSet(PositionItemInfo<string, object> hostPositionItemInfo,
            PositionItemInfo<string, object> positionItemInfo, IMdxSet set, IList<IMdxSet> sets,
            bool addSetIfHasChildren, bool hasChildren, bool addChildren)
        {
            IMdxSet setCopy = ((MdxSet)set).Clone();
            setCopy.AddElement(new MdxSingleElement(positionItemInfo.Key, positionItemInfo.Key, positionItemInfo.PositionItemDepth));

            // validate position item against current axis state
            this.ValidateHostedItems(positionItemInfo);
            if (positionItemInfo.Count == 0)
            {
                if (addSetIfHasChildren)
                {
                    if (hasChildren)
                    {
                        sets.Add(setCopy);
                        this.AddElementsToSet(this.SourceAxis, positionItemInfo.PositionItemIndex + 1, setCopy);
                    }
                }
                else
                {
                    sets.Add(setCopy);
                    this.AddElementsToSet(this.SourceAxis, positionItemInfo.PositionItemIndex + 1, setCopy);
                }
            }
            else
            {
                this.AddRootPositionsToSet(positionItemInfo, setCopy, sets, addSetIfHasChildren, hasChildren, addChildren);
            }

            if (addChildren && positionItemInfo.IsExpanded)
            {
                this.AddChildrenPositionsToSet(positionItemInfo, sets, hostPositionItemInfo, set);
            }
        }

        private void AddChildrenPositionsToSet(PositionItemInfo<string, object> positionItemInfo, IList<IMdxSet> sets, PositionItemInfo<string, object> hostPositionItemInfo, IMdxSet setPrototype)
        {
            IList<PositionItemInfo<string, object>> childrenPositionsInfo =
                hostPositionItemInfo.Values.Where(pi => pi.ParentKey == positionItemInfo.Key).ToList();
            if (childrenPositionsInfo.Count > 0)
            {
                IMdxSet set2 = ((MdxSet)setPrototype).Clone();
                set2.AddElement(new MdxChildrenCollectionElement(positionItemInfo.Key, positionItemInfo.Key, positionItemInfo.PositionItemDepth, null, null));

                this.ValidateHostedItems(positionItemInfo);
                if (positionItemInfo.Count == 0)
                {
                    sets.Add(set2);
                    this.AddElementsToSet(this.SourceAxis, positionItemInfo.PositionItemIndex + 1, set2);
                }
                else
                {
                    this.AddRootPositionsToSet(positionItemInfo, set2, sets, true, true, false);
                }
            }

            foreach (PositionItemInfo<string, object> childPositionItemInfo in childrenPositionsInfo)
            {
                IMdxSet set3 = ((MdxSet)setPrototype).Clone();
                set3.AddElement(new MdxSingleElement(childPositionItemInfo.Key, childPositionItemInfo.Key, childPositionItemInfo.PositionItemDepth));

                this.ValidateHostedItems(childPositionItemInfo);
                if (childPositionItemInfo.IsExpanded)
                {
                    this.AddChildrenPositionsToSet(childPositionItemInfo, sets, hostPositionItemInfo, setPrototype);
                }

                this.AddRootPositionsToSet(childPositionItemInfo, set3, sets, true, false, true);
            }
        }

        private void AddRootPositionsToSet(PositionItemInfo<string, object> hostPositionItemInfo, IMdxSet set, IList<IMdxSet> sets, bool addSetIfHasChildren, bool hasChildren, bool addChildren)
        {
            IList<PositionItemInfo<string, object>> rootItems = hostPositionItemInfo.Values.Where(pi => pi.PositionItemDepth == hostPositionItemInfo.PositionItemDepthMin).ToList();
            if (rootItems.Count == 0)
            {
                return;
            }

            foreach (PositionItemInfo<string, object> positionItemInfo in rootItems)
            {
                this.AddPositionToSet(hostPositionItemInfo, positionItemInfo, set, sets, addSetIfHasChildren, hasChildren, addChildren);
            }
        }
    }

    internal class MdxSlicerAxisProvider : IMdxAxisProvider
    {
        private IList<AxisElement> _columnFilters = new List<AxisElement>();
        private IList<AxisElement> _rowFilters = new List<AxisElement>();
        private IList<AxisElement> _filterFilters = new List<AxisElement>();

        public MdxSlicerAxisProvider(IOlapDataSource dataSource, IList<AxisElement> columnsFilters,
            IList<AxisElement> rowsFilters, IList<AxisElement> filterFilters, MdxSettings mdxSettings)
        {
            this.DataSource = dataSource;
            this.MdxSettings = mdxSettings;

            this._columnFilters = columnsFilters;
            this._rowFilters = rowsFilters;
            this._filterFilters = filterFilters;
        }

        public IOlapDataSource DataSource { get; private set; }
        public MdxSettings MdxSettings { get; private set; }

        public virtual IMdxAxis CreateAxis(int axisIndex)
        {
            MdxSlicerAxis mdxSlicerAxis = new MdxSlicerAxis(this.MdxSettings.SlicerAxisSettings);
            mdxSlicerAxis.AxisIndex = axisIndex;

            mdxSlicerAxis.ColumnsFilter = MdxSlicerAxisBuilder.CreateFilterElement(this._columnFilters, mdxSlicerAxis);
            mdxSlicerAxis.RowsFilter = MdxSlicerAxisBuilder.CreateFilterElement(this._rowFilters, mdxSlicerAxis);

            mdxSlicerAxis.FiltersFilter = MdxSlicerAxisBuilder.CreateFilterElement(this._filterFilters, mdxSlicerAxis);
            mdxSlicerAxis.MeasureFilter = MdxSlicerAxisBuilder.CreateMeasureFilterElement(this.DataSource.Measures, mdxSlicerAxis);

            return mdxSlicerAxis;
        }
    }

    internal static class MdxSlicerAxisBuilder
    {
        public static MdxAxisFilterElement CreateMeasureFilterElement(IEnumerable<Measure> measures, IMdxAxis slicerAxis)
        {
            if (measures.Count() == 0)
            {
                return null;
            }

            MdxAxisFilterElement measureAxisFilter = new MdxAxisFilterElement();
            MdxElementCollectionElement measuresFilterCollection = new MdxElementCollectionElement();

            foreach (Measure measure in measures)
            {
                MdxSingleElement measureMdxElement = new MdxSingleElement(measure.UniqueName, measure.UniqueName, 0);
                measuresFilterCollection.AddElement(measureMdxElement);
            }

            MdxSlicerSet measureSet = new MdxSlicerSet();
            measureSet.AddElement(measureAxisFilter);
            slicerAxis.AddSet(measureSet);

            // keep this set with default parameter value because JS does not initilize default parameters
            measureAxisFilter.AddFilterPart(measuresFilterCollection, true);

            return measureAxisFilter;
        }

        public static MdxAxisFilterElement CreateFilterElement(IList<AxisElement> axisElements, IMdxAxis slicerAxis)
        {
            MdxAxisFilterElement axisFilterElement = new MdxAxisFilterElement();

            for (int i = 0; i < axisElements.Count; i++)
            {
                AxisElement axisElement = axisElements[i];
                MdxElementCollectionElement filterElementCollection = new MdxElementCollectionElement();
                IDictionary<string, MdxSingleElement> mdxDimensionMembers = new Dictionary<string, MdxSingleElement>();
                foreach (string filterMemberName in axisElement.MemberNames)
                {
                    MdxSingleElement mdxFilterElement;
                    if (!mdxDimensionMembers.TryGetValue(filterMemberName, out mdxFilterElement))
                    {
                        mdxFilterElement = new MdxSingleElement(filterMemberName, filterMemberName, -1);
                        mdxDimensionMembers.Add(filterMemberName, mdxFilterElement);
                    }

                    filterElementCollection.AddElement(mdxFilterElement);
                }

                axisFilterElement.AddFilterPart(filterElementCollection, false);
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
    }
}
