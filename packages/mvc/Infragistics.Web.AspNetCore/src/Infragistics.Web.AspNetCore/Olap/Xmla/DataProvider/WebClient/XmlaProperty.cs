
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Class for creating XMLA properties used by XMLA Dicover and Execute methods.
    /// </summary>
    public class XmlaQueryProperty
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaQueryProperty"/> class.
        /// </summary>
        public XmlaQueryProperty()
        {            
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaQueryProperty"/> class.
        /// </summary>
        /// <param name="name">The name of the property.</param>
        /// <param name="value">The value of the propery.</param>
        public XmlaQueryProperty(string name, string value)
        {
            this.PropertyName = name;
            this.Value = value;
        }

        /// <summary>
        /// Gets or sets the name of of this <see cref="XmlaQueryProperty"/>.
        /// </summary>
        public string PropertyName
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets the value of this <see cref="XmlaQueryProperty"/>.
        /// </summary>
        public string Value
        {
            get; set;
        }

        /// <summary>
        /// Returns a <see cref="System.String"/> that represents this instance.
        /// </summary>
        /// <returns>
        /// A <see cref="System.String"/> that represents this instance.
        /// </returns>
        public override string ToString()
        {
            return string.Concat(this.PropertyName, " = ", this.Value);
        }
    }
}
