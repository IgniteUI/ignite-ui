
namespace Infragistics.Olap.Xmla
{
    using System.Net;

    /// <summary>
    /// Spacifies a credentials used for authentication against XMLA service.
    /// </summary>
    public class XmlaNetworkCredential : NetworkCredential
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaNetworkCredential"/> class.
        /// </summary>
        public XmlaNetworkCredential()
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaNetworkCredential"/> class.
        /// </summary>
        /// <param name="username">The username.</param>
        /// <param name="password">The password.</param>
        public XmlaNetworkCredential(string username, string password) :
            base(username, password)
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="XmlaNetworkCredential"/> class.
        /// </summary>
        /// <param name="username">The username.</param>
        /// <param name="password">The password.</param>
        /// <param name="domain">The domain.</param>
        public XmlaNetworkCredential(string username, string password, string domain) :
            base(username, password, domain)
        {
        }
    }
}