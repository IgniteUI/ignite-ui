using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class HierarchyXmlTypeSerializer : IXmlTypeSerializer<Hierarchy>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public HierarchyXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names[HierarchyConstants.HierarchyName] = XName.Get(HierarchyConstants.HierarchyName, XmlaNamespace.Rowset);
            names[HierarchyConstants.HierarchyUniqueName] = XName.Get(HierarchyConstants.HierarchyUniqueName, XmlaNamespace.Rowset);
            names[HierarchyConstants.HierarchyCaption] = XName.Get(HierarchyConstants.HierarchyCaption, XmlaNamespace.Rowset);
            names[HierarchyConstants.Description] = XName.Get(HierarchyConstants.Description, XmlaNamespace.Rowset);
            names[HierarchyConstants.DefaultMember] = XName.Get(HierarchyConstants.DefaultMember, XmlaNamespace.Rowset);
            names[HierarchyConstants.AllMember] = XName.Get(HierarchyConstants.AllMember, XmlaNamespace.Rowset);
            names[HierarchyConstants.DimensionUniqueName] = XName.Get(HierarchyConstants.DimensionUniqueName, XmlaNamespace.Rowset);
            names[HierarchyConstants.HierarchyDisplayFolder] = XName.Get(HierarchyConstants.HierarchyDisplayFolder, XmlaNamespace.Rowset);
            names[HierarchyConstants.HierarchyOrigin] = XName.Get(HierarchyConstants.HierarchyOrigin, XmlaNamespace.Rowset);
            XNamesCache = names;
        }

        public Hierarchy Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.HierarchyName]));
            string uniqueName = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.HierarchyUniqueName]));

            string caption = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.HierarchyCaption]));
            string description = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.Description]));

            string defaultMember = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.DefaultMember]));
            string allMember = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.AllMember]));

            string dimensionUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.DimensionUniqueName]));
            string displayFolder = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.HierarchyDisplayFolder]));

            string hierarchyOriginString = SerializerUtils.GetText(element.Element(XNamesCache[HierarchyConstants.HierarchyOrigin]));
            Infragistics.Olap.Core.Data.HierarchyOrigin hierarchyOrigin = 
                (Infragistics.Olap.Core.Data.HierarchyOrigin)(hierarchyOriginString == null ? 1 : int.Parse(hierarchyOriginString));

            return new Hierarchy()
            {
                Name = name,
                UniqueName = uniqueName,
                Caption = caption,
                Description = description,
                DefaultMember = defaultMember,
                AllMember = allMember,
                DimensionUniqueName = dimensionUniqueName,
                HierarchyDisplayFolder = displayFolder,
                HierarchyOrigin = hierarchyOrigin
            };
        }
    }
}
