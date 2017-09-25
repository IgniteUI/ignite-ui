using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;
using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a filter expression for filtering the labels by the sum of their values.
    /// </summary>
    public class ValueConditionExpressionBase : IFilterExpression
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public ValueConditionExpressionBase()
        {
        }

        /// <summary>
        /// See <see cref="IFilterExpression.Group"/>.
        /// </summary>
        public IFilterExpressionGroup Group { get; set; }

        /// <summary>
        /// See <see cref="IFilterExpression.Level"/>.
        /// </summary>
        public ILevel Level { get; set; }

        /// <summary>
        /// The measure for which the value filter applies.
        /// </summary>
        public IMeasure Measure { get; set; }
    }

    /// <summary>
    /// Represents a filter expression for filtering the labels by the sum of their values.
    /// </summary>
    public class ValueConditionExpression : ValueConditionExpressionBase
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public ValueConditionExpression()
        {
        }

        /// <summary>
        /// The condition of the expression.
        /// </summary>
        public ValueFilterCondition Condition { get; set; }
        
        /// <summary>
        ///  A list of values that are used as arguments for the expression and its specified condition.
        /// </summary>
        public IList<double> Values { get; set; }
    }

    /// <summary>
    /// An Enumeration with the possible condition for a value filter.
    /// </summary>
    public enum ValueFilterCondition
    {
        /// <summary>
        /// Leave only labels whose values' sum is equal to a specified value.
        /// </summary>
        Equals,

        /// <summary>
        /// Leave only labels whose values' sum is not equal to a specified value.
        /// </summary>
        DoesNotEqual,

        /// <summary>
        /// Leave only labels whose values' sum is greater than a specified value.
        /// </summary>
        GreaterThan,

        /// <summary>
        /// Leave only labels whose values' sum is greater than or equal to a specified value.
        /// </summary>
        GreaterThanOrEqualTo,

        /// <summary>
        /// Leave only labels whose values' sum is less than a specified value.
        /// </summary>
        LessThan,

        /// <summary>
        /// Leave only labels whose values' sum is less than or equal to a specified value.
        /// </summary>
        LessThanOrEqualTo,

        /// <summary>
        /// Leave only labels whose values' sum is between two specified values.
        /// </summary>
        Between,

        /// <summary>
        /// Leave only labels whose values' sum is not between two specified values.
        /// </summary>
        NotBetween
    }
}
