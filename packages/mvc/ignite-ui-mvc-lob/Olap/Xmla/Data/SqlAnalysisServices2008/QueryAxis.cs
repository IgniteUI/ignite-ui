using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents an axis in the query
    /// </summary>
    public class QueryAxis : Base.QueryAxis
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="QueryAxis"/> class.
        /// </summary>
        /// <param name="sets">The sets that are included in the query axis.</param>
        /// <param name="tuples">The tuples that are included in the query axis.</param>
        public QueryAxis(ReadOnlyCollection<IQuerySet> sets, ReadOnlyCollection<ITuple> tuples)
            : base(sets, tuples)
        {
        }

        #endregion  
    }
}
