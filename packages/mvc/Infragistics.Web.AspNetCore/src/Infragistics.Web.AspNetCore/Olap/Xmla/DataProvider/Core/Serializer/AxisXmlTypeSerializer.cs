using System.Collections.Generic;
using System.Xml;
using System.Xml.Linq;
using Infragistics.Olap.Core.Data;

namespace Infragistics.Olap.Xmla.Core.Serializer
{
    internal class AxisXmlTypeSerializer : IXmlTypeSerializer<Axis>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public AxisXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names["0"] = XName.Get("Tuple", XmlaNamespace.MdDataset);
            names["1"] = XName.Get("Tuples", XmlaNamespace.MdDataset);
            XNamesCache = names;
        }

        public Axis Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;
            string axisName = SerializerUtils.GetText(element.Attribute(XName.Get("name", "")));

            XElement tuplesElement = element.Element(XNamesCache["1"]);
            ArraySerializer arr = new ArraySerializer();
            List<Tuple> tuples = arr.Deserialize(tuplesElement, XNamesCache["0"], new TupleXmlTypeSerializer());

            int tupleSize = 0;
            if (tuples.Count > 0)
            {
                tupleSize = tuples[0].Members.Count;
            }
            return new Axis(tuples, tupleSize) {Name = axisName};
        }
    }

    internal class TupleXmlTypeSerializer : IXmlTypeSerializer<Tuple>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public TupleXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names["0"] = XName.Get("Member", XmlaNamespace.MdDataset);
            XNamesCache = names;
        }

        public Tuple Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node; 
            ArraySerializer arr = new ArraySerializer();
            List<AxisMember> members = arr.Deserialize(element, XNamesCache["0"], new AxisMemberXmlTypeSerializer());
            Tuple tuple = new Tuple(members);
#if MVC
            //WORKAROUND: the translator does not parse the precompilation symbols 
            //it just looks for known combinations and treats everything else as false
#else
            foreach (AxisMember axisMember in members)
            {
                axisMember.Position = tuple;
            }
#endif
            return tuple;
        }
    }

    internal class AxisMemberXmlTypeSerializer : IXmlTypeSerializer<AxisMember>
    {
        private static Dictionary<string, XName> XNamesCache = null;

        public AxisMemberXmlTypeSerializer()
        {
            if (XNamesCache != null)
            {
                return;
            }

            // Filled before it is shared: requests that run at the same time use it.
            Dictionary<string, XName> names = new Dictionary<string, XName>();
            names["0"] = XName.Get("UName", XmlaNamespace.MdDataset);
            names["1"] = XName.Get("LName", XmlaNamespace.MdDataset);
            names["2"] = XName.Get("Caption", XmlaNamespace.MdDataset);
            names["3"] = XName.Get("LNum", XmlaNamespace.MdDataset);
            names["4"] = XName.Get("DisplayInfo", XmlaNamespace.MdDataset);
            XNamesCache = names;
        }

        public AxisMember Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;
            string uniqueName = SerializerUtils.GetText(element.Element(XNamesCache["0"]));
            string levelUniqueName = SerializerUtils.GetText(element.Element(XNamesCache["1"]));
            string caption = SerializerUtils.GetText(element.Element(XNamesCache["2"]));
            string levelDepth = SerializerUtils.GetText(element.Element(XNamesCache["3"]));
            string displayInfo = SerializerUtils.GetText(element.Element(XNamesCache["4"]));

            string hierarchyUniqueName = element.Attribute(XName.Get("Hierarchy", "")).Value;

            AxisMember tupleMember =
                new AxisMember
                    {
                        HierarchyUniqueName = hierarchyUniqueName,
                        LevelUniqueName = levelUniqueName,
                        LevelNumber = int.Parse(levelDepth),
                        UniqueName = uniqueName,
                        Caption = caption,
                        DisplayInfo = string.IsNullOrEmpty(displayInfo) ? 0 : (uint)int.Parse(displayInfo)
                    };

            foreach (XElement xElement in element.Elements())
            {
                switch (xElement.Name.LocalName)
                {
                    case "UName":
                    case "LName":
                    case "Caption":
                    case "LNum":
                    case "DisplayInfo":
                        continue;

                    default:
                        tupleMember.Properties.Add(xElement.Name.LocalName, xElement.Value);
                        break;
                }
            }

            return tupleMember;
        }
    }

    internal class CellXmlTypeSerializer : IXmlTypeSerializer<Cell>
    {
        public Cell Deserialize(XNode node)
        {
            if (node.NodeType != XmlNodeType.Element)
            {
                return null;
            }

            XElement element = (XElement)node;
            string cellOrdinal = element.Attribute(XName.Get("CellOrdinal", "")).Value;

            Cell cell = new Cell { CellOrdinal = int.Parse(cellOrdinal) };
            foreach (XElement xElement in element.Elements())
            {
                cell.Properties.Add(xElement.Name.LocalName, xElement.Value);

                #region WINFORMS-specific
                //  BF 12/17/13 UltraPivotGrid
                //  We need the data type so grab the value of the xsi:type attribute
#if WINFORMS
                if ( string.Equals(xElement.Name.LocalName, "value", System.StringComparison.InvariantCultureIgnoreCase) &&
                     xElement.HasAttributes )
                {
                    foreach ( XAttribute attribute in xElement.Attributes() )
                    {
                        if ( string.Equals(attribute.Name.LocalName, "type", System.StringComparison.InvariantCultureIgnoreCase) )
                        {
                            cell.DataType = Cell.FromXsd(attribute.Value);
                            break;
                        }
                    }
                }
#endif
                #endregion WINFORMS-specific

            }

            return cell;
        }
    }
}
