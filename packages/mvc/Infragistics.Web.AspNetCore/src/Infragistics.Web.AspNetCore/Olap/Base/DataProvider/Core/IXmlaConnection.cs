
namespace Infragistics.Olap.Xmla.Core
{
#if TINYCLR
    using System.Runtime.CompilerServices;
    [ClientName("ICoreXmlaConnection")]
#endif
    internal interface IXmlaConnection : Infragistics.Olap.Core.IConnection
    {
        XmlaSoapWebClient<T> GetXmlaSoapWebClient<T>() where T : class, IXmlaMethodResult;
    }
}
