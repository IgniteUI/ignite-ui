namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Represents a simple element without attributes and childs
    /// </summary>
    public class XmlaProperty
    {
        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaProperty"/> class.
        /// </summary>
        /// <param name="name">The tag name of the element.</param>
        /// <param name="value">The string representation of the element.</param>
        public XmlaProperty(string name, string value)
        {
            this.Name = name;
            this.Value = value;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets the tag name of the element.
        /// </summary>
        /// <value>The tag name of the element.</value>
        public string Name { get; private set; }

        /// <summary>
        /// Gets the string representation of the element.
        /// </summary>
        /// <value>The string representation of the element.</value>
        public string Value { get; private set; }

        #endregion // Properties
    }
}
