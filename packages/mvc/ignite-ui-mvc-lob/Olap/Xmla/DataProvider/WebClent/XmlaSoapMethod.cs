
namespace Infragistics.Olap.Xmla
{
    using System.Collections.Generic;
    using System.Collections.ObjectModel;
    using System.Xml.Linq;

    /// <summary>
    /// Provides an information about XMLA request method.
    /// </summary>
    public abstract class XmlaSoapMethod : IXmlaSoapMethod
    {
        /// <summary>
        /// A value for Properties element of XMLA SOAP message.
        /// </summary>
        protected const string PropertiesConstant = "Properties";

        /// <summary>
        /// A value for PropertyList element of XMLA SOAP message.
        /// </summary>
        protected const string PropertyListConstant = "PropertyList";

        private ReadOnlyCollection<XElement> _parameters;
        private ReadOnlyCollection<XElement> _headers;

        private IList<XElement> _parametersList;
        private IList<XElement> _headersList;

        private XmlaPropertiesCollection _properties;

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaSoapMethod"/> class.
        /// </summary>
        protected XmlaSoapMethod()
        {
            this._parametersList = new List<XElement>();
            this._headersList = new List<XElement>();

            this._parameters = new ReadOnlyCollection<XElement>(this._parametersList);
            this._headers = new ReadOnlyCollection<XElement>(this._headersList);

            this._properties = new XmlaPropertiesCollection();
        }

        /// <summary>
        /// Gets the collection of the additional properties applied to Discover/Execute request.
        /// </summary>
        public XmlaPropertiesCollection Properties
        {
            get { return this._properties; }
        }

        /// <summary>
        /// Gets the name the method is identified with.
        /// </summary>
        public abstract string Name
        {
            get;
        }

        /// <summary>
        /// Gets the collection of the additional parameters applied to Execute request.
        /// </summary>
        public ReadOnlyCollection<XElement> Parameters
        {
            get { return this._parameters; }
        }

        /// <summary>
        /// Gets a collection of the header elements applied to SOAP message.
        /// </summary>
        public ReadOnlyCollection<XElement> Headers
        {
            get { return this._headers; }
        }

        /// <summary>
        /// Gets the collection of the additional parameters applied to Execute request.
        /// </summary>
        protected IList<XElement> ParametersList
        {
            get
            {
                return this._parametersList;
            }
        }

        /// <summary>
        /// Gets a collection of the header elements applied to SOAP message.
        /// </summary>
        protected IList<XElement> HeadersList
        {
            get
            {
                return this._headersList;
            }
        }

        /// <summary>
        /// Populates the <see cref="Parameters"/> collection with the elements used to form Discover/Execute methods.
        /// </summary>
        /// <param name="headerNamespace">The header namespace.</param>
        public abstract void Construct(XNamespace headerNamespace);

        /// <summary>
        /// Merges the <see cref="Properties"/> with all <see cref="XmlaQueryProperty"/> instances found in <paramref name="properties"/> collection.
        /// </summary>
        /// <param name="properties">The collection of <see cref="XmlaQueryProperty"/>.</param>
        public void MergeProperties(XmlaPropertiesCollection properties)
        {
            if (properties == null)
            {
                return;
            }

            foreach (XmlaQueryProperty xmlaQueryProperty in properties)
            {
                XmlaQueryProperty propInstance;

                if (this.Properties.TryGetValue(xmlaQueryProperty.PropertyName, out propInstance))
                {
                    propInstance.Value = xmlaQueryProperty.Value;
                }
                else
                {
                    this.Properties.Add(xmlaQueryProperty);
                }
            }
        }
    }
}