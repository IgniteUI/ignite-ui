using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a set of members that will be used in a query.
    /// </summary>
    public class TuplesSet : ITuplesSet
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="TuplesSet"/> class.
        /// </summary>
        /// <param name="tuples">The tuples that will be included in the set.</param>
        /// <param name="exceptMembers">Collection of members that should be excluded from the result set.</param>
        public TuplesSet(ReadOnlyCollection<ITuple> tuples, OlapElementCollection<IMember> exceptMembers)
        {
            this.Tuples = tuples;
            this.ExceptMembers = exceptMembers;
        }

        #endregion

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

        #endregion 
    }
}
