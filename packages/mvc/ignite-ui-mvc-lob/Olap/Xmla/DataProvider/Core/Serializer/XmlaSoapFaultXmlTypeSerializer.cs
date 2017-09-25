using System.Collections.Generic;
using System.Xml.Linq;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class XmlaSoapFaultXmlTypeSerializer : IXmlTypeSerializer<XmlaSoapFault>
    {
        public XmlaSoapFault Deserialize(XNode node)
        {
            XElement faultElement = (XElement)node;
            XmlaSoapFault fault = new XmlaSoapFault();
            foreach (XElement xElement in faultElement.Elements())
            {
                switch (xElement.Name.LocalName)
                {
                    case "faultcode":
                        fault.FaultCode = SerializerUtils.GetText(xElement);
                        break;

                    case "faultstring":
                        fault.FaultString = SerializerUtils.GetText(xElement);
                        break;

                    case "faultactor":
                        fault.FaultActor = SerializerUtils.GetText(xElement);
                        break;
                }
            }                                    

            XElement detail =  faultElement.Element(XName.Get("detail", ""));
            if (detail != null)
            {
                var errors = detail.Elements(XName.Get("Error", ""));

                List<Error> errorsList = new List<Error>();
                ErrorXmlTypeSerializer errorXmlSerializer = new ErrorXmlTypeSerializer();
                foreach (var error in errors)
                {
                    Error e = errorXmlSerializer.Deserialize(error);
                    errorsList.Add(e);
                }

                fault.FaultDetail = new FaultDetail {Error = errorsList.ToArray()};
            }

            return fault;
        }
    }
}
