using System.Collections.Generic;
using System.Xml.Linq;
namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class ArraySerializer
    {
        public List<T> Deserialize<T>(XElement element, XName rowElementName, IXmlTypeSerializer<T> serializer)
        {
            List<T> result = new List<T>();
            foreach (XElement rowElement in element.Elements(rowElementName))
            {
                result.Add(serializer.Deserialize(rowElement));
            }

            return result;
        }
    }
}
