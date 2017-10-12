namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides a filter information about all axes including the measures.
    /// </summary>
    public interface IMdxFilterInfo
    {
        /// <summary>
        /// Gets the columns axis filter element.
        /// </summary>
        IAxisFilterElement ColumnsFilter { get; }

        /// <summary>
        /// Gets the rows axis filter element.
        /// </summary>
        IAxisFilterElement RowsFilter { get; }

        /// <summary>
        /// Gets the slicer axis filter element.
        /// </summary>
        IAxisFilterElement FiltersFilter { get; }

        /// <summary>
        /// Gets the measures filter element.
        /// </summary>
        IAxisFilterElement MeasureFilter { get; }
    }
}