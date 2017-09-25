using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class MeasureXmlTypeSerializer : IXmlTypeSerializer<Measure>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public MeasureXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            XNamesCache = new Dictionary<string, XName>();
            XNamesCache[MeasureConstants.MeasureName] = XName.Get(MeasureConstants.MeasureName, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.MeasureUniqueName] = XName.Get(MeasureConstants.MeasureUniqueName, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.MeasureCaption] = XName.Get(MeasureConstants.MeasureCaption, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.Description] = XName.Get(MeasureConstants.Description, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.DefaultFormatString] = XName.Get(MeasureConstants.DefaultFormatString, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.MeasureGroupName] = XName.Get(MeasureConstants.MeasureGroupName, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.MeasureAggregator] = XName.Get(MeasureConstants.MeasureAggregator, XmlaNamespace.Rowset);
            XNamesCache[MeasureConstants.MeasureDisplayFolder] = XName.Get(MeasureConstants.MeasureDisplayFolder, XmlaNamespace.Rowset);
        }

        public Measure Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureName]));
            string uniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureUniqueName]));

            string caption = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureCaption]));
            string description = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.Description]));

            string defaultFormatString = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.DefaultFormatString]));
            string groupName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureGroupName]));

            string aggregatorTypeString = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureAggregator]));
            Infragistics.Olap.Core.Data.AggregatorType aggregatorType = (Infragistics.Olap.Core.Data.AggregatorType)(int.Parse(aggregatorTypeString));

            string displayFolder = SerializerUtils.GetText(element.Element(XNamesCache[MeasureConstants.MeasureDisplayFolder]));
            return new Measure()
            {
                Name = name,
                UniqueName = uniqueName,
                Caption = caption,
                Description = description,
                DefaultFormatString = defaultFormatString,
                MeasureGroupName = groupName,
                AggregatorType = aggregatorType,
                MeasureDisplayFolder = displayFolder
            };
        }
    }
}
