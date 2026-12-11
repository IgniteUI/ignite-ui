namespace Infragistics.Olap.Data.Base
{
    /// <summary>
    /// Represents a set that will be used in a query.
    /// </summary>
    public class QueryMeasureSet : IMeasureSet
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="QueryMeasureSet"/> class.
        /// </summary>
        /// <param name="measures">The measures that are included in the set.</param>
        public QueryMeasureSet(OlapElementCollection<IMeasure> measures)
        {
            this.Measures = measures;
        }

        #region IMeasureSet Members

        /// <summary>
        /// Gets a ReadOnlyCollection with the measures that are included in the set.
        /// </summary>
        /// <value></value>
        public OlapElementCollection<IMeasure> Measures
        {
            get; private set;
        }

        #endregion
    }

}
