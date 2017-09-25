using System.Collections.ObjectModel;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base interface for collection of <see cref="IMdxElement"/> items.
    /// </summary>
    public interface IMdxCollectionElement : IMdxElement
    {
        /// <summary>
        /// Adds <see cref="IMdxElement"/> item to collection.
        /// </summary>
        /// <param name="mdxElement">The MDX element to add.</param>
        void AddElement(IMdxElement mdxElement);

        /// <summary>
        /// Gets the collection of the <see cref="IMdxElement"/> items.
        /// </summary>
        /// <value>The collection elements.</value>
        ReadOnlyCollection<IMdxElement> CollectionElements { get; }
    }
}