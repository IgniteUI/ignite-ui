using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;
using Infragistics.Olap.Xmla.Core.OlapSchema;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class KpiXmlTypeSerializer : IXmlTypeSerializer<Kpi>
    {
        public Kpi Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;

            string name = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiName, XmlaNamespace.Rowset)));
            string uniqueName = name;

            string caption = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiCaption, XmlaNamespace.Rowset)));
            string description = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiDescription, XmlaNamespace.Rowset)));
            string measureGroupName = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.MeasureGroupName, XmlaNamespace.Rowset)));
            string displayFolder = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiDisplayFolder, XmlaNamespace.Rowset)));

            string kpiValue = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiValue, XmlaNamespace.Rowset)));
            string kpiGoal = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiGoal, XmlaNamespace.Rowset)));
            string kpiStatus = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiStatus, XmlaNamespace.Rowset)));
            string kpiTrend = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiTrend, XmlaNamespace.Rowset)));
            string kpiWeight = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiWeight, XmlaNamespace.Rowset)));

            string kpiStatusGraphic = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiStatusGraphic, XmlaNamespace.Rowset)));
            string kpiTrendGraphic = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiTrendGraphic, XmlaNamespace.Rowset)));

            string parentKpiName = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiParentKpiName, XmlaNamespace.Rowset)));
            string currentTimeMember = SerializerUtils.GetText(element.Element(XName.Get(KpiConstants.KpiCurrentTimeMember, XmlaNamespace.Rowset)));

            return new Kpi()
            {
                Name = name,
                UniqueName = uniqueName,
                Caption = caption,
                Description = description,
                MeasureGroupName = measureGroupName,
                KpiDisplayFolder = displayFolder,
                KpiValue = kpiValue,
                KpiGoal = kpiGoal,
                KpiStatus = kpiStatus,
                KpiTrend = kpiTrend,
                KpiStatusGraphic = kpiStatusGraphic,
                KpiTrendGraphic = kpiTrendGraphic,
                KpiWeight = kpiWeight,
                ParentKpiName = parentKpiName,
                CurrentTimeMember = currentTimeMember
            };
        }
    }
}
