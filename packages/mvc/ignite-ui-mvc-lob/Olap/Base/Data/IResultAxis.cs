using System.Collections.ObjectModel;
using Infragistics.Olap.Data.Base;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents an axis in a Result 
    /// </summary>
    public interface IResultAxis
    {
        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the result axis.
        /// </summary>
        /// <value>The tuples that are included in the result axis.</value>
        ReadOnlyCollection<ITuple> Tuples { get; }

        /// <summary>
        /// Gets information of max level depth of each hierarchy in this axis.
        /// </summary>
        /// <value>The max depth of this axis.</value>
        int[] MaxDepthAxis { get; }

        /// <summary>
        /// Gets the index of the specified tuple.
        /// </summary>
        /// <param name="tuple">The tuple.</param>
        /// <returns>Index of the tuple in <see cref="Tuples"/>.</returns>
        int GetTupleIndex(ITuple tuple);

        /// <summary>
        /// Gets the tuple resolver helper.
        /// </summary>
        TupleResolver TupleResolver { get; }
    }
}
