using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal interface IJsonTypeSerializer<T>
    {
        T Deserialize(string s, JavaScriptSerializer serializer);
        string Serialize(T o, JavaScriptSerializer serializer);
        T FromJsonObject(object o);
        object ToJsonObject(T o);
    }
}
