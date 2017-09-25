using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal class RemoteRequestJsonTypeSeriazlier : JsonTypeSeriazlierBase<RemoteRequest>
    {
        private RemoteRequestJsonTypeSeriazlier()
        {
        }

        private static RemoteRequestJsonTypeSeriazlier _instance = new RemoteRequestJsonTypeSeriazlier();
        public static RemoteRequestJsonTypeSeriazlier Instance { get { return _instance; } }

        public override RemoteRequest FromJsonObject(object o)
        {
            var rr = new RemoteRequest();

            rr.Type = (RemoteRequestType)((JsonSerializerUtils.GetObjectProperty(o, "t") as System.Collections.Generic.Dictionary<string, object>)["_v"]);
            rr.Properties = JsonSerializerUtils.GetStringDictionaryProperty(o, "p");
            rr.Restrictions = JsonSerializerUtils.GetStringDictionaryProperty(o, "r");
            rr.Parameters = JsonSerializerUtils.GetStringDictionaryProperty(o, "par");
            rr.Statement = JsonSerializerUtils.GetObjectProperty(o, "s") != null ? (string)JsonSerializerUtils.GetObjectProperty(o, "s") : null;

            return rr;
        }

        public override object ToJsonObject(RemoteRequest o)
        {
            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "t", o.Type);
            JsonSerializerUtils.SetStringDictionaryProperty(jsonObj, "p", o.Properties);
            JsonSerializerUtils.SetStringDictionaryProperty(jsonObj, "r", o.Restrictions);
            JsonSerializerUtils.SetStringDictionaryProperty(jsonObj, "par", o.Parameters);
            JsonSerializerUtils.SetObjectProperty(jsonObj, "s", o.Statement);
            return jsonObj;
        }
    }
}
