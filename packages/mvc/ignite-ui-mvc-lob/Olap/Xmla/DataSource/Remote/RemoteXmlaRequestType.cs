namespace Infragistics.Olap
{
#if MVC || WINFORMS
    /// <summary>
    /// Specifies the supported rquest types sent to XMLA service.
    /// </summary>
    public enum RemoteRequestType
#else
    internal enum RemoteRequestType
#endif
    {
        /// <summary>
        /// Identifies a request about physical attributes associated with catalogs accessible from the Olap service.
        /// </summary>
        DiscoverCatalogs,

        /// <summary>
        /// Identifies a request about the structure of cubes accessible from the Olap service.
        /// </summary>
        DiscoverCubes,

        /// <summary>
        /// Identifies a request about the shared and private dimensions accessible from the Olap service.
        /// </summary>
        DiscoverDimensions,

        /// <summary>
        /// Identifies the request about each hierarchy within a particular dimension accessible from the Olap service.
        /// </summary>
        DiscoverHierarchies,

        /// <summary>
        /// Identifies a request about each level within a particular hierarchy accessible from the Olap service.
        /// </summary>
        DiscoverLevels,

        /// <summary>
        /// Identifies a request about each measure within a cube accessible from the Olap service.
        /// </summary>
        DiscoverMeasures,

        /// <summary>
        /// Identifies a request about the measure groups accessible from the Olap service.
        /// </summary>
        DiscoverMeasureGroups,

        /// <summary>
        /// Identifies a request about the dimensions of measure groups accessible from the Olap service.
        /// </summary>
        DiscoverMeasureGroupDimensions,

        /// <summary>
        /// Identifies a request about the members accessible from the Olap service.
        /// </summary>
        DiscoverMembers,

        /// <summary>
        /// Identifies a request about the KPis accessible from the Olap service.
        /// </summary>
        DiscoverKpis,

        /// <summary>
        /// Identifies a request that sends XMLA commands to XMLA service.
        /// </summary>
        ExecuteStatement
    }
}
