using System;
using System.Collections.Generic;
using System.ComponentModel;
#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif
using Infragistics.Olap.Data;
using Infragistics.Olap.Data.Base;

namespace Infragistics.Olap
{
    using System.Collections;

    /// <summary>
    /// Abstract class used to access the internal properties of the base implementation of the Model interfaces.
    /// </summary>
    public abstract class DataProviderBase : IDataProvider
    {
        #region Events

        /// <summary>
        /// Occurs when asynchronous call for loading schema is completed.
        /// </summary>
        public event EventHandler<LoadSchemaCompletedEventArgs> LoadSchemaCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading cubes is completed.
        /// </summary>
        public event EventHandler<LoadCubesCompletedEventArgs> LoadCubesCompleted;

		/// <summary>
		/// Occurs when asynchronous call for loading of measure group dimensions is completed.
		/// </summary>
		public event EventHandler<AsyncCompletedEventArgs> LoadMeasureGroupDimensionsCompleted;

		/// <summary>
		/// Occurs when asynchronous call for loading measure groups is completed.
		/// </summary>
    	public event EventHandler<AsyncCompletedEventArgs> LoadMeasureGroupsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading measures is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadMeasuresCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading KPIS is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadKpisCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading dimensions is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadDimensionsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading members is completed.
        /// </summary>
        public event EventHandler<AsyncCompletedEventArgs> LoadMembersCompleted;

        #endregion

        #region Properties 

        #region Implementation of IDataProvider 

        /// <summary>
        /// Gets the connection settings that are needed for accessing the data source.
        /// </summary>
        /// <value>The connection settings.</value>
        public abstract IConnectionSettings ConnectionSettings { get; }

        #endregion // Implementation of IDataProvider

        #endregion // Properties

        #region Methods 

        #region Implementation of IDataProvider

        /// <summary>
        /// Loads the schema asynchronously.
        /// </summary>
        public abstract void LoadSchemaAsync();

        /// <summary>
        /// Loads the cubes asynchronously.
        /// </summary>
        /// <param name="catalogName">The name of catalog cubes belong to.</param>
        public abstract void LoadCubesAsync(string catalogName);

		/// <summary>
		/// Loads the measure group dimensions in the cube asynchronously.
		/// </summary>
		/// <param name="cube">The cube to fill groups in.</param>
		public abstract void LoadMeasureGroupDimensionsAsync(ICube cube);

        /// <summary>
        /// Loads the dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill dimensions in.</param>
        public abstract void LoadDimensionsAsync(ICube cube);

		/// <summary>
		/// Loads the measure groups in the cube asynchronously.
		/// </summary>
		/// <param name="cube">The cube to fill groups in.</param>
		public abstract void LoadMeasureGroupsAsync(ICube cube);

        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill measures in.</param>
        public abstract void LoadMeasuresAsync(ICube cube);

        /// <summary>
        /// Loads the KPIs in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill KPIs in.</param>
        public abstract void LoadKpisAsync(ICube cube);

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="member">The parent member.</param>
        public abstract void LoadMembersAsync(ICube cube, IMember member);

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="filterMember">The <see cref="IFilterMember"/> that wraps the parent <see cref="IMember"/> member.</param>
        public abstract void LoadMembersAsync(ICube cube, IFilterMember filterMember);

        /// Loads the members and add them as a children to the level.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="level">The parent level.</param>
        public abstract void LoadMembersAsync(ICube cube, ILevel level);

        /// <summary>
        /// Loads the members and add them as a children to the hierarchy.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="hierarchy">The hierarchy to load.</param>
        public abstract void LoadMembersAsync(ICube cube, IHierarchy hierarchy);

        /// <summary>
        /// Loads the members depends on given member unique name and the additional integer parameter.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> that loaded member belonhg to.</param>
        /// <param name="memberUniqueName">The unique name of the member that is used as base for the query.</param>
        /// <param name="treeOpValue">Determines which members relative to base member will be loaded.</param>
        /// <param name="action">Delegate that is invoked when members loading is completed.</param>
        public virtual void LoadMembers(ICube cube, IFilterViewModel filterViewModel, string memberUniqueName, int treeOpValue, Action<IFilterViewModel, PrefilteredMemberInfo> action)
        {
        }

        #endregion // Implementation of IDataProvider

        #region Protected 

        #region Methods used for accessing the base implementation of the model

