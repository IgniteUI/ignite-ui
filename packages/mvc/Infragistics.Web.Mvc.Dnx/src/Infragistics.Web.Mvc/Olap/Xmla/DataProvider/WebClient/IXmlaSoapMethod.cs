namespace Infragistics.Olap.Xmla
{
    using System.Collections.ObjectModel;
    using System.Xml.Linq;

    /// <summary>
    /// Provides an information about XMLA request method.
    /// </summary>
    public interface IXmlaSoapMethod
    {
        /// <summary>
        /// Gets the name the method is identified with.
        /// </summary>
        string Name { get; }

        /// <summary>
        /// Gets the collection of the additional parameters applied to Execute request.
        /// </summary>
        ReadOnlyCollection<XElement> Parameters { get; }

        /// <summary>
        /// Gets the collection of the additional properties applied to Discover/Execute request.
        /// </summary>
        XmlaPropertiesCollection Properties { get; }

        /// <summary>
        /// Gets collection of the header elements applied to SOAP message.
        /// </summary>
        ReadOnlyCollection<XElement> Headers { get; }

        /// <summary>
        /// Populates the <see cref="Parameters"/> collection with the elements used to form Discover/Execute methods.
        /// </summary>
        /// <param name="headerNamespace">The header namespace.</param>
        void Construct(XNamespace headerNamespace);

        /// <summary>
        /// Merges the <see cref="Properties"/> with all <see cref="XmlaQueryProperty"/> instances found in <paramref name="properties"/> collection.
        /// </summary>
        /// <param name="properties">The collection of <see cref="XmlaQueryProperty"/>.</param>
        void MergeProperties(XmlaPropertiesCollection properties);
    }
}