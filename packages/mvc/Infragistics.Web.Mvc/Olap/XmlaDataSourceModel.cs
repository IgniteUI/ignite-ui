using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Net;
using Infragistics.Olap;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// A model class provided to the action result of the controllers' action decorated with <see cref="XmlaDataSourceActionAttribute"/>.
    /// </summary>
    public class XmlaDataSourceModel
    {
        /// <summary>
        /// Gets or sets the URL of the XMLA service.
        /// </summary>
        public string ServerUrl { get; set; }

        /// <summary>
        /// Gets or sets the credentials used for authentication against XMLA service.
        /// </summary>
        public ICredentials ServerCredentials { get; set; }

        /// <summary>
        /// Gets or sets the serializer used to process the requests.
        /// </summary>
        public IRemoteRequestSerializer RequestSerializer { get; set; }

        /// <summary>
        /// Gets or sets the serializer used to process the responces.
        /// </summary>
        public IRemoteResponseSerializer ResponseSerializer { get; set; }
    }
}