using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents an axis in the query
    /// </summary>
    public class QueryAxis : IQueryAxis
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="QueryAxis"/> class.
        /// </summary>
        /// <param name="sets">The sets that are included in the query axis.</param>
        /// <param name="tuples">The tuples that are included in the query axis.</param>
        public QueryAxis(ReadOnlyCollection<IQuerySet> sets, ReadOnlyCollection<ITuple> tuples)
        {
            this.Sets = sets;
            this.Tuples = tuples;
        }

        #endregion

        #region Properties

        #region Implementation of IQueryAxis

        /// <summary>
        /// Gets a ReadOnlyCollection with the sets that are included in the query axis.
        /// </summary>
        /// <value>The sets that are included in the query axis.</value>
        public ReadOnlyCollection<IQuerySet> Sets { get; private set; }

        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the query axis.
        /// </summary>
        /// <value>The tuples that are included in the query axis.</value>
        public ReadOnlyCollection<ITuple> Tuples { get; private set; }

        #endregion // Implementation of IQueryAxis

        #endregion // Properties
    }
}
