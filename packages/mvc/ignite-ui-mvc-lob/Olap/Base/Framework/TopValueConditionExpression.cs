using Infragistics.Olap.Data;
using System;
namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a filter expression for filtering the labels by a top/bottom condition.
    /// </summary>
    public class TopValueConditionExpression : ValueConditionExpressionBase
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public TopValueConditionExpression()
        {
        }

        /// <summary>
        /// The condition of the expression.
        /// </summary>
        public TopValueFilterCondition Condition { get; set; }
        
        /// <summary>
        /// Specifies whether the filter is top or bottom.
        /// </summary>
        public bool IsTop { get; set; }

        /// <summary>
        /// The number/percentage/sum of items to leave.
        /// </summary>
        public double Value { get; set; }
    }

    /// <summary>
    /// An Enumeration with the possible condition for a top filter.
    /// </summary>
    public enum TopValueFilterCondition
    {
        /// <summary>
        /// Leave only the top/bottom number of labels ordered by their sum.
        /// </summary>
        Items,

        /// <summary>
        /// Leave only the top/bottom labels whose sum is more than a specified percentage of the total.
        /// </summary>
        Percent,

        /// <summary>
        /// Leave only the top/bottom labels whose sum is more than a specified amount.
        /// </summary>
        Sum
    }
}
