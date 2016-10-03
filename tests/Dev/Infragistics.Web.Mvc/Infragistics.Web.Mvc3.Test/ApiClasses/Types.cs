using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public enum Types
    {
        [XmlEnumAttribute("unknown")]
        Unknown,

        [XmlEnumAttribute("bool")]
        Bool,

        [XmlEnumAttribute("number")]
        Number,

        [XmlEnumAttribute("string")]
        String,

        [XmlEnumAttribute("date")]
        Date,

        [XmlEnumAttribute("domelement")]
        domElement,

        [XmlEnumAttribute("jquery")]
        jQuery,

        [XmlEnumAttribute("array")]
        Array,

        [XmlEnumAttribute("void")]
        Void,

        [XmlEnumAttribute("function")]
        Function,

        [XmlEnumAttribute("object")]
        Object,

        [XmlEnumAttribute("enumeration")]
        Enumeration
    }
}