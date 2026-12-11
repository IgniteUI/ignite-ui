namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a set that will be used in a query.
    /// </summary>
    public class QueryMeasureSet : Base.QueryMeasureSet
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="QueryMeasureSet"/> class.
        /// </summary>
        /// <param name="measures">The measures that are included in the set.</param>
        public QueryMeasureSet(OlapElementCollection<IMeasure> measures) 
            : base(measures)
        {            
        }
    }
}
