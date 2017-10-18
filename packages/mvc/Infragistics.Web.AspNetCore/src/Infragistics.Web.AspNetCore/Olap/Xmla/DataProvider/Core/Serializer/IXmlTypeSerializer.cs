using System.Xml.Linq;
namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal interface IXmlTypeSerializer<T>
    {
        T Deserialize(XNode node);
    }
}
