using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Param
    {
        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("optional")]
        public bool Optional { get; set; }

        [XmlAttributeAttribute("type")]
        public Types Type { get; set; }

        [XmlTextAttribute()]
        public string Description { get; set; }
    }
}
