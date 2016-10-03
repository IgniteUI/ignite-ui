using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Returns
    {
        [XmlAttributeAttribute("returnType")]
        public Types ReturnType { get; set; }

        [XmlTextAttribute()]
        public string ReturnTypeDescription { get; set; }
    }
}