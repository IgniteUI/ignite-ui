using System.Collections.Generic;
using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class DimensionXmlTypeSerializer : IXmlTypeSerializer<Dimension>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public DimensionXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            XNamesCache = new Dictionary<string, XName>();
            XNamesCache[DimensionConstants.DimensionName] = XName.Get(DimensionConstants.DimensionName, XmlaNamespace.Rowset);
            XNamesCache[DimensionConstants.DimensionUniqueName] = XName.Get(DimensionConstants.DimensionUniqueName, XmlaNamespace.Rowset);
            XNamesCache[DimensionConstants.DimensionCaption] = XName.Get(DimensionConstants.DimensionCaption, XmlaNamespace.Rowset);
            XNamesCache[DimensionConstants.Description] = XName.Get(DimensionConstants.Description, XmlaNamespace.Rowset);
            XNamesCache[DimensionConstants.DimensionType] = XName.Get(DimensionConstants.DimensionType, XmlaNamespace.Rowset);
            XNamesCache[DimensionConstants.DefaultHierarchy] = XName.Get(DimensionConstants.DefaultHierarchy, XmlaNamespace.Rowset);
        }

        public Dimension Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.DimensionName]));
            string uniqueName = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.DimensionUniqueName]));

            string caption = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.DimensionCaption]));
            string description = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.Description]));

            string typeString = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.DimensionType]));
            DimensionType dimensionType = (DimensionType) (int.Parse(typeString));

            string defaultHierarchy = SerializerUtils.GetText(element.Element(XNamesCache[DimensionConstants.DefaultHierarchy]));

            return new Dimension()
            {
                Name = name,
                UniqueName = uniqueName,
                Caption = caption,
                Description = description,
                DimensionType = dimensionType,
                DefaultHierarchy = defaultHierarchy
            };
        }
    }
}