        /// <summary>
        /// Adds the cube to schema's cubes collection.
        /// </summary>
        /// <param name="schema">The schema.</param>
        /// <param name="cube">The cube to be added.</param>
        protected static void AddCube(OlapSchema schema, ICube cube)
        {
            if (schema == null)
            {
                throw new ArgumentNullException("schema");
            }

            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            schema.CubesCollection.Add(cube);
        }

        /// <summary>
        /// Clears the cubes collection.
        /// </summary>
        /// <param name="schema">The schema.</param>
        protected static void ClearCubes(OlapSchema schema)
        {
            if (schema == null)
            {
                throw new ArgumentNullException("schema");
            }

            schema.CubesCollection.Clear();
        }

        /// <summary>
        /// Adds the dimension to the cube's dimensions collection.
        /// </summary>
        /// <param name="cube">The cube.</param>
        /// <param name="dimension">The dimension.</param>
        protected static void AddDimension(Cube cube, IDimension dimension)
        {
            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            if (dimension == null)
            {
                throw new ArgumentNullException("dimension");
            }

            cube.DimensionsCollection.Add(dimension);
        }

        /// <summary>
        /// Adds dimension with specified name to specific measure group.
        /// </summary>
        /// <param name="cube">The cube that dimensions and measure groups belong to.</param>
        /// <param name="measureGroupUniqueName">Unique name used for measure group recognition.</param>
        /// <param name="dimensionUniqueName">Unique name used for dimension recognition.</param>
        protected static void AddMeasureGroupDimensions(Cube cube, string measureGroupUniqueName, string dimensionUniqueName)
        {
            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            IMeasureGroup currentMeasureGroup = null;
            foreach (IMeasureGroup measureGroup in cube.MeasureGroups)
            {
                if (measureGroup.UniqueName == measureGroupUniqueName)
                {
                    currentMeasureGroup = measureGroup;
                    break;
                }
            }

            IDimension currentDimension = null;
            foreach (IDimension dimension in cube.Dimensions)
            {
                if (dimension.UniqueName == dimensionUniqueName)
                {
                    currentDimension = dimension;
                    break;
                }
            }

            if (currentMeasureGroup != null && currentDimension != null)
            {
                if (cube.MeasureGroupDimensions.ContainsKey(currentMeasureGroup))
                {
                    List<IDimension> dimensions = cube.MeasureGroupDimensions[currentMeasureGroup];

                    if (!dimensions.Contains(currentDimension))
                    {
                        dimensions.Add(currentDimension);
                    }
                }
                else
                {
                    cube.MeasureGroupDimensions.Add(currentMeasureGroup, new List<IDimension> { currentDimension });
                }
            }
        }

        /// <summary>
        /// Adds new measure group to the cube's measure groups collection.
        /// </summary>
        /// <param name="cube">The cube.</param>
        /// <param name="measureGroup">The measure group.</param>
        protected static void AddMeasureGroup(Cube cube, IMeasureGroup measureGroup)
        {
            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            if (measureGroup == null)
            {
                throw new ArgumentNullException("measureGroup");
            }

            cube.MeasureGroupsCollection.Add(measureGroup);
        }

        /// <summary>
        /// Adds the member as a child member.
        /// </summary>
        /// <param name="parentMember">The parent member.</param>
        /// <param name="member">The member.</param>
        protected static void AddMember(Member parentMember, IMember member)
        {
            if (parentMember == null)
            {
                throw new ArgumentNullException("parentMember");
            }

            if (member == null)
            {
                throw new ArgumentNullException("member");
            }

            parentMember.AddMember(member);            
        }

        /// <summary>
        /// Removes the first occurrence of a member from the parent members collection.
        /// </summary>
        /// <param name="parentMember">The parent member.</param>
        /// <param name="member">The member to be removed.</param>
        protected static void RemoveMember(Member parentMember, IMember member)
        {
            if (parentMember == null)
            {
                throw new ArgumentNullException("parentMember");
            }

            if (member == null)
            {
                throw new ArgumentNullException("member");
            }

            parentMember.RemoveMember(member);
        }

        /// <summary>
        /// Removes the given <see cref="IMember"/> from particular <see cref="Level"/>.
        /// </summary>
        /// <param name="parentLevel">The <see cref="Level"/> which contains the removed <see cref="IMember"/>.</param>
        /// <param name="member">The <see cref="IMember"/> to remove.</param>
        protected static void RemoveMember(Level parentLevel, IMember member)
        {
            if (parentLevel == null)
            {
                throw new ArgumentNullException("parentLevel");
            }

            if (member == null)
            {
                throw new ArgumentNullException("member");
            }

            parentLevel.MembersCollection.Remove(member);
        }

