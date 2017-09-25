using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Windows.Media;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides an interface with base methods and properties for implementation of a data slicer which <see cref="IPivotDataSlicerProvider"/> understands and operates with.
    /// </summary>
    public interface IPivotDataSlicer
    {
        /// <summary>
        /// Occurs when a child <see cref="IPivotDataSlicerItem"/> selection changes.
        /// </summary>
        event EventHandler<XamSlicerItemSelectionChangedEventArgs> SlicerItemSelectionChanged;

        /// <summary>
        /// Gets a value indicating whether this instance has applied filter.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance has applied filter; otherwise, <c>false</c>.
        /// </value>
        bool HasAppliedFilter
        {
            get;
        }

        /// <summary>
        /// Gets or sets the target level.
        /// </summary>
        /// <value>The target level.</value>
        ILevel TargetLevel
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the name of the target level.
        /// </summary>
        /// <value>The name of the target level.</value>
        string TargetLevelName
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the index of the target level.
        /// </summary>
        /// <value>The index of the target level.</value>
        int TargetLevelIndex
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the slicer items color scheme.
        /// </summary>
        Brush SlicerItemsColorScheme
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the <see cref="IPivotDataSlicerProvider"/>.
        /// </summary>
        IPivotDataSlicerProvider SlicerProvider
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the unique name of the target hierarchy this slicer connects to.
        /// </summary>
        string TargetHierarchyName
        {
            get;
            set;
        }

        /// <summary>
        /// Gets collection of levels related to the <see cref="TargetHierarchy"/> instance.
        /// </summary>
        ReadOnlyObservableCollection<ILevel> TargetLevels
        {
            get;
        }

        /// <summary>
        /// Gets collection of all available hierarchies.
        /// </summary>
        ReadOnlyObservableCollection<IHierarchy> TargetHierarchies
        {
            get;
        }

        /// <summary>
        /// Gets or sets the hierarchy this instance targets.
        /// </summary>
        IHierarchy TargetHierarchy
        {
            get;
            set;
        }

        /// <summary>
        /// Gets <see cref="IEnumerable{T}"/> of all <see cref="IPivotDataSlicerItem"/> items of this instance.
        /// </summary>
        IEnumerable<IPivotDataSlicerItem> Items { get; }

        /// <summary>
        /// Gets an instance of <see cref="IHierarchy"/> which <see cref="TargetHierarchy"/> property points to as make safe getting that instance from a background thread. 
        /// </summary>
        /// <returns>The instance of the target hierarchy.</returns>
        IHierarchy GetTargetHierarchy();

        /// <summary>
        /// Gets an instance of <see cref="ILevel"/> which <see cref="TargetLevel"/> property points to as make safe getting that instance from a background thread. 
        /// </summary>
        /// <returns>The instance of the target level.</returns>
        ILevel GetTargetLevel();

        //  BF 5/11/16  TFS205460
        /// <summary>
        /// Returns the IPivotDataSlicerItem with the specified unique name,
        /// or null if no such item exists,
        /// </summary>
        /// <param name="uniqueName">The unique name on which to match</param>
        /// <returns>An IPivotDataSlicerItem implementation or null.</returns>
        IPivotDataSlicerItem GetItem(string uniqueName);
    }
}
