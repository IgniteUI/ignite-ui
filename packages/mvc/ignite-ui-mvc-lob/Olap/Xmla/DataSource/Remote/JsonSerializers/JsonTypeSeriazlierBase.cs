using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
namespace Infragistics.Olap
{
    internal abstract class JsonTypeSeriazlierBase<T> : IJsonTypeSerializer<T>
    {
        public T Deserialize(string s, JavaScriptSerializer serializer)
        {
            return this.FromJsonObject(serializer.DeserializeObject(s));
        }

        public string Serialize(T o, JavaScriptSerializer serializer)
        {
            return serializer.Serialize(this.ToJsonObject(o));
        }

        public abstract T FromJsonObject(object o);
        public abstract object ToJsonObject(T o);
    }
}
