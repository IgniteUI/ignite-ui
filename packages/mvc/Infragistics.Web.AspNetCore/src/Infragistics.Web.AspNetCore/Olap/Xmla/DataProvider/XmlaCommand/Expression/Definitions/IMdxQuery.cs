#if !TINYCLR && !JS2CSharp && !MVC
using Infragistics.Olap.Data;
#endif
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Represents the query that will be executed on cube.
    /// </summary>
    public interface IMdxQuery
    {
        #region Properties

        /// <summary>
        /// Gets the row axis of the query.
        /// </summary>
        /// <value>The row axis of the query.</value>
        IMdxAxis RowAxis { get; }

        /// <summary>
        /// Gets the column axis of the query.
        /// </summary>
        /// <value>The column axis of the query.</value>
        IMdxAxis ColumnAxis { get; }

        /// <summary>
        /// Gets the filter info related to the query.
        /// </summary>
        /// <value>The slicer axis of the query.</value>
        IMdxAxis SlicerAxis { get; }
#if !TINYCLR && !JS2CSharp && !MVC
        /// <summary>
        /// Gets the cube on which the query will be executed.
        /// </summary>
        /// <value>The cube on which the query will be executed.</value>
        ICube Cube { get; }
#endif
        /// <summary>
        /// Gets the settings which control the rules this query is build with..
        /// </summary>
        /// <value>The MDX settings.</value>
        MdxSettings MdxSettings { get; }

        /// <summary>
        /// Gets the instance of calculated members cache.
        /// </summary>
        /// <value>The calculated members cache.</value>
        MdxCalculatedMembersCache CalculatedMembersCache { get; }

        #endregion // Properties
    }
}