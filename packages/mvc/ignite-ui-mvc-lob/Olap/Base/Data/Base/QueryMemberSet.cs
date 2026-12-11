using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a set that will be used in a query.
    /// </summary>
    public class QueryMemberSet : IMemberSet
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="QueryMemberSet"/> class.
        /// </summary>
        /// <param name="tuples">The tuples that are included in the set.</param>
        /// <param name="exceptMembers">The members which should be excluded from the set.</param>
        /// <param name="parentInFront">if set to <c>true</c> parent is in front of children;</param>
        public QueryMemberSet(ReadOnlyCollection<ITuple> tuples, OlapElementCollection<IMember> exceptMembers, bool parentInFront)
        {
            this.Tuples = tuples;
            this.ExceptMembers = exceptMembers;
            this.ParentInFront = parentInFront;
        }

        #endregion

        #region Properties

        #region Implementation of ITuplesSet

        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the set.
        /// </summary>
        /// <value>The tuples that are included in the set.</value>
        public ReadOnlyCollection<ITuple> Tuples { get; private set; }

        /// <summary>
        /// Gets the members which should be excluded from the set
        /// </summary>
        /// <value>The members which should be excluded from the set.</value>
        public OlapElementCollection<IMember> ExceptMembers { get; private set; }

        /// <summary>
        /// Gets a value indicating whether parent is in front of children.
        /// </summary>
        /// <value><c>true</c> if parent is in front of children; otherwise, <c>false</c>.</value>
        /// <remarks>
        /// If ParentInFront is true, the query set sorts members in a level in their natural order. Their natural order is the default ordering of the members along the hierarchy when no other sort conditions are specified. Child members immediately follow their parent members.
        /// <br/>
        /// If ParentInFront is false, the query set sorts the members in a level using a post-natural order. In other words, child members precede their parents.
        /// </remarks>
        public bool ParentInFront { get; private set; }

        #endregion // Implementation of ITuplesSet

        #endregion // Properties
    }
}
