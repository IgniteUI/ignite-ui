using Infragistics.Olap.Xmla.Core.Serializer;
using System.Xml.Linq;
using System.Collections.Generic;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class ErrorXmlTypeSerializer : IXmlTypeSerializer<Error>
    {
        public Error Deserialize(XNode node)
        {
            Error e = new Error();

            XElement element = (XElement)node;
            e.ErrorCode =
                SerializerUtils.GetText(element.Attribute(XName.Get("ErrorCode", "")));

            e.Description =
                SerializerUtils.GetText(element.Attribute(XName.Get("Description", "")));

            e.Source =
                SerializerUtils.GetText(element.Attribute(XName.Get("Source", "")));

            e.HelpFile =
                SerializerUtils.GetText(element.Attribute(XName.Get("HelpFile", "")));

            e.Severity =
                SerializerUtils.GetText(element.Attribute(XName.Get("Severity", "")));

            return e;
        }
    }
}