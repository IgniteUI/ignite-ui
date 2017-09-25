
namespace Infragistics.Olap.Data.Xmla.SqlAnalysisServices2008
{
    using System.Xml.Serialization;

    public abstract class XmlaElement
    {
        [XmlElement("CATALOG_NAME")]
        public string CatalogName
        {
            get;
            set;
        }

        [XmlElement("CUBE_NAME")]
        public string CubeName
        {
            get;
            set;
        }

        [XmlElement("DESCRIPTION")]
        public string Description
        {
            get;
            set;
        }
    }
}
