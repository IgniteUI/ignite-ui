using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Css
    {
        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("value")]
        public string Value { get; set; }

        [XmlTextAttribute()]
        public string Description { get; set; }
    }
}
