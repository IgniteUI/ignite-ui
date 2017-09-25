using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a set that will be used in a query.
    /// </summary>
    public interface ITuplesSet
    {
        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the set.
        /// </summary>
        /// <value>The tuples that are included in the set.</value>
        ReadOnlyCollection<ITuple> Tuples { get; }

        /// <summary>
        /// Gets the members which should be excluded from the set
        /// </summary>
        /// <value>The members which should be excluded from the set.</value>
        OlapElementCollection<IMember> ExceptMembers { get; }
    }
}
