namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a dimension within a cube
    /// </summary>
    public class Dimension : Base.Dimension
    {
        #region Constructor

        /// <summary>
        /// Initializes a new instance of the <see cref="Dimension"/> class.
        /// </summary>
        /// <param name="name">The name of the dimension.</param>
        /// <param name="uniqueName">The unique name of the dimension.</param>
        /// <param name="caption">The caption of the dimension.</param>
        /// <param name="description">The description of the dimension.</param>
        /// <param name="dimensionType">The type of the dimension.</param>
        public Dimension(string name, string uniqueName, string caption, string description, DimensionType dimensionType) : base(name, uniqueName, caption, description)
        {
            this.DimensionType = dimensionType;
        }

        #endregion

        #region Properties

        /// <summary>
        /// Gets the type of the dimension.
        /// </summary>
        /// <value>The type of the dimension.</value>
        public DimensionType DimensionType { get; internal set; }

        #endregion // Properties
    }
}
