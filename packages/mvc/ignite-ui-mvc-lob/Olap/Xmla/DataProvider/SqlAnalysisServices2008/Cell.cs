using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains information about a single cell contained by a parent <see cref="CellData"/> element.
    /// </summary>
    /// <remarks>
    /// In the parent root element, the Axes element is followed by the CellData element, a collection of Cell elements that contain the property values for each cell returned in the multidimensional dataset. The Cell element contains the CellOrdinal attribute, which indicates the zero-based ordinal position of the cell within the multidimensional dataset, and one element for each cell property value associated with the cell. Each cell property value in the Cell element is defined by a separate XML element. The value of the cell property is the data contained by the XML element, and the name of the cell property, as defined in the CellInfo element of the parent root element, corresponds to the name of the XML element.
    /// </remarks>
    public class Cell
    {
        #region Constants

        /// <summary>
        /// The name of the tag for Cell element
        /// </summary>
        public const string TagName = "Cell";

        /// <summary>
        /// The name of the CellOrdinal attribute
        /// </summary>
        public const string CellOrdinalAttribute = "CellOrdinal";

        /// <summary>
        /// The name of the element containing the value of the cell
        /// </summary>
        public const string PropertyNameValue = "Value";

        /// <summary>
        /// The name of the element containing the formatted value of the cell
        /// </summary>
        public const string PropertyNameFormattedValue = "FmtValue";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="Cell"/> class.
        /// </summary>
        /// <param name="cellOrdinal">The cell ordinal.</param>
        /// <param name="properties">The properties.</param>
        public Cell(int cellOrdinal, IEnumerable<XmlaProperty> properties)
        {
            this.CellOrdinal = cellOrdinal;
            this.Properties = properties;
        }

        #endregion // Constructors

        #region Properties

        #region CellOrdinal

        /// <summary>
        /// Gets the cell ordinal.
        /// It represent the unique index in the table of values
        /// <example>
        /// To extract the real column and row numbers you can use following approach:
        /// <code>
        /// int columnNumber = cell.CellOrdinal % columnsCount;
        /// int rowNumber = cell.CellOrdinal / columnsCount;
        /// </code>
        /// </example>
        /// </summary>
        /// <value>The cell ordinal.</value>
        public int CellOrdinal { get; private set; }

        #endregion // CellOrdinal

        #region Properties

        /// <summary>
        /// Gets the properties. The properties collection is generated from the child elements of <see cref="Cell"/> element.
        /// </summary>
        /// <value>The properties for the cell.</value>
        public IEnumerable<XmlaProperty> Properties { get; private set; }

        #endregion // Properties

        #endregion // Properties
    }
}
