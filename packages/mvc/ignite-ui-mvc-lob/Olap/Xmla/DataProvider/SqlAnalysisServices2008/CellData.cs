using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains a collection of <see cref="Cell"/> elements that represent the cell data contained by a root element
    /// </summary>
    /// <remarks>
    /// In the parent root element, the <see cref="Axes"/> element is followed by the <see cref="CellData"/> element, a collection of Cell elements that contain the cell property values for each cell returned in the multidimensional dataset. 
    /// </remarks>
    public class CellData
    {
        #region Constants

        /// <summary>
        /// The name of the tag for CellData element
        /// </summary>
        public const string TagName = "CellData";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="CellData"/> class.
        /// </summary>
        /// <param name="cells">The cells.</param>
        public CellData(IEnumerable<Cell> cells)
        {
            this.Cells = cells;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the collection of cells.
        /// </summary>
        /// <value>The collection of cells.</value>
        public IEnumerable<Cell> Cells { get; private set; }

        #endregion // Properties
    }
}
