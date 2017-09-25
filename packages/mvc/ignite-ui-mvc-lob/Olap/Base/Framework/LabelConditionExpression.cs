using Infragistics.Olap.Data;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System;
using System.Linq;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a filter expression for filtering the labels by their display names.
    /// </summary>
    public class LabelConditionExpression : IFilterExpression
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public LabelConditionExpression()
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
        /// The condition of the expression.
        /// </summary>
        public LabelFilterCondition Condition { get; set; }
        
        /// <summary>
        /// A list of values that are used as arguments for the expression and its specified condition.
        /// </summary>
        public IList<string> Values { get; set; }
    }

    /// <summary>
    /// An Enumeration with the possible condition for a label filter.
    /// </summary>
    public enum LabelFilterCondition
    {
        /// <summary>
        /// Leave only the labels whose display name is equal to a specified value.
        /// </summary>
        Equals,

        /// <summary>
        /// Leave only the labels whose display name is not equal to a specified value.
        /// </summary>
        DoesNotEqual,

        /// <summary>
        /// Leave only the labels whose display name begins with a specified value.
        /// </summary>
        BeginsWith,

        /// <summary>
        /// Leave only the labels whose display name does not begin with a specified value.
        /// </summary>
        DoesNotBeginWith,

        /// <summary>
        /// Leave only the labels whose display name ends with a specified value.
        /// </summary>
        EndsWith,

        /// <summary>
        /// Leave only the labels whose display name does not end with a specified value.
        /// </summary>
        DoesNotEndWith,

        /// <summary>
        /// Leave only the labels whose display name contains a specified value.
        /// </summary>
        Contains,

        /// <summary>
        /// Leave only the labels whose display name does not contain a specified value.
        /// </summary>
        DoesNotContain,

        /// <summary>
        /// Leave only the labels whose display name is greater than a specified value.
        /// </summary>
        GreaterThan,

        /// <summary>
        /// Leave only the labels whose display name is greater than or equal to a specified value.
        /// </summary>
        GreaterThanOrEqualTo,

        /// <summary>
        /// Leave only the labels whose display name is less than a specified value.
        /// </summary>
        LessThan,

        /// <summary>
        /// Leave only the labels whose display name is less than or equal to a specified value.
        /// </summary>
        LessThanOrEqualTo,

        /// <summary>
        /// Leave only the labels whose display name is between two specified values.
        /// </summary>
        Between,

        /// <summary>
        /// Leave only the labels whose display name is not between two specified values.
        /// </summary>
        NotBetween
    }
}
