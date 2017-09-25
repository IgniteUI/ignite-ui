namespace Infragistics.Olap
{
    using System.Collections;

    /// <summary>
    /// Aggregates the count of specified sequence.
    /// </summary>
    public class CountAggregator : Aggregator<long>
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        public override IAggregationResult<long, long> Evaluate(IAggregationResult<long, long> oldResult, IAggregateable aggregateable, IEnumerable items)
        {
            long value = 0;
            foreach (var dataItem in items)
            {
                value++;
            }

            return new SingleResult<long>(value);
        }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        public override IAggregationResult<long, long> Evaluate(IAggregationResult<long, long> oldResult, long value)
        {
            if (oldResult == null)
            {
                return new SingleResult<long>(1);
            }

            oldResult.Value++;

            return oldResult;
        }
    }
}
