using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class LevelXmlTypeSerializer : IXmlTypeSerializer<Level>
    {
        public Level Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelName, XmlaNamespace.Rowset)));
            string uniqueName = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelUniqueName, XmlaNamespace.Rowset)));

            string caption = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelCaption, XmlaNamespace.Rowset)));
            string description = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.Description, XmlaNamespace.Rowset)));

            string dimensionUniqueName = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.DimensionUniqueName, XmlaNamespace.Rowset)));
            string hierarchyUniqueName = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.HierarchyUniqueName, XmlaNamespace.Rowset)));
            string levelDepth = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelNumber, XmlaNamespace.Rowset)));

            string levelCardinality = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelCardinality, XmlaNamespace.Rowset)));

            string levelOriginValue = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelOrigin, XmlaNamespace.Rowset)));
            string levelOrderingProperty = SerializerUtils.GetText(element.Element(XName.Get(LevelConstants.LevelOrderingProperty, XmlaNamespace.Rowset)));
            return new Level()
            {
                Name = name,
                UniqueName = uniqueName,
                Caption = caption,
                Description = description,
                DimensionUniqueName = dimensionUniqueName,
                HierarchyUniqueName = hierarchyUniqueName,
                Depth = int.Parse(levelDepth),
                MembersCount = int.Parse(levelCardinality),
                LevelOrigin = string.IsNullOrEmpty(levelOriginValue) ? 0 : int.Parse(levelOriginValue),
                LevelOrderingProperty = levelOrderingProperty
            };
        }
    }
}