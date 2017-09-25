using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Base interface for calculated area items.
    /// </summary>
    public interface ICalculatedItemViewModel : IAreaItemViewModel, ISupportTransactions
    {
        /// <summary>
        /// Gets the <see cref="ICalculatedOlapElement"/> instance.
        /// </summary>
        ICalculatedOlapElement Member { get; }
    }
}
