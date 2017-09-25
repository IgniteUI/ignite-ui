using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents the cell metadata contained by the parent <see cref="OlapInfo"/> element.
    /// </summary>
    /// <remarks>
    /// The CellInfo element contains a collection of cell properties for the cells included 
    /// within the multidimensional dataset returned by a root element using the MDDataSet data type. 
    /// Each cell property in the CellInfo element is defined by a separate XML element, 
    /// each with a name attribute and a type attribute. The name attribute of the cell property 
    /// corresponds to the name of the OLE DB for the OLAP cell property represented by the XML element, 
    /// and the type attribute represents the XML data type of the cell property. 
    /// The name of the XML element is used to identify the value of the cell property for cells 
    /// contained in the CellData element of the root element.
    /// </remarks>
    public class CellInfo
    {
        #region Constants

        /// <summary>
        /// The name of the element containing the Value definition of the cell
        /// </summary>
        public const string PropertyNameValue = "Value";

        /// <summary>
        /// The name of the element containing the formatted value definition of the cell
        /// </summary>
        public const string PropertyNameFormattedValue = "FmtValue";

        /// <summary>
        /// The name of the element containing the CellOrdinal definition of the cell
        /// </summary>
        public const string PropertyNameCellOrdinal = "CellOrdinal";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="CellInfo"/> class.
        /// </summary>
        /// <param name="properties">Collection of properties.</param>
        public CellInfo(IEnumerable<XmlaPropertyType> properties)
        {
            this.Properties = properties;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the properties. The properties collection is generated from the child elements of <see cref="CellInfo"/> element.
        /// </summary>
        /// <value>Collection of properties.</value>
        public IEnumerable<XmlaPropertyType> Properties { get; private set; }

        #endregion // Properties
    }
}
