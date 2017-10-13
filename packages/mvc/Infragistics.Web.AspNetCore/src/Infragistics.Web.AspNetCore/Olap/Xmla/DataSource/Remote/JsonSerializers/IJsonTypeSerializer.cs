
namespace Infragistics.Olap
{
    internal interface IJsonTypeSerializer<T>
    {
        T Deserialize(string s);
        string Serialize(T o);
        T FromJsonObject(object o);
        object ToJsonObject(T o);

    }
}
