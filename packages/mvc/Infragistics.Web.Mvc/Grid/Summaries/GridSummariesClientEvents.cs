namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Names of client events exposed by Grid Summaries (igGridSummaries widget)
    /// </summary>
    public static class GridSummariesClientEvents
    {
        /// <summary> 
        /// Event fired before drop down is opened for a specific column summary. 
		/// Return false in order to cancel opening the drop down.
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key of the column where drop down is opening.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownOpening = "dropDownOpening";
        /// <summary>
        /// Event fired after the summaries dropdown is opened for a specific column.
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key of the column where drop down is shown.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownOpened = "dropDownOpened";
        /// <summary>
        /// Event fired before the dropdown for a summary column starts closing. 
		/// Return false in order to cancel closing the drop down.
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key of the column where drop down is closing.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownClosing = "dropDownClosing";
        /// <summary>
        /// Event fired after the dropdown for a summary column is closed. 
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key of the column where drop down is closing.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownClosed = "dropDownClosed";
        /// <summary>
        /// Event fired before summaries calculations are made.
		/// Return false in order to cancel calculation of summaries.
		/// Function takes arguments evt and ui.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string SummariesCalculating = "summariesCalculating";
        /// <summary>
        /// Event fired after summaries calculation are completely made.
		/// Function takes arguments evt and ui.
		/// Use ui.data to get data for calculated summaries.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string SummariesCalculated = "summariesCalculated";
        /// <summary>
        /// Event fired when user selects/deselects summary method from checkbox. 
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key of the column where it is changed selection of summary method.
		/// Use ui.isSelected to get whether method is selected or not.
		/// Use ui.methodName to get summary method name.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string SummariesMethodSelectionChanged = "summariesMethodSelectionChanged";
        /// <summary>
        /// Event is fired before summary rows start toggling. 
		/// Return false in order to cancel showing/hiding of summaries.
		/// Function takes arguments evt and ui.
		/// Use ui.isToShow to get whether summaries are shown or not.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string SummariesToggling = "summariesToggling";
        /// <summary>
        /// Event is fired after summary rows are toggled.
		/// Function takes arguments evt and ui.
		/// Use ui.isToShow to get whether summaries are shown or not.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string SummariesToggled = "summariesToggled";
        /// <summary>
        /// Event is fired when OK button is clicked in drop down.
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key for which OK button is clicked.
		/// Use ui.eventData to get data about which summary methods are(not) selected. Format of event data is {type = "min"; active: false};.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownOKClicked = "dropDownOKClicked";
        /// <summary>
        /// Event is fired when Cancel button is clicked in drop down.
		/// Function takes arguments evt and ui.
		/// Use ui.columnKey to get column key for which Cancel button is clicked.
		/// Use ui.owner in order to access the igGridSummaries widget object.
		/// </summary>
        public const string DropDownCancelClicked = "dropDownCancelClicked";
    }
}