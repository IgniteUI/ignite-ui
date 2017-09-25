using System.Collections.Generic;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents the query that will be executed on cube.
    /// </summary>
    public interface IQuery
    {
        #region Properties

        /// <summary>
        /// Gets the row axis of the query.
        /// </summary>
        /// <value>The row axis of the query.</value>
        IQueryAxis RowAxis { get; }

        /// <summary>
        /// Gets the column axis of the query.
        /// </summary>
        /// <value>The column axis of the query.</value>
        IQueryAxis ColumnAxis { get; }

        /// <summary>
        /// Gets the slicer axis of the query.
        /// </summary>
        /// <value>The slicer axis of the query.</value>
        IQueryAxis SlicerAxis { get; }

        /// <summary>
        /// Gets the cube on which the query will be executed.
        /// </summary>
        /// <value>The cube on which the query will be executed.</value>
        ICube Cube { get; }
        
        #endregion // Properties
    }
}
