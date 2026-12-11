using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides an interface with the base properties for implementation of a slicer item stored in <see cref="IPivotDataSlicer.Items"/> collection.
    /// </summary>
    public interface IPivotDataSlicerItem
    {
        /// <summary>
        /// Gets or sets a value indicating whether this instance is selected.
        /// </summary>
        bool IsSelected { get; set; }

        /// <summary>
        /// Gets the filter source this instance is related to.
        /// </summary>
        IFilterSource FilterSource { get; }


        /// <summary>
        /// Gets the parent slicer.
        /// </summary>
        IPivotDataSlicer Slicer { get; }
    }
}
