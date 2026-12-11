using System.Collections.Generic;
using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class ResultXmlTypeSerializer : IXmlTypeSerializer<Result>
    {
        public Result Deserialize(XNode node)
        {

#if !TINYCLR && !MVC && !WINFORMS
            // we dont need to deserialize result in xmla. Further processing will care about it.
            // WPF & SL use XmlaCommand since other platforms dont. In WPF deserialization is done in OnXmlaServiceExecuteCompleted method. 
            return new Result
            {
                SourceNode = node
            };
          
#endif

            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement result = (XElement)node;
            string namespaceName = result.Name.NamespaceName;
#if !TINYCLR && !MVC
            string sourceXml = node.ToString();
#endif
            switch (namespaceName)
            {
                case XmlaNamespace.Empty:
                    return new Result
                    {
#if !TINYCLR && !MVC
                        SourceXml = sourceXml,
#endif
                        IsEmpty = true 
                    };

                case XmlaNamespace.MdDataset:
                    XElement axisInfo = result.Element(XName.Get("OlapInfo", XmlaNamespace.MdDataset));
                    XElement axesElement = result.Element(XName.Get("Axes", XmlaNamespace.MdDataset));

                    ArraySerializer arr = new ArraySerializer();
                    List<Axis> axes = arr.Deserialize(axesElement, XName.Get("Axis", XmlaNamespace.MdDataset), new AxisXmlTypeSerializer());
                    XElement cellData = result.Element(XName.Get("CellData", XmlaNamespace.MdDataset));

                    List<Cell> cells = arr.Deserialize(cellData, XName.Get("Cell", XmlaNamespace.MdDataset), new CellXmlTypeSerializer());

                    return new Result
                    {
#if !TINYCLR && !MVC
                        SourceXml = sourceXml,
#endif
                        Axes = axes,
                        Cells = cells
                    };
            }

            return null;
        }
    }
}
