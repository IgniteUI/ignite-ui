using System.Collections.Generic;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a single hierarchy contained by a parent <see cref="AxisInfo" /> element.
    /// </summary>
    public class HierarchyInfo
    {
        #region Constants

        /// <summary>
        /// The name of the element containing the unique name of the <see cref="HierarchyInfo" />
        /// </summary>
        public const string PropertyNameUniqueName = "UName";

        /// <summary>
        /// The name of the element containing the caption of the <see cref="HierarchyInfo" />
        /// </summary>
        public const string PropertyNameCaption = "Caption";

        /// <summary>
        /// The name of the element containing the unique level name of the <see cref="HierarchyInfo" />
        /// </summary>
        public const string PropertyNameLName = "LName";

        /// <summary>
        /// The name of the element containing the level ordinal positions of the <see cref="HierarchyInfo" />
        /// </summary>
        public const string PropertyNameLNumber = "LNum";

        /// <summary>
        /// The name of the element containing the display information of the <see cref="HierarchyInfo" />
        /// </summary>
        public const string PropertyNameDisplayInfo = "DisplayInfo";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="HierarchyInfo"/> class.
        /// </summary>
        /// <param name="name">Name of the hierarchy.</param>
        /// <param name="properties">Collection of properties.</param>
        public HierarchyInfo(string name, IEnumerable<XmlaPropertyType> properties)
        {
            this.Name = name;
            this.Properties = properties;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets or sets the name of the hierarchy.
        /// </summary>
        /// <value>The name of the hierarchy.</value>
        public string Name { get; set; }

        /// <summary>
        /// Gets the properties elements.
        /// </summary>
        /// <value>Collection of properties.</value>
        public IEnumerable<XmlaPropertyType> Properties { get; private set; }

        #endregion // Properties
    }
}
