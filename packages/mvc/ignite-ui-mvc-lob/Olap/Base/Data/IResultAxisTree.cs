using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents an axis in a Result 
    /// </summary>
    public interface IResultAxisTree
    {
        /// <summary>
        /// Gets a ReadOnlyCollection with the tuples that are included in the result axis.
        /// </summary>
        /// <value>The tuples that are included in the result axis.</value>
        ReadOnlyCollection<IAxisNode> Nodes{ get; }
    }
}
