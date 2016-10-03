using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    [XmlIncludeAttribute(typeof(Widget))]
    [XmlRootAttribute("class", Namespace = "", IsNullable = true)]
    public partial class Class
    {
        [XmlArrayItemAttribute("option")]
        [XmlArrayAttribute("options")]
        public Option[] Options { get; set; }

        [XmlArrayItemAttribute("event")]
        [XmlArrayAttribute("events")]
        public Event[] Events { get; set; }

        [XmlArrayItemAttribute("method")]
        [XmlArrayAttribute("methods")]
        public Method[] Methods { get; set; }

        [XmlArrayItemAttribute("dependency")]
        [XmlArrayAttribute("dependencies")]
        public string[] Dependencies { get; set; }

        [XmlAnyElementAttribute("overview")]
        public XmlElement[] Overview { get; set; }

        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("version")]
        public string Version { get; set; }
    }
}
