using System;
using Infragistics.Olap.Xmla.Core;
using System.Net;
namespace Infragistics.Olap.Xmla
{
    internal class XmlaConnection : IXmlaConnection
    {
        private Uri _serverUri;
        private ICredentials _credentials;

        public XmlaConnection(Uri serverUri, ICredentials credentials)
        {
            this._serverUri = serverUri;
            this._credentials = credentials;
        }

        public XmlaSoapWebClient<T> GetXmlaSoapWebClient<T>() where T : class, IXmlaMethodResult
        {
            XmlaSoapWebClient<T> client = new XmlaSoapWebClient<T>(this._serverUri, System.Text.Encoding.UTF8);
            client.Credentials = this._credentials;
            return client;
        }
    }
}
