using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
#if MVC
    internal class JsonRemoteRequestSerializer : IRemoteRequestSerializer
#else
    internal class JsonRemoteRequestSerializer : IRemoteRequestSerializer
#endif
    {
        private JavaScriptSerializer _serializer;

        public JsonRemoteRequestSerializer()
        {
            this._serializer = new JavaScriptSerializer();
        }

        public string SerializeRequest(RemoteRequest request)
        {
            return RemoteRequestJsonTypeSeriazlier.Instance.Serialize(request, this._serializer);
        }

        public RemoteRequest DeserializeRequest(string request)
        {
            return RemoteRequestJsonTypeSeriazlier.Instance.Deserialize(request, this._serializer);
        }
    }
}
