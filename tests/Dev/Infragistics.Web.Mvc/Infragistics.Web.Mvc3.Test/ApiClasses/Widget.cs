using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    [XmlRootAttribute("widget", Namespace = "", IsNullable = true)]
    public partial class Widget : Class
    {
        [XmlArrayItemAttribute("class")]
        [XmlArrayAttribute("classes")]
        public Css[] Classes { get; set; }
    }
}