        /// <summary>
        /// Removes the given <see cref="IFilterMember"/> from filter members hierarchy of particular <see cref="FilterViewModelBase"/>.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="FilterViewModelBase"/> in which members hierarchy is contained the removed <see cref="IFilterMember"/>.</param>
        /// <param name="filterMember">The <see cref="IFilterMember"/> to remove.</param>
        protected internal static void RemoveFilterMember(FilterViewModelBase filterViewModel, IFilterMember filterMember)
        {
            if (filterViewModel == null)
            {
                throw new ArgumentNullException("filterViewModel");
            }

            if (filterMember == null)
            {
                throw new ArgumentNullException("filterMember");
            }

            filterViewModel.FilterMembersCollection.Remove(filterMember);
        }

        /// <summary>
        /// Adds the given <see cref="IFilterMember"/> to root level of folter members of <see cref="FilterViewModelBase"/>.
        /// </summary>
        /// <param name="filterViewModel">The <see cref="FilterViewModelBase"/> in which members hierarchy is contained the removed <see cref="IFilterMember"/>.</param>
        /// <param name="filterMember">The <see cref="IFilterMember"/> to remove.</param>
        protected internal static void AddFilterMember(FilterViewModelBase filterViewModel, IFilterMember filterMember)
        {
            if (filterViewModel == null)
            {
                throw new ArgumentNullException("filterViewModel");
            }

            if (filterMember == null)
            {
                throw new ArgumentNullException("filterMember");
            }

            filterViewModel.FilterMembersCollection.Add(filterMember);
        }

        /// <summary>
        /// Adds the measure to cube's measures collection.
        /// </summary>
        /// <param name="cube">The cube.</param>
        /// <param name="measure">The measure.</param>
        protected static void AddMeasure(Cube cube, IMeasure measure)
        {
            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            if (measure == null)
            {
                throw new ArgumentNullException("measure");
            }

            cube.MeasuresCollection.Add(measure);
        }

        /// <summary>
        /// Adds the KPI to cube's kpis collection.
        /// </summary>
        /// <param name="cube">The cube.</param>
        /// <param name="kpi">The kpi.</param>
        protected static void AddKpi(Cube cube, IKpi kpi)
        {
            if (cube == null)
            {
                throw new ArgumentNullException("cube");
            }

            if (kpi == null)
            {
                throw new ArgumentNullException("kpi");
            }

            cube.KpisCollection.Add(kpi);
        }

        /// <summary>
        /// Adds the hierarchy to the dimension's hierachies collection.
        /// </summary>
        /// <param name="dimension">The dimension.</param>
        /// <param name="hierarchy">The hierarchy.</param>
        protected static void AddHierarchy(Dimension dimension, IHierarchy hierarchy)
        {
            if (dimension == null)
            {
                throw new ArgumentNullException("dimension");
            }

            if (hierarchy == null)
            {
                throw new ArgumentNullException("hierarchy");
            }

            if (dimension != hierarchy.ParentDimension)
            {
                throw new Exception(); // TODO: Change the type of exception and localize, also see if we should put the same checks in every parent-child relations
            }

            dimension.HierarchiesCollection.Add(hierarchy);
        }

        /// <summary>
        /// Removes hierarchy from the dimension's hierachies collection.
        /// </summary>
        /// <param name="dimension">The dimension.</param>
        /// <param name="hierarchy">The hierarchy.</param>
        protected static void RemoveHierarchy(Dimension dimension, IHierarchy hierarchy)
        {
            if (dimension == null)
            {
                throw new ArgumentNullException("dimension");
            }

            if (hierarchy == null)
            {
                throw new ArgumentNullException("hierarchy");
            }

            if (dimension != hierarchy.ParentDimension)
            {
                throw new Exception(); // TODO: Change the type of exception and localize, also see if we should put the same checks in every parent-child relations
            }

            dimension.HierarchiesCollection.Remove(hierarchy);
        }

        /// <summary>
        /// Adds the level to the hierarchy's levels collection.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <param name="level">The level.</param>
        protected static void AddLevel(Hierarchy hierarchy, ILevel level)
        {
            if (hierarchy == null)
            {
                throw new ArgumentNullException("hierarchy");
            }

            if (level == null)
            {
                throw new ArgumentNullException("level");
            }

            if (level.ParentHierarchy != hierarchy)
            {
                throw new Exception();
            }

            hierarchy.LevelsCollection.Add(level);
        }

