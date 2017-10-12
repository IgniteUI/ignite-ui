
namespace Infragistics.Olap.Xmla
{
    using System;
    using System.Xml.Linq;

    internal class XmlaSoapMessageBuilder
    {
        private const string EnvelopeConstant = "Envelope";
        private const string HeaderConstant = "Header";
        private const string BodyConstant = "Body";

        private const string SoapPrefixConstant = "soap";

        private const string XmlnsEnvelope = "http://schemas.xmlsoap.org/soap/envelope/";

        public IXmlaSoapMethod XmlaMethod
        {
            get;
            set;
        }

        public string Build()
        {
            if (this.XmlaMethod == null)
            {
                throw new InvalidOperationException("XmlaMethod is not specified.");
            }

            XNamespace envelopeNamespace = XNamespace.Get(XmlnsEnvelope);
            this.XmlaMethod.Construct(envelopeNamespace);

            XElement envelope = this.CreateEnvelope();

            return envelope.ToString();
        }

        private XElement CreateEnvelope()
        {
            XElement envelope = new XElement(XName.Get(EnvelopeConstant, XmlnsEnvelope));

            this.AddHeader(envelope);
            this.AddBody(envelope);

            return envelope;
        }

        private void AddHeader(XElement parentElement)
        {
            XElement header = new XElement(XName.Get(HeaderConstant, parentElement.Name.Namespace.NamespaceName));
            parentElement.Add(header);

            foreach (XElement element in this.XmlaMethod.Headers)
            {
                header.Add(element);
            }
        }

        private void AddBody(XElement parentElement)
        {
            XElement body = new XElement(XName.Get(BodyConstant, parentElement.Name.Namespace.NamespaceName));

            parentElement.Add(body);

            XElement methodElement = new XElement(XName.Get(this.XmlaMethod.Name, XmlaNamespace.Analysis));
            body.Add(methodElement);

            foreach (XElement element in this.XmlaMethod.Parameters)
            {
                methodElement.Add(element);
            }
        }
    }
}