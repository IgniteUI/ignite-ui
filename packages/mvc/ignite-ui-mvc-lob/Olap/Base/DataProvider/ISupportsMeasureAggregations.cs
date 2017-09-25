using System.Collections.Generic;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provide support for different types of aggregation operations to be applied over aggregaeable data.
    /// </summary>
    public interface IAggregateable
    {
        /// <summary>
        /// Gets or sets the <see cref="IAggregator"/> used for particular aggregation.
        /// </summary>
        IAggregator Aggregator { get; set; }

        /// <summary>
        /// Gets the value from given <paramref name="instance"/> which the <see cref="Aggregator"/> aggregates.
        /// </summary>
        /// <param name="instance">Instance of object which contains the aggregated data.</param>
        /// <returns>The value used by <see cref="Aggregator"/>.</returns>
        object GetValue(object instance);
    }
}