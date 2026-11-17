using System.Collections.Generic;
namespace Infragistics.Olap
{
    /// <summary>
    /// Interface for filter expression groups.
    /// </summary>
    public interface IFilterExpressionGroup
    {
        /// <summary>
        /// The list of expressions.
        /// </summary>
        IList<IFilterExpression> Expressions { get; }
    }
}
