using System.Runtime.CompilerServices;
namespace Infragistics.Olap.Xmla
{
#if TINYCLR
    [ClientName("FaultError")]
#endif
    /// <summary>
    /// Contains information about an error returned by an instance of Microsoft SQL Server Analysis Services.
    /// </summary>
    public class Error
    {

        /// <summary>
        /// Gets or sets the  the numeric return code of the error.
        /// </summary>
        public string ErrorCode
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the descriptive text of the error.
        /// </summary>
        public string Description
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the name of the component that generated the error.
        /// </summary>
        public string Source
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the path or URL to the Help file or topic that describes the error.
        /// </summary>
        public string HelpFile
        {
            get; 
            set;
        }

        /// <summary>
        /// Gets or sets the severity of the error.
        /// </summary>
        public string Severity
        {
            get;
            set;
        }
    }
}