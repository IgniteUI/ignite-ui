using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Method
    {
        [XmlElementAttribute("description")]
        public string Description { get; set; }

        [XmlElementAttribute("codeSamples")]
        public string CodeSamples { get; set; }

        [XmlElementAttribute("param", IsNullable = true)]
        public Param[] Parameters { get; set; }

        [XmlElementAttribute("returns")]
        public Returns Returns { get; set; }

        [XmlAttributeAttribute("name")]
        public string Name { get; set; }
    }
}
