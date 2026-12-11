using Infragistics.Olap.Xmla.Core;
using System;
namespace Infragistics.Olap.Xmla
{
    internal class DefaultXmlaDataProviderFactory : IXmlaDataProviderFactory
    {
        private string _serverUrl;
        private System.Net.ICredentials _credentials;

        public DefaultXmlaDataProviderFactory(string serverUrl, System.Net.ICredentials credentials)
        {
            this._serverUrl = serverUrl;
            this._credentials = credentials;
        }

        public Olap.Core.IOlapDiscoverDataProvider CreateDataProvider()
        {
            return new XmlaDataProvider(new XmlaConnection(new Uri(this._serverUrl), this._credentials), null);
        }
    }
}
