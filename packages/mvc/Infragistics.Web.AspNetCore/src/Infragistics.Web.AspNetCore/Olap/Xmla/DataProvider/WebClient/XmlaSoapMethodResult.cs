
using System.Runtime.CompilerServices;
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides the result object of the requests sent against XMLA service.
    /// </summary>
    public abstract class XmlaSoapMethodResult : IXmlaMethodResult
    {
        private const string ReturnPropertyName = "return";

        private System.Xml.Linq.XElement _returnField;

        /// <summary>
        /// Gets the content found under "root" element of XMLA response.
        /// </summary>
#if DNX4
        [System.Xml.Serialization.XmlElementAttribute(ElementName = ReturnPropertyName, Order = 0)]
#endif
#if TINYCLR
        [ClientName("returnElement")]
#endif
        public System.Xml.Linq.XElement Return
        {
            get
            {
                return this._returnField;
            }

            set
            {
                this._returnField = value;
            }
        }

        /// <summary>
        /// Gets or sets the session id for the request.
        /// </summary>
#if DNX4
        [System.Xml.Serialization.XmlElementAttribute(Order = 1)]
#endif
        public string SessionId
        {
            get; set;
        }
    }
}