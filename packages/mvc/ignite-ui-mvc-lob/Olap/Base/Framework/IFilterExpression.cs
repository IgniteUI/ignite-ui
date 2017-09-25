using Infragistics.Olap.Data;
using System.Collections.Generic;
namespace Infragistics.Olap
{
    /// <summary>
    /// Interface for all filter expressions.
    /// </summary>
    public interface IFilterExpression
    {
        /// <summary>
        /// The <see cref="IFilterExpressionGroup"/> for this filter expressions.
        /// </summary>
        IFilterExpressionGroup Group { get; set; }

        /// <summary>
        /// The <see cref="ILevel"/> for this filter expressions.
        /// </summary>
        ILevel Level { get; set; }
    }
}
