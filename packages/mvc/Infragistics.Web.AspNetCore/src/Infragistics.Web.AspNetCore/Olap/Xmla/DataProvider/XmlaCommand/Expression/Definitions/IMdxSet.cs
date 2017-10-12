using System.Collections.Generic;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base interface for implementation of MDX sets.
    /// </summary>
    public interface IMdxSet : IMdxExpression
    {
        /// <summary>
        /// Gets list of all MDX elements included in the MDX set which this instance describes.
        /// </summary>
        /// <returns>List of all MDX elements included in this MDX set.</returns>
        IEnumerable<IMdxElement> GetMdxElements();

        /// <summary>
        /// Adds <see cref="IMdxElement"/> to this set.
        /// </summary>
        /// <param name="mdxElement">The MDX element to add.</param>
        void AddElement(IMdxElement mdxElement);

        /// <summary>
        /// Gets or sets a value indicating whether this MDX is enabled. When the set is disabled it will cause no affect over the final query.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is enabled; otherwise, <c>false</c>.
        /// </value>
        bool IsEnabled { get; set; }

        /// <summary>
        /// Creates a clone of this instance with all its MDX elemetns.
        /// </summary>
        /// <returns>A new object that is a copy of this instance.</returns>
        IMdxSet Clone();
    }
}