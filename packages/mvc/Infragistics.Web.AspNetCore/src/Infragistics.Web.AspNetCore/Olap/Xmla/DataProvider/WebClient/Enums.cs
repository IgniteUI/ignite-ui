
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Specifies the XMLA soap meassage header types. 
    /// </summary>
    public enum XmlaSoapMessageHeader
    {
        /// <summary>
        /// Specifies that request message has no header.
        /// </summary>
        None,

        /// <summary>
        /// Specifies that request message to identify an existing session.
        /// </summary>
        Session,

        /// <summary>
        /// Specifies that request message to start a new session.
        /// </summary>
        BeginSession,

        /// <summary>
        /// Specifies that request message to end an existing session .
        /// </summary>
        EndSession
    }
}