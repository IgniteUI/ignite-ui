using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class MemberXmlTypeSerializer : IXmlTypeSerializer<Member>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public MemberXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names[MemberConstants.CatalogName] = XName.Get(MemberConstants.CatalogName, XmlaNamespace.Rowset);
            names[MemberConstants.CubeName] = XName.Get(MemberConstants.CubeName, XmlaNamespace.Rowset);
            names[MemberConstants.MemberName] = XName.Get(MemberConstants.MemberName, XmlaNamespace.Rowset);
            names[MemberConstants.MemberUniqueName] = XName.Get(MemberConstants.MemberUniqueName, XmlaNamespace.Rowset);
            names[MemberConstants.MemberType] = XName.Get(MemberConstants.MemberType, XmlaNamespace.Rowset);
            names[MemberConstants.DimensionUniqueName] = XName.Get(MemberConstants.DimensionUniqueName, XmlaNamespace.Rowset);
            names[MemberConstants.HierarchyUniqueName] = XName.Get(MemberConstants.HierarchyUniqueName, XmlaNamespace.Rowset);
            names[MemberConstants.LevelUniqueName] = XName.Get(MemberConstants.LevelUniqueName, XmlaNamespace.Rowset);
            names[MemberConstants.MemberCaption] = XName.Get(MemberConstants.MemberCaption, XmlaNamespace.Rowset);
            names[MemberConstants.Description] = XName.Get(MemberConstants.Description, XmlaNamespace.Rowset);
            names[MemberConstants.LevelNumber] = XName.Get(MemberConstants.LevelNumber, XmlaNamespace.Rowset);
            names[MemberConstants.ChildrenCardinality] = XName.Get(MemberConstants.ChildrenCardinality, XmlaNamespace.Rowset);
            names[MemberConstants.ParentUniqueName] = XName.Get(MemberConstants.ParentUniqueName, XmlaNamespace.Rowset);
            names[MemberConstants.Scope] = XName.Get(MemberConstants.Scope, XmlaNamespace.Rowset);
            names[MemberConstants.ParentLevel] = XName.Get(MemberConstants.ParentLevel, XmlaNamespace.Rowset);
            XNamesCache = names;
        }

        public Member Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string catalogName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.CatalogName]));
            string cubeName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.CubeName]));
            
            string name = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.MemberName]));
            string uniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.MemberUniqueName]));

            string memberTypeValue = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.MemberType]));
            
            string dimensionUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.DimensionUniqueName]));
            string hierarchyUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.HierarchyUniqueName]));
            string levelUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.LevelUniqueName]));

            string caption = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.MemberCaption]));
            string description = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.Description]));

            string levelDepth = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.LevelNumber]));

            string childrenCardinality = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.ChildrenCardinality]));
            string parentUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.ParentUniqueName]));
            string scope = SerializerUtils.GetText(element.Element(XNamesCache[MemberConstants.Scope]));

            string parentLevelValue = SerializerUtils.GetText(element.Element(XName.Get(MemberConstants.ParentLevel, XmlaNamespace.Rowset)));

            int? nullValue = null;
            return new Member()
            {
                CatalogName = catalogName,
                CubeName = cubeName,
                DimensionUniqueName = dimensionUniqueName,
                HierarchyUniqueName = hierarchyUniqueName,
                LevelUniqueName = levelUniqueName,
                LevelDepth = int.Parse(levelDepth),
                Name = name,
                UniqueName = uniqueName,
                MemberType = (MemberType)int.Parse(memberTypeValue),
                Caption = caption,
                ChildrenCardinality = int.Parse(childrenCardinality),
                Description = description,
                ParentUniqueName = parentUniqueName,
                Scope = scope == null ? nullValue : (int?)int.Parse(scope),
                ParentLevel = string.IsNullOrEmpty(parentLevelValue) ? 0 : int.Parse(parentLevelValue)
            };
        }
    }
}