        /// <summary>
        /// Removes the level from the hierarchy's levels collection.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <param name="level">The level.</param>
        protected static void RemoveLevel(Hierarchy hierarchy, ILevel level)
        {
            if (hierarchy == null)
            {
                throw new ArgumentNullException("hierarchy");
            }

            if (level == null)
            {
                throw new ArgumentNullException("level");
            }

            if (level.ParentHierarchy != hierarchy)
            {
                throw new Exception();
            }

            hierarchy.LevelsCollection.Remove(level);
        }

        /// <summary>
        /// Adds the member to the level's members collection.
        /// </summary>
        /// <param name="level">The level.</param>
        /// <param name="member">The member.</param>
        protected static void AddMember(Level level, IMember member)
        {
            if (level == null)
            {
                throw new ArgumentNullException("level");
            }

            if (member == null)
            {
                throw new ArgumentNullException("member");
            }

            level.AddMember(member);
        }

        /// <summary>
        /// Clears the member children collection.
        /// </summary>
        /// <param name="level">The level.</param>
        protected static void ClearMemberChildren(Level level)
        {
            if (level == null)
            {
                throw new ArgumentNullException("level");
            }

            level.MembersCollection.Clear();
        }

        /// <summary>
        /// Clears the member children collection.
        /// </summary>
        /// <param name="parentMember">The parent member.</param>
        protected static void ClearMemberChildren(Member parentMember)
        {
            if (parentMember == null)
            {
                throw new ArgumentNullException("parentMember");
            }

            for (int i = parentMember.MembersCollection.Count - 1; i >= 0; i--)
            {
                IMember childMember = parentMember.MembersCollection[i];
                parentMember.RemoveMember(childMember);
            }
        }        

        #endregion

        /// <summary>
        /// Fires <see cref="LoadMembersCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information about the fired event.</param>
        protected void OnLoadSchemaCompleted(LoadSchemaCompletedEventArgs args)
        {
            if (this.LoadSchemaCompleted != null)
            {
                this.LoadSchemaCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadCubesCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information about the fired event.</param>
        protected void OnLoadCubesCompleted(LoadCubesCompletedEventArgs args)
        {
            if (this.LoadCubesCompleted != null)
            {
                this.LoadCubesCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadMeasureGroupDimensionsCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information about the fired event.</param>
        protected void OnLoadMeasureGroupDimensionsCompleted(AsyncCompletedEventArgs args)
        {
            ((Cube)args.UserState).MeasureGroupDimensionsLoaded = true;
            if (this.LoadMeasureGroupDimensionsCompleted != null)
            {
                this.LoadMeasureGroupDimensionsCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadMeasureGroupsCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information about the fired event.</param>
        protected void OnLoadMeasureGroupsCompleted(AsyncCompletedEventArgs args)
        {
            ((Cube)args.UserState).MeasureGroupsLoaded = true;
            if (this.LoadMeasureGroupsCompleted != null)
			{
				this.LoadMeasureGroupsCompleted(this, args);
			}
        }

        /// <summary>
        /// Fires <see cref="LoadMeasuresCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information for the fired event.</param>
        protected void OnLoadMeasuresCompleted(AsyncCompletedEventArgs args)
        {
            ((Cube)args.UserState).MeasuresLoaded = true;
            if (this.LoadMeasuresCompleted != null)
            {
                this.LoadMeasuresCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadKpisCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information for the fired event.</param>
        protected void OnLoadKpisCompleted(AsyncCompletedEventArgs args)
        {
            ((Cube)args.UserState).KpisLoaded = true;
            if (this.LoadKpisCompleted != null)
            {
                this.LoadKpisCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadDimensionsCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information for the fired event.</param>
        protected void OnLoadDimensionsCompleted(AsyncCompletedEventArgs args)
        {
            ((Cube)args.UserState).DimensionsLoaded = true;
            if (this.LoadDimensionsCompleted != null)
            {
                this.LoadDimensionsCompleted(this, args);
            }
        }

        /// <summary>
        /// Fires <see cref="LoadMembersCompleted"/> event.
        /// </summary>
        /// <param name="args">Event arguments with information for the fired event.</param>
        protected void OnLoadMembersCompleted(AsyncCompletedEventArgs args)
        {
            if (this.LoadMembersCompleted != null)
            {
                this.LoadMembersCompleted(this, args);
            }
        }        

        #endregion // Protected

        #endregion // Methods
    }
}
