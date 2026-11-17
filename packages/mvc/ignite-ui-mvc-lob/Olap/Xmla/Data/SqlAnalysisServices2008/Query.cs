using Infragistics.Olap.Xmla;
namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents the query that will be executed on cube.
    /// </summary>
    public class Query : IMdxQuery
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Query"/> class.
        /// </summary>
        /// <param name="rowAxis">The row axis of the query.</param>
        /// <param name="columnAxis">The column axis of the query.</param>
        /// <param name="slicerAxis">The filter info for this query.</param>
        /// <param name="settings">The settings which control the rules this query is build with.</param>
        /// <param name="calculatedMembersCache">The calculated members cache.</param>
        /// <param name="cube">The cube on which the query will be executed.</param>
        public Query(IMdxAxis rowAxis, IMdxAxis columnAxis, IMdxAxis slicerAxis, MdxSettings settings, MdxCalculatedMembersCache calculatedMembersCache, ICube cube)
        {
            this.RowAxis = rowAxis;
            this.ColumnAxis = columnAxis;
            this.SlicerAxis = slicerAxis;
            this.Cube = cube;
            this.MdxSettings = settings;
            this.CalculatedMembersCache = calculatedMembersCache;
        }

        #endregion // Constructor

        #region Properties

        #region Implementation of IQuery

        /// <summary>
        /// Gets the row axis of the query.
        /// </summary>
        /// <value>The row axis of the query.</value>
        public IMdxAxis RowAxis { get; private set; }

        /// <summary>
        /// Gets the column axis of the query.
        /// </summary>
        /// <value>The column axis of the query.</value>
        public IMdxAxis ColumnAxis { get; private set; }

        /// <summary>
        /// Gets the slicer axis of the query.
        /// </summary>
        /// <value>The slicer axis of the query.</value>
        public IMdxAxis SlicerAxis { get; private set; }

        /// <summary>
        /// Gets the cube on which the query will be executed.
        /// </summary>
        /// <value>The cube on which the query will be executed.</value>
        public ICube Cube { get; private set; }

        /// <summary>
        /// Gets the settings which control the rules this query is build with.
        /// </summary>
        /// <value>The MDX settings.</value>
        public MdxSettings MdxSettings { get; private set; }
        #endregion // Implementation of IQuery

        #endregion // Properties


        public MdxCalculatedMembersCache CalculatedMembersCache
        {
            get; private set;
        }
    }
}
