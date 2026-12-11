namespace Infragistics.Olap.Xmla
{
    internal class RemoteXmlaDataProviderFactory : IXmlaDataProviderFactory
    {
        private IRemoteRequestSerializer _requestSerializer;
        private IRemoteResponseSerializer _responseSerializer;
        private string _serverUrl;
        private System.Net.ICredentials _credentials;

        public RemoteXmlaDataProviderFactory()
        {
            this._requestSerializer = new JsonRemoteRequestSerializer();
            this._responseSerializer = new JsonRemoteResponseSerializer();
        }

        public RemoteXmlaDataProviderFactory(string serverUrl, System.Net.ICredentials credentials)
        {
            this._requestSerializer = new JsonRemoteRequestSerializer();
            this._responseSerializer = new JsonRemoteResponseSerializer();
            this._serverUrl = serverUrl;
            this._credentials = credentials;
        }

        public RemoteXmlaDataProviderFactory(
            IRemoteRequestSerializer requestSerializer,
            IRemoteResponseSerializer responseSerializer)
        {
            this._requestSerializer = requestSerializer;
            this._responseSerializer = responseSerializer;
        }

        public Olap.Core.IOlapDiscoverDataProvider CreateDataProvider()
        {
            return new RemoteXmlaDataProvder(
                this._serverUrl, 
                this._credentials, 
                this._requestSerializer,
                this._responseSerializer);
        }
    }
}
