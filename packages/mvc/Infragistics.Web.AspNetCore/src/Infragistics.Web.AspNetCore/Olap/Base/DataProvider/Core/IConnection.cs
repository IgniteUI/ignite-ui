using System.Collections.Generic;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Core
{
    /// <summary>
    /// Implementation of the model data provider.
    /// </summary>
    internal interface IConnection
    {
    }

    internal interface IOlapDataProviderFactory
    {
        IOlapDiscoverDataProvider CreateDataProvider();
    }

    internal interface IOlapDiscoverDataProvider
    {
        #region DiscoverCatalogsAsync
        /// <summary>
        /// Loads the schema's catalogs asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Catalog>> DiscoverCatalogsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverCubesAsync
        /// <summary>
        /// Loads the cubes asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Cube>> DiscoverCubesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverDimensionsAsync
        /// <summary>
        /// Loads the dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Dimension>> DiscoverDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverHierarchiesAsync
        /// <summary>
        /// Loads the hierarchies in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Hierarchy>> DiscoverHierarchiesAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverLevelsAsync
        /// <summary>
        /// Loads the levels in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Level>> DiscoverLevelsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverMeasuresAsync
        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Measure>> DiscoverMeasuresAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverMeasuresGroupsAsync
        /// <summary>
        /// Loads the measures in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.MeasureGroup>> DiscoverMeasureGroupsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverMeasureGroupDimensionsAsync
        /// <summary>
        /// Loads the measure group dimensions in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.MeasureGroupDimension>> DiscoverMeasureGroupDimensionsAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverMembersAsync
        /// <summary>
        /// Loads the requested members asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Member>> DiscoverMembersAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion

        #region DiscoverKpisAsync
        /// <summary>
        /// Loads the KPIs in the cube asynchronously.
        /// </summary>
        /// <param name="properties">The properties.</param>
        /// <param name="restrictions">The restrictions.</param>
        /// <returns></returns>
        Task<IEnumerable<Olap.Core.Data.Kpi>> DiscoverKpisAsync(IEnumerable<KeyValueItem> properties, IEnumerable<KeyValueItem> restrictions);

        #endregion       
    }

    internal interface IOlapExecuteCommandProvider
    {
        #region ExecuteStatementAsync
        /// <summary>
        /// Executes asynchronously the specified MDX statement.
        /// </summary>
        /// <param name="statement">The MDX statement.</param>
        /// <param name="properties">The properties.</param>
        /// <param name="parameters">The parameters.</param>
        /// <returns></returns>
        Task<Olap.Core.Data.Result> ExecuteStatementAsync(string statement,
            IEnumerable<Olap.Core.KeyValueItem> properties, IEnumerable<Olap.Core.KeyValueItem> parameters);
        #endregion
    }
}
