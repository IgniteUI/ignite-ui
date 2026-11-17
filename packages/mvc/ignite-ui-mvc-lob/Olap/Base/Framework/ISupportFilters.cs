using System.Collections.Generic;
using System.Linq;
namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Base interface for different set of filters supported by <see cref="IOlapViewModel"/>.
    /// </summary>
    public interface ISupportFilters
    {
        /// <summary>
        /// A collection of supported label conditions.
        /// </summary>
        IEnumerable<LabelFilterCondition> SupportedLabelConditions { get; }

        /// <summary>
        /// A collection of supported date conditions.
        /// </summary>
        IEnumerable<DateFilterConditions> SupportedDateConditions { get; }

        /// <summary>
        /// A collection of supported value conditions.
        /// </summary>
        IEnumerable<ValueFilterCondition> SupportedValueConditions { get; }

        /// <summary>
        /// A collection of supported top conditions.
        /// </summary>
        IEnumerable<TopValueFilterCondition> SupportedTopValueConditions { get; }

        /// <summary>
        /// A collection of level filters representing the current filter state of the underlying <see cref="IOlapViewModel"/>.
        /// </summary>
        IEnumerable<IFilterExpression> FilterExpressions { get; set; }

        /// <summary>
        /// Gets the most bottom visible level for an hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns></returns>
        ILevel GetMostBottomVisibleLevelForHierarchy(IHierarchy hierarchy);
    }
}
