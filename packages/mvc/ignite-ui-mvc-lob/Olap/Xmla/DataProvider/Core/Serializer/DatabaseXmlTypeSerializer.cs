using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.DbSchema;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class DatabaseXmlTypeSerializer : IXmlTypeSerializer<Catalog>
    {
        public Catalog Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XName.Get(CatalogConstants.CatalogName, XmlaNamespace.Rowset)));
            string description = SerializerUtils.GetText(element.Element(XName.Get(CatalogConstants.Description, XmlaNamespace.Rowset)));

            return new Catalog()
                       {
                           Name = name,
                           Caption = name,
                           UniqueName = name,
                           Description = description,
                       };
        }
    }
}
