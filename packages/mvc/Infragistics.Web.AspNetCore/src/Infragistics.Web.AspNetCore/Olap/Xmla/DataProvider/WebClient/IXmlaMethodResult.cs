
namespace Infragistics.Olap.Xmla
{
    using System.Xml.Linq;

    /// <summary>
    /// Provides a common interface for the response's result of the requests sent against XMLA service.
    /// </summary>
    public interface IXmlaMethodResult
    {
        /// <summary>
        /// Gets the content found under "root" element of XMLA response.
        /// </summary>
        XElement Return { get; }

        /// <summary>
        /// Gets or sets the session id for the request.
        /// </summary>
        string SessionId { get; set; }
    }
}