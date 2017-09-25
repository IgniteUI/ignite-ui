using System;
using System.ComponentModel;
using Infragistics.Olap.Data;
using System.Collections.Generic;
using Infragistics.Olap.Data.Base;

namespace Infragistics.Olap
{   
    /// <summary>
    /// An interface for generating the Model from data source
    /// </summary>
    public interface IDataProvider
    {
        #region Events

        /// <summary>
        /// Occurs when asynchronous call for loading schema is completed.
        /// </summary>
        event EventHandler<LoadSchemaCompletedEventArgs> LoadSchemaCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading cubes is completed.
        /// </summary>
        event EventHandler<LoadCubesCompletedEventArgs> LoadCubesCompleted;

		/// <summary>
		/// Occurs when asynchronous call for loading of measure group dimensions is completed.
		/// </summary>
		event EventHandler<AsyncCompletedEventArgs> LoadMeasureGroupDimensionsCompleted;

		/// <summary>
		/// Occurs when asynchronous call for loading measure groups is completed.
		/// </summary>
		event EventHandler<AsyncCompletedEventArgs> LoadMeasureGroupsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading measures is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadMeasuresCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading KPIs is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadKpisCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading dimensions is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadDimensionsCompleted;

        /// <summary>
        /// Occurs when asynchronous call for loading members is completed.
        /// </summary>
        event EventHandler<AsyncCompletedEventArgs> LoadMembersCompleted;

        #endregion // Events

        #region Properties

        /// <summary>
        /// Gets the connection settings that are needed for accessing the data source
        /// </summary>
        /// <value>The connection settings.</value>
        IConnectionSettings ConnectionSettings { get; }

        #endregion // Properties

        #region Methods 

        /// <summary>
        /// Loads the schema asynchronously.
        /// </summary>
        void LoadSchemaAsync();

        /// <summary>
        /// Loads the cubes asynchronously.
        /// </summary>
        /// <param name="catalogName">The name of catalog cubes belong to.</param>
        void LoadCubesAsync(string catalogName);

        /// <summary>
        /// Loads the dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill dimensions in.</param>
        void LoadDimensionsAsync(ICube cube);

		/// <summary>
		/// Loads the measure group dimensions in the cube asynchronously.
		/// </summary>
		/// <param name="cube">The cube to fill groups in.</param>
		void LoadMeasureGroupDimensionsAsync(ICube cube);

    	/// <summary>
    	/// Loads the measure groups in the cube asynchronously.
    	/// </summary>
    	/// <param name="cube">The cube to fill groups in.</param>
		void LoadMeasureGroupsAsync(ICube cube);

        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill measures in.</param>
        void LoadMeasuresAsync(ICube cube);

        /// <summary>
        /// Loads the KPIs in the cube asynchronously.
        /// </summary>
        /// <param name="cube">The cube to fill KPIs in.</param>
        void LoadKpisAsync(ICube cube);

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="member">The parent member.</param>
        void LoadMembersAsync(ICube cube, IMember member);

        /// <summary>
        /// Loads the members and add them as a children to the parent member.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="filterMember">The parent member.</param>
        void LoadMembersAsync(ICube cube, IFilterMember filterMember);

        ///// <summary>
        ///// Loads the top members and add them as a children to the parent member.
        ///// </summary>
        ///// <param name="cube">The cube in which the members are.</param>
        ///// <param name="filterMember">The parent member.</param>
        ///// <param name="count">The number of member which will be loaded.</param>
        //void LoadTopMembersAsync(ICube cube, IFilterMember filterMember, int count);

        /// <summary>
        /// Loads the members and add them as a children to the level.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="level">The parent level.</param>
        void LoadMembersAsync(ICube cube, ILevel level);

        /// <summary>
        /// Loads the members and add them as a children to the hierarchy.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="hierarchy">The hierarchy to load.</param>
        void LoadMembersAsync(ICube cube, IHierarchy hierarchy);

        /// <summary>
        /// Loads the members depends on given member unique name and the additional integer parameter.
        /// </summary>
        /// <param name="cube">The cube in which the members are.</param>
        /// <param name="filterViewModel">The <see cref="IFilterViewModel"/> that loaded member belonhg to.</param>
        /// <param name="memberUniqueName">The unique name of the member that is used as base for the query.</param>
        /// <param name="treeOpValue">Determines which members relative to base member will be loaded.</param>
        /// <param name="action">Delegate that is invoked when members loading is completed.</param>        
        void LoadMembers(ICube cube, IFilterViewModel filterViewModel, string memberUniqueName, int treeOpValue, Action<IFilterViewModel, PrefilteredMemberInfo> action);

        #endregion // Methods
    }
}
