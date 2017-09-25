using Infragistics.Olap.Data;
using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Linq;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a filter expression for filtering a level's labels by their date values.
    /// </summary>
    public class DateConditionExpression : IFilterExpression
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public DateConditionExpression()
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
        public DateFilterConditions Condition { get; set; }
        
        /// <summary>
        /// A list of values that are used as arguments for the expression and its specified condition.
        /// </summary>
        public IList<DateTime> Values { get; set; }
    }

    /// <summary>
    /// An Enumeration with the possible condition for a date filter.
    /// </summary>
    public enum DateFilterConditions
    {
        /// <summary>
        /// Leave only the labels whose date value includes a specific date.
        /// </summary>
        Equals,

        /// <summary>
        /// Leave only the labels whose date value excludes a specific date.
        /// </summary>
        DoesNotEqual,

        /// <summary>
        /// Leave only the labels whose date value is before a specific date.
        /// </summary>
        Before,

        /// <summary>
        /// Leave only the labels whose date value is before or equals to a specific date.
        /// </summary>
        BeforeOrEquals,

        /// <summary>
        /// Leave only the labels whose date value is after a specific date.
        /// </summary>
        After,

        /// <summary>
        /// Leave only the labels whose date value is after or equals to a specific date.
        /// </summary>
        AfterOrEquals,

        /// <summary>
        /// Leave only the labels whose date value is between two specified dates.
        /// </summary>
        Between,

        /// <summary>
        /// Leave only the labels whose date value is not between two specified dates.
        /// </summary>
        NotBetween
    }
}
