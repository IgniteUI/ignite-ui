using System;
namespace Infragistics.Olap
{
    /// <summary>
    /// Represents simple member of multimentional cube.
    /// </summary>
    public interface IAreaItemViewModel : IComparable
    {
        /// <summary>
        /// Gets the string representation for the item.
        /// </summary>
        /// <value>The caption.</value>
        string Caption { get; }

        /// <summary>
        /// Gets an instance of object which uniquely identifies this instance.
        /// </summary>
        object CompareKey { get; }
    }
}
