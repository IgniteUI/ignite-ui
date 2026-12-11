using System.Collections.Generic;
namespace Infragistics.Olap
{
#if MVC || WINFORMS
    /// <summary>
    /// Provides an object for remote requests to XMLA service.
    /// </summary>
    public class RemoteRequest
#else
    internal class RemoteRequest
#endif
    {
        /// <summary>
        /// Gets or sets the request type.
        /// </summary>
        public RemoteRequestType Type { get; set; }

        /// <summary>
        /// Gets or sets the additional properties applied to Discover/Execute request.
        /// </summary>
        public Dictionary<string, string> Properties { get; set; }

        /// <summary>
        /// Gets or sets the additional restrictions applied to Discover request.
        /// </summary>
        public Dictionary<string, string> Restrictions { get; set; }

        /// <summary>
        /// Gets or sets the additional parameters applied to Execute request.
        /// </summary>
        public Dictionary<string, string> Parameters { get; set; }

        /// <summary>
        /// Gets or sets the statement of Command element applied to Execute request.
        /// </summary>
        public string Statement { get; set; }
    }
}
