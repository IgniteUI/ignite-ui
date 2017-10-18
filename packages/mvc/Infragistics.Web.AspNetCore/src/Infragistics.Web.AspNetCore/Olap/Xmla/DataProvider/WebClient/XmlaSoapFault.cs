namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an information about an error occured during communication to XMLA service.
    /// </summary>
    internal class XmlaSoapFault
    {
        /// <summary>
        /// Gets or sets the fault code of the error intended for use by software to provide an algorithmic mechanism for identifying the fault.
        /// </summary>
        public string FaultCode
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets a human readable explanation of the fault and is not intended for algorithmic processing.
        /// </summary>
        public string FaultString
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets an information about who caused the fault to happen within the message path.
        /// </summary>
        public string FaultActor
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets application specific error information related to the Body element.
        /// </summary>
        public FaultDetail FaultDetail
        {
            get;
            set;
        }
    }
}