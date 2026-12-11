using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a set of filter members that will be used in a query.
    /// </summary>
    public interface IMemberSet : IQuerySet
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

        /// <summary>
        /// Gets a value indicating whether parent is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If ParentInFront is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If ParentInFront is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        bool ParentInFront { get; }
    }
}
