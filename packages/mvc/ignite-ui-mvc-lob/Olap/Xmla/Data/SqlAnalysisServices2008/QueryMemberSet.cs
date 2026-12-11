using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a set that will be used in a query.
    /// </summary>
    public class QueryMemberSet : Base.QueryMemberSet
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="QueryMemberSet"/> class.
        /// </summary>
        /// <param name="tuples">The tuples that are included in the set.</param>
        /// <param name="exceptMembers">The members which should be excluded from the set.</param>
        /// <param name="parentInFront">if set to <c>true</c> parent is in front of children;</param>
        public QueryMemberSet(ReadOnlyCollection<ITuple> tuples, OlapElementCollection<IMember> exceptMembers, bool parentInFront)
            : base(tuples, exceptMembers, parentInFront)
        {
        }

        #endregion
    }
}
