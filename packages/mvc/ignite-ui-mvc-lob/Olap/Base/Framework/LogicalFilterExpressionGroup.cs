using System.Collections.Generic;
namespace Infragistics.Olap
{
    /// <summary>
    /// An enumeration with the operators of the <see cref="LogicalFilterExpressionGroup"/>.
    /// </summary>
    public enum LogicalFilterExpressionGroupOperator
    {
        /// <summary>
        /// Represents the "AND" logical operation.
        /// </summary>
        And,

        /// <summary>
        /// Represents the "OR" logical operation.
        /// </summary>
        Or
    }

    /// <summary>
    /// Groups expressions with logical operations.
    /// </summary>
    public class LogicalFilterExpressionGroup : IFilterExpressionGroup
    {
        /// <summary>
        /// Default constructor.
        /// </summary>
        public LogicalFilterExpressionGroup()
        {
            Expressions = new List<IFilterExpression>();
        }

        /// <summary>
        /// The group's operator.
        /// </summary>
        public LogicalFilterExpressionGroupOperator Operator { get; set; }

        /// <summary>
        /// See <see cref="IFilterExpressionGroup.Expressions"/>.
        /// </summary>
        public IList<IFilterExpression> Expressions { get; private set; }
    }
}
