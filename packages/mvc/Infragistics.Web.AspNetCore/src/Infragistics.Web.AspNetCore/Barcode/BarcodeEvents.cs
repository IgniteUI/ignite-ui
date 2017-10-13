namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Names of client events exposed by the barcode
	/// </summary>
	public static class BarcodeClientEvents
	{
        /// <summary>
        /// Event which is raised when an error has happened.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to barcode widget.<br></br>
        /// Use ui.errorMessage to obtain the error message.
        /// </summary>
        public const string ErrorMessageDisplaying = "errorMessageDisplaying";

        /// <summary>
        /// Event which is raised when the data has changed.<br></br>
        /// Function takes first argument null and second argument ui.<br></br>
        /// Use ui.owner to obtain reference to barcode widget.<br></br>
        /// Use ui.newData to obtain the new data.
        /// </summary>
        public const string DataChanged = "dataChanged";		
	}
}