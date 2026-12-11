namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains the axis and cell metadata contained by a root element
    /// </summary>
    public class OlapInfo
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="OlapInfo"/> class.
        /// </summary>
        /// <param name="cubeInfo">The cube metadata.</param>
        /// <param name="axesInfo">The axes metadata.</param>
        /// <param name="cellInfo">The cell metadata.</param>
        public OlapInfo(CubeInfo cubeInfo, AxesInfo axesInfo, CellInfo cellInfo)
        {
            this.CubeInfo = cubeInfo;
            this.AxesInfo = axesInfo;
            this.CellInfo = cellInfo;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the cube metadata.
        /// </summary>
        /// <value>The cube metadata.</value>
        public CubeInfo CubeInfo { get; private set; }

        /// <summary>
        /// Gets the axes metadata.
        /// </summary>
        /// <value>The axes metadata.</value>
        public AxesInfo AxesInfo { get; private set; }

        /// <summary>
        /// Gets the cell metadata.
        /// </summary>
        /// <value>The cell metadata.</value>
        public CellInfo CellInfo { get; private set; }

        #endregion // Properties
    }
}
