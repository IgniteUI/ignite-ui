using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class MeasureGroupXmlTypeSerializer : IXmlTypeSerializer<MeasureGroup>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public MeasureGroupXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            XNamesCache = new Dictionary<string, XName>();
            XNamesCache[MeasureGroupConstants.CatalogName] = XName.Get(MeasureGroupConstants.CatalogName, XmlaNamespace.Rowset);
            XNamesCache[MeasureGroupConstants.CubeName] = XName.Get(MeasureGroupConstants.CubeName, XmlaNamespace.Rowset);
            XNamesCache[MeasureGroupConstants.MeasureGroupName] = XName.Get(MeasureGroupConstants.MeasureGroupName, XmlaNamespace.Rowset);
            XNamesCache[MeasureGroupConstants.MeasureGroupCaption] = XName.Get(MeasureGroupConstants.MeasureGroupCaption, XmlaNamespace.Rowset);
            XNamesCache[MeasureGroupConstants.Description] = XName.Get(MeasureGroupConstants.Description, XmlaNamespace.Rowset);
        }

        public MeasureGroup Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string catalogName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupConstants.CatalogName]));
            string cubeName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupConstants.CubeName]));
            string name = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupConstants.MeasureGroupName]));

            string caption = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupConstants.MeasureGroupCaption]));
            string description = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupConstants.Description]));

            return new MeasureGroup()
            {
                CatalogName = catalogName,
                CubeName = cubeName,
                Name = name,
                Caption = caption,
                Description = description
            };
        }
    }
}