using Infragistics.Olap.Core.Data;
using Newtonsoft.Json;

namespace Infragistics.Olap
{
    internal abstract class JsonTypeSeriazlierBase<T> : IJsonTypeSerializer<T>
    {
        public T Deserialize(string s)
        {
            return this.FromJsonObject(JsonConvert.DeserializeObject(s));
        }

        public string Serialize(T o)
        {
            return JsonConvert.SerializeObject(this.ToJsonObject(o));
        }

        public abstract T FromJsonObject(object o);
        public abstract object ToJsonObject(T o);
    }
}
