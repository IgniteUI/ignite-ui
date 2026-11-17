using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a set of members that will be used in a query.
    /// </summary>
    public class TuplesSet : Base.TuplesSet
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="TuplesSet"/> class.
        /// </summary>
        /// <param name="tuples">The tuples that will be included in the set.</param>
        /// <param name="exceptMembers">Collection of members that should be excluded from the result set.</param>
        public TuplesSet(ReadOnlyCollection<ITuple> tuples, OlapElementCollection<IMember> exceptMembers)
            : base(tuples, exceptMembers)
        {
        }

        #endregion
    }
}
