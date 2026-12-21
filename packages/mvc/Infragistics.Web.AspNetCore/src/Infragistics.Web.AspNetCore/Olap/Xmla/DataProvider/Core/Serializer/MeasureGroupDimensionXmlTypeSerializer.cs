using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class MeasureGroupDimensionXmlTypeSerializer : IXmlTypeSerializer<MeasureGroupDimension>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public MeasureGroupDimensionXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names[MeasureGroupDimensionConstants.CatalogName] = XName.Get(MeasureGroupDimensionConstants.CatalogName, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.CubeName] = XName.Get(MeasureGroupDimensionConstants.CubeName, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.MeasureGroupName] = XName.Get(MeasureGroupDimensionConstants.MeasureGroupName, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionUniqueName] = XName.Get(MeasureGroupDimensionConstants.DimensionUniqueName, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.MeasureGroupCardinality] = XName.Get(MeasureGroupDimensionConstants.MeasureGroupCardinality, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionCardinality] = XName.Get(MeasureGroupDimensionConstants.DimensionCardinality, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionIsVisible] = XName.Get(MeasureGroupDimensionConstants.DimensionIsVisible, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionIsFactDimension] = XName.Get(MeasureGroupDimensionConstants.DimensionIsFactDimension, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionPath] = XName.Get(MeasureGroupDimensionConstants.DimensionPath, XmlaNamespace.Rowset);
            names[MeasureGroupDimensionConstants.DimensionGranularity] = XName.Get(MeasureGroupDimensionConstants.DimensionGranularity, XmlaNamespace.Rowset);
            XNamesCache = names;
        }

        public MeasureGroupDimension Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string catalogName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.CatalogName]));
            string cubeName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.CubeName]));

            string measureGroupName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.MeasureGroupName]));
            string dimensionUniqueName = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionUniqueName]));

            string measureGroupCardinality = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.MeasureGroupCardinality]));
            CardinalityType measureGroupCardinalityType = measureGroupCardinality == "ONE" ? CardinalityType.One : CardinalityType.Many;

            string dimensionCardinality = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionCardinality]));
            CardinalityType dimensionCardinalityType = dimensionCardinality == "ONE" ? CardinalityType.One : CardinalityType.Many;

            bool isDimensionVisible = SerializerUtils.GetBoolean(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionIsVisible]));
            bool isFactDimension = SerializerUtils.GetBoolean(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionIsFactDimension]));
            string dimensionPath = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionPath]));
            string dimensionGranularity = SerializerUtils.GetText(element.Element(XNamesCache[MeasureGroupDimensionConstants.DimensionGranularity]));

            return new MeasureGroupDimension()
            {
                CatalogName = catalogName,
                CubeName = cubeName,
                MeasureGroupName = measureGroupName,
                DimensionUniqueName = dimensionUniqueName,
                MeasureGroupCardinality = measureGroupCardinalityType,
                DimensionCardinality = dimensionCardinalityType,
                IsDimensionVisible = isDimensionVisible,
                IsFactDimension = isFactDimension,
                DimensionPath = dimensionPath,
                DimensionGranularity = dimensionGranularity
            };
        }
    }
}