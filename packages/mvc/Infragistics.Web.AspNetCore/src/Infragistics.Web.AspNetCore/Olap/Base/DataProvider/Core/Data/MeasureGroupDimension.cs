namespace Infragistics.Olap.Core.Data
{
    /// <summary>
    /// Represents a dimension within a cube
    /// </summary>
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
#if MVC
    internal class MeasureGroupDimension
#elif WINFORMS
    public class MeasureGroupDimension
#else
    internal class MeasureGroupDimension
#endif
    {
        #region Properties
        /// <summary>
        /// Gets or sets the name of the cube to which this instance belongs.
        /// </summary>
        public string CubeName { get; set; }

        /// <summary>
        /// Gets or sets the name of the catalog to which this instance belongs.
        /// </summary>
        public string CatalogName { get; set; }        

        /// <summary>
        /// Gets or sets the name of the measure group to which this instance belongs.
        /// </summary>
        /// <value>
        /// The name of the measure group.
        /// </value>
        public string MeasureGroupName { get; set; }

        /// <summary>
        /// Gets the unique name of the dimension to which this instance belongs.
        /// </summary>
        /// <value>The unique name of the dimension.</value>
        public string DimensionUniqueName { get; set; }

        public CardinalityType MeasureGroupCardinality { get; set; }

        public CardinalityType DimensionCardinality { get; set; }

        public bool IsDimensionVisible { get; set; }

        public bool IsFactDimension { get; set; }

        public string DimensionPath { get; set; }

        public string DimensionGranularity { get; set; }

        #endregion // Properties
    }
}
