namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Contains metadata of the child of <see cref="CellInfo" /> or <see cref="HierarchyInfo" />
    /// </summary>
    public class XmlaPropertyType
    {
        #region Constants

        /// <summary>
        /// The name of the type attrubute
        /// </summary>
        public const string TypeAttributeName = "type";

        #endregion // Constants

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaPropertyType"/> class.
        /// </summary>
        /// <param name="name">The tag name of the property.</param>
        /// <param name="type">The value of attrubute type of the property.</param>
        public XmlaPropertyType(string name, string type)
        {
            this.Name = name;
            this.PropertyType = type;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the tag name of the element for the property.
        /// </summary>
        /// <value>The tag name of the property.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the value of attrubute type of the property.
        /// </summary>
        /// <value>The value of attrubute type of the property.</value>
        public string PropertyType { get; private set; }

        #endregion // Properties
    }
}
