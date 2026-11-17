using System.Collections.ObjectModel;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an information about the filters applied to given axis.
    /// </summary>
    public interface IAxisFilterElement : IMdxElement
    {
        /// <summary>
        /// Adds a collection of existing filters.
        /// </summary>
        /// <param name="filterCollection">Collection of <see cref="IMdxElement"/> items participating in the filter.</param>
        /// <param name="addToSingleCollection">if set to <c>true</c> the collection with the filter items is added to the collection of <see cref="SingleFilterElements"/> regardless the count of its elements.</param>
        void AddFilterPart(IMdxCollectionElement filterCollection, bool addToSingleCollection);

        /// <summary>
        /// Gets the filter collection.
        /// </summary>
        /// <value>The filter collection.</value>
        ReadOnlyCollection<IMdxElement> FilterCollection { get; }

        /// <summary>
        /// Gets the single filter elements.
        /// </summary>
        /// <value>The single filter elements.</value>
        ReadOnlyCollection<IMdxElement> SingleFilterElements { get; }
    }
}