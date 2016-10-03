using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class EnumValue
    {
        [XmlElementAttribute("description")]
        public string Description { get; set; }

        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("type")]
        public Types Type { get; set; }
    }
}