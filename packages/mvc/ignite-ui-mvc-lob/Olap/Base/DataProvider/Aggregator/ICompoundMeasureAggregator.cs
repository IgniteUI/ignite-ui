namespace Infragistics.Olap
{
    using System.Collections.Generic;

    /// <summary>
    /// An aggregator which aggregates the results of set of specified aggregators.
    /// </summary>
    public interface ICompoundAggregator : IAggregator
    {
        /// <summary>
        /// Gets a list of simple <see cref="IAggregator"/> instances.
        /// </summary>
        List<IAggregator> Parts { get; }

        /// <summary>
        /// Evaluates a complex aggregation value.
        /// </summary>
        /// <param name="totalsCache">List of cached <see cref="IAggregationResult"/> evaluated as total for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <param name="cellsCache">List of cached <see cref="IAggregationResult"/> evaluated for particular cell for each <see cref="IAggregator"/> found in <see cref="Parts"/> collection.</param>
        /// <returns>The result of aggregation.</returns>
        IAggregationResult Evaluate(IList<IAggregationResult> totalsCache, IList<IAggregationResult> cellsCache);
    }
}