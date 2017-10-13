
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Result object returned when <see cref="XmlaSoapMethodExecute"/> is executed.
    /// </summary>
#if DNX4
    [System.Xml.Serialization.XmlRoot("ExecuteResponse", Namespace = "urn:schemas-microsoft-com:xml-analysis")]
#endif
    public class ExecuteResponseResult : XmlaSoapMethodResult
    {
    }
}