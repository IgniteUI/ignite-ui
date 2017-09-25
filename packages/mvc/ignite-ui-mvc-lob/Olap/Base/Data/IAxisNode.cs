using System.Collections.ObjectModel;

namespace Infragistics.Olap.Data
{
    using System.Collections.Generic;

    /// <summary>
    /// Represents an axis in a Result.
    /// </summary>
    public interface IAxisNode
    {
        /// <summary>
        /// Gets the parent node of this <see cref="IAxisNode"/>.
        /// </summary>
        IAxisNode ParentNode { get; }

        /// <summary>
        /// Gets collection of child <see cref="IAxisNode"/> items.
        /// </summary>
        IList<IAxisNode> Children { get; }

        /// <summary>
        /// Gets the <see cref="IMember"/> which this <see cref="IAxisNode"/>
        /// </summary>
        IMember Member { get; set; }

        /// <summary>
        /// Gets or set the index of the <see cref="ITuple"/> that <see cref="Member"/> belongs to.
        /// </summary>
        int TupleIndex { get; set; }

        /// <summary>
        /// Assigns the parent node for this <see cref="IAxisNode"/>.
        /// </summary>
        /// <param name="parentNode">The instance of the parent <see cref="IAxisNode"/>.</param>
        /// <param name="postOrder">Determines how this <see cref="IAxisNode"/> needs to be 
        /// added to <see cref="Children"/> collection of its parent node.</param>
        void SetParent(IAxisNode parentNode, bool postOrder);
    }
}
