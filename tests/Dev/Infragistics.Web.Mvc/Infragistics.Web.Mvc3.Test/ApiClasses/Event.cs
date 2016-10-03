using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Event
    {
        [XmlElementAttribute("description")]
        public string Description { get; set; }

        [XmlElementAttribute("codeSamples")]
        public string CodeSamples { get; set; }

        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("cancel")]
        public bool Cancellable { get; set; }
    }
}
