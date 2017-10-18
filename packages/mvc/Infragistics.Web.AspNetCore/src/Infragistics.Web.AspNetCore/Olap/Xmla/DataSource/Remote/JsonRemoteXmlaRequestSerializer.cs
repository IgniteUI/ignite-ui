namespace Infragistics.Olap
{
#if MVC
    internal class JsonRemoteRequestSerializer : IRemoteRequestSerializer
#else
    internal class JsonRemoteRequestSerializer : IRemoteRequestSerializer
#endif
    {
        public JsonRemoteRequestSerializer()
        {
                   
        }

        public string SerializeRequest(RemoteRequest request)
        {
            return RemoteRequestJsonTypeSeriazlier.Instance.Serialize(request);
        }

        public RemoteRequest DeserializeRequest(string request)
        {
            return RemoteRequestJsonTypeSeriazlier.Instance.Deserialize(request);
        }


    }
}
