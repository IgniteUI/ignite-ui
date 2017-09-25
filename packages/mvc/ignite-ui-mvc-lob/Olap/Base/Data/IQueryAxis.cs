using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents an axis in the query
    /// </summary>
    public interface IQueryAxis
    {
        /// <summary>
        /// Gets a ReadOnlyCollection with the sets that are included in the query axis.
        /// </summary>
        /// <value>The sets that are included in the query axis.</value>
        ReadOnlyCollection<IQuerySet> Sets { get; }

        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the query axis.
        /// </summary>
        /// <value>The tuples that are included in the query axis.</value>
        ReadOnlyCollection<ITuple> Tuples { get; }
    }
}
