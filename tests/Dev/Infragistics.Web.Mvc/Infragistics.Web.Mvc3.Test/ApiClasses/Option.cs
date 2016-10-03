using System;
using System.Xml;
using System.Xml.Serialization;

namespace Infragistics.Web.Mvc3.Test.ApiClasses
{
    [SerializableAttribute()]
    public partial class Option
    {
        [XmlElementAttribute("description")]
        public string Description { get; set; }

        [XmlArrayItemAttribute("option")]
        [XmlArrayAttribute("children")]
        public Option[] Children { get; set; }

        [XmlArrayItemAttribute("choice")]
        [XmlArrayAttribute("choices")]
        public EnumValue[] Choices { get; set; }

        [XmlElementAttribute("codeSamples")]
        public string codeSamples { get; set; }

        [XmlAttributeAttribute("type")]
        public Types Type { get; set; }

        [XmlAttributeAttribute("name")]
        public string Name { get; set; }

        [XmlAttributeAttribute("defValue")]
        public string DefaultValue { get; set; }

        [XmlIgnoreAttribute()]
        public Types? ElementType
        {
            get
            {
                if (elementTypeValueSpecified)
                    return elementTypeValue;
                else
                    return null;
            }
            set
            {
                if (value.HasValue)
                {
                    elementTypeValue = value.Value;
                    elementTypeValueSpecified = true;
                }
                else
                {
                    elementTypeValueSpecified = false;
                }
            }
        }

        /// <summary>
        /// Member used for the serialization. Should not be used elsewhere.
        /// </summary>
        [XmlAttributeAttribute("elementType")]
        public Types elementTypeValue;

        /// <summary>
        /// Member used for the serialization. Should not be used elsewhere.
        /// </summary>
        [XmlIgnoreAttribute()]
        public bool elementTypeValueSpecified;
    }
}
