using System;
using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class CubeXmlTypeSerializer : IXmlTypeSerializer<Cube>
    {
        public Cube Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XName.Get(CubeConstants.CubeName, XmlaNamespace.Rowset)));
            string caption = SerializerUtils.GetText(element.Element(XName.Get(CubeConstants.CubeCaption, XmlaNamespace.Rowset)));
            string description = SerializerUtils.GetText(element.Element(XName.Get(CubeConstants.Description, XmlaNamespace.Rowset)));

            CubeType cubeType;
            string cubeTypeString = SerializerUtils.GetText(element.Element(XName.Get(CubeConstants.CubeType, XmlaNamespace.Rowset)));
            switch (cubeTypeString)
            {
                case XmlaConstants.CubeStringConstant:
                    cubeType = CubeType.Cube;
                    break;
                case XmlaConstants.DimensionStringConstant:
                    cubeType = CubeType.Dimension;
                    break;
                default:
                    cubeType = CubeType.Unknown;
                    break;
            }

            string catalogName = SerializerUtils.GetText(element.Element(XName.Get(CubeConstants.CatalogName, XmlaNamespace.Rowset)));
            DateTime lastProcessed = SerializerUtils.GetDateTime(element.Element(XName.Get(CubeConstants.LastDataUpdate, XmlaNamespace.Rowset)));
            DateTime lastUpdated = SerializerUtils.GetDateTime(element.Element(XName.Get(CubeConstants.LastSchemaUpdate, XmlaNamespace.Rowset)));

            return new Cube
                       {
                           Name = name,
                           Caption = caption,
                           Description = description,
                           CubeType = cubeType,
                           CatalogName = catalogName,
                           LastProcessed = lastProcessed,
                           LastUpdated = lastUpdated
                       };
        }
    }
}
