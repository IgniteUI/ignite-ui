using System.Collections.Generic;
using System.Linq;
using System.Xml.Linq;

namespace Infragistics.Olap.Data.Xmla.Provider.SqlAnalysisServices2008
{
    /// <summary>
    /// Deserialize methods for xmla generated from SQL Analysis Services 2008
    /// </summary>
    public static class Deserializer
    {
        #region Constants

        /// <summary>
        /// String constant for xmla root namespace
        /// </summary>
        public const string XmlaNamespace = "urn:schemas-microsoft-com:xml-analysis";

        /// <summary>
        /// String constant for xmla rowset namespace
        /// </summary>
        public const string XmlaNamespaceRowSet = "urn:schemas-microsoft-com:xml-analysis:rowset";

        /// <summary>
        /// String constant for mddataset namespace
        /// </summary>
        public const string XmlaNamespaceDataSet = "urn:schemas-microsoft-com:xml-analysis:mddataset";

        #endregion // Constants

        #region Methods

        #region Public

        /// <summary>
        /// Gets the deserealized <see cref="Axes" />.
        /// </summary>
        /// <param name="xml">The XML for deserializing.</param>
        /// <returns>Deserealized <see cref="Axes" /></returns>
        public static Axes GetAxes(XContainer xml)
        {
            return new Axes(DeserializeAxes(xml.Element(XName.Get(Axes.TagName, XmlaNamespaceDataSet))));
        }

        /// <summary>
        /// Gets the deserealized CellData.
        /// </summary>
        /// <param name="xml">The XML contaning CellData element.</param>
        /// <returns>Deserealized <see cref="CellData" /></returns>
        public static CellData GetCellData(XContainer xml)
        {
            return new CellData(DeserializeCells(xml.Element(XName.Get(CellData.TagName, XmlaNamespaceDataSet))));
        }

        #endregion // Public

        #region Private

        private static IEnumerable<Axis> DeserializeAxes(XContainer element)
        {
            if (element == null)
            {
                throw new NullElementException();
            }

            return from axis in element.Elements(XName.Get(Axis.TagName, XmlaNamespaceDataSet))
                   select new Axis((string)axis.Attribute(Axis.NameAttribute),
                       DeserializeAxis(axis));
        }

        private static IEnumerable<ISetType> DeserializeAxis(XContainer axis)
        {
            if (axis == null)
            {
                throw new NullElementException();
            }

            return from tuples in axis.Elements(XName.Get(Tuples.TagName, XmlaNamespaceDataSet))
                   select new Tuples(DeserializeTuples(tuples)) as ISetType;

            // TODO: Deserialize other set types
        }

        private static IEnumerable<Tuple> DeserializeTuples(XContainer tuples)
        {
            if (tuples == null)
            {
                throw new NullElementException();
            }

            return from tuple in tuples.Elements(XName.Get(Tuple.TagName, XmlaNamespaceDataSet))
                   select new Tuple(DeserializeTuple(tuple));
        }

        private static IEnumerable<Member> DeserializeTuple(XContainer tuple)
        {
            if (tuple == null)
            {
                throw new NullElementException();
            }

            return from member in tuple.Elements(XName.Get(Member.TagName, XmlaNamespaceDataSet))
                   select new Member(
                       (string)member.Attribute(Member.HierarchyAttributeName),
                       DeserializeMember(member));
        }

        private static IEnumerable<XmlaProperty> DeserializeMember(XContainer member)
        {
            if (member == null)
            {
                throw new NullElementException();
            }

            return from property in member.Elements()
                   select new XmlaProperty(property.Name.LocalName, property.Value);
        }

        #region Deserialize Cell Data

        private static IEnumerable<Cell> DeserializeCells(XContainer element)
        {
            if (element == null)
            {
                throw new NullElementException();
            }

            var q = from cell in element.Elements(XName.Get(Cell.TagName, XmlaNamespaceDataSet))
                   select new Cell(
                       (int) cell.Attribute(Cell.CellOrdinalAttribute),
                       DeserializeCell(cell));

            return q.ToList();
        }

        private static IEnumerable<XmlaProperty> DeserializeCell(XContainer cell)
        {
            if (cell == null)
            {
                throw new NullElementException();
            }

            return from property in cell.Elements()
                   select new XmlaProperty(property.Name.LocalName, property.Value);
        }

        #endregion Deserialize Cell Data

        #endregion // Private

        #endregion // Methods
    }
}