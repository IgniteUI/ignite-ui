using System;
using System.Collections.Generic;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides an interface with base methods and properties for implementation of a slicer provider.
    /// </summary>
    public interface IPivotDataSlicerProvider
    {
        /// <summary>
        /// Occurs when slicer provider is initialized and it has loaded the information about the existing hierarchies and levels.
        /// </summary>
        event EventHandler<EventArgs> SlicerProviderInitialized;

        /// <summary>
        /// Occurs when the call of <see cref="GetFilterSourcesAsync"/> is completed.
        /// </summary>
        event EventHandler<GetFilterSourcesCompletedEventArgs> GetFilterSourcesCompleted;

        /// <summary>
        /// Gets a value indicating whether this instance is slicer provider initialized which means that the provider has loaded
        /// the information about the existing hierarchies and levels.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is slicer provider initialized; otherwise, <c>false</c>.
        /// </value>
        /// <seealso cref="GetHierarchies"/>
        /// <see cref="GetLevels"/>        
        bool IsSlicerProviderInitialized { get; }

        /// <summary>
        /// Gets the olap view model which this provider operates with.
        /// </summary>
        /// <value>The olap view model.</value>
        IOlapViewModel OlapViewModel { get; }

        /// <summary>
        /// Adds the slicer to the provider so the provider is able to track the slicers it serves to.
        /// </summary>
        /// <param name="slicer">The slicer to add.</param>
        void AddSlicer(IPivotDataSlicer slicer);

        /// <summary>
        /// Removes the slicer from the provider so the provider is no longer responsible to serves this slicer.
        /// </summary>
        /// <param name="slicer">The slicer.</param>
        void RemoveSlicer(IPivotDataSlicer slicer);

        /// <summary>
        /// Query request to slicer provider to update the state of slicers in order to reflect the changes caused by another slicer.
        /// </summary>
        /// <param name="changeSource">The change source. If <c>null</c> is passed as change source then the state of all slicers should be updated.</param>
        /// <param name="changedSlicerItems">The changed slicer items.</param>
        void QueryUpdateSlicersState(IPivotDataSlicer changeSource, IEnumerable<IPivotDataSlicerItem> changedSlicerItems);

        /// <summary>
        /// Gets a collection of all slicers this instance currently serves to.
        /// </summary>
        /// <returns>Collection of <see cref="IPivotDataSlicer"/>.</returns>
        IEnumerable<IPivotDataSlicer> GetSlicers();

        /// <summary>
        /// Gets a collection of all available hierarchies.
        /// </summary>
        /// <returns>Collection of <see cref="IHierarchy"/></returns>
        IEnumerable<IHierarchy> GetHierarchies();

        /// <summary>
        /// Gets a collection of all available levels in given hierarchy.
        /// </summary>
        /// <param name="hierarchy">The hierarchy.</param>
        /// <returns>Collection of <see cref="ILevel"/></returns>
        IEnumerable<ILevel> GetLevels(IHierarchy hierarchy);

        /// <summary>
        /// Gets asynchronously the collection of filter source items related to given level.
        /// </summary>
        /// <param name="level">The level which filter source items are requested.</param>
        void GetFilterSourcesAsync(ILevel level);

        /// <summary>
        /// Called in order to be released all filter source items of given level if they are no longer in use.
        /// </summary>
        /// <param name="level">The level which filter source items have to be released.</param>
        void ReleaseFilterSourceItems(ILevel level);
    }
}
