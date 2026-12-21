using Infragistics.Olap.Core.Data;

namespace Infragistics.Olap
{
    internal abstract class JsonTypeSeriazlierBase<T> : IJsonTypeSerializer<T>
    {
        public T Deserialize(string s)
        {
            return this.FromJsonObject(JsonSerializerUtils.Parse(s));
        }

        public string Serialize(T o)
        {
            return JsonSerializerUtils.Stringify(this.ToJsonObject(o));
        }

        public abstract T FromJsonObject(object o);
        public abstract object ToJsonObject(T o);
    }
}
