using System.Collections.Generic;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents the query that will be executed on cube.
    /// </summary>
    public class Query : IQuery
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Query"/> class.
        /// </summary>
        /// <param name="rowAxis">The row axis of the query.</param>
        /// <param name="columnAxis">The column axis of the query.</param>
        /// <param name="slicerAxis">The slicer axis of the query.</param>
        /// <param name="cube">The cube on which the query will be executed.</param>
        public Query(IQueryAxis rowAxis, IQueryAxis columnAxis, IQueryAxis slicerAxis, ICube cube)
        {
            this.RowAxis = rowAxis;
            this.ColumnAxis = columnAxis;
            this.SlicerAxis = slicerAxis;
            this.Cube = cube;
        }

        #endregion // Constructor

        #region Properties

        #region Implementation of IQuery

        /// <summary>
        /// Gets the row axis of the query.
        /// </summary>
        /// <value>The row axis of the query.</value>
        public IQueryAxis RowAxis { get; private set; }

        /// <summary>
        /// Gets the column axis of the query.
        /// </summary>
        /// <value>The column axis of the query.</value>
        public IQueryAxis ColumnAxis { get; private set; }

        /// <summary>
        /// Gets the slicer axis of the query.
        /// </summary>
        /// <value>The slicer axis of the query.</value>
        public IQueryAxis SlicerAxis { get; private set; }

        /// <summary>
        /// Gets the cube on which the query will be executed.
        /// </summary>
        /// <value>The cube on which the query will be executed.</value>
        public ICube Cube { get; private set; }

        #endregion // Implementation of IQuery

        #endregion // Properties
    }
}
