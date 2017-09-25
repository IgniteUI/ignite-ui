using System.Collections;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents an aggregator which operates over given items source.
    /// </summary>
    public interface IAggregator
    {
        /// <summary>
        /// Gets the identificator of this aggregator.
        /// </summary>
        string Identity { get; }

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        IAggregationResult Evaluate(IAggregationResult oldResult, IAggregateable aggregateable, IEnumerable items);

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        IAggregationResult Evaluate(IAggregationResult oldResult, object value);
    }

    /// <summary>
    /// Represents an aggregator which operates over given items source with specific types of the result, cache and input values.
    /// </summary>
    /// <typeparam name="TResult">The type of the result.</typeparam>
    /// <typeparam name="TCache">The type of the cache.</typeparam>
    /// <typeparam name="TInput">The type of the input.</typeparam>
    public interface IAggregator<TResult, TCache, TInput> : IAggregator
    {
        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="aggregateable">The <see cref="IAggregateable"/> which this <see cref="IAggregator"/> operates with.</param>
        /// <param name="items">The aggregated items.</param>
        /// <returns>The recalcualted result of aggregation.</returns>
        IAggregationResult<TResult, TCache> Evaluate(IAggregationResult<TResult, TCache> oldResult, IAggregateable aggregateable, IEnumerable items);

        /// <summary>
        /// Evaluates the <see cref="IAggregationResult"/>.
        /// </summary>
        /// <param name="oldResult">The result of previously executed calculation if any.</param>
        /// <param name="value">The value which extends the result of the aggregation.</param>
        /// <returns>The recalculated result of aggregation.</returns>
        IAggregationResult<TResult, TCache> Evaluate(IAggregationResult<TResult, TCache> oldResult, TInput value);
    }

    /// <summary>
    /// Represents an aggregator which operates over given items source with specific types of the result, cache and input values.
    /// </summary>
    /// <typeparam name="TResult">The type of the result and imput.</typeparam>
    /// <typeparam name="TCache">The type of the cache.</typeparam>
    public interface IAggregator<TResult, TCache> : IAggregator<TResult, TCache, TResult>
    {
    }

    /// <summary>
    /// Represents an aggregator which operates over given items source with specific types of the result, cache and input values.
    /// </summary>
    /// <typeparam name="TResult">The type of the result, cache and input values.</typeparam>
    public interface IAggregator<TResult> : IAggregator<TResult, TResult, TResult>
    {
    }
}